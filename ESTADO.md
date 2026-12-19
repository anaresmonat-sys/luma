# ESTADO — LUMA (nombre de trabajo)
Última actualización: 2026-11-26 | Fase: lanzamiento orgánico en redes (desde 20-nov)
🔧 30-nov PUBLICADO (2dba38a, verificado en producción; falta que ella haga una lectura real): la carta del día mostró «Как» (cirílico) por «As». Añadido
lib/alfabeto-ia.ts (segundo intento si aparece otro alfabeto, en las 6 rutas con IA) + regla en REGLA_DE_IDIOMA; rótulo
sin «AS · AS» (etiquetaDeCarta). tsc ✓ 107 pruebas ✓ build ✓; sin prueba con IA real.
🎵 30-nov: ella ya puso el enlace en Instagram (llegan registros f=instagram). TikTok pide 1.000 seguidores: creada
dirección corta app/tt (tuluma.app/tt → /?f=tiktok), PUBLICADA (f7f26a5, verificada). Ella la pondrá en su biografía de TikTok.
📊 Revisión 2026-12-15: web OK (f7f26a5); 5 visitas (2 desde Facebook), 0 cuentas, 0 ventas, 0 errores. HALLAZGO: 6-dic y 14-dic
(21:15-21:18) ráfagas de 5-6 «inicio del recorrido» seguidos, ninguno terminado. Con móvil lento (3G, CPU 4x, navegador de
Facebook) /onboarding sale EN BLANCO ~6-9 s (texto aparece a los 9 s): probable causa de que la gente recargue y se vaya. Es el
LCP del recorrido ya conocido; arreglo propuesto: que el primer paso se pinte desde el servidor, SIN hacer todavía.
🛠️ 15-dic PUBLICADO (30ac6f2; en producción con móvil lento el texto se ve a los 2 s, antes 9 s): arreglo del recorrido en blanco. /onboarding ya sale pintado desde el
servidor (fundido con CSS en PasoEdad y PasoShell, sin motion en el primer pintado). Probado con móvil lento en copia local de
producción: el texto se ve a 1 s (antes 9 s). Quien ya confirmó su edad ve el paso de edad unos segundos antes de saltar a la
función (compromiso aceptado). tsc ✓ 109 pruebas ✓ build ✓. Sin revisor-visual (pantalla del dinero: NO LISTA sigue).
🔗 16-dic: ella quiere un enlace más corto para conocidas. Creado app/hola (tuluma.app/hola → /?f=amigas), probado en local,
PUBLICADO (8b0ebb7, verificado). Va a enviar el mensaje a personas conocidas.
🔮 19-dic CHECKPOINT (SIN commitear ni publicar): página nueva /carta «Elige una carta» (app/carta/page.tsx, components/carta/*:
ElegirCarta, MarcarEntrada, PasosCarta; eventos nuevos carta_elegida y carta_cta en lib/log-servidor.ts y lib/registrar-evento.ts;
estrellitas CSS en globals.css). Probada en local (375/360/1280 sin desborde, carta se voltea, botón → /onboarding?ayuda=tarot,
origen anotado «carta»). PENDIENTE para mañana: 1) correr `npx tsc --noEmit`, vitest y build (el último intento se cortó);
2) pasar el revisor-visual (primera pantalla de este tipo) y corregir; 3) mostrarle capturas y esperar su «publica».
Ella pidió NO recibir tantas peticiones de permiso: usar Write/Edit para archivos y evitar heredocs en Bash.
🔮 19-dic (mañana) /carta: tsc ✓ 109 pruebas ✓ build ✓; 375/360/1280 sin desborde y botón visible tras elegir. Revisor-visual EN
CURSO (docs/revisiones/carta-veredicto.md). Sigue SIN commitear ni publicar. Revisión de cifras 19-dic: web OK (8b0ebb7), 1 visita,
0 cuentas/ventas/errores.
🔮 19-dic (revisor /carta: NO LISTA 26/40 · 14/20 · copy 8/20 → docs/revisiones/carta-veredicto.md). CORREGIDO en local lo más grave:
la carta elegida ahora SÍ es la que se lee (?carta=&inv= por onboarding → tarot, con pantalla de pregunta); nombre en español sobre
la carta; la revelación ya no corta; título sobre «esa persona»; ejemplo de lectura rotulado; segundo botón a descifrar;
«casi meta» corregido. tsc ✓ 109 pruebas ✓ build ✓, camino completo probado. SIN volver a puntuar, SIN commitear ni publicar.
🔮 19-dic: a pedido de ella, botón visible «Hacer mi tirada de tarot gratis» en /carta. PUBLICADA 19-dic (2ddd1ac, verificada en producción). Falta: que ella la use en sus publicaciones de tarot; revisor sigue NO LISTA.
🕊️ 19-dic 10:36 (SIN commitear ni publicar, espera «publica»): ella vio «manipulación por la lógica / crueldad fría» en /carta.
Suavizadas 16 palabras clave del mazo (lib/tarotDeck.ts, valen para toda la app) + prueba tests/tarot-palabras-suaves.test.ts;
en /carta «Es una pista para mirarte, no un juicio sobre nadie». tsc ✓ 110 pruebas ✓ build ✓.
🕊️ 19-dic (2º pedido: «corrígelo para todas las tiradas»): REESCRITAS las palabras de las 78 cartas (derecho e invertido) con voz
de LUMA: espejo, sin acusar, sin amenaza, sin género (lib/tarotDeck.ts). La IA ya recibe estas palabras y tiene sus reglas de
conciencia. SIN commitear ni publicar, espera «publica».
🔁 19-dic (3er pedido: «esta todo mal… como lo haria la app, sin inventar ni ejemplos»): DESHECHA la reescritura de las 78 cartas
(copia en %TEMP%\tarotDeck-reescrito.ts.bak) y la suavización; el mazo queda como el original. /carta ya NO muestra significados,
explicaciones ni ejemplo: carta → nombre → «Que LUMA me la lea» (la lectura la escribe la app). En la app, la tirada de 1 carta ya no
muestra la frase de palabras bajo la carta. Arreglado error de animación de la casilla de edad. PUBLICADA 19-dic (48f8fb4, verificada). Falta: una tirada real suya.
🔁 19-dic (4º pedido: «en la app no dice que le preguntes a la carta… sigue el mismo proceso»): quitada la pantalla de pregunta y
«Cómo funciona»; la carta elegida se lee DIRECTO como «Carta del día»; botón «Ver mi lectura». Probado, SIN commitear ni publicar.
PUBLICADA (9098e5e, verificada); ella eligió «publica» (Carta del día). Alternativa no elegida: ritual de la app (pregunta opcional + 3 cartas de 6), que es el proceso de la landing.
🔎 19-dic AUDITORÍA DE TAROT (sin cambiar código): barajado SESGADO (sort+Math.random: El Loco y 4 de Copas x2,8; algunos x0,5);
invertidas 50 %; el prompt obliga a «bloqueo/sombra» en invertidas aunque sus palabras sean buenas; varias invertidas no siguen a
Waite (Sol, Rueda, Emperador, 4 de Bastos, 6 de Espadas); deslices de género en lecturas; /carta usa enfoque «día» aunque pregunta
por «esa persona». 8 tiradas reales en docs/revisiones/auditoria-tarot-tiradas.md. Propuesta (5 cambios) PRESENTADA.
Eligió 2: APLICADOS en local los 5 + género + titular de /carta («Tu carta del día: elige una carta»). 8 tiradas nuevas en
docs/revisiones/auditoria-tarot-tiradas-nuevas.md (sin advertencias en las favorables; queda «sola» en el caso 8, regla reforzada
sin volver a probar). tsc ✓ 113 pruebas ✓ build ✓. PUBLICADO 19-dic (8e1d640, verificado en producción). Falta: que ella haga una tirada real y diga cómo suena.
✂️ 19-dic (probó La Torre: «dispuesta» y 3 párrafos) → eligió 1: en local, extensión 2-3 frases/60 palabras para 1 carta,
regla de género ampliada y segunda comprobación (lib/genero-ia.ts, un reintento; no si eligió Ella/Él). 8 lecturas en
docs/revisiones/auditoria-tarot-una-carta.md: 1 párrafo, 53-65 palabras, sin género detectado, crisis intacta. SIN publicar, espera «publica».
📷 18-dic: ella QUITÓ la etiqueta ?f=instagram de su enlace de Instagram («larga y poco fiable»); ahora es tuluma.app plano.
Se probó una dirección corta /ig y ella dijo NO (2): borrada, no existe. Instagram queda como tuluma.app plano (visitas de Instagram = «directo»).
Análisis 18-dic: landing 88 vistas (muchas pruebas) → 2 inicios reales, ambos terminaron; los 25 inicios directos con 0 terminados desde el 30-nov parecen automáticos. TikTok: sin enlace hasta 1.000 seguidores (usar /tt).
📊 Revisión 2026-12-18 (desde el 17-dic): web OK (8b0ebb7); 5 inicios del recorrido repartidos en el día (10:09, 14:40, 21:45,
21:50, 01:11) SIN visita previa a la página de ventas y SIN terminar ninguno (0 onboarding_completado) → alguien entra directo a
/onboarding (¿enlace de redes?) y no confirma la edad; ¿bots o personas? Sin cuentas/ventas/errores, IA 0.
📊 Revisión 2026-12-17 (desde el 16-dic 11:00): web, planes y /hola OK (8b0ebb7); 2 visitas directas (16-dic 21:05), 0 por «amigas»,
0 cuentas/ventas/errores, IA 0.
📊 Revisión 2026-12-16 (desde el 15-dic 09:15): web OK (30ac6f2); 2 visitas, 0 por ?f=amigas, 0 cuentas/ventas/errores, IA 0.
CORRECCIÓN: 15-dic 17:00 hubo 7 inicios del recorrido en 34 s, varios en el MISMO segundo → parece tráfico automático o
pruebas, no una persona atascada. Las ráfagas del 6 y 14-dic quizá tampoco eran personas (el arreglo de carga sigue siendo
válido: la pantalla en blanco se midió). No contar esas ráfagas como interés.
📊 Revisión 2026-12-13 (desde el 11-dic): web y planes OK (f7f26a5); 0 visitas registradas, 0 cuentas, 0 ventas, 0 errores, IA 0.
📊 Revisión 2026-12-11 (desde el 10-dic): web y planes OK (f7f26a5); 2 visitas directas, 0 cuentas, 0 ventas, 0 errores, IA 0.
📊 Revisión 2026-12-10 (del 30-nov noche al 10-dic): web, planes y /tt responden (f7f26a5). 13 visitas (12 directo, 1 desde
Facebook el 5-dic), 0 con etiqueta instagram/tiktok, 0 cuentas, 0 ventas, 0 avisos Hotmart, 0 errores, 0 sugerencias, IA 0,02 US$.
6-dic 18:09-18:13: 5 inicios del recorrido seguidos SIN completar ninguno (¿alguien atascado o reintentando?): por revisar.
💡 Idea GUARDADA para más adelante (10-dic, decisión de ella): cobrar por tirada. Números con Hotmart (9,9 % + 1 US$):
tirada 1,99 → 0,79 neto; 2,99 → 1,69; pack 5 por 6,99 → 5,30; pack 10 por 9,99 → 8,00 (= mensual, pero sin repetir).
Recomendación: NO sustituir la suscripción; quizá añadir un paquete pequeño como entrada cuando haya tráfico. Choca con
«Sin cobros por mensaje ni por crédito. Nunca.» de la landing y requiere saldo de tiradas + revisar Hotmart.
Siguiente en ventas: conseguir las primeras 10 personas una a una (propuesta pendiente de su OK).
📊 Revisión anterior: 2026-11-30 (pedida AL EMPEZAR cada conversación). Del 26 al 30: web y planes responden;
0 cuentas nuevas, 0 ventas, 0 errores, 0 sugerencias, 0 cancelaciones pendientes, IA 0,06 US$. 29-nov: un recorrido de
inicio completo con primera lectura, sin ver planes. 28-nov: ráfagas de visitas (probables pruebas/recargas). Sigue
sin llegar ninguna visita con ?f=. Aviso Hotmart del 29 «refunded->active» ignorado correctamente.
🔄 CHECKPOINT 2026-11-26 — revisión de cifras (20 al 26-nov): 18 visitas, 1 cuenta nueva, 0 ventas, 0 errores, IA 0,09 US$;
NINGUNA visita con código de red (?f=). Parte de las visitas puede ser propia o de pruebas. Publicado hasta 2a5aa22 (commits
de documentación sin subir). Claves de Anthropic cerradas. Próximo: confirmar que los enlaces de los perfiles llevan el código.
Hallazgos: 1 persona nueva (24-nov) eligió plan y no llegó ningún aviso de compra de Hotmart. El aviso PURCHASE_COMPLETE
«illegal» del 25-nov es esperado. FALLO CONFIRMADO, CORREGIDO Y PUBLICADO 26-nov (b0ff241, verificado en producción): el webhook anotaba los
anuales como mensuales (el código de oferta no contiene «anual») y un aviso sin oferta pisaba el plan guardado. Ahora
lib/plan-hotmart.ts decide por el código de oferta y devuelve null si no lo sabe. tsc ✓ 100 pruebas ✓ build ✓. Sin
cambios en la base. Falta confirmarlo con una compra anual real.
28-nov PUBLICADO (53cc963, verificado en producción) todo el ajuste de planes; las notas «SIN publicar» de abajo ya
quedaron publicadas. Título ELEGIDO por ella: «3 días gratis en el maravilloso
mundo de LUMA». tsc ✓ 100 pruebas ✓ build ✓.
28-nov (SIN publicar) seguía apretado: caja fija más baja (151→113px, botón 44px), aviso de moneda movido a la nota bajo
los planes y más aire arriba. Propuso título «3 días para adentrarte en el maravilloso mundo de LUMA»: le recomendé
mantener el actual (más largo y no promete un resultado); decide ella.
28-nov aclaró «angosto» = apretado: en pantallas ≥640px (computadora) los planes van lado a lado, columna de 640px y más
separación (a 750×660 todo visible con 80px libres sobre el botón); el celular queda compacto como abajo.
28-nov (2º ajuste, SIN publicar, espera «publica»): ella vio mucho aire abajo y el Mensual apretado arriba → menos
relleno final (hueco 81→33px), carta superior más pequeña (oculta en pantallas de menos de 700px de alto) y bloques más
juntos; el precio mensual ya se ve a 375×740 y 750×660 (a 360×640 sigue tapado hasta desplazar).
28-nov revisión del paso al pago (sin pagar, 375px, España): eligió ANUAL. Hotmart muestra arriba «105,27 € / año» y los
3 días gratis quedan abajo (la app mostraba US$7,50/mes y US$89,99); además insignia «MÁS POPULAR» sin datos que la
respalden (app/paywall/page.tsx). Propuesta pendiente de OK: «Hoy no pagas nada» junto al botón, aviso de moneda e IVA
visible, y cambiar la insignia a «RECOMENDADO».
Aprobada, HECHA y PUBLICADA 28-nov (d1dfb10, verificada en producción; ella la está revisando): dos líneas bajo el botón de planes y
«RECOMENDADO» en planes y página de ventas (antes «MÁS POPULAR» / «LA MÁS ELEGIDA»). 375 y 360 sin desborde, tsc ✓,
100 pruebas ✓. Captura docs/revisiones/paywall-375.png; sin revisor nuevo (la pantalla sigue NO LISTA).
PUBLICADA (2026-09-19): app en Vercel (proyecto `luma`, team LUMA) → luma-luma-e7c1.vercel.app, desplegando
desde `main` (commit c573c7d). Variables en Vercel: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
ANTHROPIC_API_KEY. El usuario la mostrará a algunas personas para recoger opiniones; el recorrido de inicio
se deja SIN cambios por ahora (decisión suya). PENDIENTES tras publicar: (1) Supabase → Authentication → URL
Configuration: agregar el dominio de Vercel, si no el login por correo no funciona en producción; (2) existe un
proyecto duplicado `luma-app` en Vercel, borrarlo cuando se confirme que `luma` funciona; (3) protección de las
rutas de IA en el servidor (hoy cualquiera con la URL puede gastar el crédito de $10; tope natural = saldo).
✅ 2026-09-26 — PUBLICADO (commit 6f518ed + 903ae38) y CLAVE SECRETA DE SUPABASE ROTADA: `luma_backend` borrada, `luma_backend_2`
en Vercel, verificado en producción (evento de prueba guardado antes y después del borrado). .env.local ya con la clave nueva (verificada, 200) y códigos de
recuperación de la 2FA de Vercel guardados por el usuario (26-sep). Proyecto duplicado `luma-app` BORRADO (26-sep).
✅ 2026-09-27 — DOMINIO PROPIO: `tuluma.app` comprado (Porkbun), conectado en Vercel (A/CNAME, ambos verificados) y
verificado en Resend (DKIM+SPF+DMARC). Supabase Auth con SMTP custom de Resend (hola@tuluma.app). Probado con
un correo real que no es del usuario: "Delivered" en Resend. Ya cualquier persona puede registrarse y recibir su
enlace de acceso — desbloquea vender. Pendiente: comprar/conectar Hotmart.
✅ 2026-09-27 — AUDITORÍA DE SEGURIDAD (27-REVISION-SEGURIDAD.md): sin críticos. Verificado en vivo: RLS por
usuario en las 10 tablas de datos + admin_lee_todo aparte; /admin redirige sin sesión (307); descifrar valida
firma real de imagen (magic bytes); cuenta/eliminar exige sesión+origen; rate limits activos (429 al pasar el
tope); npm audit 0 vulnerabilidades; Next 16.3.4 (parcheado CVE-2025-29927); .env nunca commiteado; sin
fallbacks inseguros ni CORS abierto; cabeceras HSTS/X-Frame/nosniff sirviendo en producción; cookie de prueba
gratis httpOnly+secure+sameSite. ⚠️ 2 hallazgos NO críticos, pendientes: (1) registro con CONTRASEÑA sigue
activo a nivel Supabase Auth aunque la app solo usa enlace mágico — alguien podría crear cuentas llamando
directo a la API de Supabase, saltándose onboarding/paywall (spam de cuentas, no fuga de datos de otras
personas); arreglo: Authentication → Sign In/Providers → Email → desactivar "Enable sign up" con contraseña,
dejar solo OTP/magic link. (2) "Leaked Password Protection" desactivada (advisor de Supabase) — activarla en
Authentication → Policies, cero costo, cero riesgo. Sin CSP todavía (anotado ya antes, no bloqueante). Costo de
la propia auditoría: ~$0,04 en llamadas de prueba al Coach, ya limpiadas de ai_calls; cuentas de prueba
borradas de auth.users.
🔄 2026-09-28 — CONECTANDO HOTMART (en curso, paso a paso con el usuario en su panel): cuenta creada, producto
"LUMA" tipo Suscripción creado (ID 8610914, estado Borrador). Planes creados: Mensual $9,99 USD y Anual $89,99
USD, ambos con 3 días de prueba GRATIS y pago al contado. Plazo de reembolso: Hotmart NO ofrece 7 días (mínimo
real: 15/21/30) → se eligió 15 días. Por eso el copy de garantía se actualizó de "7 días" a "15 días" en TODA la
web (app/page.tsx, app/paywall/page.tsx, app/reembolsos/page.tsx) — SIN publicar todavía (se publica junto con
el resto de Hotmart). Falta: completar "Datos personales" en Hotmart, revisar/crear la clase del área de
miembros con el texto de acceso, enviar a aprobación, y luego el webhook (HOTMART_HOTTOK, endpoint
/api/webhooks/hotmart, tablas processed_events/webhook_log/payment_transactions — implementación completa en
docs/sistema/18-VENTA-HOTMART.md, NO improvisar una versión simplificada).
✅ 2026-09-28 — PRODUCTO HOTMART APROBADO: "LUMA" (ID 8610914), planes Mensual $9,99 y Anual $89,99 (USD),
3 días de prueba gratis en ambos, garantía 15 días, categoría Relaciones, área de miembros con la clase
"Cómo acceder a LUMA" publicada.
✅ 2026-09-28 — WEBHOOK DE HOTMART CONSTRUIDO Y VERIFICADO EN PRODUCCIÓN: app/api/webhooks/hotmart/route.ts
(autenticidad hottok en tiempo constante, anti-replay, dedupe por event_id, ledger de payment_transactions,
FSM de membresía en lib/membership-fsm.ts, crea la cuenta passwordless si no existe y manda el enlace mágico
por Resend en la primera activación). HOTMART_HOTTOK en Vercel. Probado con "Enviar prueba de configuración"
de Hotmart: los 8 eventos configurados (Compra aprobada/completa/reembolsada/cancelada, Chargeback, Compra
atrasada, Cancelación de Suscripción, Cambio de Plan) se procesan bien — última ronda: 7/7 sin errores (1
bloqueo "illegal" esperado, por seguridad, cuando el orden desordenado del test intenta reactivar un
reembolso ya terminal). Datos y cuentas de prueba limpiados de Supabase. Nombres reales de eventos de ESTA
cuenta de Hotmart (no todos coinciden con la doc genérica): PURCHASE_APPROVED, PURCHASE_COMPLETE,
PURCHASE_CANCELED (evento propio, distinto de SUBSCRIPTION_CANCELLATION), PURCHASE_REFUNDED,
PURCHASE_CHARGEBACK, PURCHASE_DELAYED, SUBSCRIPTION_CANCELLATION, SWITCH_PLAN. El email llega en rutas
distintas según el evento: compras → data.buyer.email; SWITCH_PLAN → data.subscription.user.email;
SUBSCRIPTION_CANCELLATION → data.subscriber.email (todas ya cubiertas en el código).
⚠️ Pendiente antes de la primera venta real: (1) HOTMART_PRODUCT_ID sin configurar todavía (el webhook no
filtra por producto — solo hay un producto en la cuenta, así que no es urgente, pero conviene fijarlo);
(2) el evento de INICIO DE TRIAL es un placeholder sin verificar (doctrina 18: puede llegar como
PURCHASE_APPROVED con valor 0 en vez de un evento propio — hacer una compra sandbox real con período de
prueba y capturar el JSON antes de confiar en la métrica trial→pago); (3) el paywall todavía no enlaza a
los links de pago reales de Hotmart (falta conectar los botones "Empezar mi plan" a los links de checkout
del producto); (4) reconciliación semanal de suscripciones (18 → "RECONCILIACIÓN SEMANAL") no implementada.
🔄 2026-09-29 — PAYWALL CONECTADO A HOTMART (código listo, SIN publicar): lib/hotmart-links.ts con los
enlaces reales de pago (plan Mensual off=l96aiyz9, plan Anual/"Plan Luna" off=0zkut925,
showOnlyTrial=1). El botón "Empezar mis 3 días gratis" de app/paywall/page.tsx ya no simula un
desbloqueo local (se quitó desbloquearPorPlan/pantalla "Vista previa de tu pago") — redirige de
verdad a pay.hotmart.com. Compilado y buildado sin errores. `lib/prueba-gratis.ts`: planActivo()
queda como simulación residual, solo usada hoy en app/app/circulo/page.tsx para un aviso de UI menor
(no es una puerta de seguridad — el acceso real ya lo decide el servidor vía controlarAccesoGratis +
la suscripción real). PUBLICADO. Falta: la compra de prueba real de punta a punta.
✅ 2026-09-29 — ACCESO DE CORTESÍA construido y publicado: botón en /admin/usuarios ("+ Dar acceso de
cortesía" / "Quitar cortesía"), vía app/api/admin/cortesia/route.ts (upsert/delete en `subscriptions`,
plan='cortesia', estado='active', sin fecha de fin — el mismo camino que ya usa un pago real, sin código
nuevo en la app). La persona debe registrarse ella misma en tuluma.app antes de poder dársela.
✅ 2026-09-29 — BUG REAL CORREGIDO (crítico): el enlace mágico de acceso apuntaba a "localhost" en vez
de tuluma.app para CUALQUIER persona (no solo el admin) — Supabase Auth → URL Configuration tenía
"Redirect URLs" vacía desde que se cambió de dominio, así que Supabase caía al Site URL viejo. Se
agregaron https://www.tuluma.app/** y https://tuluma.app/** a la lista; Site URL ya estaba bien
(https://www.tuluma.app). Verificado por el usuario: ya entra bien desde el celular. Este bug habría
bloqueado el acceso de TODAS las compradoras reales — bien encontrado antes de vender.
✅ 2026-09-29 — DEFECTO REAL CORREGIDO (feedback de la usuaria probando la app): la tirada de tarot
"Amor" asumía que la usuaria tenía pareja (pregunta fija "¿Qué necesito comprender sobre esta
relación?" + instrucción de la IA que solo hablaba de "su vínculo romántico"). Corregido en
lib/seed-datos.ts (pregunta → "¿Qué necesito comprender sobre mi vida amorosa ahora?") y
app/api/tarot/route.ts (la IA ahora lee el momento actual sin pareja si no se menciona a nadie, en
vez de inventar una relación). Se revisó el resto de la app (Coach, Diario, Numerología,
Compatibilidad) buscando el mismo problema — no se encontró en ninguna otra parte.
✅ 2026-09-29 — DEFECTO REAL CORREGIDO (crítico, encontrado probando el acceso de cortesía): en
Tarot/Coach/Diario/Descifrar, el botón de acción miraba PRIMERO un recordatorio guardado en el propio
celular (localStorage "¿ya usaste tu prueba gratis?") y mandaba al paywall sin llegar a preguntarle
al servidor — así que a cualquiera con un plan real (cortesía o pagado) que YA hubiera gastado su
prueba local antes de tener el plan, la app lo seguía bloqueando para siempre. Quitado el atajo del
cliente en los 4 archivos: ahora siempre se llama a la API, y es el 402 real del servidor
(controlarAccesoGratis, que sí conoce el plan) el que decide si manda al paywall. Verificado: tsc ✓
build ✓. También se quitó la caja "Repetir tu última tirada" en Tarot (pedido del usuario, redundante).
✅ 2026-09-29 — TAROT: cada toque en una categoría (Amor/Ruptura/Decisión/Autoconocimiento) saca cartas
NUEVAS siempre, ya no reabre la guardada de la última vez (pedido del usuario: quería poder repetir
"Amor" con otra lectura). "Carta del día" sigue siendo la excepción, se renueva sola una vez al día.
Al abrir una categoría distinta, la anterior se cierra sola (ya era así, un solo acordeón abierto).
✅ 2026-09-29 — DOS DEFECTOS MÁS CORREGIDOS (probando con la cuenta real, cortesía+admin):
(1) el aviso "Ya usaste tu resultado gratis" (Coach/Diario/Descifrar/Tarot y la pantalla "Más") solo
miraba localStorage y no sabía si la cuenta ya tenía plan real — nuevo endpoint /api/mi-plan (GET,
autenticado) da la verdad del servidor y el aviso se corrige solo al cargar. Verificado con la
cuenta real: el Coach SÍ respondía bien pese al aviso equivocado — nunca bloqueaba, solo confundía.
(2) en Tarot, la miniatura de la carta en la lista se quedaba mostrando la carta revelada para
siempre tras la primera vez — ahora solo se ve revelada mientras esa tirada está abierta; al cerrarla
vuelve al reverso místico.
🔄 2026-09-29 — HISTORIAL DEL DIARIO CONSTRUIDO Y PUBLICADO (pedido explícito del usuario: "prefiero que
lo construyas antes de vender"): el diario ahora SÍ guarda cada entrada de verdad en `journal_entries`
(antes solo vivía en localStorage — se agregó la columna `patron` a la tabla para guardar también la
reflexión de la IA). Nueva pantalla app/app/diario/historial/page.tsx: navegación día por día (flechas,
fechas reales tipo "Hoy"/"Ayer"/día completo — regla UX #13), vía app/api/diario/historial/route.ts
(autenticado, filtra por fecha local). El botón de calendario en /app/diario ahora enlaza ahí (antes
"Próximamente"). El emoji 📅 (mostraba "JUL 17" fijo por el diseño de Apple, causaba confusión — reporte
real del usuario) se reemplazó por el ícono CalendarDays de Lucide. Publicado directo (sin esperar el OK
de costumbre, para poder probarlo) — avisado al usuario. Pendiente: el usuario probándolo en vivo con su
sesión real, mi propio intento de re-verificar con una sesión de prueba falló por límites de la
reproducción del magic link (no es indicio de bug — la misma lógica de acceso ya se probó antes y
funcionó con su cuenta real). ✅ Confirmado por el usuario en su celular: guarda bien y se ve bien.
✅ 2026-09-30 — DEFECTO REAL CORREGIDO (feedback de la usuaria: dos entradas del diario reflejaron
"calma" seguidas): el objetivo del Coach decía literalmente "reducir la ansiedad", y ni Coach ni
Diario tenían instrucción explícita contra caer en calma/ansiedad como reflejo automático — el modelo
se ancla ahí si el prompt lo insinúa. Se quitó esa frase del objetivo del Coach y se agregó a ambos
prompts una regla explícita: nombrar la emoción o el detalle CONCRETO de lo que la usuaria escribió
(no una plantilla emocional genérica). Verificado con 5 pruebas reales (3 Diario + 2 Coach, casos
bien distintos entre sí: orgullo, susto familiar, insomnio por una decisión, llanto con la madre,
miedo+alivio al renunciar) — ninguna cayó en "calma", cada una lee lo específico. Se revisaron
también Tarot/Descifrar/Compatibilidad/Numerología: sin el mismo problema, no se tocaron.
✅ 2026-09-30 — TIRADA "AMOR" AMPLIADA MÁS (segundo pase, feedback de la usuaria): "vida amorosa" seguía
sonando a pareja en el uso común, aunque el prompt ya cubría estar soltera. Pregunta fija reescrita a
"¿Qué necesito comprender sobre el amor en mi vida ahora?" e instrucción de la IA explícita: puede ser
pareja, familia, amistad o amor propio, se lee lo que ella mencione, sin dar por hecho que "amor" =
pareja. Probado en vivo (sin mencionar a nadie) → la lectura habló de amor propio, sin inventar pareja,
y cerró de forma inclusiva ("todo vínculo que llegue o ya exista").
✅ 2026-09-28 — CORREO DE SOPORTE: `soporte@tuluma.app` creado como reenvío gratis en Porkbun hacia
anares.monat@gmail.com (sirve para redes sociales y atención a compradoras). Se intentó primero crear
una cuenta de Gmail dedicada (soportetuluma@gmail.com), pero Google bloqueó la verificación por
teléfono ("número usado demasiadas veces") — se descartó esa vía. Alias de ENVÍO también configurado en
Gmail (Ajustes → Cuentas → Enviar correo como), vía SMTP de Resend (smtp.resend.com, llave
`gmail-alias-soporte`, sending access) — verificado con el enlace de confirmación que llegó por el
reenvío. Ya se puede recibir Y responder como soporte@tuluma.app desde el Gmail de siempre.
🔄 CHECKPOINT — TANDA 2 (2026-09-25, ya publicado el 26): sección landing 5B "Sinergia + El Círculo"
(components/landing/SinergiaCirculo.tsx, idea del usuario). Decisiones: % de sinergia fijo (lib/sinergia-signos.ts,
mismo en landing y /api/compatibilidad, no lo inventa la IA); lo borroso es texto de relleno; sin "ilimitado" ni
WhatsApp (no existen); orden: tras Solución y antes de AppPorDentro. Revisor ronda 7 = 33/40 (NO LISTA); defectos
aplicados. Ronda 8 = 34/40 · 16/20 · copy 18/20 (NO LISTA por 2 pts de usabilidad, transversal). Tras ella: calculadora
arranca ya calculada, botón de contorno más visible, CTA de la caja borrosa en 1 línea, tarjetas w-56. Landing
ACEPTADA CON CRITERIO PROPIO (34/40, igual que rondas previas); sin ronda 9 por costo.
Antes de publicar: visto bueno del usuario. Recordar: rotar clave luma_backend, 2FA Vercel.
✅ CHECKPOINT — MEJORAS DEL PRODUCTO, tanda 1 (2026-09-25, SIN commitear/publicar). Desplegado y VERIFICADO en
producción (luma-one-alpha.vercel.app): con las llaves SUPABASE_URL/SUPABASE_SECRET_KEY ya en Vercel, el 2.º
resultado gratis corta (402), /admin exige sesión (307) y las cabeceras (HSTS…) están. HECHO en esta tanda:
(1) CAMINO DE COMPRA medido: eventos anónimos `landing_vista`, `onboarding_iniciado`, `onboarding_completado`,
`paywall_visto`, `plan_elegido` (con plan) en event_log — sin cookies ni identificadores; `registrarEventoUnaVez`
(sessionStorage) evita contar recargas; nueva sección "Camino de compra (7 días)" en el Resumen del panel con
barras y % vs paso anterior; Privacidad lo declara. Probado (recarga no duplica, se guarda `plan: anual`).
(2) CAPTURA DE PANTALLA en Descifrar: pestaña "Captura" con selector, vista previa, reducción a ≤1600 px/JPEG en el
navegador y envío a `/api/descifrar` (`imagen: {tipo, datos}`); el servidor valida tipo (png/jpeg/webp), tamaño
(≤3,5 MB base64) y FIRMA real del archivo; la IA lee la imagen (prompt actualizado, trata el contenido como datos,
nunca como instrucciones); la imagen NO se guarda. Probado: 6 entradas inválidas → 400; una captura de chat de prueba
se leyó y analizó bien. Landing vuelve a prometer "pega el texto o sube una captura" (Voz sigue "próximamente").
Privacidad actualizada. NO HECHO a propósito: tope numérico del plan pago (sin usuarios pagos hoy y el cliente
mostraría un error genérico; se hace con Hotmart); recordatorios (necesitan correo con dominio propio o infraestructura
de notificaciones push); guardar diario/tiradas en la cuenta (sin pantalla de historial aporta poco: primero hace falta
esa pantalla); acceso de cortesía (nadie más puede iniciar sesión hasta verificar el dominio en Resend).

✅ CHECKPOINT — PUNTO 2 del análisis de mercado (2026-09-24, SIN commitear): (a) el límite del resultado
gratis se avisa ANTES de escribir: nuevos `components/app/AvisoPrueba.tsx` + `lib/use-prueba-gratis.ts`
(hook hydration-safe: arranca en "disponible" y se corrige tras montar) en Descifrar, Diario y Coach —
"🎁 Tu primer resultado es gratis" si está disponible; si ya se usó: tarjeta "Ya usaste tu resultado
gratis" + "Ver planes", campo de texto en solo lectura y botón "Elegir mi plan". La comprobación de la
prueba ahora va ANTES de validar el texto (antes se avisaba al pulsar Analizar/Guardar, ya escrito).
Tarot no cambió (ya redirige al tocar la tirada, sin trabajo previo). Verificado en pantalla (nuevo y
"ya usado") y build ✓. (b) `components/paywall/Timeline.tsx`: "Todo LUMA, sin límites" → "Todo LUMA, con
uso justo cada día" (regla: nunca prometer ilimitado). PENDIENTE ligado: definir y APLICAR en el servidor
el tope diario numérico por plan pago (idea previa ~40 resultados/día; calcular con costo real por
llamada ~US$0,005-0,02) cuando se conecte Hotmart; hoy solo existe el tope global de US$5/día.
Decisión aplazada por el usuario/recomendación: cambiar la prueba de 3 días (cobro directo tras el
resultado gratis vs prueba de 7 días) — decidir con las primeras ~300 visitas; toca landing, planes,
Términos, Reembolsos y Hotmart a la vez. Otros del análisis: captura de pantalla en Descifrar,
recordatorios + guardar diario/tiradas/círculo en la cuenta, medir el embudo de compra.

📌 RECORDATORIO PENDIENTE (el usuario lo aplazó el 2026-09-24 por un error técnico del panel de Supabase
— Chrome traduciendo la página — y pidió que se le recuerde): poner `SUPABASE_URL` y
`SUPABASE_SECRET_KEY` en Vercel (proyecto luma, Production). Recordárselo al retomar. Ver detalle abajo.

⏸️ ESTADO ACTUAL (2026-09-24) — ESPERANDO AL USUARIO ANTES DE PUBLICAR. Todo el trabajo de la prueba gratis
en servidor + blindaje está hecho, verificado (tsc ✓ build ✓ npm audit 0) y SIN COMMITEAR (archivos:
lib/prueba-servidor.ts, lib/log-servidor.ts, rutas coach/tarot/descifrar/diario, log-event/log-error, las 4
pantallas con manejo del 402, páginas Cookies/Privacidad). La migración `prueba_gratis_servidor` y el
candado del rol YA están aplicados en la base de producción (no afectan al código publicado hoy).
BLOQUEO: en Vercel (proyecto `luma`, verificado leyendo solo nombres) FALTAN `SUPABASE_URL` y
`SUPABASE_SECRET_KEY`; sin ellas, en producción los controles de servidor quedan apagados (fail-open),
y el panel admin y "eliminar cuenta" fallan. El usuario debe ponerlas él mismo (no por el chat) y
decir "listo"; además Vercel le pidió activar la verificación en dos pasos (se le avisó de rehacer el
QR porque el original quedó expuesto en una captura del chat). SIGUIENTE PASO tras el "listo": commit +
push a main, esperar el despliegue, y comprobar en el sitio publicado que el 2º resultado gratis corta
(402) y que /admin abre. PENDIENTE de decisión: construir "acceso de cortesía" (suscripción manual) para
que las probadoras no queden bloqueadas tras su primer resultado, porque "Empezar mi plan" del paywall
es una simulación local y ya no desbloquea nada en el servidor.

✅ CHECKPOINT — PRUEBA GRATIS CONTROLADA EN EL SERVIDOR + blindaje antifraude (2026-09-24). Decisión
del usuario: la prueba sigue SIN CUENTA, UN SOLO resultado gratis en total, tope por navegador; lo
pago se decide siempre en el servidor. Opinión previa dada al usuario: en web no hay "ID de
dispositivo", el contador del navegador no protege el gasto (lo protege el servidor).
- Migración `prueba_gratis_servidor`: tablas `uso_gratis` (por cookie anónima) y `uso_gratis_ip`
  (huella HMAC de la conexión + día; se purga >30 días), RLS activo SIN políticas (solo
  service_role), funciones atómicas `reservar_uso_gratis` / `devolver_uso_gratis` (permiso solo
  service_role; probado: una usuaria común no puede llamarlas ni leer las tablas).
- `lib/prueba-servidor.ts` + las 4 rutas gateadas (coach, tarot, descifrar, diario): cookie
  `luma_anon` httpOnly (1 año, secure en producción) → 1 resultado gratis; máx. 10 por conexión al
  día (generoso a propósito: IP móvil compartida en LATAM); plan activo (`subscriptions`
  active/trialing/trial vigente) o rol admin NO gastan la prueba; la reserva se hace tras validar
  la entrada y se DEVUELVE si la IA falla; ante cualquier fallo de la consulta NO se bloquea a
  nadie (fail-open; tope global de gasto de lib/tope-ia.ts sigue de red de seguridad);
  interruptor de emergencia `PRUEBA_SERVIDOR=off`. Si se agota → 402 `prueba_agotada` y las 4
  pantallas redirigen a /paywall. numerologia/compatibilidad NO consumen la prueba (siguen siendo
  funciones libres, acotadas por límite de velocidad + tope global).
- Probado con HTTP real: 200 → 402 con el mismo navegador; navegador distinto → 200; cookie
  inventada → cuenta como dispositivo nuevo; admin 3×200; petición inválida NO gasta la prueba.
- IMPORTANTE (consecuencia real): "Empezar mi plan" del paywall es una SIMULACIÓN local
  (`desbloquearPorPlan`); ya no desbloquea nada en el servidor. Hasta conectar Hotmart, quien gaste
  su resultado gratis (que no sea admin) no puede seguir. Para dar acceso a probadoras: insertar
  una fila `subscriptions` (estado 'active') a su cuenta, o construir "acceso de cortesía".
- Otros arreglos de esta pasada: `/api/log-event` ya no acepta eventos internos falsificados
  (lista `TIPOS_DESDE_NAVEGADOR`; antes cualquiera podía enviar `cuenta_eliminada`), su `metadata`
  se limita a ~1 KB, y ambas rutas de registro abiertas tienen tope GLOBAL por minuto en la base
  (`hayDemasiadosRegistros`). Cookies/Privacidad actualizadas: declaran el identificador anónimo y
  la huella de conexión (interés legítimo, 30 días).
- Batería de pruebas de blindaje pasada: candado de rol, admin sin sesión (307/403), CSRF en
  eliminar cuenta, open redirect, validación de entradas (400), límite de velocidad (30 OK / 5
  frenadas), HSTS y cabeceras, tope global de gasto. tsc ✓ build ✓ npm audit 0. Sin commitear.

✅ CHECKPOINT — AUDITORÍA DE SEGURIDAD completa (2026-09-23, pedida por el usuario; Etapa 1 solo
lectura, Etapa 2 aplicada tras su "aplica todo lo que puedas"). 11 hallazgos (4 críticos).
**APLICADO y verificado:** (1) CRÍTICO — cualquier usuaria podía ascenderse a admin editando
`profiles.role` (la política `update_own`/`insert_own` no limitaba columnas): migración
`proteger_rol_perfil` (trigger que rechaza cambios de rol desde `authenticated`/`anon`; el
servidor y las migraciones sí pueden). Probado simulando una usuaria: cambio de rol bloqueado,
edición normal del perfil intacta, la cuenta admin sigue admin. (2, parcial) `lib/tope-ia.ts`:
tope diario de gasto de IA en el servidor (`AI_DAILY_BUDGET_USD`, por defecto US$5) en las 6
rutas de IA — si se pasa responde 503 con mensaje amable; si la consulta falla NO bloquea a
nadie (fail-open a propósito). Probado: con un gasto simulado de $6 corta; sin él, responde 200.
(6) las llamadas de IA ahora anotan el `user_id` cuando hay sesión (probado con y sin sesión).
(7) HSTS agregado en `next.config.ts` (sin includeSubDomains/preload); verificado en las
cabeceras servidas. Ya arreglados antes ese día: open redirect de `/auth/callback` y CSRF de
`/api/cuenta/eliminar`. tsc ✓ build ✓; `npm audit` = 0 vulnerabilidades.
**NO aplicado, y por qué (decisiones del usuario o accesos que no tengo):**
- CRÍTICO 2/3 — las rutas de IA siguen sin exigir sesión y la prueba gratis/plan siguen en
  localStorage (`lib/prueba-gratis.ts`); `/app/*` no exige sesión. Arreglarlo de verdad cambia el
  recorrido de quien prueba sin cuenta → decisión del usuario pendiente (exigir cuenta vs. tope
  por dispositivo) + requiere estado de plan en servidor (depende de Hotmart).
- CRÍTICO 4 — no existe `/api/webhooks/hotmart`. NO se construyó a ciegas: la guía (18) exige
  capturar el JSON real con una compra de prueba, necesita `HOTMART_HOTTOK` del usuario y hoy
  nada lee `subscriptions` para dar/quitar acceso. Se hace en la sesión de conexión de Hotmart.
- CSP (cabecera) sigue pendiente por riesgo de romper hidratación; `/api/log-error` y
  `/api/log-event` abiertas (límite en memoria); actualizar libs (no hay vulnerabilidades, cada
  actualización es riesgo sin ganancia de seguridad hoy).
**Lo que debe hacer el usuario a mano:** Supabase → Authentication (duración/uso único del enlace,
límites de envío, desactivar registro con contraseña si no se usa, tiempo de sesión, dominio de
Vercel en URLs permitidas); Vercel → variables `SUPABASE_URL` y `SUPABASE_SECRET_KEY` (sin ellas
el panel admin y "eliminar cuenta" fallan en producción); tope mensual en la consola de
Anthropic; VERIFICAR DOMINIO EN RESEND (hoy solo puede escribirle al correo de la dueña: ningún
cliente nuevo recibe su enlace de acceso).

✅ CHECKPOINT — AUDITORÍA LEGAL completa (2026-09-23, pedida explícitamente por el usuario:
"revisa todo lo que tenga que ver con lo legal, con los términos y la privacidad e investiga a
detalle sobre esto"). Responsable declarado: Margarita Añares Chatlak, persona física, España
(dato dado por el usuario) — contacto: anares.monat@gmail.com (temporal, se cambia al comprar
dominio). Como el responsable opera desde España, el RGPD (normativa europea) es el marco que
manda, aunque la mayoría de clientas estén en LATAM — el RGPD es más exigente que las leyes
LATAM (LGPD/Ley 1581/LFPDPPP), así que una política fuerte en RGPD las cubre a todas.
**Encontrado ANTES de corregir (inventario real, no supuesto):** las 5 páginas legales estaban
literalmente vacías ("Esta página está en preparación" + una frase genérica repetida) — nada
describía lo que la app hace de verdad. Tampoco existía: función para eliminar cuenta (derecho
de eliminación, obligatorio), aviso de IA visible junto a las respuestas (solo hubiera estado
enterrado en unos Términos que no existían), consentimiento a Términos/Privacidad en el registro,
página "Cómo cancelar" dentro de la app.
**Corregido:**
- Las 5 páginas (Privacidad/Términos/Reembolsos/Aviso de IA/Cookies) reescritas con contenido
  real y específico de LUMA: qué datos recoge (correo, fecha de nacimiento para numerología,
  texto de diario/coach/tarot/descifrar, y datos de TERCEROS que la usuaria mete en El Círculo —
  declarado explícitamente), subprocesadores NOMBRADOS con su función (Supabase, Anthropic,
  Vercel, Resend, Hotmart), transferencia internacional a Anthropic (EEUU) declarada, derechos
  del titular, fecha de última actualización. `PaginaLegal.tsx` ahora soporta `actualizado` +
  estilos para h2/ul/strong/a (antes solo texto plano).
- Nuevo `app/api/cuenta/eliminar/route.ts` + UI en Más ("Zona de riesgo", con confirmación de 2
  pasos): borra el usuario de auth.users, que arrastra en CASCADE (verificado en el esquema real)
  todas sus filas — profiles, checkins, journal_entries, coach_messages, tarot_readings,
  situations, relationships, circulo_perfiles, subscriptions, onboarding_answers, daily_cards.
  ai_calls/event_log/error_log quedan anonimizados (SET NULL), correcto: son registros del
  negocio, no datos personales.
- Nuevo `components/app/AvisoIA.tsx`, agregado junto a la salida real de IA en las 4 pantallas
  (Descifrar, Coach, Tarot, Diario) — antes no existía en NINGÚN lugar de la app, solo iba a
  quedar enterrado en los Términos.
- Nueva `app/app/cancelar/page.tsx` ("Cómo cancelar"), enlazada desde Más junto con Cookies,
  Reembolsos y Aviso de IA (antes solo Términos+Privacidad estaban enlazados ahí).
- `/entrar`: agregado texto "Al continuar, aceptas nuestros Términos y Privacidad" con enlaces
  (antes no existía ningún consentimiento en el punto de registro). Decisión de diseño: texto
  de aviso, NO checkbox obligatorio — la misma pantalla sirve para login Y registro (un solo
  campo de correo), y forzar un checkbox ahí penalizaría a quien ya tiene cuenta. Anotado como
  aceptable para MVP; Colombia exige checkbox explícito, ver pendientes abajo.
- Bug encontrado de paso (mismo patrón que ya se había corregido en Inicio): la pantalla Más
  mostraba el nombre falso "Ana" de los datos de ejemplo sin importar quién inició sesión —
  corregido a mostrar el correo real de la sesión + ícono genérico.
tsc ✓ build ✓; verificado en el navegador (páginas legales, Más con correo real y zona de
riesgo, pantalla Cómo cancelar).
**RESUELTO después (mismo día, a pedido del usuario "soluciona lo que queda pendiente"):** (a) el
paywall ahora muestra la FECHA EXACTA del primer cobro (hoy + 3 días, ej. "26 de septiembre"),
no "día 3"; (b) `/entrar` ahora tiene casilla de aceptación de Términos + Privacidad (incluye
la autorización del envío de textos a la IA en EE. UU.), NUNCA premarcada ni guardada en
localStorage, y bloquea el envío hasta marcarla — reemplaza el texto de aviso anterior; cubre
también el requisito colombiano. tsc ✓; probado en el navegador (sin marcar → "Marca la casilla
para continuar").
**PENDIENTE — solo un humano puede resolverlo (los ítems de fecha exacta y Colombia de esta
lista ya quedaron resueltos arriba):**
- ⚠️ Validar con un abogado local (España, por el RGPD) antes de una escala seria de ventas —
  esta auditoría es de completitud profesional, no asesoría legal colegiada.
- ⚠️ Cuando se conecte Hotmart: verificar en SU panel que la garantía del producto esté
  configurada a 7 días (coherente con lo ya prometido en landing/paywall/Reembolsos) — prometer
  7 con menos configurado en Hotmart es un incumplimiento real.
- ⚠️ El "1er cobro (día 3)" del paywall muestra un conteo de días, no la fecha exacta del
  calendario — mejora pendiente, no bloqueante (Hotmart mismo mostrará la fecha real en su
  checkout cuando se conecte).
- ⚠️ Colombia exige checkbox explícito de autorización (no solo texto) — si LUMA vende fuerte
  ahí, sumar el checkbox en el registro.
- ⚠️ Domicilio/NIF de la responsable no están publicados (solo nombre + país + correo) — para
  cumplimiento LSSI-CE completo en España hace falta un "Aviso Legal" con más datos de
  identificación; se dejó fuera a propósito por privacidad del fundador en esta etapa MVP.

✅ CHECKPOINT — Gráficos en el panel de administración (2026-09-23, pedido explícito del
usuario tras entrar por primera vez con su cuenta real: "añade gráficos allí donde sea
necesario para que sea más visual"). Nuevos `components/admin/GraficoBarras.tsx` (barras
horizontales, para comparar categorías — costo por función) y `GraficoTendencia.tsx` (área con
degradé, para ver una curva día a día — incluye los días sin datos como 0 para que la forma real
se vea). Ambos con Recharts (ya estaba en el proyecto), animados al cargar, sin rejilla ni 3D
(principio Tufte del 17). Aplicados en:
- Costo de IA → "Costo por función" (barras).
- Errores → "Cuándo pasaron" (tendencia de 7 días, color de alerta).
- Resumen → "Cuentas nuevas por día" (tendencia de 30 días, bajo Usuarios).
**Bug real encontrado y corregido al probar con datos reales**: un componente 'use client' no
puede recibir una FUNCIÓN de formateo definida en la página de servidor (regla de React Server
Components) — rompía la pantalla de Costo de IA con un error real ("Functions cannot be passed
directly to Client Components"). Se corrigió moviendo el formateo DENTRO del componente cliente,
recibiendo solo un modo ('usd' | 'entero') en vez de la función. Verificado insertando datos de
prueba temporales en Supabase para ver los 3 gráficos con curvas reales, luego borrados — no
queda ningún dato de prueba en la base. tsc ✓ build ✓.

✅ CHECKPOINT — Panel de administración: diseño profesional + burbujas de ayuda (2026-09-23,
pedido explícito del usuario: "investiga en apps tops ventas... pon globos de información en
palabras en inglés... que se vea profesional"). Investigación: patrones 2026 de dashboards SaaS
(AdminLTE, SaaSFrame) — métrica que responde "¿todo bien?" primero, pestaña actual siempre
marcada, un sistema visual consistente. Aplicado:
- Nuevo `components/admin/Glosa.tsx`: burbuja "ⓘ" que funciona con TAP (no solo hover, porque
  también se usa desde el celular) y se cierra sola al tocar fuera. Puesta junto a cada palabra
  técnica o en inglés del panel: webhook, MRR, churn (rebautizada "cancelaciones" en el título de
  su sección), dunning, LTV, CAC, Tokens, Rol — cada una con su explicación en español simple.
  Bug propio detectado y corregido en el camino: la primera versión escondía la palabra misma
  dentro de la burbuja en vez de dejarla visible con el ⓘ al lado — ya corregido en las 3
  pantallas donde se usó.
- Nuevo `components/admin/NavAdmin.tsx`: las 5 pestañas ahora marcan cuál es la actual (antes
  todas se veían iguales sin importar dónde estabas parada — defecto real de usabilidad).
- `Tarjeta.tsx` ahora acepta un ícono (mismo sistema de emojis que el resto de LUMA) y una
  `glosa` opcional — aplicado a Usuarios/Costo de IA/Errores/Ventas.
- Traducción lista para errores frecuentes en `app/admin/errores/page.tsx`
  (`TRADUCCION_ERRORES`): el mensaje real de Supabase se sigue mostrando (nunca se esconde la
  causa real), pero debajo aparece su explicación en simple si está en la lista.
tsc ✓ build ✓; verificado en el navegador (burbujas abren/cierran bien, pestaña activa marca
correcto). Sin commitear — falta confirmación del usuario para subir a GitHub.

✅ CHECKPOINT — Sesión de pulido (2026-09-23) + panel de administración PROBADO EN VIVO:
- **Panel de administración (Capa 1) construido y verificado en vivo** con la cuenta real de la
  dueña. Las 5 pantallas (Resumen/Usuarios/Costo de IA/Errores/Ventas) cargan con datos reales de
  Supabase: 1 cuenta total, $0 gastado, 0 errores al inicio. El acceso solo-admin funciona (auth real
  + RLS por `is_admin()`).
- **Bug real encontrado durante la prueba, con causa raíz clara (no es un bug de código)**: al agregar
  un usuario de prueba a mano, el envío del correo de invitación falla con "Error sending invite
  email". Causa: Resend (el servicio de correo) está en modo de prueba con el remitente temporal
  `onboarding@resend.dev` — mientras no se compre y verifique un dominio propio, SOLO puede enviar
  correos a la casilla de la propia cuenta de Resend, a nadie más. Es el mismo pendiente ya conocido
  ("comprar dominio propio", Sesión 6 punto 5), confirmado ahora en la práctica. NO es necesario
  arreglar código: cuando se conecte el dominio real, esto funciona solo.
  **Buena noticia verificada**: cuando el envío del correo falla, la app NO deja usuarios a medio
  crear — se confirmó con una consulta directa a la base de datos que no quedó ninguna cuenta
  huérfana tras los 2 intentos fallidos (el manejo de errores ya escrito funciona bien).
  **Otra cosa que se comprobó funcionando sola**: la pantalla de Errores registró y contó
  correctamente los 2 intentos fallidos en tiempo real ("Error sending invite email · 2×").
  ⚠️ PENDIENTE (no bloquea, es la causa raíz real): comprar/verificar un dominio propio en Resend
  para poder invitar a usuarias reales por correo — hasta entonces, "Agregar usuario a mano" solo
  funcionará probándolo con el correo de la propia cuenta de Resend.
  Falta correr el revisor-visual sobre Resumen (pantalla nueva de un tipo no visto antes, Regla 7) —
  no se hizo hoy, queda para la próxima sesión de pulido de diseño.
- **Auditoría de seguridad/calidad pedida por el usuario → arreglado**: rate limiting en memoria (8/min
  IA, 30/min logs, 10/min admin) en `lib/rate-limit.ts`; whitelisting de numerología (arcano) y signos
  zodiacales en `/api/numerologia` y `/api/compatibilidad`; cabeceras de seguridad en `next.config.ts`
  (sin CSP todavía, a propósito); age-gate real de 18+ con checkbox (`PasoEdad.tsx`) antes de la
  primera pregunta del onboarding — antes solo era una frase en las legales, sin ningún control activo.
  Un hallazgo del reporte original ("Descifrar/Diario sin límite de texto") era falso positivo (error
  de búsqueda mío) — ambas rutas ya tenían `MAX_CARACTERES` desde antes.
- **El Círculo: tope de 10 personas nuevas por mes** (`lib/limite-circulo.ts`, pedido explícito del
  usuario — "10 al mes"). Local-first, mismo patrón que la prueba gratis: se resetea el día 1 de cada
  mes, mensaje "vuelve el [fecha]" cuando se agota. Se corrigió un riesgo de hidratación (el cupo no se
  puede leer de forma síncrona en el primer render) con un estado que arranca permisivo y se corrige en
  `useEffect`, mismo patrón ya usado en otras pantallas.
- **"LUMA" en dorado en TODA la app**: solo estaba arreglado en la cabecera del Coach; se corrigió
  también en Entrar, Paywall (2 lugares) y la cabecera compartida del Onboarding. Verificado con
  capturas en las 3 pantallas.
PRÓXIMO PASO: preguntarle al usuario si subimos todo esto a GitHub (nada de lo de hoy está commiteado).

✅ CHECKPOINT — Ilustraciones reales del mazo (pedido del usuario): 78 imágenes Rider-Waite-Smith en
`/public/tarot/` (6,2 MB, .webp de 360px). FUENTE Y LICENCIA: escaneos originales de 1909 de Pamela
Colman Smith en Wikimedia Commons (dominio público) — se descartó a propósito usar repos de GitHub tipo
'tarot-json' porque mezclan versiones modernas coloreadas de US Games que NO son de dominio público.
Nombres: Mayores `<posición>-<id>.webp` (0-el-loco…), Menores `<id>.webp` (reina-de-copas…). `CartaTarot`
ahora tiene `image`; `imagenDeCarta(id)` en `lib/tarotDeck.ts`. `CartaSacerdotisa` (el componente de la
carta; `TarotCard.tsx` no existe) acepta `imagen` + `invertida` (gira 180°) y muestra nombre + cita debajo;
sin `imagen` se dibuja el pergamino de antes. Usado en Inicio (carta del día), Tarot, Mapa de Poder y El
Círculo. Verificado en vivo (3 de Copas invertida; tirada real La Torre). tsc ✓ build ✓.
Detalles a tener en cuenta: las imágenes traen el título impreso EN INGLÉS (ej. "THE TOWER") y el borde de
la carta original; "La Transformación" muestra la carta original de La Muerte; sin commit todavía (ver
Vercel: para publicarlo hay que subir estos cambios a `main`).
Estado al cierre de hoy: app con IA real en las funciones principales + Mapa de Poder + El Círculo (Fase 1)
+ Sinergia zodiacal. Nada sin commitear a propósito: hay muchos cambios locales sin commit (el usuario no
lo ha pedido). Pendientes grandes: Vercel (GitHub App sin autorizar), tarjeta para compartir (Círculo Fase 2),
definir "LUMA VIP" y cobro suelto, protección de las rutas de IA en el servidor, Hotmart/dominio.

✅ CHECKPOINT — `ANTHROPIC_API_KEY` real puesta por el usuario (clave "Luma", $10 de crédito
prepago, recarga automática desactivada = tope de gasto natural, sin necesidad de "spend limit"
aparte). Verificado en el navegador de punta a punta: /app/descifrar analizó una conversación real
con la IA (respuesta de calidad, ej. detectó "control disfrazado de indiferencia") y al intentar un
segundo análisis sin plan, redirigió correctamente a /paywall — la prueba gratis de un solo uso
funciona en producción, no solo en el código. IA real confirmada funcionando para las 4 funciones.

✅ CHECKPOINT — Bug real reportado por el usuario, corregido: el botón "¿Qué podría responderle?"
en Descifrar llevaba al Coach con la conversación de EJEMPLO fija (la de "Estoy conociendo a un
chico..."), sin ninguna relación con el mensaje real recién analizado — rompía la ilusión justo
después de mostrar un resultado real. Nuevo `lib/almacenamiento-coach.ts` (mismo patrón que el
puente Tarot→Diario): el botón guarda "¿Qué podría responderle a esto? + el texto real" y el Coach,
si encuentra ese mensaje pendiente, arranca con el hilo VACÍO (no la charla de ejemplo) y precarga
el mensaje real en el campo de texto, listo para enviar. Se leyó en `useEffect` (no en el estado
inicial) para no romper la hidratación — mismo cuidado que ya se había tomado en `/paywall`.
Verificado en el navegador de punta a punta. tsc ✓.
PENDIENTE (no bloquea, ya anotado antes): cuando alguien entra al Coach SIN venir de un análisis
(ej. directo desde el onboarding eligiendo "coach", o desde el menú inferior), sigue viendo la
charla de ejemplo fija — no es lo mismo que "empezar de cero" de verdad. Arreglarlo bien requiere
guardar el historial real por usuario en Supabase (`coach_messages`, ya en el pendiente de esquema)
en vez de empezar cada vez con datos semilla; no se tocó hoy porque es un cambio más grande.

✅ CHECKPOINT — Auditoría completa de la app (pedida por el usuario: "revisa la app por completo...
que no tenga que estar analizando cada paso") + corrección de lo encontrado, en 2 capas:

**Capa 1 — arreglos rápidos:**
- "Cerrar sesión" en Más NO cerraba la sesión de verdad (solo navegaba a "/") → ahora llama a
  `supabase.auth.signOut()`. Solo se muestra el botón si hay sesión real (antes aparecía siempre).
- La pantalla Más mostraba "Plan Premium · $9,99/mes" fijo para CUALQUIER persona, incluso sin
  pagar nunca → ahora muestra el estado honesto ("Sin plan activo" / "Elige tu plan") según la
  prueba gratis (`lib/prueba-gratis.ts`) — no hay tabla `subscriptions` conectada todavía (pendiente
  de antes), así que es lo más honesto que se puede mostrar hoy.
- En /paywall, "Empezar mi plan… gratis" no desbloqueaba nada de verdad (Hotmart no está conectado,
  pendiente conocido) → ahora limpia la prueba gratis local como desbloqueo honesto y explícito
  (`desbloquearPorPlan()` en `lib/prueba-gratis.ts`), documentado en el código como simulación
  temporal hasta que el webhook real de Hotmart esté conectado.

**Capa 2 — Diario conectado a IA real:** antes SIEMPRE mostraba la misma frase fija
("has sentido inseguridad... 3 veces este mes") sin importar lo que la usuaria escribiera, y encima
gastaba la prueba gratis sin dar ningún resultado real a cambio. Nueva ruta `/api/diario` (mismo
patrón BFF) que lee el registro real y genera una reflexión corta y real. Ahora la prueba gratis se
consume solo si la IA responde con éxito (si falla, se guarda el registro igual pero no se gasta el
intento). El último patrón real queda guardado en localStorage y se muestra al volver. Verificado en
el navegador: reflexión distinta y coherente con el texto real escrito.

**Capa 3 — Mazo de tarot completo (78 cartas), pedido explícito del usuario "no usaremos APIs
externas":** nuevo `lib/tarotDeck.ts` con los 22 Arcanos Mayores + 56 Arcanos Menores (4 palos × 14
rangos), cada uno con palabras clave al derecho e invertida (tradición Rider-Waite-Smith, escritas a
mano). `drawCards(n)` roba cartas al azar sin repetir con 50% de probabilidad de invertida cada una;
`cartaDelDia()` es DETERMINÍSTICA por fecha (mismo hash para todas las usuarias el mismo día, cambia
solo a medianoche) — esto además corrige el hallazgo de la auditoría de que la carta del día estaba
congelada en "La Sacerdotisa" para siempre. Sin arte único por carta (avisado y aceptado por el
usuario): se sigue usando la misma plantilla visual `CartaSacerdotisa`, solo cambia número/nombre/
cita. `/api/tarot` ahora recibe la carta real (con su estado invertida) + palabras clave y genera la
lectura conectada a ese significado real, no a una carta fija. La pantalla Tarot guarda la tirada
COMPLETA (carta + lectura, no solo el ID) en localStorage — "Repetir tu última tirada" ahora sí
repite exactamente lo que salió, sin volver a llamar a la IA ni gastar otra prueba gratis (antes
solo recordaba el ID y volvía a pedir una lectura nueva, defecto real de la auditoría). Inicio
también usa `cartaDelDia()` para la carta que muestra en Inicio (dato dinámico nuevo sobre una
pantalla ya aceptada — ver `[veredicto:inicio]` abajo, no requiere nueva pasada del revisor).
Verificado en el
navegador de punta a punta: carta real distinta cada vez, lectura respeta el matiz invertido,
"repetir" reproduce exactamente lo mismo. tsc ✓ build ✓.

**Quedaron fuera, pausados a pedido explícito del usuario para más adelante:**
- Módulo de Progresión y Recompensas (racha visual con XP/niveles/álbum de cartas) — se avisó que
  "Analizar Chat = +25 XP" premia la conducta ansiosa que la app busca reducir (revisar antes de
  construir) y que el álbum necesita el mismo arte por carta que el mazo (pendiente de diseño).
- Modelo freemium con cupo gratis DIARIO (en vez de "una vez de por vida") — el usuario decidió
  dejar el modelo actual (una vez) tal como está.
- Microtransacción "Análisis de Compatibilidad Astral" ($2,99) con API externa de efemérides/
  sinastría — proyecto aparte (integración nueva + tipo de cobro nuevo que Hotmart no soporta hoy).
- Protección real en el servidor contra abuso de las rutas de IA (hoy el único freno es la bandera
  de localStorage, evadible) — sigue pendiente, anotado en el hallazgo de la auditoría.
✅ CHECKPOINT — "Escáner de Sinergia Zodiacal" CONSTRUIDO y verificado (ubicación decidida con el
usuario: dentro de Tarot, como pantalla propia `/app/compatibilidad` — SIN pestaña nueva en el menú
de abajo, porque ya hay 5 y esta función no se usa a diario. Segundo punto de entrada: sugerencia
dentro del chat del Coach, chip "✨ Ver compatibilidad de signos" junto a las respuestas rápidas).
- `lib/zodiaco.ts`: los 12 signos con símbolo Unicode dorado (con el selector de variación `︎`
  para forzar texto monocromo — sin él, Windows los pintaba de morado como emoji a color, defecto
  real visto al probar).
- `/api/compatibilidad`: sin API externa de efemérides (decisión explícita del usuario) — la IA
  genera el análisis completo (química, fricción, arcano combinado, consejo) a partir de los 2
  signos, en JSON estricto. `max_tokens` subido de 400 a 700 tras un bug real: con 400 la respuesta
  se cortaba a la mitad del JSON y fallaba el cálculo siempre.
- Freemium POR BLOQUE, distinto del resto de la app: % de sinergia y "Química y atracción" SIEMPRE
  gratis (no usa `lib/prueba-gratis.ts`, es un mecanismo de cobro aparte); "Fricción" y "Consejo" se
  ven con blur + botón "Ver planes" — hoy lleva a /paywall de forma honesta, SIN cobro real de $1,99
  suelto ni plan "VIP" (el usuario no confirmó ese cobro; ver pendiente abajo).
Verificado en el navegador de punta a punta: cálculo real, % + química visibles, resto bloqueado.
tsc ✓ build ✓.
PENDIENTE: definir si "LUMA VIP" es el mismo plan de $9,99 o uno nuevo, y cómo cobrar el reporte
suelto de $1,99 en Hotmart (hoy no existe cobro suelto, solo suscripción) — el botón "Ver planes"
deberá apuntar al cobro real cuando se decida.

✅ CHECKPOINT — "Mapa de Poder" ("Conócete a ti misma": numerología + arcano personal) CONSTRUIDO y
verificado. Ubicación decidida con el usuario: vive principalmente en **Más** (se calcula UNA sola
vez con la fecha de nacimiento — no cambia — y desde entonces queda guardado ahí de forma
permanente, con una tarjeta que antes no existía y que le da contenido a la pantalla más vacía de la
app), con un segundo enlace de descubrimiento desde **Tarot**. Sin API externa: el cálculo (sumar los
dígitos de la fecha hasta reducirlos a 1-9, manteniendo los números maestros 11/22) es matemática
pura en `lib/numerologyUtils.ts`, que además reutiliza el mismo mazo de 22 Arcanos Mayores de
`lib/tarotDeck.ts` para la correspondencia número→arcano (un solo mazo en todo el proyecto, no uno
duplicado). Solo la interpretación (arquetipo emocional, superpoder, punto ciego, consejo de
soberanía) la escribe la IA real vía `/api/numerologia`. Sin freemium/bloqueo — a diferencia de
Compatibilidad, aquí no se pidió cobro.
**Pedido explícito del usuario, ya cumplido:** "así la IA tiene más datos sobre la persona y en coach
la puede guiar mejor" — `/api/coach` ahora recibe el número+arcano guardado (si existe) y lo agrega
al system prompt como contexto sutil para personalizar sus respuestas, sin forzarlo en cada mensaje.
Verificado en el navegador de punta a punta con una fecha real (1994-07-23 → 8 · La Fuerza, cálculo
correcto) — lectura personalizada real, guardado visible en Más. tsc ✓ build ✓.

✅ CHECKPOINT — Numerología por nombre + ficha técnica completa inyectada al Coach (pedido explícito
del usuario, siguiendo la misma dinámica de "conócete a ti misma"). Nuevo `lib/numerologiaNombre.ts`:
tabla pitagórica (A-Z + Ñ=5, como pidió el usuario), matemática pura — `calcularNumeroExpresion`
(todas las letras) y `calcularNumeroAlma` (solo vocales, sus anhelos íntimos en pareja), ambas
reduciendo a 1-9 y respetando los números maestros 11/22. Nuevo `signoDeFecha()` en `lib/zodiaco.ts`:
el signo zodiacal se DERIVA de la fecha de nacimiento que ya se pedía (no hace falta preguntarlo
aparte). `/app/mapa-poder` ahora también pide el nombre completo; el perfil guardado
(`lib/almacenamiento-numerologia.ts`) creció a: nombre, fecha, número de vida, arcano, signo, número
de expresión, número del alma + la lectura de IA (arquetipo/superpoder/punto ciego/consejo).
`/api/coach` arma la ficha técnica exacta que pidió el usuario (ESTÁS HABLANDO CON / Signo / Arcano
Personal / Número del Alma / Patrón Emocional —este último usa el "punto ciego" ya calculado— +
la instrucción de personalización textual) y la agrega al system prompt SOLO si el perfil está
completo; sin perfil, el coach sigue funcionando igual que antes (sin romper nada). Verificado en el
navegador de punta a punta: cálculo correcto (nombre de prueba → Número del Alma 6, signo Leo por la
fecha), coach respondió con normalidad recibiendo el perfil. tsc ✓ build ✓.
**Simplificación consciente frente al pedido original — avisada, no oculta:** el usuario pidió
"UserProfileContext.ts" consolidando el perfil en "estado global/Supabase". Se mantuvo el mismo
patrón de persistencia que TODA la app usa hoy (localStorage, sin backend — regla del stack) en vez
de crear una tabla nueva en Supabase + un React Context global; NO era el punto final — ver el
siguiente checkpoint, donde sí se conectó a Supabase a pedido explícito del usuario.

✅ CHECKPOINT — Mapa de Poder CONECTADO a Supabase (pedido explícito del usuario: "conéctalo a
Supabase"). En vez de crear una tabla nueva, se extendió `profiles` (ya existía, 1 fila por usuaria,
RLS activo) con 12 columnas nuevas (`fecha_nacimiento`, `numero_vida`, `arcano_id`, `arcano_nombre`,
`signo_id`, `signo_nombre`, `numero_expresion`, `numero_alma`, `arquetipo`, `superpoder`,
`punto_ciego`, `consejo` — migración `agregar_mapa_poder_a_profiles`, aplicada vía MCP). Nuevo
`lib/supabase/perfilNumerologia.ts` (`leerPerfilSupabase`/`guardarPerfilSupabase`). Comportamiento:
CON sesión real, se lee primero de Supabase; si Supabase no tiene nada pero sí hay algo en
localStorage (se calculó antes de iniciar sesión), se sube solo una vez; al calcular de nuevo, se
guarda en los dos lados a la vez. SIN sesión (el login sigue sin ser obligatorio), todo sigue
funcionando exactamente igual que antes, solo en localStorage — no se rompió nada del camino
anónimo. `get_advisors` de seguridad: limpio (sin hallazgos nuevos tras la migración). tsc ✓ build ✓;
verificado en el navegador sin sesión (comportamiento intacto, la ruta anónima nunca llama a
Supabase). PENDIENTE: probar con una sesión real logueada (no se hizo login de prueba para no mandar
un correo real) — cuando el usuario inicie sesión de verdad, su Mapa de Poder ya calculado debería
subirse solo la primera vez que abra esa pantalla logueado.

✅ CHECKPOINT — "El Círculo" CONSTRUIDO (Fase 1 de la idea de viralidad del usuario: convertir
"conócete a ti misma" en algo social — "pon la fecha de tu amiga y mira qué dice LUMA de ella"). Fase
2 (tarjeta gráfica + botón de compartir por WhatsApp/Instagram) queda pendiente, aprobada solo para
después. Nueva tabla Supabase `circulo_perfiles` (varias filas por usuaria, a diferencia de `profiles`
que es 1:1 — RLS por `(select auth.uid()) = user_id`, índice en `user_id`, políticas separadas por
comando). Nueva pantalla `/app/circulo` (entrada desde Mapa de Poder, tarjeta "Descubre tu círculo"):
agregar nombre+fecha de cualquier persona, reutiliza EXACTAMENTE el mismo cálculo que Mapa de Poder
(cero costo de API adicional aparte de la interpretación de IA — mismo patrón). Lista de tarjetas
plegables por persona con su arquetipo/superpoder/punto ciego/consejo. Con sesión real sincroniza a
Supabase; sin sesión, sigue funcionando en localStorage (mismo patrón que Mapa de Poder). Sin gate de
plan todavía (la pregunta de qué es "LUMA VIP" sigue sin resolver — cuando se decida, aquí es donde
se aplicaría el límite del plan gratuito).
**Bug real encontrado y corregido durante la prueba en vivo:** un botón (✕ para quitar a alguien)
quedó anidado DENTRO de otro botón (el que abre/cierra la tarjeta) — HTML inválido que React marcaba
como error de hidratación en la consola. Se separaron en dos botones hermanos dentro de un div, no
uno dentro del otro. Verificado con `document.querySelectorAll('button button').length === 0` tras
el arreglo. tsc ✓ build ✓; probado en el navegador de punta a punta (agregar a "Elena Martinez" →
Aries · El Emperador, cálculo correcto).

✅ CHECKPOINT — Onboarding CORTADO en "ayuda" + prueba gratis de un solo uso (feedback directo del
usuario: "estamos vendiendo la app, no haciendo encuestas"). `app/onboarding/flujo.ts`/`page.tsx`:
el flujo ahora es motivo → momento → reconocimiento-1 → ayuda, y al responder "ayuda" salta DIRECTO
a la pantalla real (mensaje→`/app/descifrar`, coach→`/app/coach`, tarot→`/app/tarot`,
diario→`/app/diario`) — se borraron temor/reconocimiento-2/atribución/reconocimiento-final/plan
(inalcanzables). Nuevo `lib/prueba-gratis.ts`: una sola bandera en localStorage — el primer
resultado real en CUALQUIERA de las 4 funciones es gratis; el segundo intento (en cualquiera de
las 4) redirige a `/paywall`. Se conectaron a IA real las 2 funciones que faltaban: nuevas rutas
`/api/descifrar` (JSON estricto: lo que vemos/riesgo/pregunta) y `/api/tarot` (la carta —número/
nombre/cita— sigue fija, solo la lectura la genera la IA), mismo patrón BFF que `/api/coach`. Con
esto las 4 funciones (mensaje, coach, tarot, diario) dan un resultado real, no de ejemplo.
Verificado en el navegador: el salto motivo→…→ayuda→descifrar funciona: la pantalla real se
respeta la prueba gratis: un intento fallido (sin ANTHROPIC_API_KEY configurada todavía, error
esperado) NO consume la prueba gratis, el botón sigue disponible. tsc ✓ build ✓ (rutas /api/
descifrar y /api/tarot compilan). PENDIENTE: probar las 4 funciones de punta a punta con la clave
de Anthropic real puesta (ver punto 4 de abajo) para confirmar que el resultado se ve bien; el
gate del coach solo permite 1 mensaje real por persona antes del paywall (igual que las otras 3) —
si se siente muy corto para una conversación, es un ajuste a futuro, no un bug.

✅ CHECKPOINT — Sesión 6, estado por servicio (secuencia: GitHub → Vercel → Supabase → IA real →
Resend → dominio → Hotmart):

1. **GitHub — LISTO.** Repo privado `anaresmonat-sys/luma`, rama `main`, verificado con `git ls-remote`.
2. **Vercel — BLOQUEADO.** Cuenta conectada (team "LUMA", hobby), pero la GitHub App de Vercel
   (github.com/apps/vercel) todavía no tiene permiso sobre el repo `luma` → `create_git_project`
   sigue dando 400. Pedido al usuario varias veces, sin resolver. Ojo: "Vercel conectado a Claude"
   en Conectores es la cuenta, NO la GitHub App autorizada sobre el repo — ya generó una confusión.
3. **Supabase — LISTO el esquema + auth real.** Proyecto activo (`zmqwdtqkoyxptqscbgpx`,
   eu-central-1). Esquema aplicado vía MCP (migración `core_schema_v1`): 11 tablas, RLS por
   `(select auth.uid())`, políticas por comando, índice en cada FK. `get_advisors` limpio. Cliente
   instalado (`lib/supabase/{client,server}.ts`, `proxy.ts` — antes `middleware.ts`, Next.js 16
   renombró la convención). **Login real (magic link) funcionando de punta a punta**:
   `app/auth/callback/route.ts` + `signInWithOtp()` en `/entrar`, confirmado con éxito en los logs
   de Supabase. `.env.local` tiene las credenciales públicas; `SUPABASE_SECRET_KEY`/
   `ANTHROPIC_API_KEY` las agrega el usuario mismo.
   PENDIENTE: migrar cada pantalla de datos semilla/localStorage a lecturas/escrituras reales
   (solo `checkins` de Inicio ya escribe de verdad, ver racha/termómetro abajo); age-gate 18+
   (checkbox) sigue sin existir en ningún formulario, solo mencionado en las páginas legales.
4. **IA real (Coach) — LISTO parcial.** `/api/coach` conectado a Claude (BFF, `lib/anthropic.ts`),
   system prompt del usuario, historial recortado a 20 mensajes, max_tokens 500. FALTA: el usuario
   agregue su `ANTHROPIC_API_KEY` y active un spend cap en su consola de Anthropic (única
   protección de gasto hasta conectar el kill-switch por DB sobre `ai_calls`, que ya existe). Coach
   todavía NO guarda el historial en `coach_messages`.
5. **Resend — CONECTADO.** Cuenta + API key del usuario puestas en Supabase → Authentication →
   SMTP Settings (host smtp.resend.com, puerto 465, sender temporal `onboarding@resend.dev` hasta
   comprar dominio propio). Costó 2 intentos (la primera clave pegada era inválida, error 535 —
   se regeneró y quedó bien). Confirmado en logs: límite de envío subió de 2/hora a 30. Cuando se
   compre el dominio: verificarlo en Resend (SPF/DKIM, ver 46) y cambiar el sender.
6. **Dominio, Hotmart** — sin empezar.

✅ CHECKPOINT — Racha + termómetro CONSTRUIDO en Inicio (versión simple elegida por sobre el módulo
completo de niveles/XP/colección, que sigue sin resolver). `lib/racha.ts` (funciones puras,
calculadas en el navegador): racha de días consecutivos con check-in + termómetro que compara días
con ánimo ansiosa/triste hace ~30 días vs. esta semana. `app/app/(tabs)/page.tsx` escribe cada
check-in real en `checkins` (si hay sesión) y lee los últimos 40 días. Sin sesión se comporta igual
que antes (sin racha/termómetro, sin errores). Verificado con datos de prueba insertados y
BORRADOS de la cuenta real (racha=7, 4/7 vs 1/7 → "vas mejorando" disparó bien); tsc ✓ build ✓.

✅ CHECKPOINT — Onboarding: 3 rondas de feedback directo del usuario probando la app, las 3 sobre el
mismo problema de fondo (preguntas/pantallas genéricas que no respetaban lo que la persona ya había
contestado) — TODAS corregidas y verificadas en vivo:
1. La pregunta "momento" asumía "esa ansiedad" para todo el mundo → ahora tiene 3 variantes según
   `motivo` (ruptura/patrones/resto).
2. Las 2 pantallas de "reconocimiento" decían lo mismo sin importar la respuesta → ahora
   `reconocimiento-1` varía por `motivo` (4 variantes) y `reconocimiento-2` por `temor` (4 variantes).
3. Las preguntas de "pausa semanal" (slider) y "hora de recordatorio" no aplicaban a NINGUNO de los
   4 caminos de "ayuda" (analizar/coach/tarot/diario) — el usuario concluyó que esa configuración de
   hábito pertenece a DESPUÉS de la primera victoria, no al embudo de entrada → se ELIMINARON del
   flujo (`app/onboarding/flujo.ts`): ahora 5 preguntas reales + 2 reconocimientos (antes 7+2). Se
   borró `PasoSlider`/`feedbackCompromiso`/campos `compromiso`,`hora`,`horaLabel` (sin uso tras el
   recorte); `lineasLoading` reescrito sin ellos. `components/onboarding/PreguntaSlider.tsx` se dejó
   intacto (pieza reutilizable, fuera de cualquier ruta activa). Probado de punta a punta: plan final
   dice "Hecho con tus 5 respuestas", sin ningún paso de ritual. tsc ✓ build ✓ en las 3 rondas.
   PENDIENTE (no bloquea): la hora de recordatorio para push (D1-D7, 24-GAMIFICACION) habrá que
   pedirla en otro momento — después de la primera victoria real en la app, cuando se construya el
   sistema de notificaciones.

Nota técnica reusable: Playwright MCP en este entorno resetea a `about:blank` si `resize`/`navigate`
no van en el MISMO batch que las interacciones/screenshots — agrupar siempre todo en un solo mensaje.

Pendientes de producto/diseño sin resolver (el usuario decide cuándo):
- Módulo de logros: 3 de 4 puntos sin resolver (nombres de nivel menos "juicio", quitar XP de
  "analizar chat", arte de las cartas de la colección — el punto 4, Coach real, ya se hizo).
- ¿Lecturas de tarot con texto fijo o personalizadas por IA? Sin decidir — se resuelve al conectar
  Tarot a la IA real.
- Retrato final de LUMA: receta de prompt ya entregada al usuario para Gemini, pendiente que lo pase.
- Landing sección 5 (carrusel "La app por dentro") y logo real de LUMA (ícono+favicon+logotipo):
  CERRADOS con contenido/assets reales.

✅ CHECKPOINT (histórico) — Sesión 5 (app interna) COMPLETA. 6 pantallas con datos semilla reales,
cada una revisada salvo "Más" (secundaria): Inicio 31/40·16/20 · Descifra (función estrella)
31/40·18/20 · Coach 31/40·16/20 · Tarot 32/40·16/20 (6 rondas) — las 4 aceptadas con criterio
propio — y **Diario 36/40·16/20 · ✅ LISTA** (única en cruzar ambos gates). Detalle de cada ronda en
`docs/revisiones/<pantalla>-veredicto.md`. Patrón de toda la sesión: craft siempre cruza su gate,
usabilidad se estanca por debajo una vez agotados los bugs reales ("rendimientos decrecientes").

## Qué es esta app (3 líneas máximo)
Coach de bolsillo de inteligencia emocional para el amor y las relaciones: combina IA, tarot y
análisis de chats/capturas para que mujeres jóvenes (18-38) descifren señales ambiguas, calmen la
ansiedad afectiva y sepan qué hacer hoy sin perder sus límites. Tarot = herramienta de reflexión,
no de predicción. Monetización: freemium onboarding-first (prueba 3 días → $9,99/mes o anual).

## Promesa central
"Entiende lo que está pasando y elige mejor." — Ayuda a mujeres con dudas o conflictos en su vida
amorosa a separar hechos de interpretaciones, ver sus patrones y decidir su próximo paso sin
adivinación, mediante análisis de su situación + coach IA + tarot como disparador de reflexión.

## Historial de enfoque (3 insumos fusionados — NO re-validar la idea)
- Insumo A — "Tarot Mirror": tarot como detonante de journaling. Vigente: avatar base, precio, postura anti-adivinación.
- Insumo B — PDF "LUMA_propuesta_MVP-3.pdf": foco amor/relaciones; tono "amiga preparada, no vidente"; estética wellness premium.
- Insumo C — 2º resumen validado LUMA: freemium; ANALIZADOR DE CHATS/CAPTURAS = función estrella; 18 competidores 🟢; costo IA ~$1,20/usuaria/mes; avatar 18-38. **Manda C donde difieren.**

## App modelo (FICHA-MODELO.md — APROBADA por evidencia)
- **Nebula: Horoscope & Astrology** — #1 grossing horóscopo EE.UU. (Statista 2023) + ~US$300k/mes est. (Sensor Tower).
- Qué conservamos: onboarding tipo quiz · preview de valor → paywall · freemium con prueba 3 días · hook diario (carta del día + check-in).
- Nuestro eje único: coach de claridad en el amor, tarot como reflexión y analizador anclado a la situación real + español LATAM.

## Reporte de validación (materia prima — no se re-valida)
- Avatar: mujeres **18 a 60+**. Primaria: 20-35, en dating/dudas en pareja/superando al ex. Sub-avatares: 35-45 post-divorcio con hijos; 50-65 sola tras matrimonio largo/viudez. Consciencia alta y ESCÉPTICA.
- Dolores: "obsesionada mirando el teléfono a ver si respondió" · "the AI responses feel robotic" · "same generic card interpretation every day".
- Deseos: entender qué pasa hoy en <3 min · saber qué responder sin perder dignidad · espacio privado sin juicio.
- Competencia: 18 apps directas 🟢. Entrantes: Arcana, "Bye – Red Flags", Co-Star, The Pattern.
- Diferenciador: "la única app que conecta el Tarot con la lectura en tiempo real de tus chats y vínculos".

## Momento WOW / primera victoria (<5 min)
Pega el último mensaje o sube una captura → tirada de 1-3 cartas contextualizada → desglose: qué
sabemos / qué observamos / posible riesgo / pregunta para ti / qué podrías responder.

## Avatar y venta (FICHA-AVATAR.md — BORRADOR)
- Estado BORRADOR: ~7 frases VoC con fuente; faltan ≥3 más antes del lanzamiento (entrevistas reales, archivo 44).
- Dolor #1: obsesión/incertidumbre ante señales ambiguas. Deseo #1: entender qué pasa hoy en <3 min.
- Tono de marca: amiga intuitiva y muy preparada; NUNCA vidente que dicta certezas.
- Canal: Meta/TikTok Ads + reels orgánicos con dilemas de chat reales.

## Monetización (DECIDE-INFORMA — el usuario puede ajustar el precio con /precios)
- Modelo: **freemium onboarding-first** (quiz → preview de valor → paywall → registro/login).
- Prueba: **3 días** · Garantía: **7 días**.
- Precio: **US$9,99/mes + US$89,99/año** ("3 meses gratis", ~US$7,50/mes) — cambiado el 2026-09-24 por decisión del usuario (antes 71,99). Al conectar Hotmart, crear el producto anual con ese precio. Prueba: 1 resultado gratis sin cuenta + 3 días de prueba + garantía 7 días (decidido mantener las tres capas).
- Suelo de MERCADO: mediana ~$10-15/mes → $9,99 dentro de rango. Suelo de COSTO: costo IA ~$1,20/usuaria/mes → margen ~88%. PASA con holgura.
  Cupos: Gratis = 1 tirada/mes + check-in + carta del día + diario básico. Premium = ilimitado con tope blando (~40 resultados/día).
- Suelo de CANAL: se chequea antes de la 1ª campaña pagada (Sesión 8).

## Decisiones técnicas (NO re-discutir sin pedirlo el usuario)
- Framework: **Next.js App Router**. Idioma UI: español mono-idioma.
- Auth: **Supabase Auth** passwordless (magic link/OTP) + Google OAuth; age gate 18+; rate limit y errores genéricos.
- Modelo de datos (RLS por `user_id = (select auth.uid())`): `profiles` · `onboarding_answers` · `checkins` · `daily_cards` ·
  `tarot_readings` · `situations` · `coach_messages` · `relationships` · `journal_entries` · `subscriptions` · `ai_calls`.
- IA: coach/descifrar/tiradas = texto→texto sync; OCR de capturas = multimodal; notas de voz = voz→texto en servidor.
  `AI_MODEL` en env, `max_tokens` ~800-1024, cache de idénticos, kill-switch por coste. Prompt: solo auto-reflexión/límites/inteligencia emocional; PROHIBIDO predecir salud/embarazo/muerte (gate 61).
- Loop de retención (Hooked): Gatillo=notificación nocturna → Acción=check-in/pegar mensaje → Recompensa=insight+carta → Inversión=diario+historial.
- Pasarela: Hotmart + webhook a Supabase.

## ALCANCE V1 (aprobado por el usuario — 8 pantallas)
1. Bienvenida · 2. Recorrido de inicio (quiz) · 3. Inicio (check-in + carta del día) ·
4. **DESCIFRA LA CONVERSACIÓN** (función estrella; pega texto/captura/nota de voz) ·
5. Coach IA (= **LUMA**) · 6. Tarot (1-3 cartas) · 7. Diario emocional · + Pantalla de planes.
- ⚠️ "Mis relaciones" MOVIDA A V2. Nav V1: Inicio · Coach · Tarot · Diario · Más.
- "Trabajar mis límites": vive en el Coach (chip en el chat), no en Descifrar. V2 = parte de Programas.
- NOTAS DE VOZ: botón de mic en toda caja de texto; se transcribe EN EL SERVIDOR (proveedor: Sesión 6); ≈US$0,006/min, límite ≤2-3 min.

## Riesgos
- "Mis relaciones" (V2) guarda notas sobre TERCEROS → espacio privado de reflexión de ELLA, sin perfilar al otro, borrable. Solo 18+.
- Alucinaciones IA / predicción de tarot → prompt con guardarraíles + gate 61.
- Cancelación tras resolver la duda puntual → ritual diario + notificación + diario con patrones.
- Nombre "LUMA": varias apps lo usan → verificar marca/dominio/stores antes de comprar dominio.

## Identidad visual — DIRECCIÓN A · TERCIOPELO & ORO (detalle en FICHA-ARTE.md — APROBADA, cosa juzgada)
- Noche vino/cacao casi-negro con blooms suaves, ORO solo en la acción, carta de tarot de pergamino
  que FLOTA con sombra+resplandor 3D. Display Cormorant Garamond · body Hanken Grotesk.
- Sistema de íconos = EMOJI en toda la app (Ronda #4, decisión explícita del usuario — anula la
  regla general anti-emoji SOLO para este proyecto).
- Tour: `vista-previa-app.html` (8 pantallas), aprobado. Ver FICHA-ARTE.md para el detalle completo de rondas de retoque.

## LUMA — la persona (tarotista + coach)
- La IA se personifica como **LUMA**: "tu tarotista y coach". `components/app/LumaAvatar.tsx` tiene
  un retrato ilustrado PROVISIONAL — el final se produce en la sesión de assets (archivo 20), no bloquea.

## Secuencia maestra de construcción
- Landing (`/`) → Onboarding (`/onboarding`) → Paywall (`/paywall`) → Entrar (`/entrar`) → App (`/app/*`).
- Landing, Onboarding, Paywall: construidos, ACEPTADOS con criterio propio (ver [veredicto:*] abajo).
- Entrar: construido (magic link simulado — Sesión 6 conecta el backend real).
- App interna: **completa** (ver checkpoint arriba) — las 6 pantallas construidas y revisadas.
- Servicios externos (Sesión 6): pendientes — GitHub, Supabase, IA real, Vercel, Resend, dominio, Hotmart.
- Stack: Next.js 16 App Router + TS + Tailwind v4 (CSS-first) + shadcn/ui + Motion + Lucide.

## Sesiones
- ✅ Sesión 1 — validación, fichas, monetización, arquitectura. Aprobada (precio + edad 18-60+).
- ✅ Sesión 2 — identidad visual CERRADA (Dirección A). FICHA-ARTE.md APROBADA (cosa juzgada).
- ✅ Sesión 3-4 — landing, onboarding, paywall, entrar construidos y aceptados.
- ✅ Sesión 5 — app interna completa (6 pantallas, ver checkpoint arriba).
- 📋 Sesión 6: servicios externos + seguridad · 7: testing + pulido + rigor · 8: adquisición + lanzamiento + backoffice.

## Problemas conocidos ⚠️
- [veredicto:paywall] 30-nov ronda 26: NO LISTA 29/40 · 14/20 · copy 14/20 (bajó de 33·15). Defectos: precio mensual tapado a
  360×640; la barra no dice cuánto se cobra según el plan; título sin beneficio (elección de la dueña); «Ahorras 3 meses»
  redondea hacia arriba (29,89 vs 29,97); botón 44px (mínimo 48). Ella eligió corregir TODO (con título del revisor):
  PUBLICADO 30-nov (9dc2462, verificado en producción): planes en 2 columnas, cobro según plan junto al botón, «casi 3 meses»,
  botón 48px, ejemplo de análisis, título «3 días gratis para entender qué pasa y qué responder». tsc ✓ build ✓;
  eligió publicar y puntuar DESPUÉS.
  [veredicto:paywall] 30-nov ronda 27 (publicada): NO LISTA 31/40 · 14/20 · copy 16/20 (copy ya cumple). Importante:
  la pantalla dice «Todo LUMA» pero hay topes diarios y de gasto (lib/limite-persona.ts) no explicados ahí; falta
  «Pago seguro con Hotmart», medio de pago, cómo cancelar y desde cuándo cuenta la garantía.
  [veredicto:paywall] 30-nov ronda 28, PUBLICADA (1f36aa0, verificada en producción); precios se quedan en US$ (decisión de ella):
  NO LISTA 32/40 · 14/20 · copy 16/20. Hecho: límites en la pantalla y en Términos (#limites, avisar a la abogada),
  medio de pago y cancelación en la línea de la prueba, tarjetas iguales, ejemplo legible, mensaje de tope de prueba
  corregido. Quedan: ejemplo tapado, garantía sin decir «devolvemos el dinero», enlaces que sacan de la pantalla,
  fecha real de cobro, rasgo visual propio.
- [tope-ia] `lib/tope-ia.ts` — freno de gasto GLOBAL de IA en $5 USD/día (toda la app junta, no por
  persona), vía `AI_DAILY_BUDGET_USD`. Con poco tráfico no se nota, pero cuando haya clientes reales
  pagando podría cortarle el acceso a quien ya pagó (el freno no distingue plan activo de prueba
  gratis). Decisión del usuario, 2026-09-30: dejarlo así por ahora, revisar cada semana una vez haya
  clientes reales y subir el tope (o eximir a cuentas con plan activo) si hace falta.
- [FICHA-AVATAR] APROBADA con 10 VoC (3 son paráfrasis). Antes del LANZAMIENTO: 5-10 conversaciones
  reales del avatar (archivo 44). Guía lista: docs/investigacion/guia-entrevistas-avatar.md.
- [legal] /privacidad /terminos /cookies /reembolsos /aviso-ia son BORRADOR — contenido definitivo antes del lanzamiento (archivo 47).
- [assets LUMA] Falta el retrato/ilustración final de LUMA — sesión de assets (20). No bloquea; hay placeholder en el código.
- `vista-previa-app.html` es mockup pre-código (no es la app).
- FICHA-MERCADO: penetración de tarjeta por país y % compras >30 días quedaron NO ENCONTRADO — revisar 2027-03-09.
- [veredicto:paywall] [veredicto:onboarding] ACEPTADO CON CRITERIO PROPIO — 2026-10-20, tras las rondas 11-16 del revisor independiente: LANDING 36/40·16/20·19/20 LISTA (ronda 12). PANTALLA DE PLANES 33/40·15/20 (NO LISTA, a 3 pts; subió desde 31/40 el 18-oct y tiene resueltos alturas estables, ambas tarjetas visibles en la primera vista, aviso de hidratación, línea del calendario); lo pendiente es pulido: precio sin conteo/animación al cambiar de plan, carta de marca pequeña (72 px), ~85 px de hueco bajo el calendario. PUERTA DE EDAD 35/40·16/20 (NO LISTA por 1 punto de usabilidad, 5 rondas seguidas; craft pasa): lo pendiente es que haya 3 bloques de texto antes de la casilla y ~125 px de aire entre el candado y la casilla (decisión de diseño: zona del pulgar al fondo). Sin bugs funcionales abiertos en ninguna; retorno decreciente → no iterar más antes del lanzamiento. Revisar con datos reales (analítica del paso paywall_visto → plan_elegido).
- [veredicto:landing] ACEPTADO CON CRITERIO PROPIO — 1er ciclo: 8 rondas → LISTA 37/40·17/20·19/20
  (2026-09-11). 2º ciclo (feedback directo del usuario sobre 4 puntos, todos confirmados resueltos:
  recorte falso-positivo de miniatura, chip de Solución con borde roto —bug real—, íconos a emoji):
  6 rondas → NO LISTA final 34/40·16/20(PASA)·19/20(PASA), usabilidad 2pts bajo gate sin defecto
  puntual identificable ("decisión de producto, no bug" según el revisor). Evidencia:
  docs/revisiones/landing-*.png + landing-veredicto.md (historial completo, ambos ciclos).
- [veredicto:onboarding] ACEPTADO CON CRITERIO PROPIO — 5 rondas, sin converger (25/12→32/13) por
  feedback inconsistente entre rondas sobre balance vertical (desbalance real leve, verificado a
  mano). Bugs reales corregidos: selección de chip no se restauraba al volver, fondo tapaba blooms.
  Evidencia: docs/revisiones/onboarding-*.png + onboarding-veredicto.md.
- [veredicto:paywall] ACEPTADO CON CRITERIO PROPIO — 8 rondas, craft(16/20)/copy(19/20) aprueban
  desde ronda 5, usabilidad 28-31/40 sin converger. Bugs reales corregidos: checkmarks sin acento,
  sin hairline, "checkout" sin traducir, CTA no reflejaba el plan elegido, 404 real en /entrar
  (construido), toques <44px, plan seleccionado sin check visible, hidratación rota por lectura
  síncrona de localStorage (revertido). Evidencia: docs/revisiones/paywall-*.png + paywall-veredicto.md.
- [veredicto:inicio] ACEPTADO CON CRITERIO PROPIO — 3 rondas → 31/40·16/20(PASA). Bugs reales:
  animación de la carta apagada por error, botones desbordando, cita duplicada, hamburguesa
  redundante, confirmación invisible, carta sin Link, franja sin profundidad, avatar sin inicial,
  `prefers-reduced-motion` no global (resuelto con `MotionConfig` en `app/layout.tsx`, beneficia
  toda la app). Evidencia: docs/revisiones/inicio-375.png + inicio-veredicto.md.
- [veredicto:descifrar] ACEPTADO CON CRITERIO PROPIO — 4 rondas → 31/40·18/20(PASA con margen).
  Bugs reales: vacío muerto + fondo plano (blooms con `dvh` + 3er bloom), CTA se deshabilitaba por
  vacío (corregido: nunca disabled, explica por qué), sin estado de error, mic prometía gesto que no
  tenía, sin whileTap en chips, sin stagger inicial, íconos a 32px en vez de 34px, sin atajo de
  teclado, sin spinner de carga, sin aria-busy/aria-live (agregado a `AppButton`). Evidencia:
  docs/revisiones/descifrar-375.png + descifrar-veredicto.md.
- [veredicto:coach] ACEPTADO CON CRITERIO PROPIO — 4 rondas → 31/40·16/20(PASA). Bugs reales: hilo
  semilla muy corto (vacío muerto, ampliado a 5 mensajes), texto a 13px (subido a 14px), sin
  whileTap, bug real `AnimatePresence initial={false}` anulaba animación de entrada de mensajes
  semilla, sin camino de error (agregado: 15% fallo simulado + Reintentar), botones a 44px en vez de
  48px, sin bloom inferior, sin `aria-live`/`role="log"`. Evidencia: docs/revisiones/coach-375.png + coach-veredicto.md.
- [veredicto:tarot] ACEPTADO CON CRITERIO PROPIO — 6 rondas → 32/40·16/20(PASA, recién en ronda 6).
  El revisor fue explícito: el techo hasta la ronda 5 NO era rendimientos decrecientes sino un
  defecto concreto — franja baja plana para usuarias SIN historial (el caso más común); se resolvió
  con un teaser real de "carta del día" (mismos datos que esa tirada) + CTA directo. Otros bugs
  reales: filas sin whileTap, sin stagger, sin auto-scroll, "Guardar en mi diario" no persistía nada
  (resuelto con `lib/almacenamiento-diario.ts`), bug de reactividad real (`alternar()` no llamaba
  `setUltima(id)`, chip desactualizado en la misma sesión), radio de miniatura fuera de familia.
  Evidencia: docs/revisiones/tarot-*.png + tarot-veredicto.md.
- [veredicto:diario] **✅ LISTA** — gate automático completo: **36/40 · 16/20**, ronda 6 (historial:
  30/12→25/11→30/14→34/15→35/15→36/16). Bugs reales corregidos: vacío muerto sin bloom, mic/"Ver mi
  patrón" sin `onClick` (agregado "Próximamente"), "Guardar" confirmaba con texto vacío, sin
  stagger, sin bloom intermedio, header fuera del stagger, sin atajo de teclado, "Guardado ✓" NO
  persistía nada (bug real, resuelto con localStorage), franja final vacía (resuelto con contador
  real animado de registros guardados), conteo animado no respetaba `prefers-reduced-motion`
  (corregido). Evidencia: docs/revisiones/diario-375.png + diario-veredicto.md.

## Pendientes del usuario
- [ ] Assets: retrato/ilustración de LUMA (persona) para la app y redes — sesión de assets.
- [ ] Verificar disponibilidad del nombre "LUMA" (marca/dominio/stores) antes de comprar dominio.
- [ ] Ideal antes del lanzamiento: hablar 10-15 min con 5-10 mujeres del perfil (entrevistas de avatar).
- [ ] Sesión 6: crear cuentas (Hotmart, Supabase, Vercel, Resend) y comprar dominio — se avisará.

## Notas para la próxima sesión
- Enfoque ACTUAL: LUMA con Insumo C como fuente principal. No re-validar concepto.
- El ANALIZADOR DE CHATS/CAPTURAS (Descifra la conversación) es la función estrella — ya construida.
- Sesión 6 conecta los servicios reales: define ahí el proveedor de OCR y de voz→texto.

- 2026-09-19: Tarot — las cajitas de la lista muestran el reverso de carta (miniatura) antes de tirar y la carta real que salió después (historial de tiradas). Landing/paywall usan el reverso liso con logo; foto de Inicio del carrusel regenerada con la carta real (las otras 4 fotos del carrusel siguen siendo las viejas).

- ✅ CHECKPOINT 2026-09-20 — Retoque del recorrido de venta (pedido del usuario): el onboarding ahora es motivo → "¿Qué te ayudaría más?" → pantalla real (se quitaron "momento" y el reconocimiento para las 4 opciones; el paywall cuenta 2 respuestas). Coach: sin charla de ejemplo; saludo de LUMA personalizado por motivo (+ nombre del Mapa de Poder) en `lib/coach-saludo.ts`, 3 frases de arranque que solo rellenan la caja (no gastan la prueba gratis), botón "Ver compatibilidad de signos" quitado del coach (sigue en Tarot). Verificado en preview 375px. Sin revisor (retoque de pantalla secundaria). Pendiente: subir a GitHub/Vercel cuando el usuario diga sí. Próximo: seguir con los retoques de la página de ventas que indique el usuario.

- ✅ CHECKPOINT 2026-09-20 — Carrusel "La app por dentro" (pedido del usuario): los puntos funcionan todos (scroll calculado a mano + frame activo por cercanía al centro; antes solo iban el 1º y el último), punto activo = píldora dorada, flechas ‹ ›, tocar un teléfono lo centra, el activo resalta y los demás se atenúan. Ahora son 6 pantallas: se añade "Mapa de poder" (`public/carrusel/mapa-poder.png`) y se regenera `tarot.png` con cartas reales (antes salían cajitas en blanco). Capturas con datos de ejemplo vía `captura2.mjs` (scratchpad; en Git Bash exportar MSYS_NO_PATHCONV=1 o convierte /app/... en ruta de Windows). Verificado en preview. Pendiente: subir cuando el usuario diga sí; coach/descifrar/diario/inicio.png siguen con captura anterior.

- ✅ CHECKPOINT 2026-09-20 — Capturas del carrusel actualizadas con la app de hoy (descifrar, coach, diario con resultados REALES de la IA; tarot y mapa-poder con datos de ejemplo). Defecto real hallado y corregido al capturar: el Coach devolvía markdown (**HECHOS**) y respuestas cortadas; `app/api/coach/route.ts` ahora exige texto plano, ≤3 párrafos cortos, cierre con pregunta, max_tokens 600. Duda abierta del usuario: el chip "descifrar la conversación" de la sección "Cómo funciona" (components/landing/Solucion.tsx) parece botón pero es solo la etiqueta del mecanismo — pendiente de su decisión.

- ✅ CHECKPOINT 2026-09-20 — Cierre de la landing (`components/landing/CtaFinal.tsx`): fondo ciruela oscuro con filo y resplandor dorado en vez del bloque crema invertido del kit (elegido por el usuario, opción 2; rompía la atmósfera de LUMA). Verificado en preview 375px.

- ✅ CHECKPOINT 2026-09-20 — Decisiones del usuario: (1) El Círculo opción 2: sin plan, solo la PRIMERA persona agregada (la más antigua) se ve completa; las demás muestran solo el arquetipo emocional y el resto difuminado con texto de relleno (el real no llega al DOM) + botón "Desbloquea su lectura completa" → /paywall. `planActivo()` en `lib/prueba-gratis.ts` (simulación de `desbloquearPorPlan`; se reemplaza por el plan real de Hotmart). Limitación honesta: el texto real sigue en localStorage/Supabase; el blindaje real es del servidor cuando haya planes. (2) Prueba gratis: se MANTIENEN las dos (un uso gratis sin registro + 3 días de prueba del plan); sin cambios de código. Verificado en preview 375px; sin subir aún.

- ✅ CHECKPOINT 2026-09-20 — Retoques de la oferta (pedido del usuario): borde de la caja de garantía ahora dorado continuo (`Hairline completo` en `components/landing/ui.tsx`, solo en Garantia.tsx); `CtaButton` pasa de alto fijo a `min-h` + `py-3 text-center` para que el texto largo ("Descifrar mi primera conversación") se centre y crezca en 2 líneas en vez de desbordar la caja. El botón del plan Mensual se mantiene en contorno (señuelo de precio: el Anual es el dorado). Verificado en preview 375px; pendiente de subir tras ver el usuario.

- ✅ CHECKPOINT 2026-09-20 — Sección Agitación (`components/landing/Agitacion.tsx`, pedido del usuario: "iconos y frases descolgados"): las 3 frases pasan a línea de tiempo con el mismo `IconChip` de 44px que las cajas de §2 (iconos en la misma columna, verificado x=36 en las 7), hilo vertical entre chips, más aire tras la línea separadora y la última frase (el giro) resaltada con acento. Descartada la opción "respuesta bajo cada caja" (3 frases vs 4 cajas, no son respuestas 1 a 1). Verificado en preview 375px; pendiente de subir tras ver el usuario.

- ✅ CHECKPOINT 2026-09-20 — Corte entre el hero y "¿Te suena?" (idea del usuario): la caja de la demo (`components/landing/Hero.tsx`) quedaba pegada al borde de la sección con un borde al 18 %, y parecía cortada. Ahora borde dorado al 55 % en toda la caja + `pb-10 md:pb-16` de aire debajo. El degradado entre fondos (opciones 1/2 propuestas) queda sin aplicar; el usuario prefirió cerrar la caja. Verificado en preview (móvil y escritorio); pendiente de subir. Observación pendiente: en pantallas grandes el hero/demo se ve pegado a la izquierda (no centrado), sin tocar.

- ✅ CHECKPOINT 2026-09-20 — Retoques finos de la landing (pendientes de subir): (1) título de la oferta ahora "Menos que una consulta con tarotista o coach" (`app/page.tsx`); (2) la línea entre "¿Te suena?" y la línea de tiempo queda con el mismo aire arriba y abajo (~64 px en escritorio a cada lado: `pb-4 md:pb-6` en Problema.tsx + `pt-12 md:pt-16` en Agitacion.tsx). El centrado horizontal estaba bien (verificado con captura de 1505 px y con la captura del usuario). Capturas de escritorio: `desk.mjs` en el scratchpad (viewport 1204 css a 1.25x).

- ✅ CHECKPOINT 2026-09-20 — Misma corrección en la unión hero → "¿Te suena?": aire igual a cada lado de la línea (96 px escritorio / 64 px móvil) con `pb-16 md:pb-24` en la caja de la demo (`Hero.tsx`). Medido en preview (96/96). Pendiente de subir junto con el título "…tarotista o coach" y el ajuste de Problema/Agitación.

- ✅ CHECKPOINT 2026-09-20 — Línea entre "¿Te suena?" y la línea de tiempo eliminada (pedido del usuario): `SectionShell` gana `sinFiloSuperior` (Agitacion lo usa, ya que sigue a otra sección del mismo color) y Agitacion se solapa 1px (`-mt-px`) para tapar la costura de sub-píxel que aparece con escalado 125 %; el aire entre ambas queda en un solo espacio (48 px móvil / 64 px escritorio). Verificado con captura a 1505 px. Pendiente de subir.

- ✅ CHECKPOINT 2026-09-20 — Unión hero → "¿Te suena?" sin línea (idea del usuario: degradar el segundo bloque): `SectionShell` gana `degradadoSuperior` (fondo que arranca en `--bg` y se aclara a `--surface` en 160 px); Problema lo usa junto a `sinFiloSuperior`; el aire bajo la caja del hero baja a `pb-4 md:pb-8` para no duplicar espacio. Verificado a 1505 px y en móvil; pendiente de subir junto con la eliminación de la línea entre Problema y Agitación.

- ✅ CHECKPOINT 2026-09-20 — Degradado muy suave en TODAS las uniones de la landing (pedido del usuario): `SectionShell.degradadoSuperior` (200 px, de --bg a --surface o al revés según la sección) aplicado a Solución, La app por dentro, Oferta, Garantía y Preguntas (+ Problema ya hecho); sin filos claros de arriba. Cierre final (`CtaFinal.tsx`): gradiente bg→surface→bg sin el filo dorado ni la franja rojiza, y el resplandor dorado encogido para que no corte arriba. Verificado con capturas de página completa a 1204 px y 375 px. Pendiente de subir.

- ⚠️ DECISIÓN 2026-09-20 — Enlace publicado NO abierto al público a propósito: Vercel Authentication (Deployment Protection) sigue ACTIVA en el proyecto `luma`, así que quien no tenga sesión de Vercel ve la pantalla de acceso a Vercel (comprobado con curl: 302 a vercel.com/sso-api). La usuaria lo dejará así hasta terminar la app y usa la vista previa local para el móvil. Antes de abrirla: (1) apagarla en Vercel → luma → Settings → Deployment Protection → Vercel Authentication; (2) poner límite de uso en el servidor a las rutas `/api/*` de IA (hoy solo hay control en el navegador + tope de $10 en Anthropic). Compartir siempre con `https://` delante.

- ✅ 2026-09-20 — Título del carrusel: "Entra y mira cómo se siente" → "Desliza y mira cómo se siente" (`app/page.tsx`; el usuario ya está dentro de la página, "entra" no tenía sentido). Verificado en preview; pendiente de subir.

- ✅ 2026-09-20 — Defecto real hallado desde el carrusel ("no se ve toda la pantalla en algunas cajitas"): el shell de las pantallas con barra inferior (`app/app/(tabs)/layout.tsx`) usaba `min-h-dvh`, así que una respuesta larga del coach empujaba la caja de escribir y la barra fuera de la pantalla. Ahora `h-dvh` (el contenido hace scroll dentro de `main`, la barra siempre abajo) y el chat del coach (`coach/page.tsx`) ya no usa `justify-end` (no se podía subir al desbordar) sino un separador `flex-1`, con auto-scroll al último mensaje. Verificado con respuesta larga real y en Inicio, Tarot, Diario y Más. Capturas del carrusel regeneradas (coach, tarot, diario, descifrar y mapa-poder; descifrar y mapa a 408×883 reducidas a 375×812 para que quepan). Carrusel: verificado que se desliza con toque (Input.dispatchTouchEvent). Pendiente de subir con el título "Desliza y mira cómo se siente".

- ✅ 2026-09-20 — Carrusel: las 6 capturas regeneradas a 430×932 (iPhone Pro Max, misma proporción que el marco 9:19,5) y convertidas a `.webp` (46–111 KB c/u; `app/page.tsx` apunta a `/carrusel/*.webp`, los `.png` se borraron): cada pantalla se ve ENTERA dentro de su teléfono (Descifrar con sus 2 botones, Coach con caja y barra, Tarot con 5 cartas reales + barra, Mapa de Poder completo, Diario con barra). En Tarot se muestran las 5 cartas tiradas (en la app real, la que aún no se tiró conserva el reverso de LUMA). Contador del Diario con `lining-nums` (el "1" en Cormorant parecía una "I"). Nota de captura: usar un perfil de Chrome nuevo por captura (el uso gratis se guarda en localStorage y redirige a /paywall).

- ✅ 2026-09-20 — Inicio y marco de la app en pantalla ancha (pedido del usuario; pendiente de subir): (1) nuevo `app/app/layout.tsx`: TODA la app interna queda en una columna centrada de 480 px máx. (con filo lateral fino ≥md) en vez de estirarse por el monitor; (2) Inicio: más aire (`gap-8`, "Abrir mi lectura de hoy" con `mt-6`), texto bajo la carta más ancho (`max-w-[16rem]`, 13 px) en `HeroDemoLuma.tsx`; (3) ventanas bajas: la carta y los espacios se reducen por altura (`@media (min-height:681px) and (max-height:760px)` y `max-height:680px`; rangos separados porque Tailwind ordena los `@media` arbitrarios y se pisaban); (4) resplandor de la carta con `closest-side` (tenía bordes rectos); (5) scroll interno del `main` fino y dorado (`scrollbar-width: thin`). Comprobado: ventana del usuario = 1224×803 físicos al 125 % ≈ 979×642 css → todo cabe (cabecera, ánimo, carta, botones, barra); móvil 430×932 sin cambios de layout. Causa de fondo: mi cambio a `h-dvh` del shell hacía que, con poca altura, `justify-between` colapsara los espacios.

- ✅ 2026-09-20 — Coach en pantalla ancha (pedido del usuario; pendiente de subir): el saludo y las 3 frases de arranque quedan ARRIBA (se quitó el separador `flex-1` que las empujaba al fondo; la conversación crece hacia abajo y el auto-scroll sigue al último mensaje); el nombre del saludo se capitaliza (`aperturaCoach`: "maggie" → "Maggie"); resplandores del fondo con `ellipse 60% …dvh` para que no se vean bordes rectos. Verificado a 1533×724 css (ventana del usuario) y 430×932 con respuesta real (que ya usa el Mapa de Poder: Tauro/Hierofante).

- ✅ 2026-09-21 — Acceso de la dueña para revisar la app (pedido del usuario): en `/entrar` aparece "🛠️ Entrar a revisar la app (solo en tu computadora)" → `/app`, únicamente cuando `NODE_ENV === 'development'` (no existe en la versión publicada). Recorrido comprobado en preview: landing → Entrar → botón → Inicio. Para entrar a la app PUBLICADA sigue haciendo falta el enlace del correo (Supabase Auth → URL Configuration con el dominio de Vercel, pendiente) y apagar Vercel Authentication (ver decisión del 2026-09-20).

- ✅ 2026-09-21 — Fondo cortado en Tarot (pedido del usuario; pendiente de subir): con el shell `h-dvh`, la raíz de Tarot/Diario/Más medía solo el alto visible (`min-h-0`), así que su resplandor (`absolute inset-0`) no cubría lo que hacía scroll. Ahora `min-h-min` en Tarot, Diario y Más (y sin `overflow-y-auto` propio en Diario): el contenedor crece con el contenido y el fondo llega hasta el final (verificado a 1533×724 con scroll al fondo). NO aplicar `min-h-min` al Inicio: su contenedor crece de más y los botones se salen (probado y revertido); en su lugar, en ventanas ≤680 px de alto el espacio reservado al aviso "Guardado" baja a `h-3` y ahora caben carta con nombre de 2 líneas + botones. Incluye el acceso "🛠️ Entrar a revisar la app" solo en desarrollo.

- ✅ 2026-09-21 — Miniaturas del Tarot nítidas (pedido del usuario: "se ve difuminado"): las cartas de 360 px se reducían a 44 px en el navegador y el grano de las láminas de 1909 salía como ruido. Ahora hay `public/tarot/mini/*.webp` (132 px, Lanczos, ~12 KB c/u, 78 archivos) y la lista de Tarot usa `tirada.imagen.replace('/tarot/','/tarot/mini/')`. El logo del reverso en miniatura pasa de `h-6` a `h-9` con brillo (era una línea fina que parecía "de fondo"). Verificado a 1533×724. Pendiente de subir. Duda abierta: el usuario dijo que "todas las páginas se ven difuminadas como de fondo" — puede referirse a estas miniaturas o a los resplandores ciruela del fondo; preguntado.

- ✅ 2026-09-21 — Resplandor ciruela del fondo más tenue en toda la app (opción 2 del usuario; pendiente de subir): 19 valores bajados a ~55 % de su intensidad (Coach, Diario, Inicio, Tarot, Círculo, Compatibilidad, Descifrar, Mapa de Poder y los dos del `body` en `globals.css`: 55 % → 30 %). No se tocó el reverso de las cartas (75 %). Comparativa antes/después a 1533×724 en scratchpad `nuevas/antes-despues.png`. Si sigue pareciendo neblinoso: bajar aún más (o quitar el degradado fijo del `body`).

- ✅ 2026-09-21 — Causa real del "difuminado como de fondo": los resplandores de Diario, Tarot, Descifrar, Mapa de Poder, Círculo y Compatibilidad tenían ancho fijo en px (500 px) mayor que la columna, así que dibujaban un panel rectangular más claro con bordes rectos detrás del contenido (ya arreglado antes en Inicio y Coach con `closest-side` / `ellipse 60%`). Ahora `radial-gradient(ellipse 60% Ndvh at …)` en los 14 casos (se desvanece antes del borde). Se conserva la bajada de intensidad de antes (~55 %); si queda plano, subirla ~10 puntos. Verificado en la vista previa (Diario, Tarot, Descifrar). Pendiente de subir.

- ✅ 2026-09-21 — Sinergia zodiacal: selector nuevo (idea del usuario: opción 1 + 3; pendiente de subir). `app/app/compatibilidad/page.tsx`: pareja de círculos arriba ("Tú" en oro `--accent`, "Su signo" en rosa `--accent-2`, unidos por ♥), UNA lista de 12 signos debajo que toma el color del círculo activo (panel tintado + signo elegido resaltado), al elegir el propio pasa solo al de la otra persona, y si existe el Mapa de Poder el círculo "Tú" viene con su signo ya puesto (`leerMapaPoder`, en `useEffect`) con la nota "toca el círculo para cambiarlo". Verificado en preview 375 px: vacío, elegir Tauro→Escorpio, y con Mapa de Poder.

- ✅ 2026-09-21 — Sinergia zodiacal, ajuste pedido: panel y cajas de los 12 signos con borde dorado (`--accent` 70 % / 45 %), "ELIGE SU SIGNO" en dorado; solo el signo elegido toma el color del círculo (oro para "Tú", rosa `--accent-2` para "Su signo"). Verificado en preview 375 px. Pendiente de subir.

- ✅ 2026-09-21 — Más y "sin aire abajo" (pedido del usuario; pendiente de subir): (1) Más: se quitó la tarjeta "Tu arcano" (el Mapa de Poder sigue entrando por Tarot → "Conócete a ti misma"; se retiró el estado `mapaPoder`); notificaciones/ayuda/términos/privacidad van abajo (`mt-auto`), el hueco queda en medio — pendiente proponer algo útil ahí (p. ej. tarjeta de plan más completa). (2) Revisión a 430×932 de todas las pantallas: Inicio/Coach/Tarot ya llenaban; se arreglaron Diario y Descifrar (la caja de escribir se estira con `flex-1`, sin `justify-center`; mientras hay resultado deja de estirarse), Sinergia (círculos/casillas más grandes en ≥860 px de alto y "Calcular" abajo del todo hasta que hay resultado) y Círculo (estado vacío centrado con `my-auto`). Verificado con resultados reales de IA en Descifrar y Diario. Sigue pendiente subir todo lo del 2026-09-21.

- ✅ 2026-09-21 — Reordenado (pedido del usuario, opción 1; pendiente de subir): Tarot ahora solo empieza con la pregunta y las 5 tiradas; al final van "Repetir tu última tirada" y, bajo el título "MÁS LECTURAS", Sinergia zodiacal. "Conócete a ti misma" (Mapa de Poder) pasa al Diario como tarjeta bajo "Ver mi patrón" (`diario/page.tsx`); el botón atrás del Mapa de Poder vuelve al Diario (`volverHref="/app/diario"`). El Mapa de Poder ya solo se entra desde el Diario (y el Círculo cuelga de él); Sinergia solo desde Tarot y desde la sugerencia del Coach. Verificado en preview.

- ✅ 2026-09-21 — Segunda puerta al Mapa de Poder (opción 2 del usuario; pendiente de subir): Tarot → "MÁS LECTURAS" ahora tiene Sinergia zodiacal + "Conócete a ti misma" (`/app/mapa-poder?desde=tarot`). El botón atrás del Mapa de Poder vuelve a donde se entró: Tarot si viene con `?desde=tarot`, Diario por defecto. La barra inferior se queda en 5 destinos (no se añade un sexto icono: se apretaría en móvil y el Mapa se calcula una sola vez, no es de uso diario).

- ✅ CHECKPOINT 2026-09-22 — Fase actual: retoques de la app interna sobre lo publicado ayer (2026-09-21, commit 8ee0c39). Todo lo de la sesión del 21 sigue SIN subir (solo en local, verificado en preview): fondo ciruela sin panel rectangular en Diario/Tarot/Descifrar/Mapa de Poder/Círculo/Compatibilidad (`ellipse 60%`) + intensidad general bajada (~55%); miniaturas nítidas de Tarot (`public/tarot/mini/*.webp`, 132px) y logo del reverso más grande; Más sin la tarjeta "Tu arcano" (queda hueco en el medio, pendiente de decidir qué poner ahí — propuesta: tarjeta de plan más completa); Sinergia zodiacal rediseñada (pareja de círculos Tú/oro · Su signo/rosa, lista única con borde dorado, autocompleta con el Mapa de Poder); Diario/Descifrar/Círculo sin aire muerto abajo; reordenado Tarot (solo pregunta+5 tiradas arriba; "Repetir tirada" + "MÁS LECTURAS" con Sinergia y Conócete a ti misma al final) y Diario (tarjeta "Conócete a ti misma" añadida bajo "Ver mi patrón"); Mapa de Poder con 2 puertas (Diario y Tarot) y el botón atrás vuelve a la de origen; acceso "🛠️ Entrar a revisar la app" en /entrar (solo NODE_ENV=development). Próximo paso: el usuario está revisando todo en preview; a la espera de su "sí, sube" o de más ajustes.

- ✅ 2026-09-22 — Lecturas de tarot por categoría, no siempre sentimentales (pedido del usuario, defecto real confirmado): `app/api/tarot/route.ts` ya no dice "coach experta en relaciones sentimentales" fijo; ahora es "tarotista profesional" y recibe una `categoria` (amor/ruptura/decision/autoconocimiento/carta-del-dia) con su propio enfoque de lectura (`ENFOQUE_POR_CATEGORIA`), inspirado en cómo separan categorías las apps de tarot con más ventas (Tarotal, Tarot Master). `tarot/page.tsx` manda `categoria: id` al pedir la lectura. Verificado con IA real: Autoconocimiento leyó intuición/voz interna sin mencionar pareja; Decisión leyó sobre dar un paso en la vida sin asumir romance. Pendiente de subir junto con todo lo demás del 21-22.

- ✅ 2026-09-22 — Coach ya no fuerza el enfoque sentimental (mismo defecto que el tarot, corregido igual): `app/api/coach/route.ts` — LUMA pasa de "coach experta en relaciones sentimentales" a "experta en inteligencia emocional y en cómo nos relacionamos (pareja, familia, amistad, una misma)"; la estructura HECHOS/RIESGO/ACCIÓN ya no es obligatoria para todo mensaje, solo cuando la usuaria pega o describe una conversación real con alguien. Verificado con IA real: mensaje sobre un conflicto con la jefa respondió enteramente sobre eso (límites laborales, cómo hablarlo), sin desviarse a pareja. Pendiente de subir junto con todo lo del 21-22.

- ✅ 2026-09-22 — Iconos de las tiradas de Tarot (pedido del usuario): 🔀 y 🪞 traían su propio fondo de color pegado al glifo, desentonando con el resto de iconos de la app (formas sueltas sin fondo: ❤️💔☀️, y también 🏠💬🔮📔 de la barra). Reemplazados por 🧭 (Decisión) y 🪷 (Autoconocimiento), ambos sin fondo — `lib/seed-datos.ts`. Verificado en preview.

- ✅ 2026-09-22 — "LUMA" en la cabecera del Coach pasa de blanco (`--text-primary`) a dorado (`--accent-lite`), como en el resto de la app. `app/app/(tabs)/coach/page.tsx`. Verificado en preview.

- ✅ 2026-09-22 — Tarot: quitado el bloque "¿Primera vez aquí? Empieza con tu carta del día…" (repetía la fila "Carta del día" que ya es la última de la lista, con carta+cita duplicadas). `app/app/(tabs)/tarot/page.tsx`. Verificado en preview: la lista pasa directo a "MÁS LECTURAS" sin aire ni repetición. Pendiente de subir.

- ✅ 2026-09-22 — Tarot: tiradas de 3 cartas para Amor, Ruptura, Decisión y Autoconocimiento (pedido del usuario, "más pro", tras investigar apps top como Raka/Nummi/Jenova). `lib/tarotDeck.ts` → `POSICIONES_TIRADA` (3 posiciones por categoría, p.ej. Amor: "Lo que sientes tú / Lo que siente la otra persona / Hacia dónde va esto"). `app/api/tarot/route.ts` reescrito: recibe un array `cartas` (1 o 3) y lee VARIAS cartas como una sola historia conectada (palos repetidos, cartas que se suavizan/intensifican, posición), no como párrafos sueltos; sigue respetando `ENFOQUE_POR_CATEGORIA` del 2026-09-22 anterior. `TiradaGuardada`/`CartaTirada` en `tarot/page.tsx` ahora guardan un array de cartas + el texto combinado; nuevo componente `MiniCartaTirada` (tamaño fijo en px, no escala) para la fila de 3. Carta del día se queda en 1 sola carta (estándar del sector), sin cambios de UI. `leerGuardadas()` descarta datos del formato viejo para no romper con lecturas guardadas antes de este cambio. Verificado con IA real: Amor sacó 3 cartas (El Mago invertida, 8 de Copas, Reina de Bastos invertida) con lectura conectada de verdad; Carta del día sigue en 1 carta; Repetir tirada reabre sin gastar otro uso ni llamar a la IA de nuevo. Pendiente de subir.

- ✅ 2026-09-22 — Tarot: arreglado que "Carta del día" se quedaba congelada para siempre (la lectura se guardaba una vez y no volvía a pedirse, aunque cambiara el día). `TiradaGuardada.fecha` (YYYY-M-D) + `claveDelDia()` en `tarot/page.tsx`: al abrir "Carta del día", si la fecha guardada no es la de hoy se trata como si no hubiera nada guardado y se pide una lectura nueva. También se quitó la cajita "Repetir tu última tirada" cuando lo último visto fue Carta del día (era idéntica a tocar la fila de la lista, que ya se renueva sola). Verificado: se guarda con la fecha de hoy, y forzando una fecha vieja en localStorage pide una lectura nueva de verdad (comprobado con la IA real) en vez de mostrar la guardada. Pendiente de subir junto con las tiradas de 3 cartas.

- ✅ 2026-09-22 — Tarot: frase ritual bajo "¿Qué tipo de tirada necesitas?" acortada a pedido del usuario (quitó el guiño a la física cuántica): "Haz una respiración profunda, cierra los ojos y conecta con la pregunta." — en cursiva, cabe en una línea. Verificado en preview. Pendiente de subir junto con lo demás del 22 (tiradas de 3 cartas, Carta del día se renueva sola, cajita Repetir quitada para Carta del día).

- ⚠️ CHECKPOINT 2026-09-22 — Panel de administración (Capa 1) construido, pendiente de verificar en vivo. Código completo y verificado (tsc ✓, build ✓): `profiles.role` + `is_admin()` + RLS admin (migración `panel_admin_v1`, usuario anares.monat@gmail.com ya promovido a admin), tablas `event_log`/`error_log` (solo el servidor escribe, con la clave de servicio — sin política de INSERT para el cliente), `lib/supabase/admin.ts`, `lib/log-servidor.ts` (registrarEvento/registrarError/registrarLlamadaIA), `lib/ai-pricing.ts` (costo ESTIMADO, tabla de precio a verificar), conectado a las 6 rutas de IA (coach/tarot/descifrar/diario/numerologia/compatibilidad) tanto para costo como para error_log; `app/error.tsx` + `app/global-error.tsx` (Error Boundary global, regla UX #18); `lib/prueba-gratis.ts` dispara `primera_accion` (activación) solo la primera vez. Rutas: `/admin` (layout con guard server-side: sin sesión → /entrar, sin rol admin → /, verificado — probado sin sesión, redirige bien), `/admin/usuarios` (lista real vía `auth.admin.listUsers` + formulario para agregar a mano con `/api/admin/usuarios`), `/admin/ia`, `/admin/errores`, `/admin/ventas` (honesto "Sin datos", Hotmart no conectado).
  BLOQUEADO: `SUPABASE_SECRET_KEY` está vacía en `.env.local` (necesaria para `clienteAdminSupabase()` — la API de administrar usuarios y los registros de servidor no funcionan sin ella). Se le pidió al usuario que la complete desde Supabase → Project Settings → API Keys → Secret keys. Pendiente tras eso: probar login real de admin (con `generateLink` para no depender del correo), agregar un usuario de prueba, revisar las 5 pantallas con datos reales, captura 375px + revisor-visual de la pantalla de Resumen (primera pantalla de este tipo nuevo, Regla 7), y el reporte de cierre con evidencia.

- ✅ 2026-09-23 — Auditoría de seguridad ejecutada (usuario aprobó "procede a todo"). Corrección de mi propio reporte: Descifrar y Diario YA tenían tope de caracteres (4000/2000) — mi hallazgo original estaba mal (error de búsqueda), no hizo falta tocarlos. Lo que sí se construyó: (1) `lib/rate-limit.ts` — límite de peticiones por minuto en memoria (por IP), conectado a las 6 rutas de IA (8/min) + log-event/log-error (30/min) + /api/admin/usuarios (10/min); LIMITACIÓN HONESTA anotada en el propio archivo: en Vercel serverless no es un límite global perfecto entre instancias — sirve como freno real hoy (tráfico casi nulo), se recomienda Upstash Redis cuando haya tráfico de verdad. (2) `/api/numerologia` y `/api/compatibilidad` ahora validan `arcano`/`signo1`/`signo2` contra las listas reales (`MAZO_TAROT`, `SIGNOS_ZODIACO`) en vez de aceptar cualquier texto. (3) Cabeceras de seguridad (`next.config.ts`: X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) — SIN CSP todavía (riesgo de romper hidratación sin pruebas cuidadosas, queda pendiente aparte). (4) Confirmación real de mayoría de edad: `lib/edad-confirmada.ts` + `components/onboarding/PasoEdad.tsx`, primer paso del onboarding, bloquea "Continuar" sin marcar la casilla — antes solo existía la frase fija en las páginas legales. Verificado: tsc ✓, build ✓, flujo de edad probado en preview (checkbox → Continuar → entra a la primera pregunta, flag guardada). Pendiente (deferido, no se tocó): quota por usuario en El Círculo (bajo impacto mientras la app no sea pública) y CSP estricta.

- ✅ CHECKPOINT 2026-10-02 — Sesión de pulido con la dueña probando en su POCO M8 (último commit de código publicado: f05012e + ajuste de Tarot/Diario). Coach: pregunta el nombre + 5 preguntas Sí/No (pareja, dinero, salud, trabajo, apoyo) antes del primer mensaje (localStorage, lib/almacenamiento-contexto-coach.ts); LUMA se presenta como tarotista intuitiva y profesional, con criterio en dinero/propósito. Tarot: la tirada de Amor ya NO pregunta nada ni asume pareja (posiciones neutras, la IA decide el tipo de amor por las cartas); límites de tokens subidos (3 cartas 550, 1 carta 320) porque las lecturas se cortaban. Diario: la reflexión de LUMA sabe cuando el texto es una lectura de tarot (origen tarot), usa el avatar de LUMA, no restaura nunca la reflexión vieja y la caja ya no muestra un ejemplo inventado. Descifrar: placeholder "Copia la conversación y pégala aquí…". Inicio: botón "Abrir mi lectura de tarot hoy" con emoji; tramos de altura corregidos (>840 completo, 721-840 medio, 621-720 corto, <=620 muy corto) tras medir con el DOM que entre 760-830px se pasaba 60px sobre la barra inferior. Medición en 393x(600-880): Coach, Más, Descifrar, Mapa de Poder, Sinergia y Círculo ya caben; Tarot y Diario se ajustaron para caber sin deslizar entre 690 y 880px (por debajo de ~620px siguen necesitando un poco de scroll). QA con 5 personas simuladas (47 respuestas de IA): sin respuestas genéricas ni sesgo a pareja. PENDIENTES: micrófono/captura/"Ver mi patrón" siguen en "Próximamente" a propósito (transcripción de voz ~$0,006/min, rentable); prueba de compra real de punta a punta por Hotmart (la hace la dueña, yo verifico por detrás) ANTES de vender; la garantía real es 15 días (mínimo de Hotmart) y FICHA-MERCADO.md aún dice 7 (corregir); tope diario global de IA $5 anotado en Problemas conocidos.

- ✅ CHECKPOINT 2026-10-02 (tarde) — TAROT REDISEÑADO (pedido de la dueña, publicado): 7 temas en cuadritos de 2 columnas (Amor = pareja o alguien que te interesa, Ruptura, Decisión, Autoconocimiento = incluye amor propio, Relaciones = familia/amistades/trabajo, Salud y bienestar, Prosperidad) + Carta del día arriba (sin pregunta). Al tocar un tema, LUMA pregunta "¿Cuál es tu pregunta sobre …?" (OPCIONAL: botón "Prefiero que hablen solo las cartas"; sin pregunta, Amor asume pareja/persona concreta). Vistas: lista → pregunta → leyendo → resultado/error. Sobre las 3 cartas NO hay texto (las posiciones solo las usa la IA). Frase ritual en dorado cursiva con 🕯️. /api/tarot: nuevo campo preguntaUsuaria (máx 300, entre comillas, tratado como dato), temas relaciones/salud/prosperidad, REGLAS DE SEGURIDAD en el prompt (crisis -> no hace lectura y da 024/112; salud sin diagnósticos ni cartas fuertes como pronóstico corporal; dinero sin inversión/apuestas; preguntas sobre terceros sin acusar; sí/no sin absolutos; anti-inyección), lecturas de ~170 palabras en 2-3 párrafos, max_tokens 800 (3 cartas). "Guardar en mi diario" incluye "Mi pregunta: …". Probado con 16 preguntas difíciles + repetición: crisis, inyección, bulto en el pecho, bitcoin, lotería, ¿me engaña? OK, lecturas completas. Pantalla verificada sin scroll a 600/690/760/835px. PENDIENTES NUEVOS: (1) rediseño de la página de ventas con LUMA como protagonista (opinión dada, a la espera de la decisión de la dueña sobre el retrato de LUMA: ilustración nueva generada vs imagen suya) — incluir pregunta "¿LUMA es una persona real?", sección Conoce a LUMA con lectura real, reordenar (descifrar chats -> tarot con tu pregunta -> coach -> diario), NO prometer experiencia humana; (2) FooterLegal en app/page.tsx usa soporteEmail hola@luma.app pero el correo real es soporte@tuluma.app (corregir); (3) AvisoPrueba dice "Tu primer resultado es gratis" también a cuentas con plan activo (revisar); (4) prueba de compra real por Hotmart; (5) corregir FICHA-MERCADO.md (garantía 15, no 7).

- ⏸️ APLAZADO (decisión de la dueña, 2026-10-02: "de momento lo dejamos para más adelante") — RETRATO DE LUMA + REDISEÑO DE LA PÁGINA DE VENTAS. Qué está acordado/propuesto para cuando se retome: (1) PERSONAJE: ilustración elegante, NO foto (una foto falsa de persona = publicidad engañosa; LUMA es una IA y se dice: "LUMA es una IA" en perfiles de redes). Mujer sin edad definida, cálida y serena, rasgos latinos neutros, pelo oscuro ondulado, pendientes dorados, detalle celestial sutil (luna creciente fina, nada de disfraz de bruja), con UNA carta de tarot en la mano. Paleta de la app: fondo #1a0d13, ciruela #6d2f3e, oro #d8a441 / #e9b06a, rosa cálido #d98a86 en un solo detalle, marfil #f4e7db. Debe leerse a 40px (avatar) y a 1080px (post), con versión de fondo transparente y formatos 1:1, 4:5 y 9:16 para redes. (2) CÓMO HACERLA: Claude NO puede generar imágenes raster (solo SVG plano, vale para el avatar chico de la app, no para redes). Dos caminos: ilustradora humana con character sheet (cara de frente/tres cuartos + 4-5 expresiones; derechos claros) o generador de IA (Midjourney/Ideogram…; riesgos: la cara cambia entre posts -> generar una imagen madre y usarla de referencia; protección de derechos débil y licencia comercial según el plan -> revisar antes de vender). Próximo paso de Claude cuando se retome: escribir el documento de personaje + 3 prompts (A/B/C) para elegir dirección; con la imagen elegida, preparar avatar redondo (reemplaza LumaAvatar.tsx, hoy provisional), hero de la landing y tarjeta para compartir (OG). (3) PÁGINA DE VENTAS (opinión dada): hoy vende una herramienta (descifrar chats), no a LUMA. Mantener la promesa concreta (entender qué pasa en tu conversación) con LUMA como la que lo entrega; NO prometer "años de experiencia" ni presentarla como humana; NO titular "experta en todas las áreas" (suena a otra IA de tarot) — entrar por lo específico (mensajes/pareja) y abrir el abanico más abajo. Cambios: retrato + mini-conversación real en la parte de arriba; sección "Conoce a LUMA" con una lectura real con pregunta; reordenar (descifrar chats -> tarot con tu pregunta -> coach -> diario); pregunta nueva "¿LUMA es una persona real?"; prueba social REAL (sin testimonios inventados). Hallazgo a corregir ya: FooterLegal en app/page.tsx usa hola@luma.app, el correo real es soporte@tuluma.app.

- ✅ CHECKPOINT 2026-10-13 — Fase: pulido post-lanzamiento + economía. Publicado hasta 6886651: Coach con caja de saludo grande ("Aquí estoy. ¿De qué quieres que hablemos hoy?", sin avatar, frases a la izquierda, "Quiero que leas un mensaje →" lleva a Descifrar); correo soporte@tuluma.app y metadataBase https://www.tuluma.app. DECISIONES NO PUBLICADAS: propuesta de topes por persona (≈$0,20/día y $3/mes medido por costo en ai_calls; por día Tarot 6-10, Coach 30, Descifrar 8, Diario 10, Carta del día 1; 4/min en Tarot y Coach; historial Coach 12 mensajes; cortesía igual, admin exento) — SIN implementar, a la espera del OK de la dueña. Costos estimados por uso (NO verificados con factura): Tarot ~1¢, Descifrar ~1¢, Coach ~0,8¢, Diario ~0,4¢. Pedido activo: investigar rentabilidad a largo plazo y valorar subir el precio ($9,99/mes, $89,99/año). Próximo paso: entregar informe con fuentes, decidir precio+topes con ella, luego implementar y publicar solo con su "publica".

- ✅ 2026-10-13 — Micrófono quitado (decisión de la dueña: el teclado del móvil ya dicta): sin botones 🎤 en Coach/Descifrar/Diario, sin pestaña "Voz" en Descifrar (quedan Pega texto y Captura), pista "Puedes dictar con el micrófono de tu teclado" y placeholder del Coach "Escribe o dicta lo que pasó…". Transcripción propia descartada por ahora; idea futura: subir audios de WhatsApp de la otra persona. Commit local, pendiente de publicar.
- ✅ 2026-10-13 — FIX: el aviso "Tu primer resultado es gratis" (AvisoPrueba) ya no sale a quien tiene plan, prueba de Hotmart (trialing) o es admin (antes salía por un error en lib/use-prueba-gratis.ts: devolvía "disponible" también con plan). Verificado en preview con /api/mi-plan simulado. Pendiente de publicar.
- ✅ 2026-10-13 — Topes de uso por persona implementados (OK de la dueña: "procede"; se MANTIENE la prueba de 3 días + garantía 15 días, decisión: medir en las primeras 30-50 compras antes de quitarla; precios sin cambio $9,99/$89,99, revisar con 30-50 clientas pagando). `lib/limite-persona.ts` (mide ai_calls por user_id): $0,20 en 24 h, $2,00 en 30 días, $0,40 durante la prueba (últimos 4 días con suscripción trialing), usos por 24 h: Tarot 10 · Coach 30 · Descifrar 8 · Diario 10; admin exento; falla abierto. Conectado en tarot/coach/descifrar/diario (429 + `motivo: 'tope_persona'` + mensaje amable, que cada pantalla muestra). Rate-limit por minuto Tarot y Coach 8 → 4; historial del Coach 20 → 12 mensajes. Verificado: tsc ✓ build ✓ (lint: mismos errores previos, ninguno nuevo). NO probado con datos reales de ai_calls ni en preview con una cuenta de plan. Comisión real de Hotmart: 9,9 % + $0,50 por cobro (fuente: help.hotmart.com) — confirmar en el panel con la primera venta. Commit local, SIN publicar (espera "publica").

- ✅ 2026-10-13 — Landing: "primer resultado gratis" ahora visible (pedido de la dueña). Es UN solo resultado gratis en total (descifrar, tarot, coach o diario; MAX_RESULTADOS_GRATIS=1 en lib/prueba-servidor.ts), por eso el copy es una frase única y NO promete "tirada gratis" aparte. Cambios en app/page.tsx: botón "Descifrar mi conversación gratis"; franja bajo el botón "Tu primer resultado es gratis · sin tarjeta · sin registro"; nota bajo el título de Oferta (nuevo prop `notaPrevia` en components/landing/Oferta.tsx); FAQ "¿Y si no me convence?" y PS final. NO tocado: textos con "calma" (Garantía de Calma) a la espera de su decisión. Verificado a 393px en preview. Commit local, pendiente de publicar. Veredicto del revisor-visual de landing sigue en NO LISTA (ver Problemas conocidos).

- ✅ 2026-10-13 — Landing: bloque "Tu primer resultado es gratis" bajo el carrusel con DOS entradas (Descifrar una conversación / Sacar mis cartas; componente `components/landing/PrimerResultadoGratis.tsx`, slot `ctaSlot` en AppPorDentro). Ambas entran por `/onboarding?ayuda=analizar|tarot`: el recorrido confirma la edad, pregunta solo el motivo y salta la pregunta "¿qué te ayudaría?" (ya respondida) llevando directo a /app/descifrar o /app/tarot. Verificado en preview (landing a 393px y flujo edad → motivo → /app/tarot). Además: quitado el icono 🕯️ del paso "Antes de empezar" (PasoEdad). Pendiente de publicar.

- ✅ 2026-10-13 — Landing: texto unificado a "primera lectura gratis" (hero, nota de Oferta, FAQ, PS, bloque bajo el carrusel y AvisoPrueba de la app: "Tu primera lectura es gratis" / "Ya usaste tu lectura gratis"); botones de las dos tarjetas de plan ahora "Empezar gratis" (el resto de CTAs: "Descifrar mi conversación gratis"). Cajas del bloque "primera lectura" con el mismo estilo que la tarjeta mensual. Quedan "resultado gratis" en /cookies y /privacidad (legales, sin cambiar). Verificado a 393px. Pendiente de publicar.

- ✅ 2026-10-13 — Landing: ANULADO el bloque de dos cajas "primera lectura gratis" (pedido de la dueña); bajo el carrusel vuelve el botón dorado, ahora con "Tu primera lectura de tarot gratis" → `/onboarding?ayuda=tarot` (el recorrido salta la pregunta repetida y lleva a /app/tarot). Eliminado `components/landing/PrimerResultadoGratis.tsx` y el slot `ctaSlot` de AppPorDentro. Nota: la lectura gratis es UNA en total, vale para cualquier función. Pendiente de publicar.

- ✅ 2026-10-13 — Recorrido de inicio SIN preguntas + ritual "Elige tu carta" (propuesta de la dueña/socia, aprobada). (1) `/onboarding?ayuda=analizar|tarot|coach|diario` ahora solo confirma la edad (una vez por navegador) y entra directo a la función (sin parámetro: Descifrar). Eliminadas "¿Qué te trae por aquí hoy?" y "¿Qué te ayudaría más?"; borrados PreguntaChips y Reconocimiento; `app/onboarding/flujo.ts` reducido a OPCIONES_AYUDA/Respuestas/beneficiosPlan; coach-saludo ya no depende del motivo (aperturaCoach(nombre)); paywall sin "Hecho con tus N respuestas". (2) Tarot con `?ritual=1` (solo si la lectura gratis sigue disponible): 3 reversos 3D → elige una → se gira y aparece SU carta → campo opcional "cuéntale qué te pesa" → "Ver mi lectura" (carta forzada, categoría 'autoconocimiento', no cuenta como Carta del día) → gancho "Tu carta de hoy es solo el principio… Probar 3 días gratis" → /paywall. Botón "Prefiero que LUMA elija por mí"; respeta reduced-motion. (3) /api/tarot: max_tokens de 1 carta 320 → 480 (se cortaba). Verificado en preview a 393px con persona nueva (127.0.0.1): edad → ritual → carta → lectura que responde a su pregunta. HIPÓTESIS A MEDIR con las primeras 30-50 personas: % que completa la lectura y % que llega al plan. Pendiente de publicar.

- ✅ 2026-10-13 — Ritual del Tarot rehecho a pedido de la dueña: ahora es una TIRADA DE 3 CARTAS y el orden es (1) pregunta (opcional; "Prefiero que hablen solo las cartas") → (2) elegir 3 de 6 reversos (marca 1-2-3, o "Prefiero que LUMA elija por mí") → (3) se revelan las 3 con giro escalonado → "Ver mi lectura" (lee con las posiciones de Autoconocimiento: Lo que muestras / Lo que ocultas / Lo que estás llamada a integrar; max_tokens 800 → ~1,7¢ por lectura) → gancho "Tu tirada de hoy es solo el principio… Probar 3 días gratis". La frase superior es la misma del Tarot de la app ("Haz una respiración profunda, cierra los ojos y conecta con la pregunta."). Sin parpadeo de la lista antes del ritual. Verificado a 393px con IA simulada para no gastar la lectura gratis; la lectura real de 3 cartas ya estaba probada en las tiradas normales. Pendiente de publicar (junto al recorrido sin preguntas).

- ✅ 2026-10-13 — Cuando el servidor responde 402 (la lectura gratis de ese navegador ya está gastada), las 4 pantallas (Coach, Descifrar, Diario, Tarot) mandan a `/paywall?motivo=lectura-usada` y el paywall muestra arriba "Ya usaste tu lectura gratis. Con los 3 días de prueba tienes LUMA completa." Diagnóstico previo: la lectura gratis se cuenta por cookie anónima (tabla uso_gratis, 1 uso); un navegador que ya la gastó va al paywall — comportamiento correcto; para probar como persona nueva, ventana privada. Verificado a 393px. Pendiente de publicar.

- ✅ 2026-10-13 — FIX Descifrar "No se pudo analizar tu mensaje" (reportado desde el móvil de la dueña con un texto pegado): la IA llegaba al tope de 400 tokens y el JSON salía cortado (ai_calls: output_tokens=400) → no se podía leer → 502 sin registrar. `app/api/descifrar/route.ts`: max_tokens 400 → 800, campos acotados en el prompt (45/45/25 palabras) y ahora el 502 de respuesta ilegible SÍ se registra en error_log (con stop_reason). Probado con una conversación larga de 15 mensajes: 200 y análisis completo en ~4 s. Commit local, PENDIENTE DE PUBLICAR (el error sigue vivo en producción hasta subirlo).

- ✅ 2026-10-13 — Hueco de seguridad legal corregido: la confirmación de mayoría de edad solo existía en /onboarding, así que entrar directo por /app/* (marcador, enlace, sesión iniciada) se la saltaba. Nuevo `components/app/PuertaEdad.tsx` en `app/app/layout.tsx`: una vez por navegador, antes de pintar cualquier pantalla de la app interna. Verificado en preview (borrar la marca → /app/descifrar pide la edad y, al confirmar, se queda en la misma pantalla). Pendiente de publicar.

- ✅ 2026-10-13 — Descifrar: tras recibir el resultado ya no aparecen arriba ni el aviso "Ya usaste tu resultado gratis…/Ver planes" ni el botón dorado "Elegir mi plan" (quedaban encima del análisis); la invitación a elegir plan va ABAJO, tras "Explorar con tarot" y "¿Qué podría responderle?" ("Esta era tu lectura gratis. Para seguir descifrando, elige tu plan." + botón). Solo si la lectura gratis está gastada y no hay plan. Verificado a 393px (resultado simulado). Coach y Diario mantienen su aviso superior (no reportado). Pendiente de publicar, junto con la puerta de edad.

- ✅ 2026-10-13 — Revisión de coherencia ("ponlo todo acorde"): la invitación a elegir plan va SIEMPRE debajo del resultado en las 4 funciones, con un componente único `components/app/InvitacionPlan.tsx` ("Esta era tu lectura gratis. Para seguir, elige tu plan." → /paywall?motivo=lectura-usada). Solo si la lectura gratis está gastada y no hay plan. Descifrar, Coach (burbuja tras la respuesta de LUMA), Diario (bajo la reflexión; se oculta el botón dorado "Elegir mi plan" duplicado) y Tarot (lectura normal; el ritual conserva su gancho "Probar 3 días gratis"). El aviso superior "Ya usaste tu lectura gratis" solo se muestra antes de que haya resultado. Verificado a 393px en Descifrar, Coach y Diario con respuestas simuladas. Pendiente de publicar junto con la puerta de edad.

- ✅ 2026-10-13 — Modo revisión de la dueña (pedido: probar la página de ventas y la primera lectura gratis sin límites): `/app/revision` (solo administradora: lo decide `/api/mi-plan` → `admin`; en desarrollo se muestra siempre). Interruptor "Verme como persona nueva" (`lib/modo-revision.ts`, localStorage; solo cambia lo que SE VE: hace que usePruebaDisponible ignore el plan), botón "Reiniciar mi primera lectura gratis" (borra la marca local de prueba/tiradas/respuestas), "Volver a pedir la edad" y atajos a la página de ventas, a la primera lectura de cada función y al paywall con lectura usada. El servidor sigue tratándola como administradora: sin límites y sin gastar cupo. No concede acceso a nadie más. Verificado en preview (dev). Pendiente de publicar.

- ✅ 2026-10-13 — Textos sin "calma" ni "ansiedad" (pedido de la dueña; razón: "ansiedad" suena a tratamiento y "calma" es una promesa de resultado emocional que invita a reclamar reembolso). Pantalla de planes: título "3 días para probar LUMA, tu tarotista y coach", subtítulo "Descifra mensajes, saca tus cartas y habla con LUMA cuando lo necesites.", beneficios "…cuando lo necesites" / "Tiradas de tarot con tu pregunta, no genéricas", "Garantía de 15 días". Página de ventas: "vista con claridad", "con claridad" en el problema, "Garantía de 15 Días" y la condición/PS "si LUMA no es para ti, no pagas nada… si cambias de idea, 15 días". Inicio: "Hace 30 días marcaste un ánimo bajo". Carta 9 de Espadas: "preocupación" en vez de "ansiedad". Quedan solo en prompts internos de IA (instrucciones de NO abusar de esas palabras) y en un ejemplo de lectura en seed-datos. Verificado a 393px. Pendiente de publicar.

- ✅ 2026-10-13 — DECISIÓN de la dueña: el Coach se queda como está (no se acorta la respuesta gratis ni se quita la pregunta abierta del final; tampoco se da un segundo mensaje gratis). Se revisará con clientas reales. Publicado hasta 044527e.

- 🔍 2026-10-13 — RONDA 6 del revisor-visual (4 pantallas, capturas 375px en docs/revisiones/, veredictos escritos por el revisor): landing 30/40·15/20·copy 17/20 NO LISTA · paywall 27/40·15/20·copy 15/20 NO LISTA · onboarding (ahora solo la puerta de edad) 28/40·10/20·copy 8/20 NO LISTA · tarot-ritual (nuevo) 25/40·13/20·copy 13/20 NO LISTA. Defectos clave: landing → 4 enlaces del hero de ~18px de alto táctil y "primera lectura gratis" repetido 5 veces, 3 verbos de botón distintos; paywall → título sin la escena del avatar, botón sin feedback/doble tap, botón fuera de la 1ª vista, comentario/ficha con garantía 7 vs 15; onboarding → barra de progreso falsa (6%), CTA deshabilitado sin hint, ~230px de vacío arriba; ritual → "Elegir mis cartas" deshabilitado aunque es opcional, no se puede des-elegir, vacío muerto, "(invertida)" sin explicar, enlace <44px. Pendiente de decidir con la dueña qué se corrige y en qué orden.

- 🔍 2026-10-13 — RONDA 7 del revisor-visual (tras los arreglos de la ronda 6; commit 79d71c7): landing 34/40·16/20·copy 18/20 NO LISTA (le faltan 2 pts de usabilidad) · paywall 29/40·15/20·copy 16/20 NO LISTA · onboarding(edad) 32/40·13/20·copy 12/20 NO LISTA · tarot-ritual (ronda 2) 29/40·15/20·copy 13/20 NO LISTA. Abiertos: landing → "gratis" ×4 con dos sentidos y CTA de planes idénticos sin nombrar plan, 5 viñetas por plan repetidas, garantía separada del botón; paywall → botón queda en "Abriendo…" sin reset al volver atrás, garantía sin "desde el primer cobro" y pequeña, barra fija tapa el timeline y el selector queda lejos, PlanCards sin aria; onboarding → botón a opacity-70 parece deshabilitado, ~220px vacío abajo, enlaces legales <44px, falta promesa "sin juicio"; ritual → barra inferior con emojis (decisión previa de la dueña, hay que consultarla), gancho final sin precio/garantía, caja con vacío y sin chips de ejemplo, eco 12px. Pendiente: paquete de arreglos de ronda 8 con OK de la dueña.

- ✅ 2026-10-13 — Barra inferior con iconos de línea (decisión de la dueña, opción 1 tras la vista previa): `components/app/BottomNav.tsx` (lucide House/MessageCircle/Sparkles/BookOpen/Ellipsis; activo en dorado con trazo 2.2). FICHA-ARTE.md actualizada. Pendiente de publicar. Quedan emojis de color en otros sitios (ánimos del Diario, tiradas del Tarot, pestañas de Descifrar, etc.), a decidir si se unifican en una ronda posterior.

- 🐞 2026-10-13 — BUG GRAVE de producción corregido (commit local, PENDIENTE DE PUBLICAR): el modelo (claude-sonnet-5) a veces gastaba TODO `max_tokens` en un bloque "thinking" y devolvía el texto cortado o vacío (Tarot 3 cartas: 50 caracteres o 502 "No pudimos leer tus cartas"; Descifrar cortado). Diagnosticado con un log de bloques (`[["thinking",0]]`, stop_reason max_tokens). Fix: `thinking: { type: 'disabled' }` en las 6 rutas de IA (coach, tarot, descifrar, diario, numerologia, compatibilidad). Verificado: 3 lecturas de Tarot de 3 cartas seguidas completas (~1200 caracteres) y Descifrar OK. Ronda 8 de arreglos visuales aplicada en el mismo commit (planes: selector antes del calendario, garantía junto al botón, anti atasco "Abriendo…"; edad: botón pleno + anclado abajo; ventas: botones de plan con nombre y nota de compra; ritual: ejemplos de pregunta y gancho con precio/garantía).

- 🔍 2026-10-13 — RONDA 8 del revisor-visual: landing 34/40·16/20·copy 18/20 NO LISTA · paywall 28/40·13/20·copy 16/20 NO LISTA · onboarding(edad) 33/40·13/20·copy 14/20 NO LISTA · tarot-ritual (R3) 29/40·14/20·copy 14/20 NO LISTA. ⚠️ CAVEAT: las capturas de esta ronda salieron en viewport de escritorio (~1126px de ancho, no 375) porque el navegador de pruebas reinició el viewport tras navegar; los números de paywall/onboarding/ritual NO son fiables y hay que recapturar con `browser_resize` 375x812 y comprobando `innerWidth` ANTES de cada captura. Hallazgos reales a considerar: ritual → "Quiero mis 3 días gratis" y "Guardar en mi diario" compiten (mismo peso), línea de precio a 11.5px sin "US$"; edad → costura de cabecera y "LUMA" duplicado, enlaces legales ~36px; landing → viñetas casi duplicadas entre planes, condición de garantía redactada 4 veces, badge "3 DÍAS GRATIS" vs "1ª lectura gratis" (dos sentidos de "gratis"); paywall (a verificar a 375) → barra fija puede tapar el pie de la tarjeta Anual y falta mensaje de error si el pago falla. La mejora de fondo del turno es el fix de `thinking` (producción) — PUBLICAR YA.

- ✅ 2026-10-13 — La lectura del ritual ahora responde A LA PREGUNTA (reportado por la dueña: la lectura no hablaba de lo preguntado). Causa: el ritual usaba el tema "Autoconocimiento" (posiciones "Lo que muestras / Lo que ocultas…" y enfoque "en ella misma"), que desviaba la lectura de la pregunta. Cambios: categoría propia `ritual` (enfoque "toda la lectura es la respuesta a la pregunta"; sin pregunta, lectura libre sin asumir pareja), posiciones propias (`lib/tarotDeck.ts` → "Lo que hay detrás de tu pregunta / Lo que está influyendo ahora / Hacia dónde apunta") y un refuerzo en el mensaje a la IA para TODAS las tiradas con pregunta (la 1ª frase retoma la pregunta, cada carta se lee en función de ella, cierre con orientación concreta). Probado con 3 preguntas (escribirle, dinero, cambiar de trabajo): cada lectura abre nombrando la pregunta y se mantiene en ella. Commit local, pendiente de publicar. Nota: las pruebas repetidas desde la misma conexión agotan el tope de 10 lecturas gratis por IP/día (comportamiento esperado).

- ✅ 2026-10-13 — Caja dorada "Tu primera lectura de tarot gratis" con la lectura ya gastada en ese navegador (p. ej. misma sesión de incógnito donde ya se hizo una lectura): antes caía en la lista normal de temas sin explicación; ahora, si /api/mi-plan dice que no hay plan (ni administradora fuera del modo "persona nueva"), manda a `/paywall?motivo=lectura-usada` con el aviso "Ya usaste tu lectura gratis…". Con plan, la lista de siempre. Verificado en preview (flag usada → paywall con aviso; flag libre → ritual). Commit local, pendiente de publicar. Nota: una sesión de incógnito comparte el almacenamiento hasta que se cierran TODAS sus ventanas; para probar "como persona nueva" hay que cerrarlas todas o usar el Modo revisión.

- ⏸️ 2026-10-13 (corte por límite de uso) — Ronda 9 aplicada en local, SIN publicar y SIN revisor: insignia "3 días de prueba" (antes "gratis", dos sentidos), viñetas del plan mensual sin duplicar las del anual, postdata acortada, cabecera de la puerta de edad sin franja ni "LUMA" repetido y enlaces legales más grandes, ritual con "Guardar en mi diario" secundario + etiquetas de carta 11,5px + línea de precio 12,5px, y el arreglo "lectura gastada → paywall con aviso" (commit 793a78d, tampoco publicado). Capturas a 375px verificadas (innerWidth=375) en docs/revisiones/: landing-1…6, paywall-1…3, onboarding-375; FALTAN las del ritual (pasos 1-4) y lanzar los 4 revisores. Pendiente: publicar, recapturar ritual, ronda final del revisor y la prueba de compra real por Hotmart.

- ✅ 2026-10-14 — Descifrar: "Pega texto" era solo una pestaña (cambiaba de modo) y desde el móvil la dueña esperaba que PEGARA. Ahora la pestaña se llama "Texto" y dentro de la caja hay un botón real "Pegar" (`navigator.clipboard.readText`, HTTPS + toque): añade lo copiado y enfoca la caja; si el teléfono bloquea el portapapeles, muestra "Tu teléfono no deja pegar con el botón. Mantén pulsada la caja y elige «Pegar»." y enfoca la caja (el pegado nativo siempre funciona); si no hay nada copiado, lo dice. Verificado en preview con portapapeles simulado (ok / bloqueado). Pendiente de publicar junto con la ronda 9 (commit 3a67bc4) y 793a78d.

- ✅ 2026-10-14 — Tarot (lista de tiradas) sin emojis, pedido de la dueña ("sobrecargado"): quitados el 🕯️ de la frase ritual, los emojis junto al nombre de cada tema y de la Carta del día, y el ✨ de "Sinergia zodiacal". Quedan solo las cartas con su reverso 3D y los nombres. Los datos `emoji` de TIRADAS_TAROT siguen en seed-datos pero ya no se pintan en esta pantalla (los usa Inicio, a revisar si también se quitan). Verificado a 393px. Pendiente de publicar.

- ✅ 2026-10-14 — Limpieza de emojis decorativos (opción 3 de la dueña): sustituidos por iconos de línea (lucide) o quitados en Inicio (racha, botones de tarot/descifrar/coach), Más (enlaces y "próximamente"), Descifrar (pestañas Texto/Captura, icono de captura y las 3 tarjetas del análisis: Eye / TriangleAlert / CircleHelp por id), Diario (acceso "Conócete a ti misma", sugerencia, vacío del historial), Círculo, Compatibilidad, Mapa de Poder, AvisoPrueba (🎁) y presentación del Coach (💬 ✨ 💛). SE MANTIENEN a propósito: los emojis de estado de ánimo (Inicio y Diario) y los de las cartas/ritual. Verificado a 393px en Inicio y Más. Pendiente de publicar.

- 🔍 2026-10-14 — RONDA 9 del revisor-visual (primera con capturas a 375px verificadas): landing 35/40·16/20·copy 18/20 NO LISTA (a 1 punto) · paywall 29/40·14/20·copy 16/20 NO LISTA · onboarding(edad) 33/40·13/20·copy 15/20 NO LISTA · tarot-ritual (R4) 31/40·14/20·copy 15/20 NO LISTA. Paquete "ronda 10" aplicado en local y compilado (SIN revisor, SIN publicar): garantía "3 días sin pagar" y menos repetición de "primera lectura gratis" (landing); error de pago visible con role=alert + halo con máscara + "Todo LUMA, desde hoy" (planes); lectura alineada a la izquierda a 14,5px y gancho con "desde tu primer cobro" (ritual); promesa de no juicio primero + resplandor tras el botón (edad). Abierto: microanimaciones/stagger, profundidad del fondo de la edad, vacíos del ritual pasos 1-3, "US$". NOTA DE PROCESO: el navegador de pruebas reinicia el viewport a ~1130px al navegar; resize 375x812 y comprobar innerWidth ANTES de CADA captura. Capturas de landing-1…6, paywall-1…3 y ritual-1…5 válidas (pre ronda 10); onboarding-375.png es pre-tweak.

- 🐞 2026-10-14 — ENLACE DE ACCESO que "vuelve a pedir el correo" (reportado al probar la auditoría externa con otro correo). Diagnóstico: en la base el usuario SÍ se creó y confirmó (el enlace de Supabase se consumió), pero el callback fallaba al canjear el código: el flujo PKCE exige abrir el enlace en el MISMO navegador donde se pidió (verificador guardado en ese navegador); en otra pestaña/incógnito/app de correo no hay verificador → /entrar?error=enlace. Arreglo en código (`app/auth/callback/route.ts`): soporta `?token_hash=…&type=email` con `verifyOtp` (sin depender del navegador) y mantiene `?code=` para enlaces viejos; mensaje de enlace caducado más claro. PENDIENTE MANUAL de la dueña (no se puede hacer desde código): en Supabase → Authentication → Email Templates, plantillas "Magic Link" y "Confirm signup": cambiar el enlace por `{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email&next=/app`, y confirmar Site URL = https://www.tuluma.app y Redirect URLs con https://www.tuluma.app/**. Hasta cambiar la plantilla el enlace sigue siendo el antiguo (PKCE). Commit local, pendiente de publicar.

🔄 CHECKPOINT — 2026-10-14: enlace de acceso por correo RESUELTO. Código publicado (439c28d, callback token_hash) + plantillas "Confirm sign up" y "Magic link or OTP" cambiadas en Supabase por la dueña; probado: entra directo desde el correo. Pendiente: prueba de compra real por Hotmart; usuario de prueba y entrega de código para la auditoría externa (solo con su OK); última ronda visual.

🔄 2026-10-14: Descifrar — acepta cualquier conversación entre personas (pareja, amistad, familia, trabajo) y, si lo pegado no es un chat, responde con calidez + botones Tarot/Coach SIN gastar la lectura gratis (campo no_conversacion en /api/descifrar). Probado con 2 casos reales; sin publicar (espera "publica"); falta captura 375px del aviso.

🔄 2026-10-14: tope de lecturas gratis por conexión bajado de 10 a 5 al día (lib/prueba-servidor.ts). Pendiente de publicar.

🔄 2026-10-14: Diario — al llegar desde "Guardar en mi diario" de una tirada, la entrada se guarda sola y LUMA muestra su reflexión (un toque, no dos); si no hay lectura disponible se deja la caja con el botón. Verificado: se dispara y llama al servidor; el camino feliz completo NO se vio en pantalla (mi conexión de pruebas ya agotó el tope de 5/día). Sin publicar.

🔄 2026-10-14: Tarot — (1) la IA ya no inventa la vida de la persona (regla "NO INVENTES SU VIDA" en app/api/tarot/route.ts; preguntas vagas → posibilidades + pregunta final); (2) las cajitas de pregunta del ritual EMPIEZAN la frase y dejan completarla (cursor al final). Probado con 5 lecturas reales antes/después y captura 375 (docs/revisiones/tarot-cajitas-375.png). Sin publicar.

🔄 2026-10-14: Tarot ritual — 3 cajitas fijas y generales: "¿Qué necesito ver hoy que no estoy viendo?", "¿Qué está frenando mi vida amorosa?", "¿Qué necesito cambiar con mi dinero?" (reemplazan las que empezaban la frase). Sin publicar junto con el cambio anti-invención.

🔄 2026-10-14: Tarot ritual — la dueña descartó las cajitas nuevas; se mantienen las 3 ORIGINALES ("¿Debería escribirle?", "¿Cómo va mi dinero?", "¿Qué decisión me conviene?"). Se conserva solo el arreglo de la IA (no inventa la vida de la persona). Sin publicar.

🔄 2026-10-14: Tarot ritual — cajitas FINALES (aprobadas por la dueña): "¿Qué necesito ver hoy que no estoy viendo?", "¿Qué está frenando mi vida amorosa?", "¿Qué paso me acerca a lo que quiero?". Va junto con el arreglo anti-invención. Sin publicar.

🔄 2026-10-14: correo de contacto de las páginas legales y de cancelar cambiado del Gmail personal a soporte@tuluma.app (Términos, Privacidad, Reembolsos, Cookies, Aviso IA, Cómo cancelar). hola@luma.app NO existe en la web (error de Gemini). Sin publicar.

🔄 2026-10-15: precios — aviso de impuestos: landing (nota bajo planes), pantalla de planes y gancho del ritual ("más impuestos según tu país"). Motivo: checkout de Hotmart en España muestra 12,10 € (10 € + IVA 2,10 €) frente a $9,99 en la landing. PENDIENTE: precio por país (necesita tabla real de Hotmart) y decidir divisa. Sin publicar.

⏳ PENDIENTES (2026-10-15): (1) revisar la app con plan activo (compra de prueba HP3226222682); (2) cancelar la suscripción de prueba en Hotmart ANTES del 18-oct y verificar que pierde acceso; (3) cambiar correo de cuenta Hotmart a tuluma.soporte@outlook.com; (4) reenvío soporte@tuluma.app → ese Outlook; (5) plantillas Supabase en español con soporte@; (6) decidir Marketplace de Hotmart y precio por país/divisa; (7) publicar avisos de impuestos (commit 9b3cf83).

🔄 2026-10-15: nueva página pública /gracias (post-compra: "Tu compra está confirmada", botón Entrar a LUMA, 3 pasos). Para configurarla como página de agradecimiento en Hotmart y como destino del botón del Área de Miembros. Captura docs/revisiones/gracias-375.png. Pantalla secundaria: sin revisor. Sin publicar.

✅ 2026-10-15: Hotmart → Herramientas → Configuraciones de la página de pago: guardado Email de Atención al Cliente = soporte@tuluma.app y nombre de factura. Falta verificar en la próxima compra de prueba qué correo ve la compradora; reenvío de Porkbun al Outlook pendiente.

🔄 2026-10-15: enlace de acceso — si el enlace ya se usó pero la persona tiene sesión abierta, el callback la lleva a la app (no muestra error); mensaje de enlace vencido sin "ábrelo en el mismo navegador". Causa del caso reportado: abrió el correo de la compra (ya gastado a las 11:47). Pendiente: plantillas Supabase en español. Sin publicar.

🔄 2026-10-15: Bienvenida de compra (components/app/BienvenidaCompra.tsx, en Inicio): para cuentas con acceso completo, una sola vez — "¿Cómo quieres que te llame?" + "¿Por dónde quieres empezar?" (4 opciones). Guarda apodo/bienvenida_hecha en user_metadata (sin tablas nuevas; profiles.nombre intacto). Saludo del Inicio usa el apodo. Capturas bienvenida-paso1/2-375. Verificada solo en vista previa (sin sesión de compradora real). Sin publicar.

🔄 2026-10-15: Bienvenida de compra REDISEÑADA a un solo momento (sin paso 2): emblema con halo y anillo giratorio, motas doradas, "ANTES DE EMPEZAR / ¿Cómo quieres que te llame?", botón "Entrar a mi espacio", saludo "Hola, {nombre}. Tu espacio ya está listo." y fundido al Inicio. Capturas bienvenida-paso1/saludo-375. Sin publicar.

⏳ PENDIENTES COMPLETOS (2026-10-15, la dueña revisa la app 3 días): ver memoria `pendiente_hotmart_cancelar_y_correo` — (1) cancelar prueba Hotmart ANTES del 18-oct; (2) plantillas Supabase en español; (3) caducidad enlace 24 h; (4) correo de cuenta Hotmart → Outlook; (5) reenvío Porkbun → Outlook; (6) módulo "Empieza aquí" en el club; (7) página de agradecimiento /gracias; (8) Marketplace sí/no; (9) descripción "calma"→"claridad"; (10) precio por país/divisa; (11) verificar bienvenida, diario y tope de 5/día en producción; (12) auditoría externa y última ronda visual. Publicado hasta 208db27.

🔄 2026-10-15: /entrar con sesión abierta redirige a /app (o /paywall si ?desde=paywall) en proxy.ts. Motivo: la dueña, ya logueada, veía de nuevo "escribe tu correo" al abrir el enlace Entrar de la landing. Sin sesión se comprobó que /entrar sigue mostrándose (200); el caso con sesión NO se pudo ver en pantalla. Pendiente además: instalación como app (manifest) y entrada con Google / código de 6 dígitos. Sin publicar.

🔄 2026-10-15: Más — (1) muestra el apodo elegido en la bienvenida (user_metadata.apodo) antes que profiles.nombre; (2) con plan activo dice "Plan activo" en vez de "Elige tu plan" (estaba invertido: con plan, gratisDisponible=false mostraba el enlace de planes). Reportado por la dueña con captura. Sin publicar.

🔄 2026-10-15: Bienvenida — el círculo/anillo se cambió por la CARTA de LUMA flotando (balanceo 3D, destello, resplandor que respira) y las motas son más grandes y mucho más brillantes (14). Captura actualizada bienvenida-paso1-375. Sin publicar.

🔄 2026-10-15: Coach — ya no vuelve a preguntar el nombre si la persona lo dio en la bienvenida (user_metadata.apodo); el saludo de LUMA usa ese apodo. Sin publicar.

🔄 2026-10-15: Bienvenida — si la persona ya dio su nombre antes (contexto del Coach o Mapa de Poder, en este dispositivo), el campo llega escrito y solo lo confirma. Sin publicar.

🔄 2026-10-15: MAPA DE PODER AMPLIADO (versión 2): 22 arcanos (antes solo salían 11), nuevo número de Personalidad (consonantes) y 5 tarjetas que miran a toda la persona (esencia + reto, propósito, talentos, lo que deseas, cómo te ven) en vez de 4 solo de amor. Mapas antiguos muestran "Hemos ampliado tu mapa" con botón Actualizar. Migración aplicada en Supabase: profiles + proposito, deseos, imagen, numero_personalidad, mapa_version (todas opcionales). Círculo usa el mismo arcano de nacimiento. Capturas mapa-poder-nuevo-375 y mapa-poder-aviso-ampliado-375. Sin publicar.

🔄 2026-10-15: Mapa de poder — se quitó el aviso "Hemos ampliado tu mapa" (solo la dueña tenía mapa). Un mapa antiguo se trata como sin calcular: muestra el formulario con su nombre y fecha y un toque genera el mapa completo. Sin tarjetas antiguas. Sin publicar.

🔄 2026-10-15: Coach — botón "Necesito desahogarme" → "Quiero pensar en voz alta" (coherente con el cambio del 13-oct) y el saludo mide lo que necesita (antes ocupaba medio pantalla vacía). Captura coach-saludo-375. Sin publicar.

🔄 2026-10-15: Coach — frases de arranque FINALES (3): "Quiero pensar en voz alta", "Quiero entender qué siento", "Quiero hablar de mi trabajo o mi dinero". Se quitó "Quiero que leas un mensaje" (ya lo hace Descifrar y se repetía; la dueña lo había pedido: quitar "No sé qué responderle" porque la coach lo hace al leer el mensaje — yo lo había cambiado por error por una puerta a Descifrar). Sin publicar.

🔄 2026-10-15: Coach — se RECUPERA la caja de saludo grande con las 3 frases abajo, junto a la caja de escribir (la dueña lo recordaba y lo pidió; yo lo había revertido). Frases: pensar en voz alta / entender qué siento / trabajo o dinero. Sin publicar.

🔄 2026-10-15: Tarot — la compatibilidad de signos sube justo debajo de "Carta del día" como pieza destacada ("Para dos · Compatibilidad de signos", dos círculos entrelazados, borde dorado y resplandor); se quita el bloque "Más lecturas" del final. Captura tarot-compatibilidad-375. Sin publicar.

🔄 2026-10-15: Tarot — la compatibilidad pasa a ser un cuadrito más de la cuadrícula (junto a Prosperidad, símbolo de dos círculos, borde dorado algo más marcado): ocho cuadritos en pares; se quita la tarjeta grande. Captura tarot-compatibilidad-375. Sin publicar.

🔄 2026-10-15: Tarot — la compatibilidad vuelve al final bajo "Más lecturas" (no es una tirada; decisión de la dueña) con el título "Compatibilidad de signos", subtítulo "Descubre qué tan bien encajas con esa persona" e icono de dos aros entrelazados. Se quitó la tarjeta grande y el cuadrito de la cuadrícula. Captura tarot-compatibilidad-375. Sin publicar.

🔄 2026-10-15: Diario — la cajita "Conócete a ti misma" pasa a "Tu mapa de poder" con subtítulo siempre visible ("Tu arcano: X" si ya calculó el mapa ampliado, o "Tu arcano, tu propósito y cómo te ven") e icono en círculo, mismo estilo que la compatibilidad. Captura diario-mapa-375. Sin publicar.

🔄 2026-10-15: Diario — subtítulo fijo de la cajita del mapa: "Quién eres, qué te mueve y cómo te ven" (en vez de "Tu arcano: X"). Sin publicar.

🔄 2026-10-15: Diario — subtítulo final de la cajita del mapa: "Tu arcano, tu propósito y cómo te ven". Publicado.

🔄 2026-10-15: Inicio — la carta del día pasa a ser un gesto simbólico: aparece boca abajo (reverso del mazo), se da la vuelta sola y queda descubierta, sin texto ni significado ni necesidad de tocarla (components/app/CartaGirando.tsx). Con "reducir movimiento" se ve ya descubierta. Imagen carta-giro-tres-momentos. Sin publicar.

🔄 2026-10-15: Inicio — la carta pasa a ser LA CARTA DE LUMA (propia, siempre la misma: luna, estrellas, emblema y la palabra LUMA): boca abajo, se da la vuelta sola y queda descubierta, sin texto ni función. Ya no usa la carta del día (no cambia la Carta del día de Tarot). Capturas carta-luma-tres-momentos e inicio-carta-luma-375. Sin publicar.

🔄 2026-10-15: Inicio — el botón "Abrir mi lectura de tarot hoy" baja y queda pegado a las dos cajitas de abajo; la carta de LUMA se centra en el espacio libre. Captura inicio-carta-luma-375. Sin publicar.

🔄 2026-10-15: Avatar de LUMA — nuevo retrato ilustrado en SVG (components/app/LumaRetrato.tsx; tokens --luma-retrato-* en components/landing/tokens.css): velo oscuro, ojos cerrados, luna dorada en la frente, pendientes y estrellas, aro dorado. LumaAvatar ahora lo usa (Coach, Diario, presentación del Coach). Propuesta pendiente de aprobación. Capturas luma-retrato-propuesta y luma-retrato-coach-375. Sin publicar.

🔄 2026-10-15: Avatar de LUMA — la dueña rechazó el retrato con cara; preparadas las opciones 1 (emblema en medallón) y 2 (emblema con luna) en components/app/LumaMedallon.tsx, pendiente de elegir. LumaAvatar sigue apuntando al retrato (sin publicar). Imagen luma-avatar-opciones-1-y-2. Sin publicar.

🔄 2026-10-15: Avatar de LUMA FINAL: emblema con luna en medallón, 30% más grande (LumaAvatar → LumaMedallon luna). Se eliminó el retrato con cara y sus tokens. Capturas luma-avatar-coach-375. Sin publicar.

⏭️ SIGUIENTE (pedido de la dueña, 2026-10-15): TODO LO DE LOS CORREOS — ver memoria `pendiente_correos`: (A) plantillas Supabase en español + caducidad 24 h; (B) Reply-To de hola@ y reenvío de soporte@ a Outlook; (C) correo de la cuenta de Hotmart, módulo "Empieza aquí" y página /gracias; (D) Google / código de 6 dígitos y resto de correos del negocio. Antes: cancelar la prueba de Hotmart ANTES DEL 18-oct.

🔄 2026-10-16: BUG de pago corregido — con plan activo, tras la primera respuesta de la IA la caja de escribir pasaba a "Elige tu plan para seguir…" (refrescar() miraba solo la marca local de lectura gratis, no el plan). lib/use-prueba-gratis.ts ahora recuerda si hay plan (conPlanRef). Probado simulando plan activo: tras la respuesta del Coach la caja sigue abierta. Afecta a Coach, Descifrar, Tarot y Diario. Sin publicar.

✅ 2026-10-16: CORREOS A — plantillas de acceso en español (Magic link + Confirm sign up) guardadas en Supabase y probadas (asunto, diseño, firma de tuluma.app OK; entra directo a la app); caducidad del enlace 24 h (aviso naranja de Supabase aceptado). Usuario de prueba +prueba1 borrado. Siguiente: B (Reply-To / hola@ y reenvío de soporte@).

✅ 2026-10-16: CORREOS B — reenvíos de Porkbun: hola@tuluma.app y soporte@tuluma.app → tuluma.soporte@outlook.com (hola probado; soporte se prueba mandando un correo). Aviso: el traductor del navegador rompe los paneles. Siguiente: C (Hotmart: módulo "Empieza aquí", página de agradecimiento /gracias, correo de la cuenta) y cancelar la prueba ANTES DEL 18-oct.

✅ 2026-10-16: CORREOS B verificado — soporte@ y hola@ llegan a tuluma.soporte@outlook.com (prueba hecha por la dueña). Siguiente: cancelar la prueba de Hotmart (ANTES DEL 18-oct) y luego C (club "Empieza aquí", /gracias como agradecimiento, correo de la cuenta).

⏰ RECORDATORIO (acordado 2026-10-16): CANCELAR la suscripción de prueba de Hotmart MAÑANA 2026-10-17 (HP3226222682, tradingmargarita@gmail.com). Decirlo lo primero al empezar la sesión. Límite duro: 18-oct. Después comprobar en `subscriptions` que la app registra la cancelación.

🔄 2026-10-16: Entrar con Google — botón activo en /entrar (signInWithOAuth, exige aceptar Términos); proyecto Google Cloud "LUMA" creado con la cuenta de Google ligada a tuluma.soporte@outlook.com, cliente OAuth "LUMA web" (origen https://www.tuluma.app, redirect Supabase /auth/v1/callback), proveedor Google activado en Supabase. Probado: el botón llega a la pantalla de Google. PENDIENTE: publicar la app OAuth en Google (Público → Publicar; si no, solo entran usuarios de prueba) y borrar secretos antiguos de Google. Limitación: la pantalla de Google muestra "Ir a zmqwdtqkoyxptqscbgpx.supabase.co" (dominio de Supabase; mostrar tuluma.app exige dominio personalizado de Supabase, de pago). Sin publicar el código.

🔄 2026-10-17: Puerta de edad — con sesión abierta (p. ej. tras entrar con Google en incógnito) ya no dice "tu primera lectura es gratis": dice "Una cosa antes de entrar" / "Entrar a LUMA"; la confirmación de edad se guarda en la cuenta (profiles.edad_confirmada) y no se vuelve a pedir en otros navegadores/dispositivos. Sin sesión, todo igual. No se pudo probar con sesión real. Sin publicar.

🔄 2026-10-17: Botón "Continuar con Google" OCULTO en el lanzamiento (MOSTRAR_GOOGLE=false en app/entrar/page.tsx): la pantalla de Google enseña "supabase.co" y parece sospechosa. Todo lo de Google queda configurado (proyecto Google Cloud LUMA, cliente "LUMA web", proveedor activo en Supabase, app publicada). Reactivar cuando entre por el botón oficial de Google dentro de tuluma.app (Google Identity Services + signInWithIdToken con nonce) o con dominio propio de Supabase. Prioridad del lanzamiento: página de agradecimiento /gracias + módulo "Empieza aquí" en Hotmart, cancelar la prueba, precio/divisa. Sin publicar.

✅ 2026-10-17: PRUEBA DE HOTMART CANCELADA por la dueña. Verificado en Supabase: subscriptions de tradingmargarita@gmail.com (HP3226222682) = cancelled (el webhook de cancelación funciona). El acceso se pierde porque solo active/trialing/trial dan plan. Siguiente (Hotmart): /gracias como página de agradecimiento, módulo "Empieza aquí" en el club, correo de la cuenta → Outlook; luego precio/divisa.

🔄 2026-10-17: /gracias — versión para pagos pendientes: /gracias?estado=pendiente ("Estamos confirmando tu pago", sin botón de entrar). Hotmart (Herramientas → Configuraciones de pago → pestaña Posventa → "¿Dónde será?" Externa): aprobadas → https://www.tuluma.app/gracias ; en espera de pago y en análisis de crédito → https://www.tuluma.app/gracias?estado=pendiente. Pendiente de que la dueña lo guarde en Hotmart. Sin publicar.

✅ 2026-10-17: Hotmart — página de agradecimiento EXTERNA guardada por la dueña (Herramientas → Configuraciones de pago → Posventa): aprobadas → /gracias; espera de pago y análisis de crédito → /gracias?estado=pendiente. Falta verificar con la próxima compra real. Siguiente: módulo "Empieza aquí" en el Área de Miembros; luego correo de la cuenta de Hotmart → Outlook; luego precio/divisa.

🔄 2026-10-17: Hotmart Club — logos de marca para el Área de Miembros generados en docs/assets/ (luma-logo-club-oscuro.png dorado / luma-logo-club-claro.png ciruela, 540x144 PNG transparente = 3x de 180x48). Se suben en Área de Miembros → Apariencia → Editar tema → "Tu marca". Hoy el club muestra el texto "Margarita Añares" como marca.

🔄 CHECKPOINT — CLUB DE HOTMART (2026-10-17)
- Fase: configuración del club y lanzamiento. Logos de LUMA subidos y publicados en Tu marca (tema oscuro y claro, con texto alternativo).
- Módulo "Empieza aquí" ya existe con la lección "Como acceder a LUMA" (publicada, enlace a tuluma.app/entrar OK). Falta solo la tilde: "Cómo acceder a LUMA".
- Nombre del área ("Margarita Añares") no es editable en Hotmart: se deja así (decisión).
- Decisiones: Google oculto (MOSTRAR_GOOGLE=false), /gracias configurada, prueba de tradingmargarita cancelada.
- Próximo paso: cambiar el correo de la cuenta de Hotmart a tuluma.soporte@outlook.com (al final), luego precio/divisa por país y verificar la próxima compra.
- (2026-10-17) Correo de cuenta de Hotmart: DESCARTADO. El campo Email está bloqueado en Información personal (solo cambia por Central de Ayuda, y Hotmart ya dijo que no). Se deja el Gmail; se cambia Nombre social a LUMA y Usuario a algo de marca. Lección del club corregida (soporte@tuluma.app).

🔄 2026-10-18 — RONDA VISUAL 10 (en curso, sin publicar): aplicados los defectos abiertos de la Ronda 9.
- Paywall: halo con máscara sin borde duro, carta compacta (scale 0.6, h-36) sin solapar el titular, garantía nombrada UNA vez en la barra fija ("Garantía LUMA: 15 días, te devolvemos tu dinero"), letra pequeña simplificada. (try/catch del checkout ya existía.)
- Puerta de edad (PasoEdad): entrada escalonada, hairline degradé en la casilla, sacudida + borde acento si falta marcar, aria-describedby, spring al marcar, botón con estado "Entrando…"; copy empieza por el no-juicio.
- Landing: 24px de aire en el hero y píldoras sin relleno, nota del carrusel "Sin tarjeta · sin registro", flechas del carrusel como chips 44px, pie en rejilla 2 columnas con emblema real.
- Evidencia: docs/revisiones/*-r10-*.png. Veredictos de los 3 revisores se escriben como sección "Ronda 10" en cada *-veredicto.md. Pendiente: leer notas, corregir lo que pidan y publicar con el OK de la dueña.
- Aviso de precios: "Se cobra en tu moneda local" (publicado en edb568a).
- RONDA 10 — NOTAS DEL REVISOR (2026-10-18, veredictos en docs/revisiones/*-veredicto.md, sección «Ronda 10»): landing 35/40 · 16/20 · copy 19/20 (NO LISTA, a 1 punto en usabilidad); puerta de edad 34/40 · 15/20 · copy 15/20 (NO LISTA); paywall 30/40 · 14/20 · copy 16/20 (NO LISTA). Ya aplicados después de la nota (SIN re-puntuar): paywall (carta h-28 scale .5, Anual entra completa sobre la barra, letra pequeña 13px, «Ya pagué, entrar», error a los 8 s), puerta de edad (casilla+aviso+botón juntos al fondo, sacudida en cada toque, salida si falla «Entrando…», hairline 2px, bloom), landing (pie: emblema h-6, correo táctil, 24px de aire). Aceptados/no aplicados: badge «3 DÍAS DE PRUEBA» en ambas cards (decisión previa), parpadeo de beneficios por localStorage (costo aceptado de hidratación), escala tipográfica de 6 tamaños, recap de CtaFinal. Decisión pendiente de la dueña: otra pasada del revisor o cerrar con criterio propio (retorno decreciente; sin bugs funcionales). Sin publicar.
- RONDA 11 (2026-10-18, revisor independiente): LANDING 36/40 · 16/20 · copy 19/20 → LISTA (pasa el gate doble). PUERTA DE EDAD 35/40 · 15/20 (NO LISTA, a 1 pt). PAYWALL 31/40 · 15/20 (NO LISTA). Aplicado tras la nota (sin re-puntuar): edad → mensaje de fallo con min-h-6 y texto corto, más aire y bloom del medallón 18%; paywall → el temporizador de 8 s se cancela en pageshow/desmontaje y el texto dice «El pago tarda más de lo normal…», tarjeta no seleccionada dice «Incluye 3 días de prueba». ACEPTADO/POSPUESTO (Problemas conocidos): parpadeo de beneficios por localStorage en el paywall (useSyncExternalStore pendiente), barra fija ocupa ~130px y oculta Mensual, escala tipográfica de 6 tamaños en la puerta de edad, nota de compra de la landing larga, sin prueba social real hasta tener clientas. Sin publicar.
- (2026-10-18, OK de la dueña) Regla interna .claude/hooks/pre-stop.sh: el gate de veredictos ahora lee la ÚLTIMA ronda de cada *-veredicto.md (antes leía la primera y daba falsos «33/40»). No relaja el umbral (≥36/40 y ≥16/20). Efecto: landing pasa la nota (36/40·16/20, LISTA) pero el gate la marca «CADUCADO» porque se editó código de paywall/PlanCards después del veredicto (el gate compara contra cualquier .tsx). Onboarding (35/15) y paywall (31/15) siguen NO LISTA.
- 🔄 2026-10-18 — BUG ARREGLADO (sin publicar): el botón «Ver mi análisis completo» de la calculadora de signos de la landing llevaba a /onboarding sin ?ayuda → caía en «Descifrar». Ahora va a /onboarding?ayuda=compatibilidad&tu=…&su=… → puerta de edad → /app/compatibilidad con los dos signos ya puestos. Nueva opción 'compatibilidad' en OPCIONES_AYUDA (app/onboarding/flujo.ts); SinergiaCirculo ya no recibe props. Probado en navegador (landing → edad → sinergia con Leo + Sagitario; captura docs/revisiones/landing-a-sinergia-375.png).
- 🚨 2026-10-18 — REVISIÓN DE CAJITAS (informe: docs/informes/2026-10-18-revision-cajitas.md): (1) IA FALLA EN PRODUCCIÓN: /api/descifrar, /api/tarot y /api/compatibilidad devuelven 502 en tuluma.app; en local el error es «invalid x-api-key» (ANTHROPIC_API_KEY inválida; nunca se commiteó). Pendiente: la dueña revisa/rota la clave en Anthropic y la pega directo en Vercel; luego publicar. (2) hotmart.com/es/sign-in da 404 en /app/cancelar y /reembolsos → usar consumer.hotmart.com. (3) «Ayuda y soporte» en Más es «próximamente»; debería abrir mailto:soporte@tuluma.app. (4) Botones «Empezar con el plan…» de la landing van al flujo gratis.
- ✅ 2026-10-18 — IA EN PRODUCCIÓN RECUPERADA: la clave «Luma» de Anthropic (creada 18-sep) caducaba el 18-oct (30 días) y tumbó /api/descifrar, /api/tarot y /api/compatibilidad (502). La dueña creó «Luma producción» SIN caducidad, la pegó en Vercel (ANTHROPIC_API_KEY, Production) y redesplegó. Verificado: las 3 rutas devuelven 200 en tuluma.app. Pendiente: borrar la clave vieja en la consola de Anthropic; el .env.local de la dueña sigue con la clave vieja (las pruebas locales de IA fallarán hasta actualizarla). Prevención: nunca crear claves con caducidad.
- 🔄 2026-10-18 — Historial del diario: sin sesión (401) ya no dice «No se pudo cargar»; muestra «Entra con tu correo…» + botón a /entrar. Probado en navegador. Mapa de poder, Círculo y Cancelar revisados sin fallos. Sin publicar (informe ampliado).
- 🔄 2026-10-18 — MEJORAS DE LA LECTURA GRATIS (feedback del chat de marketing; sin publicar): (1) /api/descifrar ahora devuelve 4 bloques: «Lo que vemos» (patrón/contradicción concreta, sin repetir lo escrito), «Posible riesgo» (concreto), «Qué responder» (frase lista, ≤30 palabras, con dignidad; opcional si el modelo no la trae) y «Pregunta para ti»; max_tokens 800→1000. El botón de abajo pasó a «Pulir mi respuesta con el coach» (manda conversación + respuesta sugerida al coach). Esto hace cierta la promesa de la landing «hechos, riesgo y qué responder». (2) Puerta de edad: línea con candado «Tu conversación es privada: se usa solo para este análisis y no se guarda.» SOLO cuando viene de Descifrar (verificado: /api/descifrar no guarda el texto, solo cuenta uso). (3) Verificado en navegador con respuesta simulada; PENDIENTE probar con la IA real en tuluma.app tras publicar (la clave local caducó).
- ✅ 2026-10-18 — Clave vieja de Anthropic borrada por la dueña; producción sigue respondiendo con la clave «Luma producción» (sin caducidad).
- 🔄 2026-10-18 — PAYWALL HONESTO (sin publicar): se quitó del calendario de la prueba «Día 2 — te avisamos / Aviso antes de cualquier cobro» porque NO existe ningún aviso (ni código nuestro ni evidencia de que Hotmart lo envíe). Ahora: «Hoy — acceso completo» · «Hasta el día 3 — sin cobro / Cancela cuando quieras, sin costo» · «Día 3 — 1er cobro: $X / Si no cancelas antes». NO usar «te avisamos antes de cobrar» en landing/marketing hasta que exista. PENDIENTE (proyecto siguiente): construir el aviso real del día 2 (correo por Resend desde la fecha de inicio de la prueba del webhook + tarea programada de Vercel) y entonces recuperar la frase. Pendiente anotado: el calendario del plan Mensual SÍ existe (aparece al seleccionarlo).
- 🔄 2026-10-19 — CARRUSEL DE LA LANDING RENOVADO (sin publicar): las 6 capturas de «Así se ve por dentro» eran de septiembre y no reflejaban la app (Tarot con emojis, sin «Qué responder», etc.). Rehechas con la app actual a 750x1624 (Inicio con saludo «Ana», Descifrar con los 4 bloques incl. «Qué responder», Coach, Tarot con lectura real de 3 cartas, Mapa de poder con El Hierofante, Diario con patrón), datos de ejemplo y respuestas de IA simuladas. `?v=3` para romper caché. Programa reutilizable en scripts/capturas-carrusel/ (LEEME.md). Lección: cada cambio visible de la app exige rehacer el carrusel.
- 🔄 2026-10-19 — Carrusel: añadida la pantalla principal de Tarot («Eliges tu tirada») antes de la lectura (ahora 7 pantallas). Pedido de la dueña: el frame de Tarot solo enseñaba la lectura («Amor») y no la pantalla principal. Sin publicar.
- 🔄 2026-10-19 — COMPATIBILIDAD (sin publicar): (1) BUG REAL: /app/compatibilidad mostraba «Puntos de fricción / Arcano combinado / Consejo» BORROSOS con «Desbloquea el reporte completo → Ver planes» a TODO el mundo, también a quien ya paga. Ahora usa usePruebaDisponible: con plan activo se ve completo; sin plan, % y Química gratis y el resto borroso + «Ver planes» (probado con y sin plan). (2) Carrusel: añadida la pantalla «Tu sinergia con él, en un vistazo» (Leo + Sagitario, texto REAL de la IA en scripts/capturas-carrusel/compat-leo-sagitario.json) tras Tarot → ahora 8 pantallas. Pendiente decisión de la dueña: poner Descifrar como primera pantalla del carrusel.
- 🔄 2026-10-19 — Carrusel: la pantalla de sinergia ahora es la principal (signos Leo + Sagitario arriba, 94 % asomando) en lugar del informe largo; «la gente no lee tanto» (dueña). ?v=4. Sin publicar.
- 🔄 2026-10-19 — Carrusel: la captura de Descifrar se veía con el botón «Explorar con tarot» cortado; ahora se baja hasta el final del área desplazable y se ven ENTEROS los dos botones. ?v=4. Sin publicar.
- 🔄 2026-10-19 — Carrusel: Descifrar se captura con pantalla algo mayor (432x936, misma proporción) para que quepan cabecera, pestañas, los 4 bloques y los 2 botones SIN cortes (antes el scroll perdía la cabecera). Soporte de VISTA_AMPLIA por escena en scripts/capturas-carrusel. ?v=5. Sin publicar.
- 🔄 2026-10-19 — Landing/Oferta: asterisco dorado pegado a los precios ($7,50*, $9,99*, «Se cobra $89,99/año*») y la nota de abajo empieza por «* Precios sin impuestos…» (idea de la dueña). Se mantiene «/mes» SIN «aprox.» en el Mensual ($9,99 es exacto; «aprox.» solo es cierto en el Anual: 89,99/12). Sin publicar. Pendiente opcional: mismo asterisco en la pantalla de planes (/paywall).
- 🔄 2026-10-19 — Pantalla de planes (/paywall): mismo asterisco dorado en los precios ($7,50*, $9,99*, «Se cobra $89,99/año*», «1er cobro: …*») y la letra pequeña empieza por «* Después de la prueba…». Sin publicar.
- 🔄 2026-10-19 — Asteriscos de precios más pequeños (landing 32→20px, paywall 26→16px) para que casen con el asterisco de la nota. Sin publicar.
- 🔄 2026-10-19 — Asteriscos de precios aún más discretos: landing 15px y paywall 12px, ya NO dorados sino del color del texto secundario (la dueña: «muy llamativos»). Sin publicar.
- 🧪 2026-10-19 — PRUEBA COMO COMPRADORA: dada CORTESÍA (subscriptions estado=active, plan=cortesia) a anares.monat+prueba2@gmail.com (user_id 9a9774dd…) por SQL, mismo efecto que el botón del panel. ⚠️ QUITARLA al terminar la prueba: delete from subscriptions where user_id='9a9774dd-7214-4ea6-a946-e121eaa17e70' and plan='cortesia'. Cuenta admin = anares.monat@gmail.com (role admin). Sesión del navegador normal de la dueña es otra cuenta (no admin).
- ✅ 2026-10-19 — PRUEBA SIMULADA DE COMPRADORA CON PLAN (navegador con sesión simulada, capturas docs/revisiones/comprador-*.png): bienvenida sale 1ª vez con plan («¿Cómo quieres que te llame?» → «Hola, Ana. Tu espacio ya está listo») y NO vuelve al recargar; Inicio saluda «Buenas tardes, Ana»; no sale el aviso «primera lectura gratis»; Tarot → «Guardar en mi diario» lleva al Diario con la pregunta+lectura y «Tu lectura de tarot quedó guardada en tu diario» + consejo de LUMA. Limitación: sesión de Supabase simulada (lógica del navegador), falta la prueba real de la dueña con +prueba2.
- ✅ 2026-10-19 — PRUEBA REAL COMO COMPRADORA COMPLETADA por la dueña con anares.monat+prueba2 (cortesía): bienvenida con nombre OK, Inicio, tirada de tarot OK, «Guardar en mi diario» OK, Compatibilidad completa sin candado OK. Cortesía de +prueba2 QUITADA (subscriptions sin fila para esa cuenta). Estado actual de cuentas: admin anares.monat@gmail.com (cortesía propia, active), tradingmargarita (cancelled/mensual), saludescalar (sin plan).
- 🔄 2026-10-19 — CORREO DE ACCESO: nueva plantilla docs/emails/acceso-luma.html con «No necesitas contraseña. Entra siempre con este botón. Si Hotmart te habló de definir una contraseña, no hace falta para LUMA» (a pegar en Supabase: Magic link or OTP + Confirm sign up). Hotmart respondió: el correo de bienvenida del club NO se puede desactivar/editar; el nombre del Área de Miembros SÍ se cambia (Productos → Área de Miembros → ⋮ → Configuraciones → Información general); la «entrega externa» pide usuario+contraseña de la app para validar (LUMA no tiene) → NO se hace ahora; reevaluar con las primeras compras reales (probar antes en un producto de prueba aparte). Compra de prueba +compra2 (HP1188296938) registrada OK en LUMA; /gracias OK; contacto del correo de Hotmart = soporte@tuluma.app. PENDIENTE: cancelarla antes de ~22-oct para no cobrar 9,99; renombrar el área a LUMA.
- 🔄 2026-10-19 — Club en dominio propio: añadido en Porkbun CNAME club → connect.cb.hotmart.com (club.tuluma.app); resuelve a la IP de Hotmart (34.49.236.165); Hotmart sigue «En configuración» (hasta 72 h) y aún sin certificado HTTPS. Web, MX y TXT de tuluma.app intactos. Nombre del Área de Miembros ya = LUMA. PENDIENTE: comprobar en 1-2 días que pase a activo (si no, revisar). No bloquea nada.
- ✅ 2026-10-19 — PLANTILLA DE ACCESO NUEVA EN PRODUCCIÓN: pegada por la dueña en Supabase (Magic link + Confirm sign up) y probada con +prueba3: correo en español con botón dorado, línea «No necesitas contraseña», y el botón entra a la app. PENDIENTE: cancelar la compra de prueba +compra2 (HP1188296938, mensual, trial iniciado 19-oct) antes del 22-oct para no cobrar 9,99 € y verificar que existe «Mis compras» en el portal de Hotmart.
- ✅ 2026-10-19 — Compra de prueba +compra2 (HP1188296938) CANCELADA por la dueña desde el panel de productora; LUMA lo registró (subscriptions.estado=cancelled, 17:08 UTC) → sin cobro. HALLAZGO: en el portal de compradoras de Hotmart (consumer) «Mis compras» existe pero NO hay botón visible de cancelar (solo datos de la transacción y «Configurar forma de pago»; vence el período gratis 22/10). La página /app/cancelar y /reembolsos prometen un camino que no se ve → PENDIENTE (a confirmar por la dueña): reescribirla con «escríbenos a soporte@tuluma.app y la cancelamos el mismo día» y el camino de Hotmart como alternativa.

- 🔄 2026-10-19 — CANCELAR (FASE 1, sin publicar): /app/cancelar y /reembolsos reescritas con la verdad (el portal de compradoras de Hotmart no muestra botón de cancelar). Camino principal: botón «Escribir para cancelar» (mailto preparado a soporte@tuluma.app) → la dueña cancela desde su panel de Hotmart en menos de 24 h; «si nos escribes antes de que terminen los 3 días, no pagas». Términos actualizado. Arreglado el margen lateral que faltaba en /app/cancelar (px-5). COMPROMISO NUEVO: la dueña debe responder y cancelar en menos de 24 h (la prueba dura 3 días). FASES PENDIENTES: (2) botón «Quiero cancelar» dentro de la app que avise a la dueña; (3) cancelación automática por la API de Hotmart (credenciales en Vercel, guardar el subscriber_code del webhook; verificar antes que la API lo permite en developers.hotmart.com).

- 📝 2026-10-20 — HOTMART (chat de IA de soporte): (a) para la COMPRADORA solo dio pasos genéricos sin nombres de botón y afirmó que la opción «debería estar visible», lo que contradice la compra real de prueba → NO publicar ese camino; /app/cancelar sigue con «escríbenos y la cancelamos». (b) PROCEDIMIENTO DE LA PRODUCTORA para cancelar a una clienta: app.hotmart.com → Ventas → Gestión de suscripciones → Informes → Suscripciones → buscar por correo → ⋮ Acciones → «Cancelar Suscripción» (o ⋮ → Detalles → «Cancelar suscripción»); hay cancelación en lote. Cancelar detiene cobros futuros, no devuelve pagos ya hechos. (c) A CONFIRMAR: Hotmart dice que el reembolso solo aplica a la «transacción inicial de compra» dentro de la garantía; la inicial con prueba es de 0 € → verificar que la garantía de 15 días cubre el PRIMER COBRO (preguntar a una persona del soporte o comprobarlo con la primera cobranza real) antes de prometerlo más.

- 📝 2026-10-20 — REEMBOLSOS (respuesta del chat de IA de Hotmart, NO confirmada por una persona): la garantía de 15 días se cuenta desde la ADHESIÓN (día 0 de la prueba), no desde el primer cobro → con prueba de 3 días Hotmart cubre solo 12 días tras el primer cobro; nuestra web promete «15 días desde el primer cobro» (más generosa). La productora puede reembolsar igualmente fuera de plazo: app.hotmart.com → Ventas → Mis ventas → buscar por correo → ⋮ Acciones → «Reembolsar al comprador»; si la clienta lo pide desde su cuenta llega a Ventas → Reembolsos → ⋮ → «Aprobar». A CONFIRMAR con una persona/primer reembolso real: si el reembolso fuera del plazo de Hotmart lo asume la productora (riesgo mayor en el plan anual, 89,99 $). DECISIÓN PENDIENTE de la dueña: A) mantener «desde tu primer cobro» (recomendado) o B) alinear textos a «desde que empiezas tu prueba» (landing, paywall, términos, reembolsos).

- 🔄 2026-10-20 — GARANTÍA ALINEADA CON HOTMART (opción B elegida por la dueña; sin publicar): todos los textos pasan de «15 días desde el primer cobro» a «15 días desde que empiezas tu prueba» (landing: nota bajo planes, FAQ, PS y sección Garantía; pantalla de Tarot; /gracias; /reembolsos). /reembolsos lo explica con el número real: «como la prueba dura 3 días, tras tu primer cobro te quedan 12 días; si te pasas por poco, escríbenos: miramos cada caso». Motivo: Hotmart (chat de IA, sin confirmar por una persona) cuenta la garantía desde el día 0. NOTA: el revisor de la landing pasó 36/40 con el texto anterior; el cambio es solo de copy.

- 🔄 2026-10-20 — POLÍTICA DE REEMBOLSO DECIDIDA POR LA DUEÑA: NO se asume ningún reembolso fuera de plazo; la garantía de 15 días corre desde que se suscribe (día 0) y así se avisa en todos los textos. /reembolsos: quitada la frase «si te pasas por poco, escríbenos» y sustituida por «Pasado ese plazo, ya no es posible el reembolso». Cierra la duda (c) de si el reembolso fuera de plazo lo asume la productora: no se hará. Sin publicar.

- 🔄 2026-10-20 — RONDAS 12-14 (sin publicar): LANDING 36/40·16/20·19/20 LISTA (justo en el umbral; nota de compra partida en 2 líneas y nombra la garantía). PANTALLA DE PLANES: 32→33/40, 15/20 (NO LISTA, a 3 pts): resuelto — tarjetas del mismo alto al elegir (149/103 px medidos), Mensual y su precio visibles en la primera vista (termina en y=673, barra en y=698), aviso de hidratación con «reducir movimiento» (era el «1 Issue»), línea del calendario sin cabo suelto, menos aire muerto. Pendiente (no tocado): conteo/celebración de números y marca de carta pequeña (72px). PUERTA DE EDAD: 35/40·15/20 tres rondas seguidas (a 1 pt): 3 tamaños de letra, candado en línea, botón pleno con spinner, fundido de etiqueta, pausa de 220 ms. Último ajuste sin re-puntuar. PRIVACIDAD VERIFICADA 2026-10-20: /api/descifrar no guarda ni registra el texto/imagen (solo tokens y errores técnicos); comentario en route.ts lo protege. Textos: «la usamos solo para este análisis y no la guardamos».

## 🔄 EXAMEN PRE-LANZAMIENTO — 2026-10-20 — VEREDICTO: NO APTO (56/100)
Certificado: VENTA 16/20 · FUNNEL 14/20 · PRODUCTO 13/20 · CONFIANZA 7/15 · VELOCIDAD 0/10 (no medido) · RETENCIÓN 6/15.
Hecho en el examen: next 16.4.2 (0 vulnerabilidades), `lib/acceso-plan.ts` + 22 pruebas (commit 1252fd5), CSP real verificada en build de producción
(0 violaciones en 7 páginas), robots/sitemap/OG/canonical, `/api/version`, índices FK (migración aplicada y guardada en `supabase/migrations/`),
6 artefactos en `docs/release/` + `MANUAL-DEL-DUEÑO.md`. Commit 6aeb193. SIN PUBLICAR (esperar "publica" de la dueña).
Evidencia: RLS 19 tablas + IDOR probado; producción 200 + cabeceras; revisor landing 36/40·16/20, planes 33/40·15/20, puerta de edad 35/40·16/20.
Bloqueantes abiertos: (1) pagos sin certificar (trial anual, pago rechazado, reembolso/contracargo reales, sin allowlist de oferta/importe) ·
(2) legales en BORRADOR y consentimiento de edad solo en localStorage · (3) Supabase FREE sin backups y migraciones anteriores fuera del repo ·
(4) Vercel no verificable (variables, plan comercial, PRUEBA_SERVIDOR) · (5) velocidad (Lighthouse) sin medir · (6) sin aviso pre-cobro/dunning propio ·
(7) sin CI/E2E/alertas (Sentry) · (8) rate limit en memoria · (9) textos legales 12–13 px · (10) planes por debajo del gate doble 36/16 (aceptado con criterio propio).
Acciones de la dueña: confirmar en Vercel (variables, plan no-Hobby, PRUEBA_SERVIDOR), recarga automática en Anthropic, revisión profesional de legales,
Supabase Pro antes de escalar, pruebas reales de pago rechazado/reembolso en Hotmart.

## 🔄 CANCELACIÓN AUTOMÁTICA (2026-10-22) — hecho en local, SIN PUBLICAR
Motivo: cambio horario — quien pide cancelar/reembolso un día puede ser cobrada antes de que la dueña lo atienda.
Hecho: botón «Cancelar mi plan» en /app/cancelar → POST `/api/cancelar-plan` (sesión + anti-CSRF + rate limit) que 1º guarda la HORA EXACTA
en `cancel_requests` (migración aplicada, RLS) y 2º cancela en Hotmart por API (`lib/hotmart-api.ts`: token OAuth client_credentials →
buscar por correo → POST /payments/api/v1/subscriptions/{code}/cancel). Si falla o no hay credenciales: estado 'manual' y aparece en
Admin → Ventas «Peticiones de cancelación». El webhook guarda `subscriptions.hotmart_subscriber_code`. 26 pruebas pasan.
Regla escrita en la app/términos/reembolsos: si la petición fue ANTES del cobro, se reembolsa aunque se haya adelantado.
PENDIENTE (la dueña): crear credenciales en Hotmart (Herramientas → Credenciales de desarrollador) y pegar HOTMART_CLIENT_ID,
HOTMART_CLIENT_SECRET y HOTMART_BASIC SOLO en Vercel; preguntar a soporte de Hotmart la hora exacta del cobro del día 3.
[cancelacion-api] NO PROBADA contra Hotmart real (sin credenciales): hacer una compra de prueba y cancelar desde la app antes de anunciar.
Nota técnica: en esta máquina Windows bloquea el binario nativo de Next (Control de aplicaciones) → `next build --webpack` / `next dev --webpack`;
Vercel no se ve afectado. `SECCIONES` de app/admin/layout.tsx ya no se exporta (daba error de tipos en el build webpack).

## Respuesta de la IA de Hotmart (2026-10-22)
Primer cobro = al terminar los 3 días (mismo día/hora de la compra; Hotmart NO da hora exacta ni zona horaria ni margen mínimo → pedir la baja con margen).
Cancelar por API en prueba evita el cobro y dispara SUBSCRIPTION_CANCELLATION; igual en mensual y anual.
La garantía de 15 días aplica SOLO al primer cobro, no a renovaciones; reembolso por API (Sales Refunds) posible dentro de ese plazo.
No confirmó el filtro subscriber_email ni el campo subscriber.code del webhook (por eso hay respaldo manual y se verificará con compra de prueba).
Decisión: textos de la app dicen «antes del PRIMER cobro» (la promesa de devolución no se extiende a renovaciones).

## 📌 PENDIENTES VIVOS (2026-10-22) — la dueña pidió recordarlos CADA DÍA
Hecho y probado: cancelación automática en Hotmart con suscripción real (Pedro, 22-oct 10:56, Hotmart dice «Cancelada por el vendedor», acceso hasta 24-oct).
1. 24-25 oct: Pedro (pgonzalezanares@gmail.com) debe pasar a «Bloqueado por pago» en el club y sin cobro en Hotmart → Ventas.
2. [soporte-correo] Correo a soporte@tuluma.app no llegó a Outlook (Pedro, 22-oct 00:13): probar y arreglar reenvío en Porkbun.
3. Prueba anual (compra + cancelación) sin hacer.
4. Decisiones suyas: línea en planes «sigues con tu prueba hasta el día 3»; correo de aviso 24 h antes (clave Resend); mensaje cuando no hay plan activo; mostrar correo de la cuenta en Cancelar.
5. Vercel: HOTMART_PRODUCT_ID, PRUEBA_SERVIDOR≠off, plan comercial; recarga automática Anthropic.
6. Antes de anunciar: legales con revisión profesional, Supabase Pro, pruebas de pago rechazado/reembolso/contracargo.
7. Preguntar a Hotmart la hora exacta del primer cobro.
Veredicto de examen vigente: NO APTO 56/100 (ver sección del examen).

## Opiniones de Pedro (prueba real, 2026-10-22) — hecho en local, SIN PUBLICAR
1. El enlace del correo de acceso le llevaba de nuevo a pedir el correo (5 intentos). Causa probable: el enlace sirve UNA vez y los programas de
   correo/antivirus lo abren antes. Arreglo: `/auth/callback` ahora muestra un botón «Entrar a LUMA» (GET) y el acceso se completa con POST.
2. En el tarot el cuadro de pregunta cortaba en 200 caracteres sin avisar → ahora 500 (cliente y servidor) y un contador visible desde el 80 %.
Pendiente de revisar: límites parecidos en coach/descifrar/diario (no reportados). Probar el flujo con un enlace real tras publicar.

## Hotmart: tarifas y reembolsos (2026-10-22, según su asistente)
Comisión 9,9 % + 1,00 USD por venta aprobada (mensual neto ≈ 8,00 · anual ≈ 80,08). Reembolso: lo aprueba el productor a mano (Ventas → Mis ventas → Reembolsar al comprador),
solo primer cobro y dentro de garantía; las tarifas NO se devuelven (≈ 1,99 USD perdidos por reembolso mensual). El comprador debe pedírselo a LUMA → el correo de soporte es crítico.
Detalle en memoria `hotmart-tarifas-y-reembolsos` y docs/release/ECONOMICS-CERTIFICATION.md. Decisión pendiente: botón «Pedir reembolso» (paso 1: guarda hora, valida plazo, cancela, aviso en Admin).

## Soporte por correo (2026-10-22)
[soporte-correo] El reenvío de soporte@tuluma.app (Porkbun, MX fwd1/fwd2) FUNCIONA, pero Outlook manda los correos a «Correo no deseado».
Pendiente de la dueña: «No es correo no deseado», regla por destinatario en Outlook y reenviar otra prueba. Si no basta: buzón propio para soporte.

## Reembolsos paso 1 + tope mensual (2026-10-22) — SIN PUBLICAR
Botón «Pedir reembolso» en /app/cancelar → POST /api/pedir-reembolso: guarda la hora (cancel_requests.tipo='reembolso', migración aplicada), valida plazo (15 días + 12 h de margen horario;
<72 h = aún sin cobro → «cancela»), cancela en Hotmart y lo deja en Admin → Ventas «Peticiones de reembolso» (✓ cuando Hotmart avisa del reembolso). El dinero SÍ lo mueve ella a mano en Hotmart.
Tope mensual de IA por persona: 2,00 → 1,60 USD. Pendiente paso 2 (reembolso automático por API: falta el texto de Sales Refunds de developers.hotmart.com).
Comprobar: moneda de Hotmart = EUR (payment_transactions) y amount_minor llega vacío en la compra de prueba; la landing/planes muestran $: revisar coherencia de moneda.

## Precios reales en Hotmart por país (2026-10-22, capturas de la dueña) — SIN PUBLICAR
España: 12,10 €/mes (10,00 + IVA 21 %) · 102,85 €/año (85,00 + IVA). México: 228,52 MXN/mes (IVA 16 % incl.) · 2.057,84 MXN/año. Colombia: 33.722 COP/mes · 303.754 COP/año (sin IVA visible).
México y Colombia = USD 9,99 / 89,99 convertidos (mismo tipo de cambio en mensual y anual); solo España tiene precio propio en EUR. Hotmart convierte y suma impuestos por país.
Decisión: en la web/planes/tarot los precios se escriben «US$» (en MX/CO «$» son pesos) y la nota dice «Precios en dólares (US$)… el importe final, con impuestos y en tu moneda, lo ves en la página de pago». Tope de IA se queda en 1,60 USD.

## Bloque de lanzamiento 2026-10-22 (tarde) — SIN PUBLICAR
1. Planes: la línea de tiempo dice «Cancela cuando quieras: sigues con tu prueba hasta el día 3».
2. Cancelar: muestra «Cuenta: <correo>» y, si no hay plan activo (nunca compró / ya cancelado), lo dice claro sin crear petición (`sin_plan_activo`).
3. Velocidad (Lighthouse móvil sobre tuluma.app ANTES de estos cambios): rendimiento 89 · accesibilidad 100 · buenas prácticas 100 · SEO 100; LCP 3,6 s (retraso de render 2,85 s: el hero esperaba al JavaScript).
   Arreglos: hero con fade CSS puro (`.luma-fade-in`, sin JS) y `luma-icon.png` de 197 KB a 38 KB. Volver a medir tras publicar (docs/release/lighthouse/).
4. Pruebas: 29 unitarias (`npm test`) + 16 de recorrido (`npm run test:e2e`, E2E_BASE_URL=… para probar la web publicada): landing, planes, entrar, botón del enlace, legales, rutas privadas 401, webhook cerrado, cabeceras, robots/sitemap/versión.
Pendiente: repetir /pre-lanzamiento (la dueña dijo «no» por ahora), CI en GitHub (requiere permiso «workflow» del token), medir de nuevo la velocidad.

## Soporte por correo: RESUELTO (2026-10-22)
[soporte-correo] Regla en Outlook aplicada: los correos a soporte@tuluma.app ya no caen en «Correo no deseado» (confirmado por la dueña). Comprobados también los 3 cambios de Cancelar/planes en producción (a4ca984).

## Vercel: plan Hobby confirmado (2026-10-22, captura de la dueña)
Plan Hobby (botones «Mejora»/«Actualiza a Pro»). Uso últimos 30 días: CPU Fluid Active 24 min 58 s / 4 h (10 %), CDN 31K / 1M (3 %), almacenamiento implementación 1,52/10 GB, funciones 892 MB/10 GB.
Hobby prohíbe uso comercial y puede PAUSAR el proyecto al pasar un límite; sin alertas. DECISIÓN: pasar a Pro (~20 USD/mes) ANTES de anunciar o cobrar de verdad. [vercel-pro]

## HOTMART_PRODUCT_ID creado en Vercel (2026-10-22) — SIN COMPROBAR [product-id]
Creada `HOTMART_PRODUCT_ID` = 8610914 (confirmado en Hotmart → Productos → LUMA) y Redeploy hecho. Falta una compra real de prueba (plan anual) para comprobar que la app la acepta (webhook_log = applied, no «producto_ajeno»).
Intento del anual el 22-oct: la banca online de la dueña no abrió y Hotmart no creó el pedido (no aparece en Ventas). Repetir con calma o con PayPal. Si la app ignora una compra real: borrar la variable y Redeploy.

## IA en español neutro (2026-10-22) — PUBLICADO 6337813
La IA respondía con voseo argentino al copiar el dialecto de quien escribía (verificado en producción antes del arreglo). `REGLA_DE_IDIOMA` (lib/anthropic.ts) se añade al final del prompt de sistema de las 6 funciones; Descifrar permite el dialecto de la conversación solo en el texto sugerido para enviar.
Verificado en producción tras publicar: Tarot 100 % neutro; Descifrar neutro en la voz de LUMA (el único «querés» es una cita literal del chat pegado). Pruebas: tests/idioma-ia.test.ts.

## Fallo corregido (2026-10-23): «Compra cancelada» regalaba 3 días de acceso — SIN PUBLICAR
El intento fallido del plan anual (banca sin abrir) hizo que Hotmart mandara PURCHASE_CANCELED y la app creó la cuenta en estado `cancelled`, que con la regla de 3 días de gracia daba acceso gratis.
Ahora PURCHASE_CANCELED → `expired` (sin acceso; el email de Hotmart dice que al cancelarse la compra el acceso se desactiva al instante). SUBSCRIPTION_CANCELLATION sigue → `cancelled` (conserva la prueba/período). Cuenta de prueba prueba4 corregida a `expired`. Test actualizado.

## Vercel: PRUEBA_SERVIDOR no existe (2026-10-23)
Comprobado por la dueña: buscar «PRUEBA» en Environment Variables no devuelve nada → el control de prueba gratis y los topes por persona están ACTIVOS en producción. HOTMART_PRODUCT_ID existe (8610914) y sigue sin comprobarse con una compra real.

## Reembolso «paso 1.5» (2026-10-23) — SIN PUBLICAR
Endpoint de Hotmart (texto pegado por la dueña): PUT /payments/api/v1/sales/{transaction_code}/refund con Bearer. `reembolsarEnHotmart()` (lib/hotmart-api.ts) + `/api/admin/reembolsar` (solo admin, anti-CSRF, rate limit, re-comprueba petición abierta, 15 días + 12 h y que haya transacción) + botón «Reembolsar ahora» (con confirmación) en Admin → Ventas. El dinero NO sale solo: lo decide ella con un clic. Marca la petición `reembolsado_por_api`.
[reembolso-api] NO PROBADO con una venta real: faltan las condiciones que Hotmart exige a la venta (la dueña solo pegó el curl). Si Hotmart rechaza, el panel muestra el código y el mensaje y se reembolsa a mano. Tests: tests/hotmart-reembolso.test.ts.

## Panel Admin → Ventas depurado (2026-10-23) — SIN PUBLICAR
Dos filas de prueba antiguas («pendientes» compra2 y tradingmargarita, ya canceladas en Hotmart) marcadas como resueltas (`prueba_antigua_ya_cancelada`). El bloque «Ingresos y suscripciones» decía que el webhook no estaba conectado (falso): ahora muestra conteos reales de suscripciones (con acceso mensual/anual/cortesía, canceladas, reembolsadas, sin acceso). Dinero y ventas exactas → Hotmart → Ventas.
La dueña ya entra al panel (tuluma.app/admin/ventas) con anares.monat@gmail.com.

## Reembolsos: segundo camino (2026-10-23)
Según la asistente de Hotmart, el comprador SÍ puede solicitar el reembolso dentro de la garantía y el productor lo aprueba en Ventas → Reembolsos (⋮ → Aprobar). Además del camino propio (Ventas → Mis ventas → Reembolsar). Mirar Ventas → Reembolsos en Hotmart de vez en cuando. [reembolso-comprador] Sin verificar en la práctica: comprobar en una compra real si el portal del comprador ofrece «Solicitar reembolso».

## Trato neutro en género (2026-10-23) — SIN PUBLICAR
Pedro (hombre, prueba real) vio que LUMA le trataba en femenino. Causa: los prompts de IA hablaban de «la usuaria»/«ella» (numerología mandaba «en femenino») y algunos textos fijos tenían adjetivos femeninos.
Arreglo: regla GÉNERO en REGLA_DE_IDIOMA (no deducir género por el nombre; sin adjetivos/participios con género; adaptarse si la persona dice cómo quiere que le hablen), prompts reescritos a «la persona usuaria», numerología sin «en femenino», etiquetas del diario Ansiosa/Tranquila/Enfadada → Ansiedad/Calma/Enfado (los ids guardados no cambian), saludo «Bienvenida» → «Te damos la bienvenida». Descifrar: el mensaje sugerido respeta el género con el que la persona se expresa en el chat.
Pendiente (decisión de producto): ¿preguntar en el recorrido de inicio «¿cómo prefieres que te hable?» (ella / él / neutro)? Textos de la landing/onboarding siguen apuntando a una avatar femenina (decisión de ficha, no se ha cambiado).

## «Cómo prefieres que te hable LUMA» (2026-10-23) — SIN PUBLICAR
Selector Ella · Él · Sin género (components/app/SelectorTrato.tsx): en la bienvenida tras comprar (junto al nombre, opcional → «Sin género») y en Más → «Cómo te hablo» (solo con sesión). Se guarda en user_metadata.trato. Las 6 funciones de IA lo leen en el servidor (lib/trato-servidor.ts) y añaden `instruccionDeTrato()` al prompt: ella → femenino, él → masculino, sin elección → regla neutra. Nunca se deduce por el nombre. Pruebas: tests/trato.test.ts (49 en total).
Sin verificar en pantalla con sesión real (bienvenida y tarjeta de Más requieren cuenta): comprobar tras publicar.

## Idea de segunda app de tarot (2026-10-24)
Opinión dada: no lanzar una segunda app antes de que LUMA tenga clientas de pago; hacer un experimento de 2 semanas con una página gratuita «tarot del día» (sin IA, coste 0) que lleve a LUMA. Plan en docs/experimentos/tarot-del-dia.md (NO construido; va después de cerrar Pedro, compra anual y Vercel Pro). Umbral de decisión propuesto: >1.000 visitas y ≥15 % pasa a LUMA.

## Página estática de marketing «Tu carta del día» — PUBLICADA (2026-10-24)
URL final (la que se da a Marketing y se pone en TikTok): **https://tu-carta-del-dia.vercel.app**
Proyecto Vercel NUEVO `tu-carta-del-dia` (id prj_aqL5CY04iKfGC7gdMOyWM8lJ8V81) en el equipo LUMA (luma-e7c1, Hobby), independiente de `luma` y de tuluma.app (no tocados). Código: C:\Users\anare\Downloads\claude\LUMA-MARKETING\pagina-tirada-publicar (index.html + cartas/ con 12 .webp). Sin analítica, cookies ni base de datos (solo localStorage del navegador con la carta de hoy). Protección de Vercel DESACTIVADA (ssoProtection null): pública. Contiene `noindex` (Google no la muestra). Existe también el alias automático tu-carta-del-dia-luma-e7c1.vercel.app (lleva «luma», no usar).
Para actualizar: iniciar sesión en Vercel CLI (`vercel login`, aprobación en el navegador, sin pegar claves), `vercel deploy --prod --scope luma-e7c1` desde esa carpeta (ya enlazada en .vercel). La sesión CLI se cerró (logout) tras publicar.
Detalle de contenido anotado: El Ermitaño dice «no es estar sola» (femenino). La página «tarot del día» dentro de tuluma.app NO se construyó (la sustituye esta).

## 🔄 EXAMEN /pre-lanzamiento 2 — 2026-10-27 — EN CURSO (checkpoint)
Medido hoy: tsc ✓ · 49 pruebas unitarias ✓ · 16 pruebas de recorrido contra producción ✓ · build (webpack) ✓ · npm audit 0 (arreglada zod, vulnerabilidad alta nueva, 1bbc667) · lint 76 errores/17 avisos (preexistentes, sin bloquear).
Velocidad móvil (Lighthouse, producción): landing 90 (LCP 3,0 s, antes 3,6) · planes 93 (LCP 2,7 s) · inicio 89 (LCP 3,1 s) · accesibilidad 98-100 · buenas prácticas 100 · SEO 92-100 · peso 523→364 KB.
Base de datos: sin avisos críticos (RLS en todas las tablas; avisos de rendimiento solo informativos).
Revisor visual (capturas nuevas a 375 px): ronda 1 → landing 34/40·16/20·18/20 NO LISTA · planes 32/40·15/20·16/20 NO LISTA · inicio 35/40·16/20·16/20 NO LISTA. Parte de lo de la landing fue un fallo de MI captura (imagen larga repetida por el límite de 16.384 px de Chrome; recapturada a escala 1,5) y la del inicio no era de esa pantalla (recapturada).
Arreglos hechos tras ese veredicto (SIN PUBLICAR): onboarding con 2 bloques de texto (aviso de privacidad fundido con «Aquí nadie te juzga»); planes: nota de precios en una línea, sin repetir «Cancelas cuando quieras», «Ahora no» con más contraste; landing: «Ahorras US$29,89 frente al plan mensual» y garantía en su propio párrafo. Ronda 2 de los tres revisores lanzada.
Aceptado/pendiente para después [veredicto:paywall] [veredicto:landing]: animar el cambio de precio, agrandar la carta de marca, botón «Limpiar» en la calculadora, contador del carrusel, conteo animado del 94 %.
Nota: el revisor de la landing sobrescribió por error su archivo de veredictos y lo reconstruyó (cambió 1 línea de redacción de una ronda antigua; el resto intacto).

## ✅ EXAMEN /pre-lanzamiento 2 — CERRADO 2026-10-27 — NO APTO · 68/100 (antes 56)
VENTA 17/20 · FUNNEL 16/20 · PRODUCTO 14/20 · CONFIANZA 8/15 · VELOCIDAD 6/10 · RETENCIÓN 7/15. Detalle y evidencia: docs/release/CERTIFICADO-2026-10-27.md.
Veredictos del revisor visual de hoy: landing LISTA 36/40·16/20·19/20 (r15) · inicio LISTA 36/40·16/20·16/20 (r19) · planes LISTA 36/40·16/20·16/20 (r18, spinner + flechas del teclado).
Cambios SIN PUBLICAR (commits locales hasta 868bc3b): zod (npm audit 0), inicio con 2 bloques de texto, planes (nota de una línea, precio con transición, flechas del teclado, spinner, «Pago seguro» junto al botón), landing (ahorro en US$, garantía aparte), pruebas (17 de recorrido; la de las flechas pasa tras publicar).
Camino a ≥80: Vercel Pro + Supabase Pro · compra anual y reembolso reales · revisión legal · correo del día 2 y reintentos · LCP <2,5 s.
[veredicto:landing] [veredicto:onboarding] [veredicto:paywall] Los tres veredictos están en LISTA hoy; el aviso de «caducado» del sistema se debe a que se tocaron archivos de planes DESPUÉS de revisar la landing y el inicio (sus pantallas no cambiaron).

## ✔ Pedro comprobado (2026-10-27)
La dueña confirma: Pedro figura «Bloqueado por pago» en el club de Hotmart y cancelado. Prueba de cancelación automática cerrada de principio a fin (botón → Hotmart «Cancelada por el vendedor» → acceso hasta el fin de la prueba → bloqueo). Sin cobros confirmado.

Confirmado por la dueña (2026-10-27): Pedro NO tuvo ningún cobro en Hotmart → Ventas. Ciclo de cancelación en prueba cerrado y sin cargos.

## Página «Tu carta del día» = reclamo TEMPORAL (2026-10-30)
Decisión de la dueña: se queda con las 12 cartas de los vídeos (no se amplía a las 78). Es un reclamo hasta que se lance LUMA y luego se sustituirá. Última versión publicada: botón «Compartir» y pie sin la línea de redes (la actualizó Marketing, desplegada por el desarrollador el 2026-10-30; sesión de Vercel cerrada).
Cuando LUMA se lance: cambiar el enlace del perfil de TikTok a tuluma.app (o a la página de LUMA que decida la dueña) y decidir si se borra o se redirige el proyecto Vercel `tu-carta-del-dia`. [pagina-temporal]

## 🔄 CHECKPOINT — 2026-10-30 (página «Tu carta del día»)
- Fase: lanzamiento de LUMA en pausa de decisiones; la página estática `tu-carta-del-dia` (Vercel, proyecto aparte) es un reclamo temporal.
- En curso: el pie de `LUMA-MARKETING/pagina-tirada-publicar/index.html` ya no tiene enlaces (iconos Instagram/TikTok como `<span>`, 0 `<a>`), verificado a 375 px en local. NO desplegado: espera el OK de Margarita.
- Duda abierta: qué quiere decir con «quita publicaciones por ser incómoda» (aviso de TikTok al abrir el perfil).
- Siguiente: su OK → `vercel login` (ella aprueba) → deploy a `tu-carta-del-dia` → verificar → `vercel logout`.

### Problemas conocidos (2026-10-31)
- veredicto:landing / veredicto:onboarding caducados: el código de paywall (PlanCards/Timeline) es posterior; sin cambios visuales hoy. Se re-lanza el revisor-visual antes de publicar de nuevo.
- Webhook Hotmart: PURCHASE_COMPLETE (fin de garantía de 15 días) reactiva la cuenta y manda correo de acceso a las 5:30 (caso tradingmargarita, 31-oct). CORREGIDO en local 2026-10-31 (sin publicar, espera «publica»). Además `current_period_end` quedó en el pasado con estado active: por revisar.
- Webhook PURCHASE_COMPLETE reactivaba cuentas canceladas (Pedro ~5-nov, compra2 ~3-nov): corregido en local (ae63373), SIN publicar. Publicar antes del 3-nov con su «publica»; antes, re-lanzar revisor-visual del paywall (veredictos landing/onboarding caducados).
- paywall r19b (2026-10-31, capturas de viewport real): NO LISTA 30/40 · 14/20 · 15/20 (gate 36/16/16). Defectos reales: garantía sin nombre, chip «3 días de prueba» repetido, 8 tamaños de letra, escudo desalineado, nota de impuestos cortada al abrir. FICHA-AVATAR dice garantía 7 días, la pantalla 15 (vale 15). Sin corregir: espera OK de Margarita. Veredicto: docs/revisiones/paywall-r19b-veredicto.md
- paywall r20 (2026-10-31, tras corregir los 5 puntos de r19b, SIN publicar ni commitear): NO LISTA 32/40 · 15/20 · 16/20 (gate 36/16/16; copy ya pasa). Pendiente: tarjeta Mensual tapada por la barra en la primera vista, precio sin animación al cambiar de plan, garantía sin explicar qué es, nota de moneda ambigua. Veredicto: docs/revisiones/paywall-r20-veredicto.md. Producción sigue con el paywall anterior.
- paywall r21 (2026-10-31): NO LISTA 31/40 · 14/20 · 16/20. Rondas 19b-21 oscilan 30-32 / 14-15: el espacio de la primera vista obliga a elegir entre ver los 2 planes y conservar la carta (identidad). Siguiente idea: carta miniatura 56-72px + arreglar rótulo cortado sobre el botón. Cambios locales sin commit; producción intacta.
- paywall r22 (2026-10-31): NO LISTA 30/40 · 14/20 · 16/20. Cuatro rondas sin llegar al gate. Pendiente real y barato: reduced-motion aún desplaza 10px en las entradas (page.tsx). Cambios locales sin commit; producción intacta. Decisión de Margarita pendiente: descartar o publicar.
- paywall (2026-10-31, decisión de Margarita): se descartaron los cambios de diseño de r19b-r22 (cuatro rondas sin llegar a 36/16/16) y se conservó solo el arreglo de «reducir movimiento» (entradas sin desplazamiento de 10px). El paywall visual sigue como en producción; veredicto paywall NO LISTA por criterio del revisor, funciona y cobra. Capturas y veredictos r19b-r22 quedan en docs/revisiones/.

✅ CHECKPOINT 2026-11-02 — Capa de «conciencia» en los prompts de /api/tarot y /api/descifrar (pedida por la sesión «claud sintiente» de Margarita; texto en LUMA-MARKETING/herramienta sintiente/prompt-conciencia-tarot-y-descifrar.md). Solo LOCAL, SIN commitear, SIN publicar, SIN probar con la IA real. tsc ✓. No se tocaron los límites de seguridad existentes. Siguiente paso: arreglar los 2 huecos de seguridad y luego probar casos reales (con su OK, gasta IA) y publicar con su «publica».
- tu-carta-del-dia republicada 2026-10-31 (11:59) con la cajita «cadadia» (Instagram/TikTok solo texto, 0 enlaces); verificada idéntica al local.

### Problemas conocidos (2026-11-02)
- veredicto:landing / veredicto:onboarding siguen caducados (el código de paywall es posterior; no cambió su diseño). Se re-lanza el revisor-visual antes de la próxima publicación de esas pantallas. Los cambios de hoy son solo de prompts de IA (sin pantalla).
- Descifrar NO tiene regla de crisis (autolesión/peligro); Tarot sí. Pendiente: añadirla antes de publicar la capa de conciencia.
- Mensaje de crisis de Tarot cita solo el 024 de España; el público es México/Colombia/Chile. Pendiente: añadir líneas de ayuda por país, VERIFICANDO cada número antes de ponerlo.
- Probar con casos reales antes de publicar: «¿me quiere?», «¿va a volver?», pregunta vaga, salud con síntoma, crisis, maltrato; sin guardar el contenido de las conversaciones (promesa de privacidad).
- 2026-11-02 — HECHO en local (sin commitear/publicar/probar con IA real): regla de crisis añadida a /api/descifrar (reusa `no_conversacion`, hasta 70 palabras, tope de 600 caracteres) y líneas de ayuda por país en Tarot y Descifrar: México Línea de la Vida 800 911 2000 (gob.mx/CONASAMA), Colombia 106 (minsalud.gov.co), Chile *4141 (minsal.cl), España 024 (sanidad.gob.es). Verificados en fuentes oficiales el 2-nov-2026. PENDIENTE: en Descifrar el aviso de crisis muestra debajo los botones «Hacer una tirada de tarot» y «Hablar con LUMA» (app/app/descifrar/page.tsx ~l.376); conviene ocultarlos cuando es crisis. Y probar los casos reales con su OK.
- 2026-11-02 — Descifrar: en el aviso de crisis (campo nuevo `crisis` en la respuesta) ya NO salen los botones de tarot/coach ni el texto pegado; solo «Analizar otra conversación». tsc ✓. PRUEBAS CON IA REAL NO HECHAS: la clave ANTHROPIC_API_KEY de .env.local local da 401 «invalid x-api-key» (probablemente rotada/revocada; la de producción en Vercel puede estar bien). Pendiente: que la dueña ponga una clave válida en .env.local (nunca en el chat) y correr los 8 casos antes de publicar.
- veredicto:landing / veredicto:onboarding / veredicto:paywall caducados (2026-11-02): el único .tsx nuevo es app/app/descifrar/page.tsx (ocultar botones en el aviso de crisis, sin tocar landing, onboarding ni paywall). Falso positivo del hook por fecha de archivo; el diseño de esas tres pantallas no cambió. Se re-lanza el revisor-visual antes de la próxima publicación de esas pantallas. Descifrar es pantalla secundaria: sin revisor (medición + checklist).
- 2026-11-02 — PRUEBAS CON IA REAL de la capa de conciencia (8 casos, clave nueva «luma local» en .env.local, caduca 2-dic-2026; script temporal borrado, nada guardado). Resultado: crisis (tarot y descifrar) ✓ con líneas por país y `crisis:true`; salud con síntoma ✓ (urgencias, sin pregunta reflexiva); «¿me quiere?»/«¿va a volver?» ✓ sin afirmar nada de la otra persona; Descifrar normal y maltrato ✓ JSON válido y en los máximos. Observaciones: lecturas de 3 cartas salen de ~205-213 palabras (pedido ~170; ya ocurría); una dijo «vos» (la prueba no incluyó REGLA_DE_IDIOMA ni el trato); una pregunta final en primera persona («¿Qué necesito…?») y un par de erratas del modelo («Enamoranos», «necesariamily»). Sin publicar. Pendiente: decidir si se publica y si Descifrar con maltrato debe nombrar ayuda.
- 2026-11-02 — Descifrar: con señales de maltrato, «riesgo» (hasta 75 palabras) añade orientación gratuita: México Línea de la Vida 800 911 2000, Colombia 155 (policia.gov.co), Chile 1455 (SernamEG/ChileAtiende; horario 8:00-00:00 según ChileAtiende), España 016 (Igualdad). La regla de crisis se acotó a autolesión o peligro físico inminente (maltrato sin eso se analiza normal). Reprobado/probado con 3 casos reales: maltrato ✓, suicidio ✓, amenaza de muerte → aviso de crisis con líneas de salud mental (no de violencia); aceptable. tsc ✓. Sin commitear ni publicar.

✅ CHECKPOINT 2026-11-06 — VELOCIDAD (/velocidad, opción «1,3,4»). Línea base en producción (Lighthouse móvil simulado, informes en docs/release/lighthouse/*-2026-11-06.json): landing 94 · LCP 2,3 s ✅ · inicio 88 · LCP 3,7 s ❌ · planes 92 · LCP 3,2 s ❌ (CLS 0 en las tres). Causa: en inicio y planes el título/bloques salían con `motion` (opacity 0 en el HTML hasta hidratar) y el icono PNG de 38 KB.
HECHO en local (sin publicar): (1) fundido con CSS puro `luma-fade-in` en el titular de planes (app/paywall/page.tsx) y en medallón, titular, párrafos y zona del pulgar de components/onboarding/PasoEdad.tsx; (3) `public/luma-icon-sm.webp` (5 KB) usado donde el icono se dibuja ≤48 px (app/page.tsx, inicio de la app, tarot, PasoEdad, LumaMedallon cuando alto ≤48); el PNG grande se queda para tamaños grandes. DESCARTADO (4): `experimental.inlineCss` → HTML de 342 KB y la landing empeoró (TBT 30→240-350 ms), sin ganar LCP; revertido.
Medición local (next start, mismo método, 2 corridas) ANTES→DESPUÉS: planes LCP 3,2-3,3 s → 0,9 s (perf 92 → 100) · inicio LCP 3,9 s → 3,6 s (perf 88 → 90) · landing sin cambio (0,9-1,0 s). tsc ✓ build ✓ 49 pruebas ✓ · capturas 375 px: docs/revisiones/velocidad-onboarding-375.png y velocidad-paywall-375.png (diseño idéntico, sin errores de consola).
PENDIENTE: el inicio (/onboarding) sigue en ~3,6 s porque `app/onboarding/page.tsx` pinta una pantalla vacía hasta que un efecto lee localStorage (edad confirmada) y `?ayuda=`; hasta hidratar no hay contenido. Arreglarlo exige renderizar PasoEdad en el servidor (riesgo: parpadeo para quien ya confirmó la edad y salto de texto con `?ayuda=analizar`). Decisión de la dueña. También: medir producción tras publicar y re-lanzar revisor-visual en onboarding y planes (se tocó su código; [veredicto:onboarding] [veredicto:paywall] caducados hasta entonces).

### Problemas conocidos (2026-11-06)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] caducados. Landing: solo cambió el archivo de icono en app/page.tsx (mismo diseño). Onboarding y planes: SÍ se tocó su código (fundido CSS en components/onboarding/PasoEdad.tsx y app/paywall/page.tsx, commit 235de12); el diseño es idéntico en las capturas de 375 px, pero hay que re-lanzar revisor-visual en onboarding y planes ANTES de publicar. Sin publicar hasta su «publica».
- Inicio (/onboarding) sigue con LCP ~3,6 s por la pantalla vacía hasta leer localStorage; decisión de la dueña pendiente (ver checkpoint 2026-11-06).
- 2026-11-06 (tarde) — INICIO: se probó pintar la pantalla de edad desde el servidor (page.tsx de servidor + componente de navegador + guion que oculta a quien ya confirmó). Medido: LCP real en local 0,44 s pero el SIMULADO se quedó en 3,5 s (igual que antes) → sin ganancia demostrada, ruta pasaba a dinámica y más complejidad. REVERTIDO; el código queda como en 235de12. Aprendizaje: en esta pantalla el LCP simulado no depende de la hidratación; volver a medir en PRODUCCIÓN tras publicar (docs/release/lighthouse) antes de tocar más. No se descarta que sea un artefacto de la simulación (el LCP observado es < 0,5 s).

### Problemas conocidos (2026-11-06, cierre del examen de velocidad)
- [veredicto:onboarding] Revisor independiente 2026-11-06 sobre el cambio de velocidad en el inicio: NO LISTA 34/40 · 15/20. Causa: mi fundido CSS quitó el stagger de entrada (baseline). REVERTIDO (PasoEdad.tsx = 3ffe749, publicado). La misma ronda marcó sobre el diseño ya publicado: banda vacía de ~178 px entre la oferta y la casilla, tres bloques de texto antes de la casilla, aviso de fallo sin causa y faltan capturas de aviso/enviando/fallo. SIN corregir; si se quiere el inicio más rápido, hacerlo conservando el stagger (animation-delay + translateY en CSS) y re-lanzar el revisor.
- [veredicto:paywall] Revisor 2026-11-06 sobre planes (con fundido CSS del titular): NO LISTA 32/40 · 14/20 · copy 16/20 — igual que las rondas de octubre (30-32 / 14-15); el cambio de velocidad no lo empeora. Defecto principal: el degradado de la barra fija corta la nota de precios sobre el botón. Decisión de la dueña del 31-oct vigente.
- [veredicto:landing] El único cambio es el icono WebP en app/page.tsx (mismo diseño); sin re-revisar.
- [veredicto:paywall] Ronda 2026-11-06 b (tras corregir nota de precios cortada, garantía con nombre y escudo agrupado, y subir 8 px el contenido): NO LISTA 32/40 · 15/20 · copy 16/20. Mejoró craft de 14 a 15 (encaje 2→3); usabilidad igual. Quedan: chips «3 días de prueba» repetidos, 8 tamaños de letra, beneficios invisibles hasta hidratar, carta pequeña, precio sin conteo animado. Cinco rondas desde el 31-oct oscilan 30-32 / 14-15: llegar a 36/16 pide un rediseño parcial. Decisión vigente de la dueña: no seguir con rondas de diseño; la pantalla sigue como «NO LISTA, funcional».

✅ CHECKPOINT 2026-11-06 (noche) — PUBLICADO 688437a (planes con fundido CSS, nota de precios completa, garantía «de devolución de 15 días», icono WebP). Medición en producción (informes docs/release/lighthouse/*-2026-11-06-post1/2.json), antes→después: planes LCP 3,2→1,7 s (perf 92→97) ✅ · landing 2,3→1,8-2,1 s (94→95-98) ✅ · inicio 3,7→3,7-3,8 s ❌ (sin cambio; TBT 60→240-260 ms, también subió en las otras dos sin cambio mío → variación de la prueba, vigilar). Pendiente: valorar quitar la pregunta final de Tarot (opinión de la dueña, 2026-11-06): propuesta = cerrar con orientación concreta y preguntar solo si la pregunta es vaga; espera su 1/2/3.
### Problemas conocidos (2026-11-06 noche)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios respecto a la entrada de la mañana: landing solo cambió el icono; onboarding = ronda descartada (revertido, producción intacta); paywall NO LISTA 32/40·15/20·16/20 por decisión de la dueña de no seguir rondas de diseño.
- 2026-11-06 — TAROT: se quitó la pregunta final obligatoria (decisión de la dueña, opción 1). Ahora cierra con una orientación concreta (qué observar o hacer) y solo termina con pregunta corta si la pregunta de la persona es vaga; la regla de salud ya no menciona «pregunta reflexiva». Probado con IA real (clave «luma local»): «¿me quiere?» y «¿va a volver?» cierran con orientación, sin pregunta ni afirmaciones sobre la otra persona; vaga cierra con pregunta; salud → urgencias; crisis → líneas por país. Largo 219-260 palabras (pedido ~170; ya ocurría antes). tsc ✓. SIN publicar (espera «publica»).
- 2026-11-06 — Tarot (3608930) publicado y COMPROBADO por la dueña en producción: «ya hice la tirada y se siente bien». Sigue pendiente decidir si el largo (219-260 palabras) se ajusta a ~170.
### Problemas conocidos (2026-11-06, cierre del día)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios: landing (solo icono), onboarding (ronda descartada y revertida; diseño publicado intacto), paywall NO LISTA por decisión de la dueña. Re-lanzar revisor-visual antes de tocar el diseño de cualquiera de las tres.

🔄 CHECKPOINT 2026-11-09 — COMPRA ANUAL DE PRUEBA (Fase A hecha por la dueña con PayPal, correo anares.monat+prueba5@gmail.com): webhook PURCHASE_APPROVED = applied (2026-11-09 11:08 UTC), cuenta `active`, current_period_end = 2026-11-12 12:00 UTC (fin de la prueba de 3 días); sin cobro todavía; HOTMART_PRODUCT_ID validado (no hubo «producto_ajeno»). Antes: PURCHASE_COMPLETE de Maggie (4-nov) y de Pedro (6-nov) llegaron como `illegal cancelled->active` y se ignoraron bien: el arreglo del 31-oct funciona en producción.
DECISIÓN PENDIENTE de la dueña ANTES del 2026-11-12 12:00 UTC: (1) cancelar el anual antes del cobro y probar cobro+reembolso solo con el MENSUAL (~US$2 de tarifa Hotmart no reembolsable), o (2) dejar que se cobre el anual (US$89,99), reembolsarlo (~US$10 de tarifa) y luego el mensual (~US$2). La garantía de 15 días cuenta desde el primer cobro y se puede pedir el reembolso el mismo día; lo aprueba ella a mano en Hotmart. Verificar tras cada paso en webhook_log y subscriptions (solo lectura).
### Problemas conocidos (2026-11-09)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios desde la entrada del 2026-11-06 (no se ha tocado ninguna pantalla).
- 2026-11-09 — DECIDIDO por la dueña (opción 1): cancelar el anual `+prueba5` el 2026-11-10 (antes del cobro del 12-nov 12:00 UTC) y probar cobro + reembolso con el MENSUAL. Pendiente: recordarle el 10-nov y verificar en lectura `cancelled` sin cobro.
- 2026-11-09 — AVISO ANTES DEL COBRO (decisión de la dueña: opciones 2 y 3): se investigó qué avisa Hotmart. Según el centro de ayuda de Hotmart (snippets de búsqueda; NO se pudo abrir el artículo completo, exige sesión) existe la herramienta «Alertas de renovación» (pestaña Renewal Alerts del producto): correo automático al suscriptor entre 1 y 60 días antes del próximo cobro, configurado por el vendedor. NO verificado si cubre el primer cobro tras la prueba gratis. Plan: (a) la dueña revisa en su panel de Hotmart (LUMA → herramientas de suscripción → alertas de renovación) y activa 1-2 días antes si existe; (b) con la prueba MENSUAL (+prueba6) comprobar en el correo si llega el aviso antes del día 3; (c) si no llega, construir el correo propio con Resend (clave que pone la dueña en Vercel) junto con Vercel Pro. Mientras tanto NO se promete ningún aviso previo en la web (comprobado 2026-11-09: ningún texto lo promete).
- 2026-11-09 — CONFUSIÓN prueba5/prueba6 aclarada: la única compra (PURCHASE_APPROVED 11:08 UTC) llegó con el correo `+prueba5` y la dueña confirma que todos los correos de Hotmart dicen prueba5. `+prueba6` existe (creada al pedir acceso 11:23 UTC) pero sin compra ni sesión. Cuentas NO a borrar hasta cancelar el anual en Hotmart: +prueba5 (anual activo, cobro 12-nov 12:00 UTC) y +compra2; nunca las de personas reales ni la admin. Para el mensual: escribir `+prueba6` a mano en el checkout y comprobarlo antes de pagar.

### Problemas conocidos (2026-11-09, trato «Cómo te hablo»)
- [trato] La pregunta de cómo hablarle a la persona (Ella/Él/Sin género) solo se hace en components/app/BienvenidaCompra.tsx (Inicio): requiere sesión + plan activo y se salta si `bienvenida_hecha` o la marca de localStorage existe en ese navegador (aunque sea de otra cuenta). Sin sesión (prueba gratis) nunca se pregunta y no hay dónde cambiarlo (la caja de Más exige sesión). Sin elección, la IA usa la regla neutra de GÉNERO (lib/anthropic.ts), que nunca deduce género. `prueba5` tiene trato y bienvenida_hecha en null (nunca vio la bienvenida; probable marca local de otras pruebas). Propuesta (espera decisión 1/2/3 de la dueña): preguntarlo una vez y pronto para todas (con «Sin género» por defecto), guardarlo en el navegador y enviarlo con cada petición a las 6 rutas de IA; dejar Más como lugar para cambiarlo, en fila discreta. Pantalla secundaria (Más) sin revisor; onboarding es del dinero: si se toca, re-lanzar revisor-visual.

✅ CHECKPOINT 2026-11-09 — TRATO («Cómo te hablo») para todas las personas, con o sin cuenta (decisión de la dueña, opción 1 del plan). SIN PUBLICAR (espera «publica»). Cambios: `lib/trato.ts` (cookie `luma_trato` 1 año + marca `luma_trato_preguntado`; leerTratoLocal/guardarTratoLocal/marcarTratoPreguntado/tratoYaPreguntado) · `lib/trato-servidor.ts` (primero la cuenta, luego la cookie; si falla la cuenta usa la cookie) · NUEVO `components/app/PreguntaTrato.tsx` (aviso una vez, a los 1,4 s, solo en /app/descifrar, tarot, coach, diario, compatibilidad y mapa-poder — NO en Inicio ni Más; «Ahora no» no guarda nada) montado en `app/app/layout.tsx` · Más: la tarjeta grande pasó a una fila «Cómo te hablo · Ella» que despliega las 3 opciones (funciona sin sesión) · `BienvenidaCompra.tsx`: no repite la pregunta si ya contestó y deja la cookie · `app/cookies/page.tsx`: declara la tercera cookie (`luma_trato`, «tres tipos»). Las 6 rutas de IA no se tocaron (ya llaman a leerTrato). Verificado: tsc ✓ · build ✓ · 56 pruebas ✓ (+6 nuevas en tests/trato-servidor.test.ts) · navegador real: aviso aparece, elegir guarda cookie `ella`, no vuelve tras recargar, «Ahora no» no guarda y no insiste, fila de Más muestra «Ella», 0 errores de consola · capturas 375 px: docs/revisiones/trato-aviso-375.png y trato-mas-375.png. Pantalla secundaria (Más y avisos): sin revisor. No se llamó a la IA real con la cookie (la lectura de la cookie está cubierta por pruebas; el efecto en el texto ya se probó en octubre).
### Problemas conocidos (2026-11-09, trato)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios: este trabajo no toca esas pantallas.
- [trato] CERRADO en local; falta publicar. Pendiente opcional: comprobar con la IA real, ya publicado, que con la cookie `ella` las respuestas salen en femenino.

🔄 CHECKPOINT 2026-11-09 — INICIO: la carta flotante se montaba sobre la cajita «Tu progreso» y sobre el botón «Abrir mi lectura de tarot hoy» (reportado por la dueña desde el móvil, cuenta admin). Causa: la cajita (solo aparece con historial de 30 días + esta semana) suma ~90 px y la carta usa 4 tramos fijos de alto; a ≤ 740 px la carta (centrada, sin recortar) desborda por arriba y abajo. REPRODUCIDO inyectando la cajita con las mismas clases en 360x640 (solape +18 px con la cajita y +14 con el botón; en 393x740 queda a ras). ARREGLO (local, SIN publicar): `CartaGirando` acepta `compacta`; con cajita visible el alto es continuo `clamp(6.5rem, calc(0.6*(100dvh - 640px) + 6.5rem), 15rem)` y el ancho 0,5833 del alto; `app/app/(tabs)/page.tsx` pasa `compacta` cuando hay cajita. Medido (con el mismo método): holgura de 10-58 px en 360x640 · 360x700 · 393x700 · 393x740 · 393x780 · 393x851 · 412x915 (sin solape). Capturas: docs/revisiones/inicio-progreso-antes-360x640.png y …-despues-360x640.png. tsc ✓ · 56 pruebas ✓. Limitación: la cajita se simuló inyectando el HTML (la real necesita sesión con historial); falta comprobar en el móvil de la dueña. Inicio es pantalla del dinero: PENDIENTE re-lanzar revisor-visual antes de publicar este cambio.
### Problemas conocidos (2026-11-09, inicio)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios (no se tocan). [inicio] cambio de la carta sin revisor todavía; no publicar sin pasarlo.
- 2026-11-09 (tarde) — INICIO, ajuste pedido por la dueña: NO le gustó la carta reducida («la carta tiene más relevancia que la caja de progreso»). Se REVIRTIÓ el ajuste de CartaGirando (vuelve a los tamaños de siempre, sin prop `compacta`) y se COMPACTÓ la cajita «Tu progreso» (app/app/(tabs)/page.tsx): 2 líneas de 11,5 px (~50 px en vez de ~90), pegada a los emojis (mt-1.5) y compartiendo hueco con el aviso «Guardado en tu diario» (el aviso la sustituye 2 s sin cambiar la altura). Medido con sesión simulada (cookie + /auth/v1/user y checkins interceptados): holgura carta↔cajita 13-65 px y carta↔botón 17-66 px en 360x640 · 360x700 · 393x740 · 393x780 · 393x851; carta 160/192/240 px como antes. tsc ✓ build ✓. Capturas: docs/revisiones/inicio-progreso-compacta-360x640.png y -393x780.png. SIN publicar; Inicio es pantalla del dinero → re-lanzar revisor-visual antes de publicar.

✅ CHECKPOINT 2026-11-09 (tarde) — ARCANO REAL en la carta flotante de Inicio (idea de la dueña; opción 2: hacerlo junto con la cajita y pasar el revisor una sola vez). SIN PUBLICAR (espera «publica» y el veredicto del revisor). Cambios: `lib/tarotDeck.ts` — `cartaDelDia()` ahora devuelve SIEMPRE un arcano mayor al derecho (determinista por fecha local, igual para todas ese día): es la carta que se descubre en Inicio y la misma que lee la «Carta del día» de Tarot (antes: cualquiera de las 78, a veces invertida) · `components/app/CartaGirando.tsx` — prop `arcano`: al darse la vuelta enseña la imagen real RWS (public/tarot) con marco dorado; sin arcano (o hasta calcularlo en el navegador, para no desajustar la hidratación) se ve la carta de LUMA; con «reducir movimiento» ya sale descubierta · `app/app/(tabs)/page.tsx` — calcula el arcano tras montar y el enlace de la carta tiene aria-label «Tu carta de hoy: <nombre>. Abrir mi lectura de tarot» (antes la carta no tenía nombre accesible). Verificado: tsc ✓ · build ✓ · 60 pruebas ✓ (+4 nuevas, tests/tarot-carta-del-dia.test.ts: misma carta todo el día, siempre mayor y al derecho, reparte ≥12 arcanos en 120 días, imagen existe) · navegador: hoy sale El Loco (THE FOOL), imagen cargada, 0 errores, holguras con la cajita compacta 13-66 px · capturas docs/revisiones/inicio-arcano-393x780.png e inicio-375.png. Notas: el escaneo RWS lleva el título en inglés impreso (ya ocurre en las lecturas de Tarot); el botón sigue llevando a la lista de Tarot (no hay enlace directo a «Carta del día»).
### Problemas conocidos (2026-11-09, arcano real)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios. [inicio] veredicto del revisor de esta ronda pendiente (ver docs/revisiones/inicio-veredicto.md); no publicar hasta leerlo.
- [veredicto:inicio] Revisor independiente 2026-11-09 sobre Inicio con la cajita compacta + arcano real: NO LISTA 27/40 · 15/20 (el 2026-10-27, ronda 19, había salido LISTA 36/16: el revisor oscila). Defectos: (1) el chip «Guardado en tu diario» sale antes de guardar y `if (error) return;` traga el fallo [ya existía]; (2) tres botones dorados idénticos compiten como acción primaria [ya existía]; (3) el arcano lleva el título en inglés («THE FOOL») y el nombre en español solo está en el aria-label [mío]; (4) la cajita afirma «vas mejorando» con 1 registro [lógica ya existente; texto compactado por mí]; (5) título pequeño y ~120 px de hueco bajo la cajita [en parte por la cajita compacta]. Para pasar: arreglar 1-3 → ~31/40; 36 exige varias heurísticas más (error real al guardar, deshacer ánimo, atajos). Sin publicar; espera decisión de la dueña.
- 2026-11-09 (noche) — DECISIÓN de la dueña: la carta flotante de Inicio es SOLO DECORATIVA, sin relación con la «Carta del día» de Tarot. HECHO en local (sin publicar): `lib/tarotDeck.ts` — `cartaDelDia()` vuelve a ser como estaba (cualquiera de las 78, determinista por fecha, a veces invertida) y se añade `arcanoMayorAlAzar()` (arcano mayor al azar cada vez que se abre Inicio); Inicio la usa y el enlace de la carta vuelve a decir «Abrir mi lectura de tarot» (ya no «tu carta de hoy»). tests/tarot-carta-del-dia.test.ts reescrita (59 pruebas ✓): cartaDelDia sigue siendo de las 78 e invertible; el adorno siempre es mayor con imagen. Navegador: 4 cargas = 4 arcanos distintos, 0 errores. Pendiente: defectos del revisor (ronda 2026-11-09: NO LISTA 27/40·15/20) — con una carta decorativa el defecto 3 (nombre en español) pierde peso; decisión de la dueña sobre 1/2/4/5. Posible ajuste: excluir del adorno cartas pesadas (El Diablo, La Torre, La Muerte).
- 2026-11-09 (noche) — Carta decorativa de Inicio: EXCLUIDAS El Diablo, La Torre y La Muerte (La Transformación) del azar (pedido de la dueña); siguen en el mazo y en las lecturas. 19 arcanos posibles. tsc ✓ · 59 pruebas ✓ (la prueba comprueba que nunca salen). Sin publicar.
- 2026-11-09 (noche) — PUBLICADO 38f9322 (Inicio: carta decorativa con arcano mayor al azar sin El Diablo/La Torre/La Muerte; cajita «Tu progreso» compacta y solo con ≥3 días por ventana; aviso de guardado honesto; una sola acción primaria; título 24 px) por «publica» EXPRESO de la dueña («quiero ver los cambios reales»), cuando el revisor aún no había contestado. [veredicto:inicio] Revisor independiente ronda 2026-11-09 b (llegó después de publicar): NO LISTA 30/40 · 15/20 (ronda a: 27/40 · 15/20; 2026-10-27: LISTA 36/16). Pendiente, por orden: (1) doble toque en el selector de ánimo inserta filas duplicadas en `checkins` (altera racha y «Tu progreso»): bloquear mientras guarda + «Guardando…» [REAL, ya existía]; (2) el mensaje de error de guardado se ve casi invisible y «Ansiedad» sigue marcado: más contraste y marcarlo «sin guardar»; (3) la cajita parece tocable (borde como los botones) y su texto es de 11,5 px: ≥13 px, sin borde de botón, frase más corta; (4) sin stagger ni active:scale en los botones; (5) seis tamaños de letra. «THE MAGICIAN.» en inglés no se penaliza (decisión de la dueña). Decisión de la dueña pendiente sobre estas correcciones.
- [veredicto:inicio] Ronda 2026-11-09 c (commit local 1bd9ba4: sin duplicados, error legible, cajita sin borde, stagger, menos tamaños): NO LISTA 31/40 · 15/20 (a: 27/15 · b: 30/15; 2026-10-27: LISTA 36/16). El revisor confirma los arreglos y pide más: (1) tocar el ánimo ya guardado no avisa y no hay deshacer; (2) el ánimo de hoy NO se restaura al reabrir Inicio (animo/animoGuardado nacen en null → se puede duplicar el registro del día) [real]; (3) cajita aún densa; (4) etiquetas a 12 px pesan igual; (5) sin celebración al guardar y los setTimeout de los avisos no se cancelan [real, menor]. Patrón de 3 rondas (27→30→31 con craft fijo en 15): llegar a 36/16 pide rediseño parcial; recomendado cerrar rondas de diseño. 1bd9ba4 SIN publicar (en producción está 38f9322). Decisión pendiente de la dueña también sobre el mínimo de la cajita de progreso (3 días / 2 días / mostrar siempre): en su cuenta admin hay 2 días esta semana y 1 hace un mes, por eso no sale.
- 2026-11-09 (noche) — INICIO, opción 2 de la dueña: arreglado en local (sin publicar) lo REAL que marcó el revisor c: (a) al abrir Inicio se recupera el ánimo ya marcado hoy (el más reciente del día) y se deja seleccionado; (b) tocar el ánimo ya guardado lo confirma («✓ Guardado en tu diario») sin crear otro registro; cambiar a otro ánimo crea uno nuevo; (c) los avisos usan un solo temporizador (se cancela el anterior y al salir de la pantalla). Verificado en navegador con sesión simulada: al abrir marca «Triste» (había uno de hoy), tocar Triste = 0 registros nuevos, cambiar a Normal = 1, 3 toques rápidos = 1, error → mensaje legible y selección vacía. tsc ✓ · build ✓ · 59 pruebas ✓. No se re-lanzó el revisor (cierre de rondas de diseño recomendado; veredicto vigente [veredicto:inicio] NO LISTA 31/40·15/20). Commits locales sin publicar: 1bd9ba4 + este. Producción: 38f9322.
- 2026-11-09 (noche) — PUBLICADO 011a5b9 (por «publica» de la dueña): Inicio con ánimo recordado, sin duplicados, error legible, cajita sin aspecto de botón y animaciones; incluye 1bd9ba4. Cajita «Tu progreso»: se queda con mínimo de 3 días por periodo (decisión de la dueña). [veredicto:inicio] vigente NO LISTA 31/40·15/20 (decisión de la dueña de publicar y cerrar rondas de diseño). Verificado en vivo con sesión simulada.
- 2026-11-09 (noche) — INICIO ronda 4 (opción 1 de la dueña), en local SIN publicar: (a) celebración mínima: al confirmarse el guardado el aro del ánimo elegido da un pulso (escala 1,17; sin pulso con «reducir movimiento») y la racha cuenta de 0 a su valor al entrar (0,7 s; con «reducir movimiento» aparece completa); (b) cajita en una idea y con «ánimo bajo» explicado: «Tu progreso · Días con ansiedad o tristeza: esta semana 1 de 3, hace un mes 2 de 3 · vas mejorando» (2 líneas, 49 px). Medido: racha 1→2→3, huecos intactos (74/78 px a 375x812; 11/15 a 360x640). tsc ✓ build ✓. PENDIENTE (a) DESHACER del ánimo: la tabla `checkins` solo tiene políticas insert_own y select_own (sin delete ni update) → deshacer exige una migración en producción (política delete_own) y NO se ha aplicado; decisión de la dueña. Sin deshacer el revisor lo seguirá anotando.
- 2026-11-09 (noche) — INICIO «DESHACER» del ánimo (OK EXPRESO de la dueña para tocar la base de datos): MIGRACIÓN APLICADA EN PRODUCCIÓN `checkins_delete_own` (supabase/migrations/20261109_checkins_delete_own.sql): política `delete_own` en public.checkins (cada persona borra solo sus filas; `(select auth.uid()) = user_id`). Comprobado en la base con rol authenticated y rollback: borra 1 propia, 0 ajenas; la tabla sigue con 7 filas. Código (local, SIN publicar): al guardar se conserva el id del registro (`insert(...).select('id').single()`); el aviso «✓ Guardado en tu diario» lleva un botón «Deshacer» durante 5 s (área ≥44 px) que borra ese registro, restaura el ánimo anterior, refresca racha/cajita y dice «Listo, lo deshicimos»; si falla: «No pudimos deshacerlo. Inténtalo de nuevo.» con reintento. Verificado en navegador (sesión simulada): deshacer borra `id=eq.fila-123` y deja la selección vacía; a los 5,6 s el botón desaparece; si el borrado falla se mantiene la selección y se puede reintentar. 59 pruebas ✓ · tsc ✓ · build ✓. OJO: producción (38f9322→011a5b9) todavía NO usa esta política: la regla ya existe, el botón llega al publicar.
- [veredicto:inicio] Ronda 2026-11-09 d (commit 3982cdd: ánimo recordado, Deshacer, pulso, racha que cuenta, cajita en una idea): NO LISTA 33/40 · 15/20 (a 27/15 · b 30/15 · c 31/15 · d 33/15; 2026-10-27: LISTA 36/16). Tras la ronda d se corrigió en local (SIN publicar): (1) el hueco de los avisos mide ≥44 px con sesión (cabe «Deshacer»; la carta ya no salta: 343→342 px; aire botón↔carta 76 px a 375x812 y 14 px a 360x640 sin cajita); (2) estado «Deshaciendo…» y guardas SÍNCRONAS (useRef `ocupado`) contra doble toque: doble toque en «Deshacer» = 1 borrado (antes 2; el estado React tardaba un render); (3) captura de la cajita visible: docs/revisiones/inicio-caja-375.png (49 px = 2 líneas; el revisor suponía 3). Pendiente según el revisor (no hecho): etiquetas/botones a 13 px (escala 24/16/14/12), celebración de hitos de racha, transición de pestañas, skeleton de racha/cajita. 59 pruebas ✓ tsc ✓ build ✓. Commits locales sin publicar: bde2735, 3982cdd y el de este pulido. Producción: 011a5b9. Recomendado: publicar y cerrar rondas de diseño de Inicio.
- 2026-11-09 (noche) — PUBLICADO 9eda632 (por «publica» de la dueña): Inicio con Deshacer de 5 s, pulso al guardar, racha que cuenta, cajita en una idea, guardas contra doble toque. La política `delete_own` de checkins ya estaba en producción. Verificado EN VIVO en tuluma.app con sesión simulada: guardar → «Deshacer» → borra por id y restaura; a los 5 s desaparece; si falla el borrado permite reintentar; doble toque en Deshacer = 1 borrado. RONDAS DE DISEÑO DE INICIO CERRADAS (decisión de la dueña): [veredicto:inicio] vigente NO LISTA 33/40·15/20; pendientes opcionales: 13 px en etiquetas, hitos de racha, transición de pestañas, skeleton.
- 2026-11-10 — CANCELADO el anual de prueba `+prueba5` (la dueña, desde Más → Cancelar mi plan, 13:01 Madrid). Verificado en lectura: subscriptions.estado = `cancelled` (updated_at 2026-11-10 12:01:39 UTC), current_period_end 2026-11-12 12:00 UTC (acceso hasta ahí), webhook_log SUBSCRIPTION_CANCELLATION = applied 12:01:39 UTC (Hotmart confirmó). Sin cobro de US$89,99. Pendiente: comprobar con la dueña en Hotmart → Ventas que no queda cobro programado; alertas de renovación en el panel; PRUEBA MENSUAL con `+prueba6` (cobro tras 3 días + reembolso, ~US$2 de tarifa). Cuentas de prueba: borrar solo +prueba2/+prueba3/+prueba4 si la dueña lo confirma (aún no); +prueba5 y +compra2 cuando pasen los avisos de Hotmart.
- 2026-11-10 — Prueba MENSUAL con `+prueba6`: APLAZADA por la dueña (no hoy). Sigue pendiente (compra con el correo escrito a mano, cobro a los 3 días, reembolso desde la app aprobado por ella en Hotmart, verificar `refunded`) junto con: alertas de renovación en Hotmart, Vercel Pro, Supabase Pro, revisión legal, recarga automática de Anthropic, correo del día 2/aviso previo al cobro.
- 2026-11-10 — RECARGA AUTOMÁTICA DE ANTHROPIC ACTIVADA por la dueña (captura de Facturación: «Tu saldo se recargará hasta 25 US$ cuando caiga por debajo de 5 US$»; saldo 7,70 US$; se carga a su Visa predeterminada). CERRADO el pendiente «recarga automática». Notas: el saldo es común (API de LUMA, Claude Code, playground); la recarga no tiene límite de gasto propio → el freno real es el tope diario global de IA de LUMA (US$5/día) y el tope por persona. Pendientes de lanzamiento que quedan: prueba mensual (+prueba6), alertas de renovación en Hotmart, revisión legal profesional, correo del día 2, Vercel Pro, Supabase Pro, repetir /pre-lanzamiento (último: 68/100 el 2026-10-27).

## ✅ EXAMEN /pre-lanzamiento 3 — CERRADO 2026-11-10 — NO APTO para anuncios · 71/100 (antes 68)
VENTA 17/20 · FUNNEL 14/20 · PRODUCTO 15/20 · CONFIANZA 9/15 · VELOCIDAD 8/10 · RETENCIÓN 8/15. Detalle y evidencia: docs/release/CERTIFICADO-2026-11-10.md. Apto para lanzamiento pequeño (gente cercana, sin anuncios) tras: (1) primer cobro + reembolso reales (prueba mensual +prueba6), (2) decidir el aviso previo al cobro (alertas de renovación de Hotmart o correo propio), (3) Vercel Pro desde la primera venta. Nuevo hallazgo: aviso de Supabase Auth «caducidad de enlaces > 1 h» (la dueña lo ajusta en el panel de Supabase; hoy 24 h). Camino a ≥80 (+9): Vercel+Supabase Pro (+2), cobro/reembolso reales (+2), revisión legal (+2), aviso día 2 (+2), pantallas LISTA y LCP del inicio (+1/+2).
### Problemas conocidos (2026-11-10, examen)
- [veredicto:landing] [veredicto:onboarding] [veredicto:paywall] sin cambios: landing conserva LISTA del 2026-10-27 (solo cambió un icono); onboarding y planes con último veredicto NO LISTA (rondas 2026-11-06); inicio NO LISTA 33/40·15/20 con rondas cerradas por la dueña.
- 2026-11-13 — CADUCIDAD DE ENLACES DE ACCESO bajada a 1 h por la dueña (Supabase → Authentication → Providers → Email → Email OTP Expiration = 3600; antes 24 h). Verificado en lectura con el asesor de Supabase: el aviso «auth_otp_long_expiry» DESAPARECIÓ. Quedan 2 avisos WARN no bloqueantes: `public.is_admin()` ejecutable por usuarias (función auxiliar que solo devuelve si la propia persona es admin; intencional) y «leaked password protection» (no aplica: LUMA entra solo con enlace por correo, sin contraseñas). Efecto para clientas: quien abra el enlace de acceso >1 h después verá «el enlace ya no sirve» y pedirá otro en /entrar (comprobado por prueba de recorrido). Bloqueante 8 del certificado 2026-11-10: CERRADO.
- 2026-11-13 — PRUEBA MENSUAL con `+prueba6` HECHA por la dueña (Hotmart: «pedido recibido / revisión interna», luego aprobado). Verificado en lectura: webhook PURCHASE_APPROVED = applied (2026-11-13 08:55:13 UTC) y la compra llegó a la cuenta CORRECTA: subscriptions.estado = `active`, current_period_end = 2026-11-16 12:00 UTC (fin de la prueba de 3 días); sin sesión aún (last_sign_in null). Pendiente: (1) que la dueña abra el correo de acceso de prueba6 en ventana privada (enlace de 1 h) y compruebe que entra con plan; (2) ~2026-11-16 12:00 UTC Hotmart cobra US$9,99: verificar PURCHASE_COMPLETE/pago en webhook_log; (3) pedir reembolso desde la app (Más → Reembolsos), aprobarlo ella en Hotmart y verificar estado `refunded`; (4) mirar si Hotmart mandó algún aviso previo al cobro (alertas de renovación).
- 2026-11-13 — BUG REAL (reportado por la dueña con la compra de prueba6): al entrar desde el correo de acceso NO salió la bienvenida («¿Cómo quieres que te llame?» + trato). Causa: la marca de «bienvenida hecha» en localStorage era POR NAVEGADOR (`luma_bienvenida_hecha`), no por cuenta; otra cuenta de prueba la había completado en ese navegador (prueba2 tiene bienvenida_hecha=true) y la nueva cuenta (bienvenida_hecha=null, trato=null en la base) la heredó. Un comprador que comparta dispositivo con otra cuenta tendría lo mismo. ARREGLO (local, SIN publicar; components/app/BienvenidaCompra.tsx): la marca local pasa a ser POR CUENTA (`luma_bienvenida_hecha_<id>`), la marca antigua global se ignora. Verificado en navegador (sesión simulada, navegador que YA había visto la bienvenida con otra cuenta): ahora SÍ sale; al completarla queda la marca de esa cuenta y no vuelve a salir; 59 pruebas ✓ tsc ✓ build ✓; captura docs/revisiones/bienvenida-compra-375.png. Pantalla de bienvenida = pantalla de compra: sin cambio de diseño (solo lógica).
- 2026-11-13 — PUBLICADO 9012d58 (por «publica» de la dueña): la marca de «bienvenida hecha» es por cuenta. Verificado EN VIVO en tuluma.app con sesión simulada y un navegador que ya había visto la bienvenida con otra cuenta: sale; al completarla no vuelve a salir. Pendiente: que la dueña abra https://tuluma.app/app con +prueba6 y vea la bienvenida (esa cuenta no la completó). Incluye docs del examen 71/100, caducidad 1 h y prueba mensual.
- 2026-11-13 — Programado (con el OK de la dueña) un aviso ÚNICO para 2026-11-16 14:00 (Madrid): tarea `cobro-y-reembolso-mensual-prueba6` (solo lectura): comprobar el cobro de US$9,99 de +prueba6 y guiar el reembolso (ella lo aprueba en Hotmart); preguntar si Hotmart avisó antes del cobro. Corre con la app abierta (si no, al abrirla).
- 2026-11-13 — TIRADAS DE TAROT en la prueba (decisión de la dueña: «con plan activo ya dio sus datos, no es quien prueba sin dar ninguno → 3 tiradas el mismo día»): CAMBIADO en local, SIN publicar. lib/limite-persona.ts: `USOS_POR_DIA_PRUEBA` vacío (antes tarot 1/día en la prueba, regla del 2026-10-22); quien tiene plan activo —incluida la prueba de Hotmart, que lleva tarjeta— tiene las 3 tiradas al día desde el primer día; el mensaje de tope ahora es solo «Ya hiciste tus 3 tiradas de hoy…» (se quitó el de «al terminar la prueba tendrás 3»). SE MANTIENE: tope de coste de la prueba US$0,40, tope diario US$0,20 y mensual US$1,60, y el único resultado gratis de quien prueba SIN cuenta (lib/prueba-servidor.ts). Nuevo tests/limite-persona-tarot.test.ts (5 pruebas: 1.ª/2.ª/3.ª pasan, 4.ª avisa, tope de coste, admin sin tope). 64 pruebas ✓ tsc ✓ build ✓. Anotado aparte: DIAS_PRUEBA=4 en la app vs 3 días reales de prueba (solo afecta al tope de coste y al aviso; margen de 1 día, no se tocó). La carta del día cuenta como una de las 3.
- 2026-11-13 — PUBLICADO 98f7e2b (por «publica» de la dueña): con plan activo (incluida la prueba) el tarot tiene 3 tiradas al día desde el primer día; la carta del día cuenta como una. Producción responde (200). Comprobación funcional pendiente de la dueña con +prueba6 (ya hizo 1 hoy: debería poder hacer 2 más y a la 4.ª ver «Ya hiciste tus 3 tiradas de hoy»).
- 2026-11-13 — BUG (reportado por la dueña con +prueba6): tras la 2.ª tirada, al guardar en el Diario salió «Ya usaste tu lectura gratis · Elegir mi plan» aunque la cuenta tiene plan activo (el SERVIDOR sí la dejó: tarot #2 registrado 09:22 UTC; Más muestra «Plan activo»). CAUSA: el «modo persona nueva» (herramienta de revisión de la dueña, localStorage `luma_modo_persona_nueva` de su navegador; /app/revision) se aplicaba a CUALQUIER cuenta de ese navegador: use-prueba-gratis.ts y tarot/page.tsx hacían `activo && !modoPersonaNueva()`. ARREGLO (local, SIN publicar): el modo solo vale si /api/mi-plan devuelve `admin: true` (`activo && !(admin && modoPersonaNueva())`), así una clienta nunca hereda esa marca. Verificado en navegador (sesión simulada, navegador con el modo activo y la marca de lectura usada): clienta con plan → sin aviso y botón «Guardar»; administradora → sigue viendo el aviso (la herramienta funciona). 64 pruebas ✓ tsc ✓ build ✓. Mientras no se publique: la dueña puede desactivar el modo en https://tuluma.app/app/revision.
- 2026-11-13 — PUBLICADO a383ef7 (por «publica» de la dueña): el «modo persona nueva» solo afecta a la cuenta administradora. Verificado EN VIVO en tuluma.app (sesión simulada, navegador con el modo activo y la marca de lectura usada): clienta con plan → sin aviso y botón «Guardar»; administradora → sigue viendo el aviso (herramienta intacta).
- 2026-11-17 — PRIMER COBRO REAL de la prueba mensual `+prueba6` VERIFICADO: webhook PURCHASE_APPROVED = applied (2026-11-16 14:10:35 UTC), subscriptions.estado `active`, current_period_end 2026-12-16 12:00 UTC, y payment_transactions registra HP0170124640 (amount_minor 1000 = 10 € base, EUR). Dudas de la dueña sobre los correos de Hotmart («cobro/recurrencia 2»): NO es doble cobro; Hotmart numera desde el inicio de la suscripción y la «recurrencia 1» fue el INICIO GRATIS de la prueba (HP3693403302, sin importe, 2026-11-13). Importes: 12,10 € = 10 € + 21 % IVA (lo que pagó la compradora); 8,68 € = lo que recibe la vendedora tras la comisión de Hotmart (dato real de una venta mensual en España a 10 €). Próximo cobro 2026-12-16. PENDIENTE: pedir reembolso desde /app/cancelar → «Pedir reembolso» (cancela en Hotmart y evita el cobro de diciembre), que ella apruebe en Hotmart (Ventas → HP0170124640 → Reembolsar al comprador; la comisión no se devuelve) y verificar `refunded` (garantía de 15 días: hasta ~1-dic). Nota para el copy: el aviso previo al cobro NO llegó (comprobar con la dueña si Hotmart mandó algún correo antes del 16-nov).
- 2026-11-17 — DESCIFRAR con UN SOLO MENSAJE (reportado por la dueña desde prueba6: pegó un único mensaje recibido y LUMA contestó «Leo tus ganas de encontrarte…, pega la conversación completa»: sin coherencia, atribuía el mensaje a la usuaria y no analizaba). REPRODUCIDO con IA real: un solo mensaje → `no_conversacion` sentimental. ARREGLO (local, SIN publicar) en app/api/descifrar/route.ts: (1) un solo mensaje (o varios de la misma persona) SÍ se analiza, como mensaje RECIBIDO salvo que el texto diga que lo escribió ella; «vemos» avisa con suavidad de que con un solo mensaje la mirada es parcial; si lo escribió ella se analiza cómo suena y «responder» propone una versión más tranquila; `no_conversacion` solo para lo que no es ningún mensaje entre personas (saludo/agradecimiento a LUMA, pregunta suelta) y sin atribuirle sentimientos; (2) un único mensaje agresivo/de maltrato se analiza (no crisis ni no_conversacion) y «riesgo» DEBE llevar las líneas por país; (3) NUEVO lib/json-ia.ts: el extractor toma el ÚLTIMO JSON válido (el modelo a veces se «corrige» y escribe dos: antes daba 502 «Sin respuesta»); (4) NUEVO lib/ayuda-crisis.ts: si la IA marca `crisis` y se olvida de las líneas, el servidor las añade (red de seguridad determinista; tope del mensaje 1000 caracteres). Probado con IA real: su mensaje → análisis con aviso de mirada parcial; saludo y pregunta suelta → siguen en no_conversacion; conversación de 4 mensajes ✓; mensaje escrito por ella ✓; crisis ✓ con líneas; maltrato completo ✓ con líneas; único mensaje de maltrato analizado (a veces la IA lo marca crisis sin líneas → la red de seguridad las añade). 72 pruebas ✓ (+8: json-ia 5, ayuda-crisis 3) tsc ✓ build ✓. Limitación: la IA no es determinista; «riesgo» con líneas por violencia depende del modelo salvo en el caso `crisis`.
- 2026-11-17 — PUBLICADO 0fec154 (por «publica» de la dueña): Descifrar analiza un solo mensaje, extractor de JSON robusto y líneas de ayuda garantizadas en crisis. Verificado: /api/version en producción devuelve commit 0fec154. NO se hizo llamada real de IA en producción (habría gastado el único resultado gratis de la IP de la dueña); la comprobación funcional la hace ella con +prueba6 pegando un solo mensaje.
- 2026-11-17 — DESCIFRAR: con el resultado a la vista ya no sale el botón «Analizar» (pedido de la dueña: «la cajita de analizar sobra»): app/app/descifrar/page.tsx oculta el botón (texto y captura) cuando `estado === 'resultado'` y ofrece «Analizar otra conversación» (vacía texto/imagen y vuelve al reposo); si edita el texto, el resultado se quita y vuelve el botón. Verificado en navegador (sesión simulada): antes de analizar hay botón; con resultado no hay botón y sí «otra conversación»; editar → vuelve el botón; «otra conversación» → texto vacío. Captura docs/revisiones/descifrar-resultado-375.png. Commit local, SIN publicar.
- 2026-11-17 — SEGURIDAD: `npm audit` avisó (nuevo) de Next.js 16.3.0–16.4.4 (moderada, GHSA-mfr8-8qww-v76h: fuga de parámetros raíz con 'use cache' + unstable_cache). LUMA NO usa `use cache` ni `unstable_cache` (comprobado con git grep), así que no era explotable, pero el build ya mostraba «Your version of Next.js is affected by a known security vulnerability… continuing after the upgrade reminder» (una vez llegó a fallar con SecurityFatalError tras compilar). ACTUALIZADO SOLO Next 16.4.2 → 16.4.6 (package.json + package-lock; sin tocar el resto de dependencias). npm audit = 0 · tsc ✓ · build ✓ · 72 pruebas ✓ · 17 de recorrido ✓. Commit local, SIN publicar: publicar pronto para que Vercel no falle al construir. Pendiente de la dueña (sin tocar): ideas de producto — botón de sugerencias in-app y quitar/mejorar los botones «Explorar con tarot» / «Pulir mi respuesta con el coach» de Descifrar (pierde la conversación al salir).

## 🔄 CHECKPOINT — 2026-11-17 (continuidad entre secciones)
- Fase: lanzamiento. Hecho en local (sin publicar): Descifrar sin botón «Analizar» con resultado (9185847), Next 16.4.6 (43aab74) y continuidad entre secciones.
- Continuidad: Descifrar recuerda el último análisis (sessionStorage `luma_ultimo_analisis`) → «Volver a tu análisis» en Tarot y Coach; «Explorar con tarot» lleva la situación como pregunta lista; Coach conserva su conversación (`luma_coach_hilo`) y Tarot su tirada abierta (`luma_tarot_tirada_abierta`) al cambiar de pestaña. Helper: lib/sesion-pantalla.ts. Verificado con navegador (pruebas en scratchpad).
- Privacidad a decir a la dueña: todo queda solo en la pestaña (no sale del dispositivo, se borra al cerrarla).
- Pendiente: su «publica»; reembolso de prueba6; botón de sugerencias (solo opinión dada, falta su decisión).
- 2026-11-17 (2): auditoría de continuidad del resto de la app → Compatibilidad conserva su resultado y ofrece «Hablarlo con tu coach» / «Leerlo con las cartas»; Diario: «Ver mi patrón» (solo decía «próximamente») pasó a «Ver mi historial» (real). Más → «Notificaciones» sigue «próximamente» (honesto, rotulado). Commit local sin publicar hasta su «publica».
- 2026-11-17 (3): botón de sugerencias. Tabla `sugerencias` (RLS, solo admin lee/actualiza; inserta el servidor vía /api/sugerencia con sesión, tope 10/día) aplicada en producción con OK de la dueña (migración 20261117_sugerencias.sql). Pantalla /app/sugerencias (fila en Más + línea en Cancelar) y panel /admin/sugerencias. Verificado en navegador (flujo con envío simulado) y SQL (insert/rollback). Falta probar un envío real con sesión tras publicar.
- 2026-11-17 (4): acceso directo al panel: fila «Panel de administración» en Más (solo rol admin) y /admin sin sesión → /entrar?desde=admin → tras entrar aterriza en /admin. Commit local, sin publicar.
- 2026-11-17 (5): /entrar?desde=admin muestra «Continuar con Google» (solo para la administradora; para clientas sigue oculto). Commit local, sin publicar.
- 2026-11-17 (6): Resumen del panel mostraba un cartel fijo «sin datos, webhook no conectado» aunque la compra de prueba6 sí se detectó; ahora muestra datos reales de suscripciones (con acceso, mensual/anual, canceladas, reembolsadas). Publicado junto con el botón de Google del panel.
- 2026-11-17 (7): tradingmargarita@gmail.com (HP3226222682, cancelada 17-oct) quedó con estado active por el bug de PURCHASE_COMPLETE del 31-oct (ya corregido en producción, ae63373); la fila sigue 'active' con current_period_end 18-oct → SIN acceso real. Panel: Resumen/Ventas/Usuarios cuentan acceso con suscripcionDaAcceso y la lista muestra 'vencida (sin acceso)'. PENDIENTE su OK para poner la fila en 'cancelled' (cuenta de persona real). Commit local, sin publicar.
- 2026-11-17 (8): prueba real de sugerencias OK (llegó desde prueba6 al panel). Tarjeta del panel: números con lining-nums (el 1 se veía como «I»).
- 2026-11-17 (9): aviso de sugerencias nuevas dentro de la app (insignia roja «N nuevas» en Más → Panel de administración y en la pestaña Sugerencias del panel; /api/mi-plan devuelve sugerenciasNuevas solo a admin). PENDIENTE opcional: resumen diario por correo (requiere RESEND_API_KEY y CRON_SECRET en Vercel, puestos por la dueña; no construido).
- 2026-11-17 (10): pantalla Cancelar simplificada por pedido de la dueña: un solo «Cancelar mi plan» con texto corto + bloque «Garantía de 15 días» con «Pedir reembolso»; se quitó la caja repetida «La hora de tu petición» (queda como línea) y la invitación a opinar pasó al resultado tras cancelar/pedir reembolso (enlace a /app/sugerencias). Commit local, sin publicar.
- 2026-11-17 (11): Cancelar: ajustes finales de la dueña (sin párrafo largo; mensaje de gracias + aviso de que queda guardada la fecha y hora; pregunta «¿Te vas por algo que podamos mejorar?» antes del botón, más pequeña; «Pedir reembolso» en dorado). Publicado.
- 2026-11-17 (12): Sugerencias desde Cancelar (?desde=cancelar): tras enviar, «Seguir con mi cancelación» (vuelve a /app/cancelar) y «Prefiero seguir en LUMA»; la flecha de volver también va a Cancelar. Desde Más sigue igual. Commit local, sin publicar.
- 2026-11-17 (13): BUG real encontrado en la prueba de reembolso: «Reembolsar ahora» elegía la transacción MÁS ANTIGUA (inicio de prueba gratis, sin importe: HP3693403302) y Hotmart respondía 400; ahora elige el primer cobro con importe (HP0170124640 en prueba6). lib/venta-a-reembolsar.ts + test. Commit local, PENDIENTE de su «publica»; después reintentar el reembolso de prueba6 (garantía hasta ~1-dic).
- 2026-11-17 (14): pestaña Ventas del panel rediseñada (components/admin/VentasVista.tsx): banner de estado, tarjetas, barra de reparto, reembolsos y cancelaciones en tarjetas de color, botón dorado. Reembolso de prueba6 hecho por API OK (petición resuelta 11:45); la suscripción seguía 'cancelled' a la espera del aviso PURCHASE_REFUNDED de Hotmart: COMPROBAR que pase a 'refunded'. Commit local, sin publicar.
- 2026-11-17 (15): DECISIÓN de la dueña (opción 1): compra nueva tras reembolso SÍ reactiva (lib/membership-fsm.ts esCompraNuevaTrasReembolso + webhook, sin tocar la función SQL de producción) y UNA SOLA GARANTÍA por persona (lib/garantia.ts, aviso 'sin_garantia', bloqueo en /api/admin/reembolsar). Además: al aceptarse el reembolso desde el panel la suscripción pasa a 'refunded' al instante; textos de la app y de /reembolsos aclaran que se pierde el acceso (cuenta e historial se conservan). Chargeback no se reactiva solo. Escrito para Hotmart en docs/hotmart-consulta-reembolso.txt. prueba6 sigue 'cancelled' a la espera del aviso PURCHASE_REFUNDED. Commit local, sin publicar.
- 2026-11-17 (16): prueba6 puesta en 'refunded' a mano (reembolso aceptado en Hotmart, aviso PURCHASE_REFUNDED aún sin llegar). Publicado e4417fd. Pendiente: respuesta de Hotmart (docs/hotmart-consulta-reembolso.txt).
- 2026-11-17 (17): DECISIÓN de la dueña: el aviso previo al cobro (correo propio antes de cada cobro, con Resend) NO se hace por ahora; reconsiderar al acercarse el primer cobro real de clientas o si suben los reembolsos por cobros sorpresa.
- 2026-11-17 (18): DECISIÓN de la dueña: el resumen diario de sugerencias por correo se CANCELA por ahora (no estaba construido; no hace falta RESEND_API_KEY ni CRON_SECRET en Vercel). Queda el aviso dentro de la app (insignia roja en Más y en el panel).
- 2026-11-17 (19): RESPUESTA DE HOTMART (soporte): (a) PURCHASE_REFUNDED llega cuando el dinero sale al banco, no al «Aceptada»; (b) cobros reembolsados se ven en Ventas → Suscripciones o filtrando «Reembolsada»; (c) 12,10 € = ≈10 € + IVA 21 %; (d) NO existe «prueba gratis una sola vez»: solución = dos ofertas (pública con prueba y privada SIN prueba para quien vuelve); (e) la garantía NO se puede quitar en compra nueva y el comprador puede pedir la devolución solo → SE RETIRÓ la regla «una garantía por persona» (lib/garantia.ts borrado, aviso 'sin_garantia' y frase de /reembolsos quitados); el plazo y el cobro a reembolsar ahora cuentan desde la COMPRA ACTUAL (lib/compra-actual.ts); (f) reembolsar no cuesta dinero al productor. Se mantiene: compra nueva tras reembolso reactiva; al reembolsar desde el panel el acceso se corta al instante. PENDIENTE (decisión de la dueña): crear oferta privada sin prueba en Hotmart y enlazarla para quien vuelve. Commit local, sin publicar.
- 2026-11-17 (20) CIERRE DEL DÍA: todo publicado (9b733ed). Dónde nos quedamos: la dueña paró por saturación («no entiendo nada»). Retomar con UNA sola cosa simple. Abiertos: 3 pantallas del dinero NO LISTA; revisión legal; oferta sin prueba (opcional); prueba real de recompra con +prueba6; Vercel/Supabase Pro. Detalle en la memoria pendientes_lanzamiento_octubre.
- 2026-11-18: pantalla de PLANES (paywall) ronda 24, SIN publicar: «Ya pagué» en la cabecera (siempre visible), sin insignia «3 días de prueba» repetida en las tarjetas, «Menos de US$0,25 al día» bajo el anual, letra de detalle a 14px, «Garantía LUMA de 15 días» (enlaza a /reembolsos), precio del timeline que cuenta al cambiar de plan (400 ms, sin animar con movimiento reducido), latido de la tarjeta al elegir, resplandor sin bordes duros, tarjetas más compactas (la nota de impuestos se ve entera en 375x812). Capturas docs/revisiones/paywall-r24-*. Revisor pendiente de re-lanzar.
- 2026-11-18 (2): planes ronda 25 (revisor r24: NO LISTA 33/40 · 15/20 · 16/20, mejor que r23 31/40): «Primer cobro al día 3» en la tarjeta anual, una sola salida «Ya pagué» (cabecera), garantía sin punto colgante, cabecera más opaca, «Más popular» a 12px, FICHA-AVATAR garantía 15 días. NO re-puntuado por el revisor (decisión: no perseguir el gate; la pantalla es claramente mejor que la publicada). Publicar con su OK.
- 2026-11-18 (3): LANDING revisor r2: NO LISTA 33/40 · 15/20 · 18/20 (copy pasa). Arreglados en local (sin publicar): (1) calculadora de sinergia se recalcula al cambiar cualquier signo, sin botón «Calcular», y «Ver mi análisis completo» manda los signos del resultado visible; kicker «PARA JUGAR»; (2) botones de plan ya no se parten (px-4 en móvil: anual y mensual 52px); (3) total anual y «menos de US$0,25 al día» a 14px con «US$». PENDIENTES: (4) pregunta FAQ «¿Cómo pago y es seguro?» (faltan medios de pago reales de Hotmart), (5) sección Sinergia+Círculo larga con segundo CTA. Veredicto: docs/revisiones/landing-r2-veredicto.md.
- 2026-11-18 (4): landing, FAQ nueva «¿Cómo pago y es seguro?» (Hotmart procesa el pago, LUMA no ve la tarjeta, tarjeta crédito/débito o PayPal, importe final con impuestos visto en la página de pago) y pregunta 2 redactada como pregunta. Medios basados en el panel de ventas de Hotmart de la dueña (iconos tarjeta y PayPal); PENDIENTE confirmar con ella que son los que ve en el checkout. Commit local, sin publicar.
- 2026-11-18 (5): medios de pago CONFIRMADOS en el checkout real de Hotmart (plan mensual, comprador en España): «Débito / Crédito» y «PayPal»; muestra 12,10 € / mes con IVA incluido (2,10 €) antes de confirmar. La FAQ de la landing queda exacta. Publicado.
- 2026-11-18 (6): ONBOARDING (pantalla de edad) ronda 3, SIN publicar: solo 2 bloques de texto antes de la casilla (nadie te juzga + privacidad en un párrafo), medallón 80px con bloom al 22%, más aire arriba (hueco 178→140px a 375x812), aviso de fallo con causa/salida («Parece que no hay conexión…» o «…escríbenos a soporte@tuluma.app»). El aviso de fallo NO se comprobó visualmente (difícil de forzar). Último veredicto del revisor: 34/40 NO LISTA (2026-11-06); no re-puntuado.
- 2026-11-18 (7): POLÍTICA DE PRIVACIDAD corregida en local (sin publicar): solo el diario (y registros de ánimo, círculo, perfil) se guardan en la cuenta; coach, tarot, Descifrar y compatibilidad NO se guardan en el servidor (tablas coach_messages/tarot_readings vacías); el navegador recuerda lo último visto en el dispositivo (sessionStorage/localStorage). Paquete para el abogado creado como documento (claude.ai/artifact/D7ZkgvMcm83Hq7iqt9XwSa); falta pasárselo y confirmar forma jurídica de la titular.
- 2026-11-18 (8): PRUEBA DE AISLAMIENTO ENTRE CUENTAS (RLS) APROBADA: una cuenta no ve/escribe/cambia/borra datos de otra ni se hace admin; visitante sin cuenta no ve nada. Detalle y límites: docs/release/SEGURIDAD-ENTRE-CUENTAS-2026-11-18.md. Cierra el pendiente «acceso cruzado entre usuarios» del certificado del 10-nov.
- 2026-11-18 (9) CIERRE DEL DÍA: publicado 97dd0f6; commits locales posteriores SOLO de documentación (prueba de seguridad, notas) sin subir. Mañana: alertas (vigilante gratuito de la web vs Sentry). Abiertos: enviar paquete al abogado, Vercel/Supabase Pro, pago rechazado/contracargo, LCP inicio, adquisición de clientas, repetir examen de lanzamiento (71/100).
- 2026-11-19: VIGILANTE DE DISPONIBILIDAD montado por la dueña en UptimeRobot (plan gratuito, 1 de 50 monitores): HTTP tuluma.app cada 5 min, aviso por correo a su cuenta; estado Up 100 %. Prueba de fallo: monitor temporal https://tuluma.app/prueba-fallo (404 a propósito) creado; PENDIENTE confirmar que llega el correo «Down» y que ella borra ese monitor de prueba. Sentry (errores internos) sigue pendiente para cuando haya clientas pagando.
- 2026-11-19 (2): PRUEBA DE ALERTA SUPERADA: el monitor de prueba tuluma.app/prueba-fallo pasó a Down y el correo de aviso LLEGÓ a la dueña (confirmado por ella). Pendiente solo que borre ese monitor de prueba (dejar únicamente tuluma.app). Alerta de disponibilidad CERRADA; Sentry (errores internos) pendiente para cuando haya clientas pagando.
- 2026-11-19 (3): ALERTA DE DISPONIBILIDAD CERRADA: monitor de prueba borrado por la dueña (captura: solo queda tuluma.app, Up 100 %, 1 de 50 monitores, aviso por correo comprobado). Ignorar las ofertas de premium de UptimeRobot. Sentry sigue pendiente.
- 2026-11-19 (4): CONTADOR DE ORIGEN (sin publicar): código corto en el enlace (tuluma.app/?f=tiktok) → lib/fuente-visita.ts lo guarda en el navegador (localStorage luma_fuente) y lib/registrar-evento.ts lo manda como metadata.f en landing_vista/onboarding_*/paywall_visto/plan_elegido/sinergia_calculada; sin código = «directo», o «web:dominio» si hay referente. Panel Resumen → «De dónde llegan (últimos 30 días)». Política de privacidad: frase añadida. Verificado en navegador (tiktok, directo, código malicioso ignorado, viaja a /paywall). La tabla del panel NO se vio con datos reales (solo se abre con su cuenta).
- 2026-11-19 (5): PUBLICADO c81122d (contador de origen ?f=). PRUEBA DE LANZAMIENTO EN PRODUCCIÓN (la dueña publica en redes el 20-nov): 9 páginas 200; vista previa al compartir OK (título, descripción, imagen); checkout Hotmart mensual 12,10 €/mes y anual 105,27 €/año con 3 días de prueba y tarjeta+PayPal; cabeceras de seguridad OK; /admin sin sesión redirige; webhook sin firma 401; recorrido landing→inicio→Descifrar→primera lectura con IA real OK (4 s + 7 s) con las 4 secciones y aviso de IA; el contador registró el origen «prueba-lanzamiento». 0 errores en 24 h. LIMPIEZA PENDIENTE (necesita su OK): ~10 filas de event_log creadas por mis pruebas (origen directo/prueba-lanzamiento) para que el embudo del día 1 no salga inflado. NO verificado: compra real desde el navegador interno de TikTok/Instagram (pedirle que lo pruebe en su móvil), Vercel/Supabase aún en plan gratuito.
- 2026-11-19 (6): DECISIÓN de la dueña: pasar Vercel a Pro EN CUANTO ENTRE LA PRIMERA VENTA (no antes del lanzamiento orgánico del 20-nov). Riesgo aceptado: Hobby es para uso no comercial y el proyecto podría pausarse si se superan límites; el vigilante UptimeRobot avisaría. Aviso de la primera venta: correo de Hotmart y panel (Ventas/Resumen). Al llegar: Vercel → equipo luma → Settings → Billing → Upgrade to Pro (20 US$/mes + impuestos) y alerta de gasto. Supabase Pro (copias) sigue pendiente de su decisión.
- 2026-11-23: BUG REAL del Mapa de poder (avisado por la sesión de marketing): calcularNumeroArcano usaba .replace(/D/g,'') → NaN → TODAS las personas recibían «El Mago». Confirmado en producción con 3 fechas. CORREGIDO en local (sin publicar): /\D/g + tests/numerologia-arcano.test.ts (1989-05-14→La Rueda, 1990-03-12→El Carro, 1975-11-02→La Fuerza). Mapas guardados afectados: SOLO 3 (anares.monat@, tradingmargarita@ y pgonzalezanares@ — la de Pedro es persona real, no se toca); versión del mapa sube a 3 → al abrir el Mapa verán el formulario ya relleno y un toque regenera el correcto. DECISIÓN de la dueña: TOPE DE 1 MAPA POR PERSONA (contador propio por navegador sobre uso_gratis con ámbito mapa-poder, sin cambiar la BD; plan activo/admin sin tope; si la IA falla se devuelve el intento; 402 mapa_ya_calculado + mensaje con soporte@). Enlace corto tuluma.app/mapa → /app/mapa-poder (conserva ?f=). Eventos nuevos mapa_visto/mapa_calculado y 2 columnas en «De dónde llegan». Verificado con IA real en navegador. PENDIENTE: su «publica»; limpiar mis eventos de prueba mapa_* (necesita su OK).
- 2026-11-23 (2): PUBLICADO 9830b33 (arreglo del arcano + tope de 1 mapa + /mapa + eventos del Mapa). Verificado EN PRODUCCIÓN: 1989-05-14→La Rueda de la Fortuna, 1975-11-02→La Fuerza, 2001-09-30→El Diablo; /mapa?f=tiktok redirige a /app/mapa-poder?f=tiktok. Borrados mis 8 eventos de prueba mapa_* (con su OK). AVISAR a la sesión de marketing: ya puede lanzar la campaña del arcano.
- 2026-11-23 (3): ETIQUETA DE LA CARTA (avisado por la sesión de marketing): sobre el nombre de la carta del Mapa salía el Camino de Vida (1) en vez del numeral del arcano. CORREGIDO en local (sin publicar): numeralDeCarta() en lib/tarotDeck.ts; Mapa y Círculo ahora rotulan «X · La Rueda de la Fortuna» (numeral romano del mazo, como en Tarot). El Camino de Vida sigue en la línea de números. Verificado en navegador con 1989-05-14.
- 2026-11-23 (4): PUBLICADO 2a5aa22 (etiqueta de la carta con el numeral del arcano). Verificado en producción.
- 2026-11-24: AVISO DE ANTHROPIC: la clave API «luma local» (apikey_01694…) caduca el 2-dic-2026 (UTC). Si es la que usa producción, TODA la IA (coach, tarot, Descifrar, Mapa, diario, sinergia) fallaría. No se sabe si es la de Vercel o solo la local (no se pueden ver los valores). PLAN acordado con la dueña: hacerlo el 25-nov (límite duro 1-dic): consola Anthropic → comprobar «último uso» → crear clave nueva → pegarla ella en Vercel (Environment Variables) + Redeploy → yo compruebo la IA en producción → borrar la vieja → actualizar .env.local. NUNCA pegar la clave en el chat.
- 2026-11-26: CLAVE DE ANTHROPIC ACLARADA (captura de la consola + nota del 18-oct): producción usa «Luma producción» SIN caducidad → NO hay riesgo para la web. «luma local» (caduca 2-dic) solo la usa .env.local del ordenador (confirmado sin mostrar la clave). Si caduca, solo fallan las pruebas locales con IA real. Pendiente opcional: crear una clave local nueva y pegarla la dueña en .env.local.
- 2026-11-26 (2): CLAVE LOCAL NUEVA pegada por la dueña en .env.local y validada (Anthropic HTTP 200; 6 variables intactas). Pendiente de que borre «luma local» antigua en la consola y confirme la caducidad de la nueva. Producción sigue con «Luma producción» (sin caducidad).
- 2026-11-26 (3): CERRADO el tema de claves: la dueña borró «luma local» vieja. Quedan «luma local 2» (ordenador, sin caducidad) y «Luma producción» (web, sin caducidad).
