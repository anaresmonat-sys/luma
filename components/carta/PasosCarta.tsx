'use client';

// Los tres pasos de «Cómo funciona» de tuluma.app/carta. Vive aparte porque los íconos son componentes y no se pueden
// pasar desde una página de servidor a un componente de navegador.

import { Hand, MessageCircle, Sparkles } from 'lucide-react';
import { IconChip } from '@/components/landing/ui';

const PASOS = [
  { Icono: Hand, titulo: 'Eliges tu carta', texto: 'Una de tres, la que te llame.' },
  { Icono: MessageCircle, titulo: 'Le preguntas lo que quieras', texto: 'O dejas que hable sola. Tu pregunta no se guarda.' },
  { Icono: Sparkles, titulo: 'LUMA lee esa misma carta', texto: 'Conectada con tu caso, no un texto genérico.' },
];

export function PasosCarta() {
  return (
    <ol className="mt-6 flex flex-col gap-5">
      {PASOS.map(({ Icono, titulo, texto }) => (
        <li key={titulo} className="flex items-start gap-4">
          <IconChip icon={Icono} />
          <div>
            <p className="text-[16px] font-semibold">{titulo}</p>
            <p className="mt-0.5 text-[15px] leading-snug text-[var(--text-secondary)]">{texto}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
