import { describe, expect, it } from 'vitest';
import { cartaDelDia, drawCards, MAZO_TAROT } from '@/lib/tarotDeck';

const N = 78_000; // unas 1000 salidas por carta

describe('reparto de cartas', () => {
  const veces = new Map<string, number>(MAZO_TAROT.map((c) => [c.id, 0]));
  let invertidas = 0;
  for (let i = 0; i < N; i++) {
    const [c] = drawCards(1);
    veces.set(c.carta.id, veces.get(c.carta.id)! + 1);
    if (c.invertida) invertidas++;
  }

  it('ninguna carta sale mucho más ni mucho menos que las demás', () => {
    for (const n of veces.values()) {
      expect(n).toBeGreaterThan(850);
      expect(n).toBeLessThan(1150);
    }
  });

  it('más o menos 1 de cada 5 sale invertida', () => {
    expect(invertidas / N).toBeGreaterThan(0.19);
    expect(invertidas / N).toBeLessThan(0.21);
  });

  it('la carta del día también', () => {
    let inv = 0;
    for (let i = 0; i < 3650; i++) if (cartaDelDia(new Date(2027, 0, 1 + i)).invertida) inv++;
    expect(inv / 3650).toBeGreaterThan(0.15);
    expect(inv / 3650).toBeLessThan(0.25);
  });

  it('no repite cartas dentro de una tirada', () => {
    expect(new Set(drawCards(6).map((c) => c.carta.id)).size).toBe(6);
  });
});
