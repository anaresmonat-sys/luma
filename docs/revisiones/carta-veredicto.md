# VEREDICTO revisor-visual — carta
Fecha: 2026-12-19 00:00
Screenshot: docs/revisiones/carta-375.png
Usabilidad: 26/40
Craft: 14/20
Copy (si vende): 8/20
Fidelidad (si hubo referencia): N-A
Veredicto: NO LISTA
Top defectos: 1) la carta elegida se pierde al tocar el botón principal; 2) la carta revelada queda cortada tras el desplazamiento automático; 3) el texto no habla del dolor del avatar ni prueba que la lectura no es genérica; 4) «Descifrar una conversación» lleva a la página de ventas y no a la función; 5) carta con texto en inglés, palabras clave rotas y sin respuesta visible al tocar en móvil lento

## Detalle

USABILIDAD: h1:2 h2:2 h3:3 h4:2 h5:3 h6:2 h7:3 h8:3 h9:3 h10:3
CRAFT: jerarquía:3 profundidad:3 identidad:3 movimiento:3 encaje:2
COPY: idea:2 especificidad:1 emoción:1 oferta:2 acción:2

El botón principal cumple las 4 condiciones (contraste, respuesta al toque, nunca deshabilitado, 52px y ancho completo). La paleta y las fuentes visibles coinciden con FICHA-ARTE.

## Defectos, ordenados por efecto en la venta

1. [Resultado, botón «Leer mi carta para mi caso»] La carta se pierde. `components/carta/ElegirCarta.tsx` va a `/onboarding?ayuda=tarot` sin la carta; `flujo.ts` la manda a `/app/tarot?ritual=1`, que pide elegir 3 cartas nuevas de 6 (`drawCards(6)`). Lo prometido («mi carta», «LUMA te la lee») no ocurre.
   Arreglo: pasar número de carta e invertida por el recorrido (validados, como los signos) y abrir directo la pregunta y la lectura de esa carta.
2. [Momento de la revelación, los 3 tamaños] El desplazamiento `block: 'center'` corta la carta: a 360×640 se ve menos de la mitad y en computadora, cerca de la mitad.
   Arreglo: desplazar al inicio de la fila de cartas y reducir su alto tras elegir, para que carta, nombre y botón quepan en 640px.
3. [Título, subtítulo y resultado] No aparece ninguna escena de FICHA-AVATAR (el teléfono, el mensaje que no llega, no saber qué responder); el único guiño está al final. No hay ejemplo ni prueba contra «respuestas prefabricadas». Las palabras de la carta pueden ser de dinero («inseguridad financiera»), ajenas a su situación.
   Arreglo: subtítulo con su escena y «sin juicio»; frase de cada carta orientada a relaciones; un ejemplo de lectura rotulado como ejemplo.
4. [Caja inferior] «Descifrar una conversación» apunta a `href="/"`: promete la función y entrega otra página de ventas. El enlace «o ve directo» también compite con la única acción.
   Arreglo: `href="/onboarding?ayuda=analizar"`; dejar el enlace directo con menos peso o quitarlo.
5. [Carta revelada y primer toque] La carta muestra «ACE of PENTACLES» (al revés si sale invertida, sin explicar qué significa); «casi meta» se lee como error. La imagen se pide recién al tocar, las cartas no responden al presionar y, antes de que cargue el JavaScript, tocarlas no hace nada (verificado en código, no probado en teléfono).
   Arreglo: tapar o recortar el rótulo en inglés, una línea que explique «invertida», corregir «casi meta», precargar las imágenes, `whileTap` en las cartas y conservar el toque anterior a la carga (o que sea un enlace).

Menor: «Tu carta de hoy» junto a «Barajar y elegir otra» le quita valor a la carta.

## Qué se necesita para el mínimo (36/40, 16/20 craft, 16/20 copy sin ejes en 2 o menos)

- Craft (+2): el arreglo 2 sube encaje; respuesta al toque y entrada escalonada de las cartas suben movimiento.
- Copy (+8): los cinco ejes deben llegar a 3 como mínimo y uno a 4. Hace falta: una sola idea con el mecanismo nombrado; prueba (ejemplo de lectura); la escena del avatar; decir qué recibe, qué pasa después (confirmar edad, pregunta) y que lo gratis es una lectura; una sola acción.
- Usabilidad (+10): los arreglos 1, 2, 4 y 5 llevan aproximadamente a 30-32. Para 36 hace falta una segunda ronda de pulido que deje al menos seis criterios en 4.
- Comprobar además: si el navegador ya gastó la lectura gratis, el recorrido termina en la pantalla de planes aunque /carta diga «Gratis».
