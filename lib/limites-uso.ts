// Usos por persona y por día de cada función con IA. Los aplica lib/limite-persona.ts y los muestran los planes y los
// Términos: si cambian aquí, hay que revisar el texto de app/terminos/page.tsx (hay una prueba que lo comprueba).
export const USOS_POR_DIA: Record<string, number> = {
  tarot: 3,
  coach: 30,
  descifrar: 8,
  diario: 10,
};
