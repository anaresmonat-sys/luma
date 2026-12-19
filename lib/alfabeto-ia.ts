// La IA, muy de vez en cuando, cuela una palabra escrita en otro alfabeto («Как» en vez de «As», visto en la carta del día
// el 30-nov). Si la respuesta trae letras de otro alfabeto que no venían en lo que se le envió, se pide una vez más.

import type Anthropic from '@anthropic-ai/sdk';

const OTRO_ALFABETO =
  /[\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Devanagari}]/u;

/** ¿La respuesta mezcla otro alfabeto? Si la persona ya escribió en ese alfabeto, no cuenta como fallo. */
export function tieneAlfabetoAjeno(respuesta: string, enviado: string): boolean {
  return OTRO_ALFABETO.test(respuesta) && !OTRO_ALFABETO.test(enviado);
}

function textoDe(mensaje: Anthropic.Message): string {
  return mensaje.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
}

/**
 * Como `client.messages.create`, con un segundo intento si aparecen letras de otro alfabeto. El consumo devuelto suma los
 * dos intentos para que el gasto de IA quede bien anotado. Si el segundo intento falla, se entrega el primero.
 */
export async function crearMensajeLimpio(
  client: Anthropic,
  params: Anthropic.MessageCreateParamsNonStreaming,
  /** Otra comprobación de la ruta (p. ej. palabras con género): si falla, el segundo intento lleva `correccion`. */
  extra?: { falla: (texto: string) => boolean; correccion: string },
): Promise<Anthropic.Message> {
  const primero = await client.messages.create(params);
  const enviado = JSON.stringify(params.messages);
  const esMalo = (texto: string) => tieneAlfabetoAjeno(texto, enviado) || (extra?.falla(texto) ?? false);
  if (!esMalo(textoDe(primero))) return primero;

  let segundo: Anthropic.Message;
  try {
    segundo = await client.messages.create(
      extra && extra.falla(textoDe(primero)) ? { ...params, system: `${typeof params.system === 'string' ? params.system : ''}${extra.correccion}` } : params,
    );
  } catch {
    return primero;
  }
  const elegido = esMalo(textoDe(segundo)) || !textoDe(segundo).trim() ? primero : segundo;
  return {
    ...elegido,
    usage: {
      ...elegido.usage,
      input_tokens: primero.usage.input_tokens + segundo.usage.input_tokens,
      output_tokens: primero.usage.output_tokens + segundo.usage.output_tokens,
    },
  };
}
