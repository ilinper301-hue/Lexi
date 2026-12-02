# 2.º · Semana 13 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s13-<id>.js` y la pieza
a `src/js/piezas/2s13-a-en.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'memorizar', palabra: 'memorizar', silabas: ['me', 'mo', 'ri', 'zar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 13, bloque: 'pensar',
  def: 'Memorizar es aprender algo tan bien que puedes decirlo después sin mirarlo.',
  otro: null,
  escena: { img: 'memorizar.webp', texto: 'La maestra dice que es importante saber el teléfono de casa. Pablo lo lee en un papel y lo repite muchas veces. Después tapa el papel y lo dice sin equivocarse. Pablo ha memorizado el teléfono.' },
  contextos: [
    'Memoricé las tablas del 2 y del 5.',
    'Para la función, cada uno memorizó su parte del cuento.',
    'Mi abuela ha memorizado los cumpleaños de toda la familia.'
  ],
  gesto: 'Lee una hoja imaginaria, tápala con la mano y repite lo que pone mirando al techo.',
  sentido: [
    { t: 'Memoricé la canción y ya la canto sin mirar la letra.', ok: true, por: 'La aprendió y la dice sin mirar.' },
    { t: 'Memoricé el cuento: lo leí una vez y lo cerré.', ok: false, por: 'Leerlo una vez no basta: no podría decirlo sin mirar.' },
    { t: 'El actor memorizó todo lo que tenía que decir en la obra.', ok: true, por: 'Lo aprendió para decirlo sin papel.' },
    { t: 'Memoricé el teléfono de mi abuela, por eso siempre lo busco en la agenda.', ok: false, por: 'Si siempre tiene que buscarlo, no lo ha aprendido.' }
  ],
  ejemplos: [
    { t: 'Aprenderte tu dirección para decirla sin papel', ok: true },
    { t: 'Repetir un trabalenguas hasta saberlo de memoria', ok: true },
    { t: 'Aprender la letra de una canción', ok: true },
    { t: 'Leer un cuento nuevo', ok: false },
    { t: 'Copiar la fecha de la pizarra', ok: false },
    { t: 'Buscar una palabra en el diccionario', ok: false }
  ],
  acaba: ['Para memorizar una poesía, yo…', 'Es importante memorizar… porque…'],
  habla: '¿Qué has memorizado tú alguna vez? Cuéntale a tu compañero cómo lo hiciste para que no se te olvidara.',
  rel: { parecida: [], contraria: [], familia: ['memoria'], mas: ['aprender de memoria', 'recordar', 'aprender', 'repasar'] }
});

PALABRA({
  id: 'olvidar', palabra: 'olvidar', silabas: ['ol', 'vi', 'dar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 13, bloque: 'pensar',
  def: 'Olvidar es no acordarte de algo que sabías o que tenías que hacer.',
  otro: null,
  escena: { img: 'olvidar.webp', texto: 'Por la mañana, Daniel deja la flauta encima de la cama para llevarla al cole. Desayuna deprisa, coge la mochila y sale corriendo. En clase de Música abre la mochila: ¡no está! Daniel ha olvidado la flauta.' },
  contextos: [
    'Se me ha olvidado tu nombre, ¿me lo dices otra vez?',
    'No olvides regar las plantas de la clase el viernes.',
    'Mi abuelo nunca olvida la canción que le cantaba su madre.'
  ],
  gesto: 'Abre la mano junto a la cabeza, como si algo se escapara volando, y pon cara de «¿qué era?».',
  sentido: [
    { t: 'Olvidé el bocadillo en casa y no tenía nada para el recreo.', ok: true, por: 'No se acordó de cogerlo.' },
    { t: 'Olvidé mi cumpleaños: lo celebré con todos mis amigos.', ok: false, por: 'Si lo celebró, se acordó de él.' },
    { t: 'Había estudiado la palabra, pero en el dictado olvidé cómo se escribía.', ok: true, por: 'Lo sabía y en ese momento no se acordó.' },
    { t: 'Olvidé hacer los deberes y los entregué todos hechos.', ok: false, por: 'Si los hizo, no se le olvidaron.' }
  ],
  ejemplos: [
    { t: 'Dejarte la chaqueta en el parque', ok: true },
    { t: 'No saber dónde has guardado las tijeras', ok: true },
    { t: 'Volver de la tienda sin el pan que te pidieron', ok: true },
    { t: 'Felicitar a tu amiga el día de su cumpleaños', ok: false },
    { t: 'Decir de memoria el teléfono de casa', ok: false },
    { t: 'Llevar el chándal el día de Educación Física', ok: false }
  ],
  acaba: ['Una vez se me olvidó… y entonces…', 'Para no olvidar las cosas, yo…'],
  habla: 'Cuéntale a tu compañero algo que se te olvidó una vez. ¿Qué pasó después? ¿Qué haces ahora para que no te pase?',
  rel: { parecida: ['no acordarse'], contraria: ['recordar'], familia: ['olvido', 'olvidadizo', 'inolvidable'], mas: ['despistado', 'memorizar', 'perder'] },
  fam: {
    si: [
      { p: 'olvido', t: 'Perdona, no he traído tu libro: ha sido un ___.' },
      { p: 'inolvidable', t: 'La excursión a la playa fue tan bonita que es un día ___.', pieza: 'in' }
    ],
    no: [
      { p: 'olla', por: 'Una olla es para cocinar; no tiene que ver con no acordarse.' },
      { p: 'ola', por: 'Una ola es agua del mar que se mueve; no tiene que ver con no acordarse.' }
    ]
  }
});

PALABRA({
  id: 'descomponer', palabra: 'descomponer', silabas: ['des', 'com', 'po', 'ner'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 13, bloque: 'pensar',
  def: 'Descomponer es separar algo en las partes que lo forman, como el 34 en 30 y 4.',
  otro: 'También se descompone una fruta o una hoja cuando se pudre poco a poco.',
  escena: { img: 'descomponer.webp', texto: 'En la pizarra está el número 34. Alba coge tres barras de diez cubitos y cuatro cubitos sueltos. Pone las barras a un lado y los cubitos sueltos al otro. Alba ha descompuesto el 34 en 30 y 4.' },
  contextos: [
    'En Matemáticas descompusimos el 52 en 50 y 2.',
    'En el libro pone: «Descompón el número 27».',
    'Descompusimos la torre de piezas para ver cómo estaba hecha.'
  ],
  gesto: 'Junta los dos puños y luego sepáralos, enseñando tres dedos en una mano y cuatro en la otra.',
  sentido: [
    { t: 'Descompuse el 25 en 20 y 5.', ok: true, por: 'Lo separó en las partes que lo forman.' },
    { t: 'Descompuse el 25 en 10 y 3.', ok: false, por: '10 y 3 son 13: no son las partes del 25.' },
    { t: 'El 46 se descompone en 4 decenas y 6 unidades.', ok: true, por: 'Esas son las partes que forman el 46.' },
    { t: 'Descompuse el 25 y me salió el 52.', ok: false, por: 'Eso es cambiar los números de sitio, no separar en partes.' }
  ],
  ejemplos: [
    { t: 'Decir que el 63 es 60 y 3', ok: true },
    { t: 'Separar el 15 en una decena y cinco unidades', ok: true },
    { t: 'Desmontar una torre de piezas para ver cuántas tiene', ok: true },
    { t: 'Juntar 3 decenas y 4 unidades para formar el 34', ok: false },
    { t: 'Contar del 1 al 34', ok: false },
    { t: 'Escribir un número muy grande', ok: false }
  ],
  acaba: ['Si descompongo el 47, me sale…', 'Para descomponer un número, primero miro…'],
  habla: 'Di a tu compañero un número del 10 al 99. Él lo descompone en decenas y unidades. Después, al revés.',
  rel: { parecida: ['separar en partes'], contraria: [], familia: ['componer'], mas: ['separar', 'deshacer', 'desmontar', 'pudrirse'] }
});

PALABRA({
  id: 'dulce', palabra: 'dulce', silabas: ['dul', 'ce'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 13, bloque: 'como-son',
  def: 'Algo es dulce cuando sabe a azúcar o a miel, como un caramelo o una fresa.',
  otro: 'También es dulce una persona cariñosa y suave al hablar: «tiene una voz dulce».',
  pregunta: '¿Sabe dulce?',
  escena: { img: 'dulce.webp', texto: 'Sara y su abuela hacen un bizcocho en la cocina. La abuela echa azúcar y un chorrito de miel en la masa. Sara mete el dedo y la prueba: ¡qué rica! La masa está dulce.' },
  contextos: [
    'Las uvas de este racimo están muy dulces.',
    'El chocolate con leche es más dulce que el negro.',
    'Después de comer, a mi padre siempre le apetece algo dulce.'
  ],
  gesto: 'Desenvuelve un caramelo imaginario, métetelo en la boca y sonríe.',
  sentido: [
    { t: 'La sandía de hoy está dulce como el azúcar.', ok: true, por: 'Sabe a azúcar.' },
    { t: 'Le eché sal a la sopa para que estuviera más dulce.', ok: false, por: 'La sal no pone las cosas dulces: las pone saladas.' },
    { t: 'La miel es tan dulce que con un poquito basta.', ok: true, por: 'Tiene mucho sabor a azúcar.' },
    { t: 'El limón es lo más dulce que hay.', ok: false, por: 'El limón es ácido: pica en la boca y no sabe a azúcar.' }
  ],
  ejemplos: [
    { t: 'Una galleta de chocolate', ok: true },
    { t: 'Un plátano maduro', ok: true },
    { t: 'Un batido de fresa', ok: true },
    { t: 'Una patata frita con sal', ok: false },
    { t: 'Un limón', ok: false },
    { t: 'Una aceituna', ok: false }
  ],
  acaba: ['Mi fruta más dulce es… porque…', 'Si algo está demasiado dulce, yo…'],
  habla: 'Decid tres cosas dulces que os gusten y una que sea dulce pero no os guste nada.',
  rel: { parecida: [], contraria: ['amargo'], familia: ['endulzar', 'dulzura'], mas: ['azucarado', 'salado', 'rico', 'sabroso'] },
  fam: {
    si: [
      { p: 'endulzar', t: 'Mi madre usa un poco de miel para ___ el yogur.', pieza: 'a-en' },
      { p: 'dulzura', t: 'Mi abuela me habla siempre con mucha ___.' }
    ],
    no: [
      { p: 'ducha', por: 'La ducha es para lavarse; no tiene que ver con el sabor del azúcar.' },
      { p: 'duende', por: 'Un duende sale en los cuentos; no tiene que ver con el sabor del azúcar.' }
    ]
  }
});

PALABRA({
  id: 'amargo', palabra: 'amargo', silabas: ['a', 'mar', 'go'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 13, bloque: 'como-son',
  def: 'Algo amargo tiene un sabor fuerte que a muchos no les gusta, como el café sin azúcar.',
  otro: null,
  pregunta: '¿Sabe amargo?',
  escena: { img: 'amargo.webp', texto: 'Sara y su abuela siguen con el bizcocho. La abuela ralla la piel de una naranja. Sara muerde un poquito de la parte blanca y pone una cara rarísima. Esa parte de la naranja es amarga.' },
  contextos: [
    'El café sin azúcar es amargo.',
    'Las aceitunas recién cogidas del olivo son muy amargas.',
    'Mi abuelo toma el té sin azúcar, aunque esté un poco amargo.'
  ],
  gesto: 'Bebe de una taza imaginaria, saca la lengua y sacude la cabeza: ¡puaj!',
  sentido: [
    { t: 'Mordí una pepita de la naranja y me supo amarga.', ok: true, por: 'Las pepitas tienen un sabor fuerte que no gusta.' },
    { t: 'El chocolate con leche es amargo como la miel.', ok: false, por: 'La miel y el chocolate con leche son dulces: lo contrario.' },
    { t: 'El jarabe era tan amargo que me lo tomé con agua.', ok: true, por: 'Tenía un sabor fuerte que no le gustaba.' },
    { t: 'Las fresas maduras son amargas como los caramelos.', ok: false, por: 'Las fresas maduras y los caramelos son dulces.' }
  ],
  ejemplos: [
    { t: 'Un café solo, sin azúcar', ok: true },
    { t: 'La parte blanca de la piel de la naranja', ok: true },
    { t: 'El chocolate más negro, sin nada de azúcar', ok: true },
    { t: 'Un caramelo de fresa', ok: false },
    { t: 'Un vaso de leche con cacao', ok: false },
    { t: 'Una pera madura', ok: false }
  ],
  acaba: ['Una cosa amarga que he probado es…', 'Si algo me sabe amargo, yo…'],
  habla: 'Cuéntale a tu compañero algo que te pareció amargo la primera vez que lo probaste. ¿Te gusta ahora?',
  rel: { parecida: [], contraria: ['dulce'], familia: ['amargar', 'amargura'], mas: ['ácido', 'agrio', 'salado'] }
});

PALABRA({
  id: 'interrumpir', palabra: 'interrumpir', silabas: ['in', 'te', 'rrum', 'pir'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 13, bloque: 'convivir',
  def: 'Interrumpir es cortar a alguien cuando habla o hace algo, sin esperar a que acabe.',
  otro: null,
  escena: { img: 'interrumpir.webp', texto: 'En la asamblea, Leo cuenta su viaje en barco. Justo cuando va a decir lo mejor, Marta grita: «¡Yo también fui en barco!». Leo se queda callado y no termina. Marta ha interrumpido a Leo.' },
  contextos: [
    'Perdona que te interrumpa, pero se te ha caído el lápiz.',
    'El timbre interrumpió el cuento justo en lo mejor.',
    'No interrumpas a tu hermana mientras habla por teléfono.'
  ],
  gesto: 'Abre y cierra una mano como una boca que habla; mete la otra delante, de golpe, y ábrela y ciérrala más deprisa.',
  sentido: [
    { t: 'Mi primo me interrumpió tres veces y no pude acabar el chiste.', ok: true, por: 'Le cortó sin dejarle acabar.' },
    { t: 'Esperé a que Ana terminara y luego la interrumpí.', ok: false, por: 'Si esperas a que termine, no la cortas.' },
    { t: 'La lluvia interrumpió el partido y tuvimos que parar.', ok: true, por: 'Cortó el partido antes de que acabara.' },
    { t: 'Escuché a Pedro en silencio hasta el final: lo interrumpí.', ok: false, por: 'Escuchar hasta el final es justo lo contrario.' }
  ],
  ejemplos: [
    { t: 'Hablar encima de quien está contando algo', ok: true },
    { t: 'Meterte en una conversación sin esperar', ok: true },
    { t: 'Apagar la tele en mitad de la película de tu hermano', ok: true },
    { t: 'Levantar la mano y esperar tu turno', ok: false },
    { t: 'Escuchar hasta que tu amigo termina', ok: false },
    { t: 'Decir «perdona» y esperar a que te miren', ok: false }
  ],
  acaba: ['Cuando alguien me interrumpe, yo siento…', 'Si necesito hablar y otro está hablando, yo…'],
  habla: 'Contad por turnos qué hicisteis ayer. Mientras uno habla, el otro escucha sin interrumpir hasta el final.',
  rel: { parecida: ['cortar a quien habla'], contraria: [], familia: ['interrupción'], mas: ['respetar', 'esperar', 'molestar'] }
});
```

## La pieza de la semana: `a-`, `en-`

Sale cuando `dulce` ya está presentada (regla P2). Todos los ejemplos se desmontan en «pieza + palabra
que ya sé» y acaban en -ar (o -iar): la pieza va delante y la palabra se convierte en algo que se hace.
En «endulzar» la c de dulce se escribe z, y se dice.

```js
PIEZA({
  id: 'a-en', curso: 2, semana: 13, tipo: 'prefijo', forma: 'a-, en-',
  idea: 'Con a- o en- delante, hacemos que algo se ponga así: sucio, ensuciar.',
  ancla: ['dulce'],
  ejemplos: [
    { a: 'dulce', b: 'endulzar', t: 'El yogur natural no es dulce: lo endulzo con un poco de miel.' },
    { a: 'frío', b: 'enfriar', t: 'La sopa quema: la dejo un rato para que se enfríe.' },
    { a: 'sucio', b: 'ensuciar', t: 'Pisé el barro y ensucié el suelo, que estaba limpio.' },
    { a: 'largo', b: 'alargar', t: 'Atamos otra cuerda para alargarla: ahora es más larga.' },
    { a: 'corto', b: 'acortar', t: 'El pantalón me arrastraba y mi abuela lo acortó.' },
    { a: 'grande', b: 'agrandar', t: 'Agrandamos el dibujo para verlo desde el fondo de la clase.' }
  ],
  prueba: [
    { t: 'De «plano» sale «aplanar»: dejar la plastilina plana.', ok: true, por: 'A- y plano: hacer que se ponga plana.' },
    { t: '«Amarillo» lleva la pieza a-.', ok: false, por: 'Empieza por a-, pero «marillo» no existe: amarillo es un color.' },
    { t: 'De «cerca» sale «acercar»: poner algo más cerca.', ok: true, por: 'A- y cerca: hacer que esté más cerca.' },
    { t: '«Entero» lleva la pieza en-.', ok: false, por: 'Empieza por en-, pero «tero» no existe: entero es que no le falta nada.' }
  ],
  habla: 'Di a tu compañero algo que se pueda alargar, algo que se pueda enfriar y algo que se pueda ensuciar.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** memorizar, olvidar, descomponer, dulce, amargo, interrumpir.
- `memorizar` frente a `recordar` (1.º, semana 6): recordar es **traer a la cabeza** algo que ya está;
  memorizar es **aprenderlo para poder decirlo sin mirar**. El sentido «lo leí una vez y lo cerré» lo
  separa de leer. Sin pregunta de `relaciona`: la única que sirve, «aprender de memoria», lleva
  «memoria», de su familia, y casi dice la respuesta (va en `rel.mas`). Sin `fam` (regla F10): «memoria»
  es la única de su familia. Prepara `recitar` (semana 14).
- `olvidar` y `recordar` (1.º, semana 6) son contrarias de verdad y **se preguntan la una a la otra** en
  `relaciona`, como `anterior` y `posterior`. Por eso, en el punto 119, `recordar` **no cambia**: sigue
  preguntando «lo contrario de olvidar». «inolvidable» lleva la pieza `in` (semana 8); la `-ble` llega
  en la semana 26. No se usa «olivo» de intrusa: es palabra de la semana 20.
- `descomponer` es la palabra de los enunciados («Descompón el número»). Es `des-` (semana 7) +
  «componer», pero «componer» solo lo conocen de Matemáticas, así que va en `rel.familia` sin tarea
  `familia` (regla F10) y no se pregunta como contraria (como `agradable`-`desagradable`, punto 72). El
  no-ejemplo «Juntar 3 decenas y 4 unidades…» es componer. **Segundo significado nuevo (`otro`):**
  la fruta que se pudre, que enlaza con el huerto y con `residuo` (1.º, semana 30).
- `dulce` y `amargo` son contrarias y **comparten historia y niña** (Sara y su abuela haciendo un
  bizcocho): se presentan en días distintos y en ese orden (marca `sep` común `dulce-amargo`). Las dos
  imágenes, con la misma cocina, Sara y su abuela. Se preguntan la una a la otra en `relaciona`.
  «salado» va en `rel.mas` de `dulce`: lo contrario de salado no es siempre dulce (también es soso).
  Las dos llevan `pregunta` («¿Sabe dulce?», «¿Sabe amargo?»), que vale para todos los ejemplos.
- `dulce`: **segundo significado nuevo (`otro`)**, una persona dulce («una voz dulce»). «endulzar»
  lleva la pieza de esta semana; «dulzura» llevará la pieza `-ura` de la semana 24 (no se marca hasta
  que exista).
- `amargo`: sin `fam` (regla F10: «amargar» y «amargura» no las usa un niño de 7 años). Su definición
  dice «a muchos no les gusta», no «es malo»: a algunos niños les gustan las aceitunas o el pomelo.
- `interrumpir` frente a `respetar` (1.º, semana 9, que tiene el ejemplo «Escuchar sin interrumpir»):
  un contexto enseña a interrumpir bien («Perdona que te interrumpa, pero…») y otro, una cosa que
  interrumpe (el timbre). Sin contraria en `relaciona` («esperar el turno» no es una palabra). Sin
  `fam` (regla F10): «interrupción» es la única de su familia.
- **`familia`:** la llevan olvidar y dulce. No la llevan memorizar, descomponer, amargo ni interrumpir
  (regla F10). **Cuenta de 2.º: 46 de 78.**
- **Gestos cercanos a vigilar:** `dulce` (caramelo a la boca) y `saborear` (1.º, semana 15); `amargo`
  (¡puaj!) y `desagradable` (1.º, semana 16, arrugar la nariz); `descomponer` (separar los puños) y
  `separar`; `olvidar` (algo que se escapa de la cabeza) y `crear` (1.º, coger algo de la cabeza). No
  ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** `dulce` es la ancla. **Cambio sobre la lista aprobada (punto 121):** la lista ponía
  «amargo → amargar» y `amargo` como ancla, pero «amargar» no se desmonta en «a- + palabra» (amargo ya
  empieza por a: solo se añade -ar), y la regla P6 pide que se desmonte. Se cambió por «corto →
  acortar», que hace pareja con «largo → alargar». En `prueba`, los dos «no» empiezan por a- o en- sin
  llevar la pieza («amarillo», «entero»).
