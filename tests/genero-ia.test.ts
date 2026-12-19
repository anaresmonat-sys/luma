import { describe, expect, it, vi } from 'vitest';
import type Anthropic from '@anthropic-ai/sdk';
import { crearMensajeLimpio } from '../lib/alfabeto-ia';
import { CORRECCION_DE_GENERO, hablaConGenero } from '../lib/genero-ia';

const mensaje = (text: string) =>
  ({ content: [{ type: 'text', text }], usage: { input_tokens: 10, output_tokens: 5 } }) as unknown as Anthropic.Message;

describe('lecturas sin género', () => {
  it('detecta el caso visto y otros parecidos', () => {
    for (const t of ['si estás dispuesta a mirarlo', 'no te quedes sola', 'contigo misma', 'puede que te sientas cansado', 'hasta estar muy segura'])
      expect(hablaConGenero(t), t).toBe(true);
  });

  it('no salta con frases neutras', () => {
    for (const t of ['hay una puerta abierta', 'solo necesitas mirar', 'con ganas de escuchar', 'la misma historia', 'una calma tranquila', 'es seguro que algo cambia'])
      expect(hablaConGenero(t), t).toBe(false);
  });

  it('pide la lectura otra vez con la corrección y se queda con la limpia', async () => {
    const create = vi.fn().mockResolvedValueOnce(mensaje('si estás dispuesta')).mockResolvedValueOnce(mensaje('con ganas de mirar'));
    const client = { messages: { create } } as unknown as Anthropic;
    const r = await crearMensajeLimpio(
      client,
      { model: 'm', max_tokens: 10, system: 'base', messages: [{ role: 'user', content: 'La Torre' }] },
      { falla: hablaConGenero, correccion: CORRECCION_DE_GENERO },
    );
    expect(create).toHaveBeenCalledTimes(2);
    expect(create.mock.calls[1][0].system).toBe(`base${CORRECCION_DE_GENERO}`);
    expect(r.content[0]).toMatchObject({ text: 'con ganas de mirar' });
    expect(r.usage.output_tokens).toBe(10);
  });
});
