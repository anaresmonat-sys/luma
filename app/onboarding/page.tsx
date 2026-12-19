'use client';

// LUMA — Recorrido de inicio. Un solo paso previo: confirmar la mayoría de edad
// (una vez por navegador) y directo a la función real que la persona eligió en la
// página de ventas (?ayuda=analizar|tarot|coach|diario; sin parámetro, Descifrar).
// Sin preguntas: ver app/onboarding/flujo.ts. El paywall vive en /paywall y se
// muestra cuando la persona agota su prueba gratis (lib/prueba-gratis.ts).

import { useEffect, useState } from 'react';
import { PasoShell } from '@/components/onboarding/ui';
import { PasoEdad } from '@/components/onboarding/PasoEdad';
import { AYUDA_POR_DEFECTO, OPCIONES_AYUDA, esOpcionAyuda, type OpcionAyuda } from './flujo';
import { guardarRespuestas } from '@/lib/almacenamiento-onboarding';
import { edadConfirmada, confirmarEdad } from '@/lib/edad-confirmada';
import { registrarEvento, registrarEventoUnaVez } from '@/lib/registrar-evento';

function entrarALaFuncion(ayuda: OpcionAyuda) {
  guardarRespuestas({ ayuda, ayudaLabel: OPCIONES_AYUDA[ayuda].label });
  registrarEvento('onboarding_completado');
  window.location.href = cartaElegida(ayuda) ?? OPCIONES_AYUDA[ayuda].ruta + signosElegidos(ayuda);
}

// tuluma.app/carta manda la carta que la persona eligió (?carta=<id>&inv=1): se lee esa misma, sin el ritual de sorteo.
function cartaElegida(ayuda: OpcionAyuda): string | null {
  if (ayuda !== 'tarot') return null;
  const q = new URLSearchParams(window.location.search);
  const carta = q.get('carta') ?? '';
  if (!/^[a-z0-9-]{3,40}$/.test(carta)) return null;
  return `/app/tarot?carta=${carta}${q.get('inv') === '1' ? '&inv=1' : ''}`;
}

// La calculadora de signos de la página de ventas manda los dos signos que la persona eligió
// (?tu=leo&su=sagitario) para que la sinergia llegue ya preparada. Solo letras minúsculas.
function signosElegidos(ayuda: OpcionAyuda): string {
  if (ayuda !== 'compatibilidad') return '';
  const q = new URLSearchParams(window.location.search);
  const tu = q.get('tu') ?? '';
  const su = q.get('su') ?? '';
  const valido = (v: string) => /^[a-z]{3,12}$/.test(v);
  return valido(tu) && valido(su) ? `?tu=${tu}&su=${su}` : '';
}

export default function OnboardingLuma() {
  // La edad se lee en efecto, no en el estado inicial: localStorage es client-only
  // y leerlo de forma síncrona en el primer render rompe la hidratación. El primer render (el del servidor, sin la nota propia de cada función) ya es el paso de la
  // edad: la mayoría llega por primera vez y así ve el texto sin esperar al JavaScript (antes: pantalla en blanco 6-9 s en un móvil
  // lento, y la gente recargaba). Quien ya confirmó su edad salta a la función en cuanto carga.
  const [ayuda, setAyuda] = useState<OpcionAyuda | null>(null);
  const [pidiendoEdad, setPidiendoEdad] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    registrarEventoUnaVez('onboarding_iniciado');
    const pedida = new URLSearchParams(window.location.search).get('ayuda');
    const elegida = esOpcionAyuda(pedida) ? pedida : AYUDA_POR_DEFECTO;
    setAyuda(elegida);
    if (edadConfirmada()) {
      setPidiendoEdad(false);
      entrarALaFuncion(elegida);
    }
  }, []);

  if (!pidiendoEdad) {
    // Ya confirmó la edad: se está redirigiendo, pantalla neutra.
    return <div className="min-h-dvh bg-[var(--bg)]" aria-hidden="true" />;
  }

  return (
    <PasoShell onBack={() => (window.location.href = '/')} atrasDeshabilitado={enviando} direccion={1}>
      <PasoEdad
        onEnviando={setEnviando}
        nota={
          ayuda === 'analizar'
            ? 'Tu conversación es privada: la usamos solo para este análisis y no la guardamos.'
            : undefined
        }
        onContinuar={() => {
          confirmarEdad();
          entrarALaFuncion(ayuda ?? AYUDA_POR_DEFECTO);
        }}
      />
    </PasoShell>
  );
}
