'use client';

// «Elige tu carta» — puerta de entrada centrada en el tarot (tuluma.app/carta). Tres cartas boca abajo; al tocar una se voltea
// y muestra una carta real del mazo de LUMA. El botón lleva ESA MISMA carta a la app (?carta=&inv=), que la lee.
// El primer pintado (las tres cartas) sale ya en el HTML del servidor; el sorteo es solo del navegador.

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { drawCards, type CartaExtraida } from '@/lib/tarotDeck';
import { registrarEvento } from '@/lib/registrar-evento';
import { CtaButton } from '@/components/landing/ui';

function Reverso() {
  return (
    <span
      className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[var(--radius-button)] [backface-visibility:hidden]"
      style={{
        background: 'linear-gradient(160deg, color-mix(in oklab, var(--bloom-vino) 75%, var(--bg)), var(--bg) 70%)',
        boxShadow:
          '0 18px 28px -12px rgb(10 5 8 / 0.7), inset 0 0 0 1.5px color-mix(in oklab, var(--accent) 85%, transparent)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-2 rounded-xl"
        style={{ border: '1px solid color-mix(in oklab, var(--accent) 50%, transparent)' }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-3 rounded-lg"
        style={{ border: '1px solid color-mix(in oklab, var(--accent) 25%, transparent)' }}
      />
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full blur-lg"
        style={{ background: 'color-mix(in oklab, var(--accent) 30%, transparent)' }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/luma-icon-sm.webp" alt="" aria-hidden="true" width={18} height={24} className="relative h-9 w-auto" />
    </span>
  );
}

export function ElegirCarta() {
  const reduce = useReducedMotion();
  const [elegida, setElegida] = useState<number | null>(null);
  const [extraida, setExtraida] = useState<CartaExtraida | null>(null);
  // Las tres cartas se sortean al cargar (cada posición es una carta distinta) y sus imágenes se piden ya, para que el
  // volteo no espere a la descarga.
  const mazoRef = useRef<CartaExtraida[]>([]);
  const zonaRef = useRef<HTMLDivElement>(null);

  function repartir() {
    mazoRef.current = drawCards(3);
    for (const c of mazoRef.current) new window.Image().src = c.carta.image;
  }
  useEffect(repartir, []);

  function elegir(i: number) {
    if (elegida !== null) return;
    setExtraida(mazoRef.current[i] ?? drawCards(1)[0]);
    setElegida(i);
    registrarEvento('carta_elegida');
    try {
      navigator.vibrate?.(15);
    } catch {
      // sin vibración: no pasa nada.
    }
  }

  const carta = extraida?.carta;
  const invertida = extraida?.invertida ?? false;
  const destino = carta ? `/onboarding?ayuda=tarot&carta=${carta.id}${invertida ? '&inv=1' : ''}` : '/onboarding?ayuda=tarot';

  // Con la carta volteada, las cartas suben arriba de la pantalla para que carta, significado y botón se vean juntos.
  useEffect(() => {
    if (!carta) return;
    const t = window.setTimeout(
      () => zonaRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }),
      reduce ? 100 : 850
    );
    return () => window.clearTimeout(t);
  }, [carta, reduce]);

  return (
    <div ref={zonaRef} className="mx-auto w-full max-w-md scroll-mt-3">
      <div
        className={`mx-auto grid grid-cols-3 gap-3 transition-[max-width] duration-300 sm:gap-5 ${elegida === null ? 'max-w-md' : 'max-w-xs'}`}
        role="group"
        aria-label="Elige una de las tres cartas"
      >
        {[0, 1, 2].map((i) => {
          const esLaElegida = elegida === i;
          const apagada = elegida !== null && !esLaElegida;
          return (
            <div key={i} className="luma-fade-in" style={{ animationDelay: `${i * 90}ms` }}>
              <motion.div
                animate={
                  reduce || elegida !== null
                    ? { y: 0, opacity: apagada ? 0.3 : 1, scale: apagada ? 0.92 : 1 }
                    : { y: [0, -7, 0], opacity: 1, scale: 1 }
                }
                transition={
                  reduce || elegida !== null
                    ? { duration: 0.35 }
                    : { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.45 }
                }
              >
                <motion.button
                  type="button"
                  disabled={elegida !== null}
                  onClick={() => elegir(i)}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  aria-label={
                    esLaElegida && carta
                      ? `Tu carta: ${carta.nombre}${invertida ? ' (invertida)' : ''}`
                      : `Carta ${i + 1} de 3, boca abajo. Toca para elegirla`
                  }
                  className="relative block aspect-[7/12] w-full rounded-[var(--radius-button)] [perspective:900px] [touch-action:manipulation] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
                >
                  <motion.span
                    className="absolute inset-0 block [transform-style:preserve-3d]"
                    animate={{ rotateY: esLaElegida ? 180 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.75, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Reverso />
                    <span
                      className="absolute inset-0 block overflow-hidden rounded-[var(--radius-button)] bg-[var(--card-paper)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                      style={{
                        boxShadow:
                          '0 0 36px 2px color-mix(in oklab, var(--accent) 45%, transparent), 0 22px 34px -12px rgb(10 5 8 / 0.75), 0 0 0 1px rgb(255 255 255 / 0.25)',
                      }}
                    >
                      {esLaElegida && carta && (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={carta.image}
                            alt=""
                            className="h-full w-full object-cover"
                            style={{ transform: invertida ? 'rotate(180deg)' : undefined }}
                          />
                          {/* El grabado original trae el nombre en inglés: se cubre con el nombre en español. */}
                          <span
                            className={`absolute inset-x-0 flex min-h-[14%] items-center justify-center bg-[var(--card-paper)] px-1 text-center text-[10px] font-bold uppercase leading-tight text-[var(--card-ink)] ${invertida ? 'top-0' : 'bottom-0'}`}
                          >
                            {carta.nombre}
                          </span>
                        </>
                      )}
                    </span>
                  </motion.span>
                </motion.button>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div role="status" aria-live="polite" className="mt-6 min-h-12">
        <AnimatePresence mode="wait" initial={false}>
          {carta ? (
            <motion.div
              key="resultado"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0.2 : 0.5, delay: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <h2 className="text-balance text-[28px] font-bold leading-[1.1] text-[var(--text-primary)] [font-family:var(--font-display)]">
                {carta.nombre}
                {invertida ? ' invertida' : ''}
              </h2>
              <div className="mt-4" onClick={() => registrarEvento('carta_cta')}>
                <CtaButton href={destino}>Ver mi lectura</CtaButton>
              </div>
              <p className="mt-2 text-[14px] leading-snug text-[var(--text-secondary)]">Tu primera lectura es gratis, sin tarjeta ni registro.</p>
            </motion.div>
          ) : (
            <motion.div key="pista" exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="text-center">
              <p className="text-[15px] text-[var(--text-secondary)]">Haz una respiración profunda y toca la carta que te llame.</p>
              {/* La dueña lo pidió (19-dic): el botón de la tirada se ve sin tener que tocar una carta. */}
              <div className="mt-4">
                <CtaButton href="/onboarding?ayuda=tarot">Hacer mi tirada de tarot gratis</CtaButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
