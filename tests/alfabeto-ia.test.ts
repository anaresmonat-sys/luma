import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import type Anthropic from '@anthropic-ai/sdk';
import { crearMensajeLimpio, tieneAlfabetoAjeno } from '../lib/alfabeto-ia';
import { etiquetaDeCarta, MAZO_TAROT } from '../lib/tarotDeck';

const mensaje = (text: string) =>
  ({ content: [{ type: 'text', text }], usage: { input_tokens: 10, output_tokens: 5 } }) as unknown as Anthropic.Message;
const clienteCon = (...textos: string[]) => {
  const create = vi.fn();
  for (const t of textos) create.mockResolvedValueOnce(mensaje(t));
  return { create, client: { messages: { create } } as unknown as Anthropic };
};
const params = { model: 'm', max_tokens: 10, messages: [{ role: 'user' as const, content: 'As de Espadas' }] };

describe('letras de otro alfabeto en las respuestas de la IA', () => {
  it('detecta el caso visto y respeta el español con tildes, signos y emojis', () => {
    expect(tieneAlfabetoAjeno('Hoy el Как de Espadas', 'As de Espadas')).toBe(true);
    expect(tieneAlfabetoAjeno('¿Qué señal? — 1.ª vez, pingüino ✨', 'hola')).toBe(false);
    expect(tieneAlfabetoAjeno('Escribiste «привет»', 'me dijo привет')).toBe(false);
  });

  it('pide la respuesta otra vez y suma el consumo de los dos intentos', async () => {
    const { create, client } = clienteCon('El Как de Espadas', 'El As de Espadas');
    const r = await crearMensajeLimpio(client, params);
    expect(create).toHaveBeenCalledTimes(2);
    expect(r.content[0]).toMatchObject({ text: 'El As de Espadas' });
    expect(r.usage.input_tokens).toBe(20);
    expect(r.usage.output_tokens).toBe(10);
  });

  it('con una respuesta limpia llama una sola vez', async () => {
    const { create, client } = clienteCon('El As de Espadas');
    await crearMensajeLimpio(client, params);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('las seis rutas con IA usan la protección', () => {
    for (const ruta of ['coach', 'compatibilidad', 'descifrar', 'diario', 'numerologia', 'tarot']) {
      const codigo = fs.readFileSync(path.resolve(__dirname, '..', 'app', 'api', ruta, 'route.ts'), 'utf8');
      expect(codigo).toContain('crearMensajeLimpio(client, {');
      expect(codigo).not.toContain('client.messages.create');
    }
  });
});

describe('etiqueta bajo la carta', () => {
  it('no repite «AS» ni el número cuando el nombre ya lo dice', () => {
    expect(etiquetaDeCarta('As', 'As de Espadas')).toBe('As de Espadas');
    expect(etiquetaDeCarta('5', '5 de Copas')).toBe('5 de Copas');
  });

  it('conserva el número romano de los arcanos mayores', () => {
    expect(etiquetaDeCarta('I', 'El Mago')).toBe('I · El Mago');
  });

  it('ninguna carta del mazo queda repetida', () => {
    for (const c of MAZO_TAROT) {
      expect(etiquetaDeCarta(c.numero, c.nombre).toLowerCase()).not.toContain(`${c.numero.toLowerCase()} · ${c.numero.toLowerCase()} `);
    }
  });
});
