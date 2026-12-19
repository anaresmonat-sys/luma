// LUMA — Puerta de entrada «Elige tu carta» (tuluma.app/carta). Segunda página de entrada, centrada en el tarot, para el
// contenido de tarot de las redes: una sola acción (elegir una carta) y un solo destino (la primera lectura gratis).
// La página de ventas principal (/) sigue igual y se compara con esta por el origen anotado («carta»).

import type { Metadata } from 'next';
import { SiteHeader } from '@/components/landing/Hero';
import { MarkedCopy } from '@/components/landing/MarkedCopy';
import { FooterLegal } from '@/components/landing/FooterLegal';
import { CtaButton, Hairline } from '@/components/landing/ui';
import { MedirVista } from '@/components/analitica/MedirVista';
import { MarcarEntrada } from '@/components/carta/MarcarEntrada';
import { ElegirCarta } from '@/components/carta/ElegirCarta';
import { PasosCarta } from '@/components/carta/PasosCarta';

export const metadata: Metadata = {
  title: 'Tu carta de hoy, gratis — LUMA',
  description: 'Elige una carta y mira qué quiere decirte hoy. Tu primera lectura de tarot es gratis, sin tarjeta ni registro.',
};


// Estrellitas del fondo: [izquierda %, arriba px, tamaño px, retraso s]. Fijas, para que el HTML del servidor y el del navegador coincidan.
const ESTRELLAS: [number, number, number, number][] = [
  [8, 30, 3, 0],
  [20, 120, 2, 1.2],
  [33, 20, 2, 2.1],
  [47, 90, 3, 0.6],
  [62, 28, 2, 1.8],
  [76, 110, 3, 2.7],
  [90, 40, 2, 0.9],
  [14, 260, 2, 2.4],
  [86, 250, 3, 1.5],
  [70, 330, 2, 0.3],
];

export default function PaginaCarta() {
  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text-primary)] [font-family:var(--font-body)]">
      <MarcarEntrada etiqueta="carta" />
      <MedirVista tipo="landing_vista" />
      <SiteHeader
        appName="LUMA"
        loginHref="/entrar"
        logo={<img src="/luma-icon-sm.webp" alt="" aria-hidden="true" width={18} height={24} className="h-6 w-auto" />}
      />
      <main id="contenido">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px]"
            style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 30%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 72%)' }}
          />
          {ESTRELLAS.map(([x, y, tam, retraso]) => (
            <span
              key={`${x}-${y}`}
              aria-hidden="true"
              className="luma-estrella pointer-events-none absolute rounded-full bg-[var(--accent-lite)]"
              style={{ left: `${x}%`, top: `${y}px`, width: tam, height: tam, animationDelay: `${retraso}s` }}
            />
          ))}
          <div className="relative mx-auto w-full max-w-[640px] px-5 pb-12 pt-6 text-center md:pt-12">
            <div className="luma-fade-in">
              <h1 className="text-balance text-[36px] font-bold leading-[1.1] text-[var(--text-primary)] [font-family:var(--font-display)] md:text-[48px]">
                <MarkedCopy text="¿Sigues pensando en esa persona? [acento]Elige una carta[/acento]" />
              </h1>
              <p className="mx-auto mt-3 max-w-[420px] text-balance text-[16px] leading-snug text-[var(--text-secondary)]">
                Sin juicio. Mira qué te quiere decir hoy: tu primera lectura es <span className="font-semibold text-[var(--text-primary)]">gratis</span>.
              </p>
            </div>
            <div className="mt-8">
              <ElegirCarta />
            </div>
          </div>
        </section>

        <section className="pb-12" aria-labelledby="ejemplo">
          <div className="mx-auto w-full max-w-md px-5">
            <p id="ejemplo" className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">
              Ejemplo de lectura
            </p>
            <Hairline surface="surface">
              <div className="p-4">
                <p className="rounded-[var(--radius-button)] bg-[var(--surface-2)] px-3 py-2 text-[14px] leading-snug text-[var(--text-primary)]">
                  «¿Por qué tarda tanto en contestarme?»
                </p>
                <div className="mt-4 flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/tarot/18-la-luna.webp" alt="Carta La Luna" width={64} height={96} loading="lazy" className="h-24 w-16 shrink-0 rounded-lg object-cover object-top" />
                  <p className="text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">La Luna</span> habla de lo que no se dice. Puede que estés llenando su silencio con tus peores ideas. Antes de escribirle, separa lo que sabes de lo que imaginas.
                  </p>
                </div>
              </div>
            </Hairline>
          </div>
        </section>

        <section className="bg-[var(--surface)] py-12 shadow-[var(--rim-section)]" aria-labelledby="como-funciona">
          <div className="mx-auto w-full max-w-[640px] px-5">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">Cómo funciona</p>
            <h2 id="como-funciona" className="text-balance text-[26px] font-bold leading-[1.15] [font-family:var(--font-display)]">
              Una lectura pensada para <span className="text-[var(--accent)]">lo que estás viviendo</span>
            </h2>
            <PasosCarta />
          </div>
        </section>

        <section className="py-12" aria-labelledby="tambien">
          <div className="mx-auto w-full max-w-[640px] px-5">
            <Hairline surface="surface">
              <div className="p-6 text-center">
                <h2 id="tambien" className="text-balance text-[22px] font-bold leading-[1.2] [font-family:var(--font-display)]">
                  ¿Te escribió algo y no sabes qué responder?
                </h2>
                <p className="mx-auto mt-2 max-w-[380px] text-[15px] leading-snug text-[var(--text-secondary)]">
                  LUMA también lee una conversación: te separa los hechos, el posible riesgo y qué responder.
                </p>
                <div className="mt-5 flex justify-center">
                  <CtaButton href="/onboarding?ayuda=analizar" variant="outline">
                    Descifrar una conversación
                  </CtaButton>
                </div>
              </div>
            </Hairline>
            <p className="mx-auto mt-6 max-w-[420px] text-center text-[14px] leading-snug text-[var(--text-secondary)]">
              El tarot en LUMA es una herramienta de reflexión: no predice el futuro ni sustituye a un profesional.
            </p>
          </div>
        </section>
      </main>

      <FooterLegal
        appName="LUMA"
        logo={<img src="/luma-icon-sm.webp" alt="" aria-hidden="true" width={18} height={24} className="h-6 w-auto" />}
        soporteEmail="soporte@tuluma.app"
        enlaces={[
          { label: 'Privacidad', href: '/privacidad' },
          { label: 'Términos', href: '/terminos' },
          { label: 'Cookies', href: '/cookies' },
          { label: 'Reembolsos', href: '/reembolsos' },
          { label: 'Aviso sobre la IA', href: '/aviso-ia' },
        ]}
      />
    </div>
  );
}
