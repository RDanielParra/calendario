/* =====================================================================
   CARTITAS DE ESPERA (24 al 30 de noviembre).
   24 al 28 intactos; editado del 29 en adelante.
   ===================================================================== */
const WAIT_NOTES = [
 { d:24, title:"Bienvenida, bonita", text:`Sé que te hubiera gustado un calendario de adviento de maquillaje y no pude dártelo. Así que hice este, a mi manera y con todo el cariño del mundo 💗\n\nTodavía faltan unos días para el 1, pero mientras tanto: pasa por el tocador, atrapa regalitos y vuelve cada día por una cartita.` },
 { d:25, title:"Nuestras desveladas", text:`Me encantan nuestras llamadas hasta las tantas, el ruido de tu teclado, tu risa de fondo y esos "¿sigues ahí?". Gracias por quedarte despierta conmigo, nooboo 🌙` },
 { d:26, title:"Misión de hoy", text:`Ve al tocador, píntate a tu gusto y guarda tu look. Quiero saber qué labios y qué sombras elegirías para Navidad 💄` },
 { d:27, title:"Dato curioso", text:`Tu risa (sí, esa de "JDLAKAJA") es de mis sonidos favoritos. Guárdame una para cuando abras el día 1.` },
 { d:28, title:"Pequeña confesión", text:`Me emociona más verte abrir esto que cualquier regalo que haya dado. Tú sigue picándole a lo que está bloqueado, que yo me divierto 😌` },
 { d:29, title:"Ya casi amor", text:`Ola mor, ya solo faltan 2 días para que se abra la primera ventanita.\n\nNo te voy a hacer mucho spoiler pq luego quieres saber todo de una vez xd pero hay recuerdos nuestros, vales, jueguitos y hasta algo con guitarra. Aguanta tantito más bonita ❤` },
 { d:30, title:"Mañana empieza", text:`Ahora sí, ya mañana se abre el día 1.\n\nIntenta dormir temprano (aunque los dos sabemos que igual nos vamos a desvelar) y apenas te levantes vienes a abrir la primera ventanita. Te amo mucho amor ❤` }
];

/* =====================================================================
   CALENDAR_DAYS: edita aquí todo el contenido.
   type: "romantic" | "funny" | "coupon"
   chatReference: SOLO lo ves tú (en Modo Vista Previa).
   imageUrl / images / audioUrl: rutas relativas tipo "media/foto.jpg".
   link: opcional {url, text}. En los "coupon", el title es el nombre del vale.
   ===================================================================== */
const CALENDAR_DAYS = [
 { day:1, type:"romantic", title:"¡Por fin es 1 de diciembre!",
   interactive:{
     "kind": "unbox",
     "intro": "Tu primer regalo de diciembre está listo amor ✨",
     "contractTitle": "📜 Reglas oficiales de diciembre",
     "rules": [
       "Prometo no intentar romper el candado de los otros días (tanto xd)",
       "Prometo pasar a abrir mi ventanita cada día",
       "Acepto 24 días seguidos de recuerdos, vales y mucho cariño"
     ],
     "signButton": "✍️ Firmar y empezar diciembre"
   },
   audioLabel:"🎙️ Escucha esto primero amor:",
   chatReference:"Graba tu saludo de voz y guárdalo exactamente en private/media/dia1-saludo.mp3 (mientras no exista, el reproductor se oculta solo).",
   message:`Ola mor 🎄

Ahora sí, por fin empezó diciembre y oficialmente se abre tu calendario. Me dio demasiada emoción armar todo esto pensando en ti, en todo lo que hemos vivido desde agosto y en sacarte una sonrisa cada mañana hasta Nochebuena.

Hoy apenas es el calentamiento amor: cada día trae algo distinto entre recuerdos nuestros del chat, fotos, vales, jueguitos y alguna que otra sorpresa. Ya firmaste el contrato, so nos vemos aquí todos los días bonita. Te amo mucho ❤`, imageUrl:"", audioUrl:"media/dia1-saludo.mp3" },

 { day:2, type:"funny", title:"Los 5 'Decime'",
   interactive:{
     "kind": "chat",
     "contact": "🌸 Niña ♥️",
     "header": "16 de septiembre · 5:36 p. m.",
     "revealMessage": true,
     "lines": [
       {"who":"her","time":"5:36 p. m.","text":"Si no me decís, te voy a dejar de hablar"},
       {"who":"her","time":"5:36 p. m.","text":"Decime"},
       {"who":"her","time":"5:36 p. m.","text":"Decime"},
       {"who":"her","time":"5:36 p. m.","text":"Decime"},
       {"who":"me","time":"5:36 p. m.","text":"Pq te enojas si ya no te falta mucho para saberlo"},
       {"who":"me","time":"5:36 p. m.","text":"Lit, menos de una hora"},
       {"who":"her","time":"5:36 p. m.","text":"Decime"},
       {"who":"her","time":"5:36 p. m.","text":"Pero igual, decime"},
       {"who":"me","time":"5:36 p. m.","text":"Pues que me pediste? Solo piensa en eso"},
       {"who":"her","time":"5:37 p. m.","text":"Dinero?"},
       {"who":"her","time":"5:37 p. m.","text":"Tanto show para una transferencia? JDLALAKAKA NO MENTIRA"},
       {"who":"me","time":"5:37 p. m.","text":"ª"},
       {"who":"her","time":"5:37 p. m.","text":"Flores?"}
     ]
   },
   chatReference:"Chat real del 16/9/2026 5:36 p. m. (los cinco 'Decime' y 'Tanto show para una transferencia').",
   message:`Todavía me da demasiada risa este momento xd no pudiste aguantar ni 40 minutos y me tiraste 5 "Decime" seguidos con amenaza de dejarme de hablar incluida.

Y lo mejor fue el "Tanto show para una transferencia?" JAJAJA. Por eso ya sé que no sirves para esperar sorpresas… y por eso este calendario tiene candado por día 😌`, imageUrl:"", audioUrl:"" },

 { day:3, type:"romantic", title:"Flores amarillas",
   interactive:{"kind": "quiz", "q": "Antes de abrir: que canción suena en la página de girasoles que te hice el 21 de septiembre?", "options": ["Vámonos a Marte – Kevin Kaarl", "Cinderella – Flores Amarillas", "Adore You – Harry Styles"], "answer": 1, "right": "Sii, esa misma 🌻"},
   chatReference:"Fotos reales del ramo del 16/9 (flores-ramo.jpg y flores-brazos.jpg) + link de la página del 21/9.",
   images:[
     {"url":"media/flores-ramo.jpg","caption":"El ramo antes de llegar 🌻"},
     {"url":"media/flores-brazos.jpg","caption":"Ya contigo (y tu termo de Sanrio al lado)"}
   ],
   message:`Ese 16 de septiembre yo no me iba a quedar sin mandarte tus flores amarillas amor. Aunque ya te habías dado cuenta de todo pq contigo es imposible guardar un secreto, me hizo demasiado feliz ver que te gustaron.

Todavía me acuerdo que pensé "pensé que era más pequeño el ramo" y pues tal vez tú eres muy pequeña xd y cómo andabas viendo cómo llevártelas en el bus sin que se maltrataran.

Y unos días después te hice la página donde explotan girasoles al tocarlos. Si la quieres volver a ver, ahí te dejo el link bonita ❤`,
   link:{ url:"https://rdanielparra.github.io/21Septiembre/", text:"🌻 Volver a ver la página del 21 de septiembre" }, imageUrl:"", audioUrl:"" },

 { day:4, type:"coupon", title:"Vale: 1v1 en Skirmish (tú pones mis desventajas)",
   interactive:{
     "kind": "picker",
     "multi": true,
     "replacesClaim": true,
     "title": "Elige las desventajas que me vas a poner en el 1v1 🎯",
     "options": ["Solo Classic", "Solo Sheriff", "Sin habilidades", "Sensibilidad loca", "Jugar sin audio", "Tú eliges mi agente", "Una ronda solo cuchillo"],
     "allowCustom": true,
     "customPlaceholder": "O agrega otra desventaja extra…",
     "button": "🎟️ Retar a Piojo y enviar desventajas",
     "sentTitle": "RETO DE SKIRMISH ENVIADO",
     "notifyTitle": "Vale Skirmish 1v1 reclamado"
   },
   chatReference:"Vale interactivo de 1v1 en Skirmish donde ella elige tus desventajas. Te llega por ntfy exactamente lo que escoja.",
   message:`🎮 Vale por un 1v1 en Skirmish en Valorant, pero para hacerlo más divertido (y para que me humilles a gusto) tú eliges todas las desventajas con las que voy a jugar.

Marca abajo lo que quieras ponerme y dale enviar para que me llegue el aviso. Prometo no quejarme… bueno, no mucho :c`, imageUrl:"", audioUrl:"" },

 { day:5, type:"romantic", title:"Alerta Amber",
   interactive:{
     "kind": "amber",
     "title": "🚨 ALERTA AMBER ACTIVADA",
     "subtitle": "Sujeto desaparecida desde la 1:17 p. m. Última señal de vida: ninguna.",
     "logs": [
       "1:17 p. m. — Estás viva amor?",
       "1:17 p. m. — Ola?",
       "3:48 p. m. — Tas bien?",
       "4:46 p. m. — Creo que sonare la alerta Amber",
       "4:46 p. m. — Ya me asusté"
     ],
     "button": "Sí estoy viva, ya me levanté ✋",
     "doneText": "Uf, ya puedo respirar tranquilo amor 😌"
   },
   chatReference:"Chat real del 24/10/2026 ('Estás viva amor?', 'Alerta Amber', 'estas comiendo tu gelatina?').",
   message:`Ese 24 de octubre sí me asusté en serio amor, pasaron horas sin saber de ti y yo ya estaba a nada de sonar la alerta Amber xd

Luego me contaste que tenías fiebre y que ni ganas de comer tenías, y lo único que quería era poder cuidarte ahí en persona en vez de solo preguntarte por mensaje si ya estabas comiendo tu gelatina.

Siempre que te sientas mal o necesites algo, aquí estoy para ti bonita. Y si algún día vuelves a desaparecer tantas horas, la alerta Amber vuelve a sonar :3`, imageUrl:"", audioUrl:"" },

 { day:6, type:"funny", title:"Valorant, edición 'me confunden'",
   interactive:{
     "kind": "chat",
     "contact": "🌸 Niña ♥️",
     "header": "11 de agosto · 1:05 a. m.",
     "revealMessage": true,
     "lines": [
       {"who":"her","time":"1:05 a. m.","text":"me confunden, así juegan los rangos altos?"},
       {"who":"me","time":"1:05 a. m.","text":"Son platas xd"},
       {"who":"her","time":"1:05 a. m.","text":"pero son más altos q yo"},
       {"who":"her","time":"1:09 a. m.","text":"yo llevo 2 kills akska"},
       {"who":"me","time":"1:09 a. m.","text":"el chamber lleva 4 y es oro 3 xd"},
       {"who":"her","time":"1:09 a. m.","text":"me hicieron mrd, no pusieron murito pippipi"},
       {"who":"me","time":"1:13 a. m.","text":"Odio este mapa, no se como pickear nunca aca"},
       {"who":"her","time":"1:18 a. m.","text":"se me hace yolerejiju la cabeza"},
       {"who":"her","time":"10:59 p. m.","text":"la ganamos JKASJKA"}
     ]
   },
   chatReference:"Chat real del 11/8/2026 (1:05 a. m. y 10:59 p. m.).",
   message:`Lo mejor de jugar contigo es que podemos estar sufriendo pq no pusieron murito, pq se te hace "yolerejiju la cabeza" o pq yo ando llorando con el mapa, y aun así me la paso increíble.

Y al final esa noche igual terminaron ganando la compe. That's my girl ❤`, imageUrl:"", audioUrl:"" },

 { day:7, type:"romantic", title:"Quiero estar contigooo...",
   interactive:{
     "kind": "meter",
     "q": "Toca el botón para llenar cuánto quiero estar contigo (referencia al 8 de octubre 👀)",
     "base": "Quiero estar contig",
     "target": 10,
     "button": "💗 Más",
     "doneText": "∞% — se rompió el medidor amor ❤"
   },
   chatReference:"Combina el 'Quiero estar contigoooo...' del 8/10 y el 'soy difícil, déjame / pq me gustaría lo fácil?' del 27/10.",
   message:`El 8 de octubre te mandé un "Quiero estar contigooooooooooo..." que no terminaba nunca, y el 27 de octubre de madrugada me dijiste "soy difícil, déjame" y te contesté "pq me gustaría lo fácil?".

La verdad las dos cosas siguen siendo igual de ciertas mor. Me gustas así como eres, con tu carácter, tus momentos donde me pones a prueba y esos otros donde me sacas una sonrisa de la nada.

Contigo vale la pena todo amor, y sí: quiero estar contigooooooooooo... ❤`, imageUrl:"", audioUrl:"" },

 { day:8, type:"coupon", title:"Vale: Maratón de Nana",
   interactive:{
     "kind": "picker",
     "multi": true,
     "replacesClaim": true,
     "title": "Arma nuestro plan de maratón de Nana 🍓🎸",
     "options": ["Ver 3 capítulos seguidos", "Hasta que nos gane el sueño", "En llamada por Discord", "Con snacks y algo rico de tomar", "Comentando cada escena"],
     "allowCustom": true,
     "customPlaceholder": "Qué día quieres que lo hagamos o qué snack llevamos?",
     "button": "🎟️ Apartar maratón de Nana",
     "sentTitle": "MARATÓN DE NANA APARTADO",
     "notifyTitle": "Vale Maratón de Nana reclamado"
   },
   chatReference:"Cambiado a maratón de Nana (chat del 16/11: 'quieres que veamos nana en la noche?'). Te avisa por ntfy su plan.",
   message:`🍓 Vale oficial por una noche (o madrugada) de maratón de Nana juntos.

Ya sé que andábamos buscando dónde verla bien, así que yo me encargo de tenerla lista, ponemos llamada y nos quedamos viendo capítulos hasta que se nos cierren los ojitos.

Elige abajo cómo quieres el plan y mándamelo amor :3`, imageUrl:"", audioUrl:"" },

 { day:9, type:"funny", title:"Misión secreta: buscar el token",
   interactive:{"kind": "word", "hint": "Cofre cerrado 🔒 Escribe lo que andábamos buscando en Fortnite.", "hint2": "Son 5 letras y casi me cuesta que me bloquearas xd", "answer": ["token", "el token"]},
   chatReference:"Chat real del 16/11/2026 2:35 p. m. ('Te enojas si me toca el token?' / 'Te mato' / 'Te bloqueo desde ahorita').",
   message:`🔎 16 de noviembre, 2:35 p. m.

Yo, preguntando bien inocente: "Si juego fornite con unos amigos, te enojas si me toca el token?"
Tú: "Te mato."
Tú un segundo después: "Es más, te bloqueo desde ahorita."
Yo: "pues que hago tons? :c"

Sigo pensando que fue una amenaza muy seria xd pero bueno, si algún día me llega a tocar, juro que era para ti amor.`, imageUrl:"", audioUrl:"" },

 { day:10, type:"romantic", title:"Solo me intereso en mi enamorada",
   interactive:{
     "kind": "quiz",
     "q": "El 9 de noviembre te escribí de la nada preguntando 'Cómo estás?'… cuál fue tu reacción inmediata?",
     "options": [
       "Ay qué lindo, solo me viene a saludar",
       "Que quieres? Que pasó? Que hiciste?",
       "Seguro quiere que juguemos Valorant"
     ],
     "answer": 1,
     "right": "Literal me interrogaste en 3 segundos xd"
   },
   chatReference:"Chat real del 9/11/2026 6:06 p. m. ('Cómo estás?' / 'Que quieres? Que pasó? Que hiciste?' / 'Solo me interesó en mi enamorada' / 'Está raro').",
   message:`Me dio demasiada risa ese 9 de noviembre cuando solo te escribí "Amor, cómo estás?" y en menos de un minuto ya estabas viendo los Simpson pero toda sospechosa diciéndome "Que quieres? Que pasó? Que hiciste? Por qué tanta preguntadera? Está raro" xd

Y pues la respuesta sigue siendo la misma que te di esa vez: nada amor, solo me intereso en mi enamorada.

No hace falta que pase algo raro para querer saber cómo estás o qué andas haciendo. Me importa cómo va tu día siempre bonita, aunque te dé risa o te pongas sospechosa :3`, imageUrl:"", audioUrl:"" },

 { day:11, type:"romantic", title:"Yo sé",
   interactive:{"kind": "palette", "title": "Tu paleta de razones 💄 Toca cada color", "empty": "✨ elige un tono", "items": [{"color": "#f4b6c2", "name": "Rosa palo", "text": "Tu risa, que hasta escrita me saca una sonrisa."}, {"color": "#c1385a", "name": "Rojo cereza", "text": "Que me contestes 'yo sé' cada vez que te digo te amo."}, {"color": "#e8c39e", "name": "Dorado", "text": "Tus ojos grandes y lo preciosa que te ves siempre."}, {"color": "#d9bff0", "name": "Lila", "text": "Cuando nos ponemos a platicar de cualquier cosa y se nos pasa volando el tiempo."}, {"color": "#e9c9b8", "name": "Nude", "text": "Lo natural y tú misma que eres conmigo siempre."}, {"color": "#ff9f8a", "name": "Coral", "text": "Lo desesperada y curiosa que eres con las sorpresas xd"}]},
   chatReference:"Chat real del 8/10 ('Yo sé, descansa'), 9/10 ('Yo sé') y 21/11 ('Yo también animal').",
   message:`Hay una costumbre nuestra que me encanta: yo diciéndote "te amo" a cada rato, y tú respondiendo bien segura "yo sé" (o a veces un romántico "yo también animal" xd).

La verdad me encanta pq sé que detrás de ese "yo sé" sí sientes cuánto te quiero, y que tú también me quieres un montón aunque a veces te hagas la ruda.

Así que hoy toca otra vez: te amo mucho amor ❤ y ya sé qué vas a responder.`, imageUrl:"", audioUrl:"" },

 { day:12, type:"coupon", title:"Vale: ganar una discusión (y dueña de mi quincena)",
   interactive:{
     "kind": "runaway",
     "q": "Antes de desbloquear tu vale… dime la verdad: me amas?",
     "yes": "Sí, obvio ❤",
     "no": "No",
     "taunts": [
       "Ese botón no sirve amor 😌",
       "Ni lo intentes xd",
       "No soy robot sin emociones :c",
       "Duele cuando me dices no :c",
       "Ya pícale al sí bonita"
     ],
     "right": "Yo sabía 😍 (nunca dudé)"
   },
   chatReference:"Pregunta '¿Me amas?' con botón No que huye + referencia real del 21/11 ('Dueña de mi quincena' / 'Pagarme el Spotify y Nitro no es darme tu quincena').",
   message:`⚖️ Vale para ganar una discusión automáticamente (aunque seamos honestos, casi siempre ganas igual).

Me dio demasiada risa esa madrugada del 21 de noviembre cuando te puse "Dueña de mi quincena" y me saliste con que "pagarme el Spotify y Nitro no es darme tu quincena" xd así que aquí va un vale oficial con cero excusas de mi parte.

Cuando quieras usarlo solo me avisas y acepto mi derrota con dignidad :3`, imageUrl:"", audioUrl:"" },

 { day:13, type:"romantic", title:"Tu risa",
   interactive:{"kind": "scratch", "label": "Raspa aquí bonita 😂"},
   chatReference:"Corregido para no prometer audio inexistente. Si luego quieres agregar una nota de voz de su risa, ponla en audioUrl.",
   message:`En serio me encanta cómo te ríes amor. Hasta cuando es por texto y mandas un "JDLAKAJA" ya me da risa a mí también, y en llamada es peor pq me la pegas aunque esté intentando ponerme serio.

Es de mis sonidos favoritos en el mundo, sin exagerar. Me hace el día entero escucharte reírte conmigo (y a veces de mí, que también cuenta xd).

Nunca dejes de reírte así babe ❤`, imageUrl:"", audioUrl:"" },

 { day:14, type:"funny", title:"Tu bloc de notas oficial",
   interactive:{
     "kind": "chat",
     "contact": "🌸 Niña ♥️",
     "header": "29 de septiembre · 7:36 a. m.",
     "revealMessage": true,
     "lines": [
       {"who":"me","time":"7:36 a. m.","text":"2 objetivos smart"},
       {"who":"her","time":"9:04 a. m.","text":"?"},
       {"who":"me","time":"9:09 a. m.","text":"Cosas de tarea"},
       {"who":"her","time":"9:55 a. m.","text":"Y tengo cara de ser bloc de notas o q"},
       {"who":"me","time":"10:02 a. m.","text":"Eras el chat más cercano que tenia :c"},
       {"who":"me","time":"10:03 a. m.","text":"Amooorrrr sácame de la uni, tengo sueño"},
       {"who":"her","time":"10:03 a. m.","text":"A mi del trabajo, gracias de antemano"},
       {"who":"me","time":"10:05 a. m.","text":"Amonos a Canadá"},
       {"who":"her","time":"10:05 a. m.","text":"Para q"},
       {"who":"me","time":"10:05 a. m.","text":"Pa jugar hockey y ver las cataratas. Me gusta el awa"}
     ]
   },
   chatReference:"Chat real del 29/9/2026 ('2 objetivos smart', 'bloc de notas', 'Amonos a Canadá', 'Me gusta el awa').",
   message:`Perdón por usarte de bloc de notas ese día amor xd es que lit siempre eres el primer chat que tengo abierto.

Y pues el plan de escaparnos de la uni y del trabajo para irnos a Canadá a jugar hockey (malísimo) y ver las cataratas sigue en pie. A mí me gusta el awa y tú eres mi compañera favorita para cualquier locura.`, imageUrl:"", audioUrl:"" },

 { day:15, type:"coupon", title:"Vale: un deseo sin quejas",
   interactive:{
     "kind": "picker",
     "multi": false,
     "replacesClaim": true,
     "title": "Escribe o elige tu deseo ✨",
     "options": ["Una noche jugando lo que yo diga", "Ver una peli que yo elija", "Una llamada larga poniéndonos al día", "Que me ayudes con algo de la uni/trabajo"],
     "allowCustom": true,
     "customPlaceholder": "O escribe aquí exactamente lo que quieres pedir…",
     "button": "🧞 Pedir mi deseo",
     "sentTitle": "DESEO RECIBIDO",
     "notifyTitle": "Pidió su deseo del día 15"
   },
   chatReference:"Vale interactivo: lo que escriba o elija aquí te llega directo a ntfy.",
   message:`🧞 Vale por un deseo sin quejas de mi parte.

Puedes elegir una de las ideas de abajo o escribir lo que tú quieras en el cuadrito. Me va a llegar directo al celular y prometo cumplirlo sin hacerme el loco ni decir "dame chance" xd`, imageUrl:"", audioUrl:"" },

 { day:16, type:"romantic", title:"Mi plantita",
   interactive:{
     "kind": "plant",
     "quote": "“Soy una plantita, requiero atención” — tú, 10 de noviembre 🌱",
     "stages": [
       "🌱 Semillita esperando que despiertes…",
       "🌿 Ya le salió hojita con el primer cariño",
       "🪴 Creciendo pq sí le haces caso",
       "🌷 Un poquito más de atención amor…",
       "🌸 ¡Plantita consentida y feliz!"
     ],
     "button": "💧 Darle atención"
   },
   chatReference:"Referencia directa al 10/11/2026 ('Ven y duerme en mi pecho', 'Levántateeeeeeee y háblame', 'Soy una plantita, requiero atención').",
   message:`Me dio demasiada ternura esa mañana del 10 de noviembre cuando me escribiste "Ven y duerme en mi pecho… Levántateeeeeeee y háblame… Soy una plantita, requiero atención".

Aquí tienes toda mi atención mor. Aunque a veces me gane el sueño (casi siempre me gana :c), siempre voy a querer cuidarte, escucharte y consentirte.

Y sí: ven y duerme en mi pecho cuando quieras bonita, ahí siempre tienes tu lugar ❤`, imageUrl:"", audioUrl:"" },

 { day:17, type:"funny", title:"Ingeniera del apagar y encender",
   interactive:{
     "kind": "fix",
     "error": "⚠️ ERROR: Escáner congelado / plataforma caída",
     "steps": ["🔌 Apagar y prender", "👊 Darle un leve golpe", "🧹 Limpiar caché"],
     "replies": [
       "Sigue trabado… va ganando el escáner 😅",
       "Casi… un poquito más de ingeniería avanzada",
       "✅ ¡Ya pude! Soy pro 💻"
     ]
   },
   chatReference:"Foto real del escáner del 19/10 (media/escaner.jpg) + chat del 19/10 y 23/11 (caché).",
   imageUrl:"media/escaner.jpg",
   message:`Todavía me acuerdo de tu pelea a muerte contra el escáner del trabajo y yo dándote mis dos únicas soluciones de ingeniero: "apágalo y préndelo" o "dale un leve golpe" xd

Y al ratito me mandas "Ya pude, soy pro". En serio eres una crack, máquina, fiera, mastodonte. Hasta el día que se cayó la plataforma del trabajo y al final era el caché… siempre la sacas adelante.

Si alguna vez vuelve a fallar algo, soporte técnico de Piojo incluido gratis (tarifa: abrazos).`, audioUrl:"" },

 { day:18, type:"funny", title:"La Heladería de mi niña",
   interactive:{"kind":"game","game":"heladeria"},
   chatReference:"Reemplaza el vale de flores por el minijuego de La Heladería (que antes estaba en el día 14).",
   message:`🍦 Como ahorita está difícil escaparnos a comer helado juntos, te preparé tu propia heladería aquí para que te entretengas un rato amor.

Te toca atender clientes (ojo con el último cliente 👀), armar bien los pedidos, tostar los malvaviscos sin quemarlos y ver cuántos puntos sacas. A ver si rompes tu propio récord bonita :3`, imageUrl:"", audioUrl:"" },

 { day:19, type:"romantic", title:"Sin palabras",
   interactive:{"kind": "timeline", "title": "Momentos que no se me olvidan", "items": [{"date": "3 de agosto", "text": "El primer día de nuestro chat"}, {"date": "16 de septiembre", "text": "El ramo de flores amarillas 🌻"}, {"date": "21 de septiembre", "text": "La página de girasoles"}, {"date": "16 de octubre", "text": "El poema de la joya más hermosa de Nicaragua"}, {"date": "18-19 de octubre", "text": "Abeja, colibrí y lirios 🌸"}, {"date": "24 de octubre", "text": "Alerta Amber (me asusté en serio)"}, {"date": "3 de noviembre", "text": "Me dejaste sin palabras"}, {"date": "Hoy", "text": "Y todo lo que todavía nos falta juntos ❤"}]},
   chatReference:"Fotos reales enderezadas del 16/10 (sin-palabras-1.jpg) y 3/11 (sin-palabras-2.jpg) + poema real del 16/10 y texto del 3/11.",
   images:[
     {"url":"media/sin-palabras-1.jpg","caption":"16 de octubre · preciosísima 😍"},
     {"url":"media/sin-palabras-2.jpg","caption":"3 de noviembre · cuando me dejaste sin palabras"}
   ],
   message:`El 16 de octubre te escribí que verte se siente más bonito que el sol del invierno, que eres más hermosa que un ramo de gerberas y lirios dorados, la joya más hermosa de toda Nicaragua.

Y el 3 de noviembre me mandaste foto y lit solo pude poner "Wow... pera, estoy sin palabras", antes de soltarte todo lo que pienso de ti: tus ojos tan grandes y brillantes, tu carita, tu cabello, todo.

No importa cuántas veces te vea amor, siempre me sigues dejando igual de bobo. Eres lo más hermoso que me ha pasado babe ❤`, imageUrl:"", audioUrl:"" },

 { day:20, type:"coupon", title:"Vale: un detalle de Keroppi (o Sanrio)",
   interactive:{
     "kind": "picker",
     "multi": false,
     "replacesClaim": true,
     "title": "Elige qué personaje quieres para tu detalle 🎀",
     "options": ["Keroppi 🐸", "Hello Kitty 🎀", "Pompompurin 🍮", "Cinnamoroll ☁️", "Kuromi 🖤", "My Melody 🌷"],
     "allowCustom": true,
     "customPlaceholder": "O dime qué cosita te gustaría (llavero, peluche, etc.)…",
     "button": "🎟️ Elegir mi personaje Sanrio",
     "sentTitle": "DETALLE SANRIO ELEGIDO",
     "notifyTitle": "Vale Sanrio reclamado"
   },
   chatReference:"Galería real: keroppi.jpg (4/11), sanrio-corona.jpg (17/11) y pompompurin.jpg (9/9).",
   images:[
     {"url":"media/keroppi.jpg","caption":"Keroppiiii 🐸"},
     {"url":"media/sanrio-corona.jpg","caption":"Tu coronita de Hello Kitty 🎀"},
     {"url":"media/pompompurin.jpg","caption":"El Pompompurin bonito"}
   ],
   message:`🐸 Desde el 14 de agosto que te pregunté qué cosas te gustaban y me dijiste "personajes de Sanrio y cosas bonitas y rosadas", lo dejé bien anotado amor.

Aquella vez la tienda nos dejó en visto (pésimo servicio), así que este vale es para compensarlo: un detalle de Keroppi o del personaje de Sanrio que tú elijas aquí abajo. Cuando nos veamos o apenas pueda, es tuyo bonita ❤`, imageUrl:"", audioUrl:"" },

 { day:21, type:"coupon", title:"Vale: una canción con guitarra",
   interactive:{
     "kind": "picker",
     "multi": false,
     "replacesClaim": true,
     "title": "Qué canción quieres que te toque en guitarra? 🎸",
     "options": ["Te amo y más – El Libro de la Vida", "Vámonos a Marte – Kevin Kaarl", "Te quiero tanto – Kevin Kaarl", "Adore You – Harry Styles"],
     "allowCustom": true,
     "customPlaceholder": "O escribe cualquier otra canción que te guste…",
     "button": "🎸 Pedir mi canción",
     "sentTitle": "CANCIÓN PEDIDA",
     "notifyTitle": "Pidió canción en guitarra (Día 21)"
   },
   chatReference:"Cuando grabes 'Te amo y más' (El Libro de la Vida), guárdala en private/media/te-amo-y-mas.mp3 y pon audioUrl: 'media/te-amo-y-mas.mp3' aquí o en el día 23.",
   message:`🎸 Vale por una canción tocada con mi guitarra, dedicada solo para ti amor.

Ya te he cantado "Vámonos a Marte" y "Te quiero tanto" de Kevin Kaarl, y he estado practicando "Te amo y más" del Libro de la Vida pensando en ti.

Aquí abajo puedes elegir esa o pedirme otra que quieras escuchar. Prometo afinar bien antes (o al menos intentarlo xd) ❤`, imageUrl:"", audioUrl:"" },

 { day:22, type:"romantic", title:"Flores efímeras",
   interactive:{"kind": "scratch", "label": "Raspa para recordar qué eras en otra vida 🌸"},
   chatReference:"Galería real del 18-19/10: abeja.jpg ('Yo era así'), colibri.jpg ('O así') y lirios.jpg.",
   images:[
     {"url":"media/abeja.jpg","caption":"“Yo era así” 🐝"},
     {"url":"media/colibri.jpg","caption":"“O así” 🐦"},
     {"url":"media/lirios.jpg","caption":"Los lirios bonitos del 19 de oct 🌸"}
   ],
   message:`Me encantó esa plática del 18 de octubre sobre flores naturales vs flores eternas. Yo te dije que las naturales son bonitas pq así nacieron y pq son efímeras, lo que nos hace apreciarlas todavía más.

Y ahí saliste con que en otra vida fuiste una abeja o un colibrí pq te gustan demasiado las flores, y me mandaste estas fotos diciendo "yo era así" y "o así".

Yo sigo diciendo lo mismo que te puse ese día: fuiste la abeja más hermosa de todas o la colibrí más linda del mundo, toda bonita y cute ❤`, imageUrl:"", audioUrl:"" },

 { day:23, type:"romantic", title:"Aunque estemos lejos",
   interactive:{
     "kind": "chat",
     "contact": "🌸 Niña ♥️",
     "header": "21 de noviembre · madrugada",
     "revealMessage": true,
     "lines": [
       {"who":"me","time":"12:26 a. m.","text":"Daria lo que fuera por poder estar ahí a tu lado"},
       {"who":"me","time":"1:53 a. m.","text":"Descansa amor de mi vida"},
       {"who":"me","time":"1:53 a. m.","text":"Razón de mi existencia"},
       {"who":"me","time":"2:00 a. m.","text":"Cómo me gustas lpm"},
       {"who":"me","time":"2:00 a. m.","text":"Aunque no terminaría de dártelo todo en esta vida"},
       {"who":"her","time":"2:01 a. m.","text":"Ay que bonito"}
     ]
   },
   audioStyle:"love",
   audioTracks:[
     {
       url:"media/te-amo-y-mas.mp3",
       title:"Te amo y más",
       sub:"Mi cover hecho con todo mi amor",
       theme:"love",
       moods:[
         {"t":0,"mood":"verse"},
         {"t":62,"mood":"bridge"},
         {"t":118,"mood":"climax"},
         {"t":152,"mood":"outro"}
       ],
       bursts:[
         {"t":6.5,"count":12,"meteors":1},
         {"t":62.2,"count":16,"meteors":2},
         {"t":118.0,"count":24,"meteors":3},
         {"t":152.0,"count":28,"meteors":2}
       ],
       lyrics:[
         {"t":0.0,"txt":"Guitarra para ti..."},
         {"t":6.5,"txt":"Te amo y más"},
         {"t":10.6,"txt":"De lo que puedes imaginar"},
         {"t":13.8,"txt":"Te amo además"},
         {"t":17.5,"txt":"Como nunca nadie jamás lo hará"},
         {"t":21.0,"txt":"En esta canción va mi corazón"},
         {"t":26.8,"txt":"Amor más que amor es el nuestro"},
         {"t":30.8,"txt":"Y te lo vengo a dar"},
         {"t":34.8,"txt":"Te miro y más"},
         {"t":38.2,"txt":"Y más y más te quiero mirar"},
         {"t":42.0,"txt":"Te amo y sabrás"},
         {"t":45.4,"txt":"Puro sentimiento y no hay nada más"},
         {"t":49.0,"txt":"Y sueño llegar a tu alma tocar"},
         {"t":54.6,"txt":"Amor más que amor es el nuestro"},
         {"t":58.2,"txt":"Y te lo vengo a dar"},
         {"t":62.2,"txt":"Ruego a Dios tenerte a mi lado"},
         {"t":68.5,"txt":"Y entonces poderte abrazar"},
         {"t":75.8,"txt":"Si no estás aquí algo falta"},
         {"t":81.8,"txt":"Yo por ti pelearé hasta el final"},
         {"t":90.2,"txt":"Solo para ti, bonita..."},
         {"t":104.0,"txt":"Y sueño llegar a tu alma tocar"},
         {"t":111.2,"txt":"Amor más que amor es el nuestro"},
         {"t":114.8,"txt":"Y te lo vengo a dar"},
         {"t":118.0,"txt":"Te amo y más"},
         {"t":124.8,"txt":"Te amo y sabrás"},
         {"t":128.4,"txt":"Que nadie como yo te amará"},
         {"t":132.0,"txt":"En esta canción yo veo quién soy"},
         {"t":138.8,"txt":"Amor más que amor es el mío y lo siento"},
         {"t":142.2,"txt":"Amor más que amor es el tuyo y presiento"},
         {"t":145.6,"txt":"Amor más que amor es el nuestro"},
         {"t":149.1,"txt":"Si tú me lo das..."},
         {"t":152.6,"txt":"Te amo mucho, bonita"}
       ]
     },
     {
       url:"media/vamonos-a-marte.mp3",
       title:"Vámonos a Marte",
       sub:"Para escapar contigo a las estrellas",
       theme:"mars",
       moods:[
         {"t":0,"mood":"verse"},
         {"t":34.8,"mood":"bridge"},
         {"t":72.6,"mood":"climax"},
         {"t":105.9,"mood":"bridge"},
         {"t":138.6,"mood":"outro"}
       ],
       bursts:[
         {"t":13.6,"count":10,"meteors":1},
         {"t":34.9,"count":16,"meteors":2},
         {"t":72.8,"count":24,"meteors":3},
         {"t":113.4,"count":18,"meteors":2},
         {"t":139.2,"count":18,"meteors":2},
         {"t":161.2,"count":28,"meteors":3}
       ],
       lyrics:[
         {"t":0.0,"txt":"Guitarra bajo las estrellas..."},
         {"t":13.6,"txt":"Desde el cielo todo es más bonito"},
         {"t":21.6,"txt":"Déjame llevarte a las estrellas otra vez"},
         {"t":29.0,"txt":"Como la noche de ayer"},
         {"t":34.9,"txt":"Vámonos a Marte donde nadie vaya a buscarte"},
         {"t":41.9,"txt":"Ni a ti, ni a mí"},
         {"t":45.4,"txt":"Donde todo es más callado y solitario pa' los dos"},
         {"t":52.2,"txt":"Donde no hay nadie más"},
         {"t":56.8,"txt":"Que tú y yo"},
         {"t":62.1,"txt":"Dejemos la tierra llena de gente tan mierda"},
         {"t":68.2,"txt":"Que nos quiere aplastar"},
         {"t":72.8,"txt":"Vámonos de viaje a las estrellas y a Marte"},
         {"t":79.3,"txt":"A olvidar nuestros problemas tan punzantes"},
         {"t":85.8,"txt":"Contemplemos las constelaciones"},
         {"t":90.0,"txt":"Y todas nuestras visiones"},
         {"t":93.6,"txt":"Que nos quitan el vacío"},
         {"t":97.4,"txt":"Que sentimos en la tierra..."},
         {"t":106.3,"txt":"Toma mi mano y vámonos de aquí"},
         {"t":113.3,"txt":"Ponte tu suéter gris y comencemos a huir..."},
         {"t":126.8,"txt":"Ohhh..."},
         {"t":139.2,"txt":"Vámonos a Marte, donde nadie vaya a buscarte"},
         {"t":143.4,"txt":"Ni a ti, ni a mí..."},
         {"t":146.9,"txt":"Donde todo sea más callado"},
         {"t":149.2,"txt":"Y solitario para ti y para mí"},
         {"t":152.3,"txt":"Donde no hay nadie más"},
         {"t":155.2,"txt":"Absolutamente nadie más"},
         {"t":157.6,"txt":"Solamente estemos tú..."},
         {"t":161.9,"txt":"Y yo, mi amor"}
       ]
     },
     {
       url:"media/eres.mp3",
       title:"Eres",
       sub:"Lo primero que pienso al despertar",
       theme:"eres",
       moods:[
         {"t":0,"mood":"verse"},
         {"t":79.0,"mood":"climax"},
         {"t":104.5,"mood":"bridge"},
         {"t":132.5,"mood":"verse"},
         {"t":184.0,"mood":"climax"},
         {"t":225.0,"mood":"outro"}
       ],
       bursts:[
         {"t":27.5,"count":12,"meteors":1},
         {"t":79.5,"count":22,"meteors":2},
         {"t":132.7,"count":14,"meteors":1},
         {"t":184.6,"count":26,"meteors":3},
         {"t":216.5,"count":20,"meteors":2}
       ],
       lyrics:[
         {"t":0.0,"txt":"Cuando despierto..."},
         {"t":27.5,"txt":"Eres"},
         {"t":31.3,"txt":"Lo que más quiero en este mundo, eso eres"},
         {"t":37.5,"txt":"Mi pensamiento más profundo también eres"},
         {"t":43.9,"txt":"Tan solo dime lo que hago aquí, me tienes"},
         {"t":52.8,"txt":"Eres"},
         {"t":56.5,"txt":"Cuando despierto lo primero, eso eres"},
         {"t":62.7,"txt":"Lo que a mi vida le hace falta si no vienes"},
         {"t":69.2,"txt":"Lo único precioso que en mi mente habita hoy"},
         {"t":79.5,"txt":"Qué más puedo decirte"},
         {"t":83.7,"txt":"Tal vez puedo mentirte sin razón"},
         {"t":90.7,"txt":"Pero lo que hoy siento"},
         {"t":94.7,"txt":"Es que sin ti estoy muerto, pues eres"},
         {"t":99.3,"txt":"Lo que más quiero en este mundo, eso eres"},
         {"t":108.5,"txt":"♪  ♪  ♪"},
         {"t":132.7,"txt":"Eres"},
         {"t":136.5,"txt":"El tiempo que comparto, eso eres"},
         {"t":142.6,"txt":"Lo que la gente promete cuando se quiere"},
         {"t":148.9,"txt":"Mi salvación, mi esperanza y mi fe"},
         {"t":158.1,"txt":"Soy"},
         {"t":161.9,"txt":"El que quererte quiere como nadie soy"},
         {"t":168.3,"txt":"El que te llevaría el sustento día a día, pues"},
         {"t":174.5,"txt":"Que por ti daría la vida, eso soy"},
         {"t":184.6,"txt":"Aquí estoy a tu lado"},
         {"t":189.4,"txt":"Y espero aquí sentado hasta el final"},
         {"t":196.2,"txt":"No te has imaginado"},
         {"t":200.2,"txt":"Lo que por ti he esperado, pues eres"},
         {"t":204.8,"txt":"Lo que yo amo en este mundo, eso eres"},
         {"t":210.4,"txt":"Cada minuto en lo que pienso, eso eres"},
         {"t":216.4,"txt":"Lo que más quiero en este mundo, eso eres"},
         {"t":226.4,"txt":"Eres todo para mí, bonita..."}
       ]
     }
   ],
   chatReference:"Chat real del 21/11/2026 + mini álbum de covers reales (Te amo y más + Vámonos a Marte + Eres).",
   message:`A veces agarro la guitarra y me pongo a tocar "Vámonos a Marte", "Te quiero tanto" o "Te amo y más" pensando en ti. No soy músico ni nada, solo es mi forma de decirte lo que siento cuando las palabras se me quedan cortas.

Esa madrugada del 21 de noviembre te puse que daría lo que fuera por estar ahí a tu lado, y lo sigo diciendo completamente en serio amor. Aunque sea solo para ver algo juntos, reírnos de cualquier tontería o estar en silencio.

Mientras llega ese día, aquí te dejé mis covers cantados solo para ti — ponte audífonos y dale play bonita ❤`, imageUrl:"", audioUrl:"media/te-amo-y-mas.mp3" },

 { day:24, type:"romantic", title:"Nochebuena",
   interactive:{"kind": "layers", "button": "Sigue ♥"},
   chatReference:"Cierre de Nochebuena con citas reales del chat (9/11 'TEY AAAMOOPR', 7/11 'Adore You', 16/10 'la joya más hermosa de toda Nicaragua'). Foto: media/dani-anielka-navidad.jpg.",
   imageUrl:"media/dani-anielka-navidad.jpg",
   message:`Feliz Nochebuena amor 🎄❤

Llegaste hasta el día 24 (sin romper el candado, o bueno, casi xd). Como no pude darte un calendario de adviento de maquillaje, quise hacerte este con lo que sí tenía a mano: tiempo pensando en ti y un pedacito de todo lo que hemos vivido desde agosto.

Me puse a revisar nuestro chat desde el 3 de agosto y no tienes idea de cuántas veces te he dicho "te amo", "amor", "bonita", "preciosa" y "hermosa"… y eso sin contar todo lo que nos decimos en las llamadas de madrugada.

Te dije una vez que Adore You refleja muy bien mi forma de amarte, y que aunque quisiera no terminaría de darte todo lo que te mereces en esta vida. Me encantas siempre, no importa cómo te veas ni el día que sea.

Y tú me lo demuestras a tu manera: con tus "yo sé", con tus "yo también animal" y esa noche jugando Valorant donde me gritaste "TEY AAAMOOPR" transmitiendo para que ya supiera.

Gracias por tu risa, por ser así de auténtica, por probar mi paciencia, por desvelarte conmigo y por hacerme tan feliz. En casi todo mandas tú mor… menos en cuánto te amo, ahí sí no me ganas.

Y ya sé que vas a decir "yo sé" ❤

Feliz Navidad, la joya más hermosa de toda Nicaragua.`, audioUrl:"" }
];
