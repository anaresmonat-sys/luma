'use client';

// Esta página es una puerta de entrada propia: si la visita no trae ningún código de origen (?f=) ni uno recordado, se anota
// como «carta». Así el panel separa a quienes entran por aquí. Va ANTES de MedirVista para que su etiqueta ya esté puesta.

import { useEffect } from 'react';

export function MarcarEntrada({ etiqueta }: { etiqueta: string }) {
  useEffect(() => {
    try {
      const traeCodigo = new URLSearchParams(window.location.search).get('f');
      if (!traeCodigo && !window.localStorage.getItem('luma_fuente')) {
        window.localStorage.setItem('luma_fuente', etiqueta);
      }
    } catch {
      // sin almacenamiento: la visita se anota como directa.
    }
  }, [etiqueta]);
  return null;
}
