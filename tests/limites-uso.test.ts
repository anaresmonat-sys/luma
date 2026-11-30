import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { USOS_POR_DIA } from '../lib/limites-uso';

describe('límites de uso explicados', () => {
  const terminos = fs.readFileSync(path.resolve(__dirname, '..', 'app', 'terminos', 'page.tsx'), 'utf8');

  it('los Términos dicen los mismos números que aplica la app', () => {
    expect(terminos).toContain(`${USOS_POR_DIA.tarot} tiradas de tarot`);
    expect(terminos).toContain(`${USOS_POR_DIA.coach} mensajes con el coach`);
    expect(terminos).toContain(`${USOS_POR_DIA.descifrar} conversaciones descifradas`);
    expect(terminos).toContain(`${USOS_POR_DIA.diario} reflexiones del diario`);
  });

  it('la sección tiene el ancla que enlaza la pantalla de planes', () => {
    expect(terminos).toContain('id="limites"');
  });
});
