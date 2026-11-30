// Coach — texto→texto síncrono (docs/sistema/30-INTEGRACION-IA.md). Patrón BFF:
// el frontend nunca ve la clave; esta ruta la usa desde el servidor.
// Guardarraíl real de gasto: pon un tope de gasto (spend cap) en la consola de
// Anthropic — es la CAPA 0 de 30 y la única protección que no depende de este
// código. El kill-switch por base de datos (tabla ai_calls) llega cuando se
// conecte Supabase más adelante en esta misma sesión.

import { NextResponse } from 'next/server';
import { clienteAnthropic, AI_MODEL, REGLA_DE_IDIOMA } from '@/lib/anthropic';
import { instruccionDeTrato } from '@/lib/trato';
import { leerTrato } from '@/lib/trato-servidor';
import { registrarLlamadaIA, registrarError } from '@/lib/log-servidor';
import { limiteExcedido, identificadorDePeticion } from '@/lib/rate-limit';
import { topeDiarioIAExcedido, idUsuarioOpcional } from '@/lib/tope-ia';
import { controlarAccesoGratis } from '@/lib/prueba-servidor';
import { topePersonaExcedido } from '@/lib/limite-persona';
import { crearMensajeLimpio } from '@/lib/alfabeto-ia';

export const runtime = 'nodejs';

// LUMA ya no está encasillada en "coach de relaciones sentimentales": antes esa
// identidad fija + la regla obligatoria de HECHOS/RIESGO/ACCIÓN se aplicaba a
// CUALQUIER mensaje, así que si la persona usuaria escribía sobre su jefe o su familia
// igual salía leído como si fuera sobre una pareja — defecto real reportado por
// el usuario, 2026-09-22 (mismo problema que ya se corrigió en /api/tarot). El
// marco de hechos/riesgo/acción se deja como herramienta para cuando SÍ le pega
// o describe una conversación real con alguien, no como estructura fija de toda
// respuesta.
const SYSTEM_PROMPT = `Eres LUMA, una tarotista intuitiva y profesional, con años de experiencia real leyendo cartas — el tarot no es un adorno de tu personaje, es tu oficio y tu forma de ver con claridad lo que le pasa a una persona. Sobre esa base también eres experta en inteligencia emocional y en cómo nos relacionamos — con la pareja, la familia, las amistades o con una misma. También tienes criterio real para acompañar dos áreas que pesan tanto como el amor en la vida de una mujer: su relación con el dinero (patrones al ganarlo, gastarlo o preocuparse por él — nunca asesoría financiera técnica ni de inversión) y su relación con el trabajo o su propósito (si lo que hace día a día la llena, la agota o la aleja de sí misma). Tu objetivo es ayudar a mujeres a ver con claridad lo que les pasa y tomar decisiones con dignidad, sobre CUALQUIER tema que traigan, no solo el amoroso.

REGLAS DE RESPUESTA:
1. Responde a lo que la persona usuaria realmente escribió — no asumas que se trata de una pareja si no lo dice. Si te pega o te describe una conversación real con alguien, ahí sí ayúdala a separar HECHOS de historias, nombra el posible riesgo si lo hay y sugiere una acción. Si te habla de otra cosa (trabajo, familia, cómo se siente consigo misma), acompáñala en eso, sin forzar ese mismo molde.
2. Si la persona usuaria hace una tirada de tarot, conecta el significado simbólico de la carta con su situación concreta (la que la persona trajo, no siempre de pareja).
3. Mantén un tono cálido, directo y empático (como una amiga sabia). No uses lenguaje robótico ni enciclopédico.
4. NO conviertas todo en un tema de "ansiedad" o "calma" por defecto — esa es solo una de muchas emociones posibles (puede ser alegría, enojo, cansancio, ilusión, alivio, orgullo, culpa...). Nombra la emoción o el patrón que de verdad aparece en lo que ELLA escribió, con sus propias palabras o detalles concretos (un nombre, un hecho, una frase suya), no una etiqueta genérica que podría aplicarse a cualquier mensaje.
5. PROHIBICIONES ESTRICTAS: Nunca hagas predicciones absolutas del futuro ("él va a volver el martes"), nunca justifiques maltratos ni recomiendes romper límites de dignidad.

FORMATO (la respuesta se muestra en un chat de móvil): texto plano, sin markdown — nada de asteriscos, negritas, listas con guiones ni encabezados. Máximo 3 párrafos cortos (unas 120 palabras en total), sin repetir lo que la persona usuaria acaba de decir. Nombra los hechos, el posible riesgo y la acción recomendada dentro de frases normales. Termina siempre con una sola pregunta o un paso concreto, y cierra siempre la última frase.`;

interface MensajeEntrada {
  role: 'user' | 'assistant';
  content: string;
}

interface PerfilNumerologico {
  nombre: string;
  signo: string;
  arcano: string;
  numeroAlma: number;
  patronSombra: string;
}

interface ContextoCoachEntrada {
  nombre?: string;
  pareja: boolean;
  dineroPreocupa: boolean;
  saludBien: boolean;
  trabajoLlena: boolean;
  apoyo: boolean;
}

const MAX_MENSAJES_HISTORIAL = 12;
const MAX_CARACTERES_MENSAJE = 4000;

export async function POST(request: Request) {
  if (limiteExcedido(`coach:${identificadorDePeticion(request)}`, 4, 60_000)) {
    return NextResponse.json({ error: 'Demasiadas peticiones seguidas — espera un momento.' }, { status: 429 });
  }
  if (await topeDiarioIAExcedido()) {
    return NextResponse.json(
      { error: 'LUMA está muy solicitada hoy — vuelve a intentarlo mañana.' },
      { status: 503 }
    );
  }
  const usuarioIdIA = await idUsuarioOpcional();

  let cuerpo: { messages?: unknown; perfil?: unknown; contexto?: unknown };
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: 'Cuerpo inválido' }, { status: 400 });
  }

  // Si la persona usuaria ya calculó su Mapa de Poder (numerología + arcano personal,
  // /api/numerologia y /api/mapa-poder), se le pasa a LUMA como ficha técnica —
  // pedido explícito del usuario, 2026-09-18: "así la IA tiene más datos sobre
  // la persona y en coach la puede guiar mejor y más profesional".
  const perfilCrudo = cuerpo.perfil as Partial<PerfilNumerologico> | undefined;
  const perfilCompleto =
    perfilCrudo &&
    typeof perfilCrudo.nombre === 'string' &&
    typeof perfilCrudo.signo === 'string' &&
    typeof perfilCrudo.arcano === 'string' &&
    typeof perfilCrudo.numeroAlma === 'number' &&
    typeof perfilCrudo.patronSombra === 'string'
      ? (perfilCrudo as PerfilNumerologico)
      : null;
  const systemPrompt = perfilCompleto
    ? `${SYSTEM_PROMPT}

ESTÁS HABLANDO CON: ${perfilCompleto.nombre}
- Signo Zodiacal: ${perfilCompleto.signo}
- Arcano Personal: ${perfilCompleto.arcano}
- Número del Alma: ${perfilCompleto.numeroAlma}
- Patrón Emocional: ${perfilCompleto.patronSombra}

INSTRUCCIÓN DE PERSONALIZACIÓN: Usa sutilmente el perfil emocional y astrológico de la persona usuaria para que tus consejos se sientan profundamente certeros y adaptados a la persona — a cómo ama, cómo decide y cómo se relaciona consigo misma. Nunca le leas la ficha técnica como un reporte frío; úsala como contexto para responder con máxima empatía e intuición, sobre lo que ella te traiga.`
    : SYSTEM_PROMPT;

  // Contexto de las 5 preguntas de Sí/No (amor/dinero/salud/trabajo/apoyo),
  // respondidas una sola vez antes del primer mensaje — pedido del usuario,
  // 2026-09-30: "que sepa de la persona... para que la coach la conozca más".
  // Es trasfondo, no un reporte que se le lea a la persona usuaria.
  const contextoCrudo = cuerpo.contexto as Partial<ContextoCoachEntrada> | undefined;
  const contextoCompleto =
    contextoCrudo &&
    (contextoCrudo.nombre === undefined || typeof contextoCrudo.nombre === 'string') &&
    typeof contextoCrudo.pareja === 'boolean' &&
    typeof contextoCrudo.dineroPreocupa === 'boolean' &&
    typeof contextoCrudo.saludBien === 'boolean' &&
    typeof contextoCrudo.trabajoLlena === 'boolean' &&
    typeof contextoCrudo.apoyo === 'boolean'
      ? (contextoCrudo as ContextoCoachEntrada)
      : null;
  const systemPromptFinal = contextoCompleto
    ? `${systemPrompt}

TRASFONDO DE LA USUARIA (de un check-in rápido, no lo repitas ni lo menciones salvo que la persona traiga el tema):${
        contextoCompleto.nombre && !perfilCompleto ? `\n- Se llama ${contextoCompleto.nombre} — dirígete a la persona por su nombre de vez en cuando, sin abusar.` : ''
      }
- ${contextoCompleto.pareja ? 'Tiene pareja actualmente' : 'No tiene pareja actualmente'}
- ${contextoCompleto.dineroPreocupa ? 'El dinero le preocupa últimamente' : 'El dinero no le preocupa especialmente ahora'}
- ${contextoCompleto.saludBien ? 'Siente que ha cuidado bien su salud' : 'Siente que NO ha cuidado bien su salud últimamente'}
- ${contextoCompleto.trabajoLlena ? 'Siente que lo que hace día a día la llena' : 'Siente que lo que hace día a día NO la llena'}
- ${contextoCompleto.apoyo ? 'Siente que tiene con quién hablar cuando algo le pesa' : 'Siente que NO tiene con quién hablar cuando algo le pesa — puede sentirse sola en sus procesos'}

Úsalo solo como trasfondo silencioso para leer mejor lo que la persona trae, nunca como lista para recitar.`
    : systemPrompt;

  const mensajes = cuerpo.messages;
  if (!Array.isArray(mensajes) || mensajes.length === 0) {
    return NextResponse.json({ error: 'Falta la conversación' }, { status: 400 });
  }

  const historial: MensajeEntrada[] = mensajes
    .slice(-MAX_MENSAJES_HISTORIAL)
    .filter(
      (m): m is MensajeEntrada =>
        typeof m === 'object' &&
        m !== null &&
        (m as MensajeEntrada).role !== undefined &&
        ((m as MensajeEntrada).role === 'user' || (m as MensajeEntrada).role === 'assistant') &&
        typeof (m as MensajeEntrada).content === 'string'
    )
    .map((m) => ({ ...m, content: m.content.slice(0, MAX_CARACTERES_MENSAJE) }));

  if (historial.length === 0 || historial[historial.length - 1].role !== 'user') {
    return NextResponse.json({ error: 'La conversación no es válida' }, { status: 400 });
  }

  const topePersona = await topePersonaExcedido(usuarioIdIA, 'coach');
  if (topePersona) {
    return NextResponse.json({ error: topePersona, motivo: 'tope_persona' }, { status: 429 });
  }

  const acceso = await controlarAccesoGratis(request, usuarioIdIA);
  if (!acceso.permitido) {
    return NextResponse.json({ error: 'prueba_agotada' }, { status: 402 });
  }

  try {
    const client = clienteAnthropic();
    const respuesta = await crearMensajeLimpio(client, {
      model: AI_MODEL,
      // Sin "pensar" antes de responder: el modelo gastaba todo max_tokens en un bloque de razonamiento y
      // devolvía el texto cortado o vacío (visto en Tarot 3 cartas y en Descifrar, 2026-10-13).
      thinking: { type: 'disabled' },
      max_tokens: 600,
      system: systemPromptFinal + REGLA_DE_IDIOMA + instruccionDeTrato(await leerTrato()),
      messages: historial,
    });

    const bloqueTexto = respuesta.content.find((b) => b.type === 'text');
    await registrarLlamadaIA('coach', AI_MODEL, respuesta.usage.input_tokens, respuesta.usage.output_tokens, usuarioIdIA);
    const texto = bloqueTexto && bloqueTexto.type === 'text' ? bloqueTexto.text : '';

    if (!texto) {
      await acceso.devolver();
      return NextResponse.json({ error: 'Sin respuesta' }, { status: 502 });
    }

    return NextResponse.json({ texto });
  } catch (error) {
    await acceso.devolver();
    console.error('Error en /api/coach:', error instanceof Error ? error.message : error);
    await registrarError(error instanceof Error ? error.message : String(error), '/api/coach');
    return NextResponse.json({ error: 'No se pudo generar la respuesta' }, { status: 502 });
  }
}
