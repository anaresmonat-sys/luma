// Segunda comprobación de las lecturas: LUMA no sabe si le escribe una mujer o un hombre, y la instrucción sola no basta (el
// 19-dic una lectura dijo «dispuesta»). Si aparece una palabra así, se pide la lectura una vez más. Si salta de más (p. ej.
// «esa persona parece dispuesta»), solo cuesta un segundo intento.

// Estas casi siempre describen a alguien.
const SIEMPRE = /(?<![\p{L}])(dispuest[oa]|preparad[oa]|cansad[oa]|abrumad[oa]|bienvenid[oa]|sola)(?![\p{L}])/iu;
// Estas solo cuentan si van detrás de un verbo que habla de quien pregunta («estás segura», sí; «una puerta abierta», no).
const TRAS_VERBO =
  /(?<![\p{L}])(estás|estés|estar|estarás|te sientes|sentirte|te ves|verte|quedarte|quédate|mantente|eres|andas|vas)(\s+[\p{L}]+){0,2}\s+(segur|tranquil|abiert|list|confundid|atrapad|enfocad|centrad|conectad)[oa](?![\p{L}])/iu;
const MISMO = /(?<![\p{L}])(tú|ti|contigo)\s+mism[oa](?![\p{L}])/iu;

export function hablaConGenero(texto: string): boolean {
  return SIEMPRE.test(texto) || TRAS_VERBO.test(texto) || MISMO.test(texto);
}

export const CORRECCION_DE_GENERO =
  '\n\nCORRECCIÓN: tu intento anterior usó una palabra en femenino o masculino para quien pregunta. Escribe la respuesta de nuevo sin ninguna.';
