# 2.º · Semana 14 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s14-<id>.js` y la pieza
a `src/js/piezas/2s14-ista.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'ensayar', palabra: 'ensayar', silabas: ['en', 'sa', 'yar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 14, bloque: 'pensar',
  def: 'Ensayar es hacer algo varias veces antes de enseñarlo a los demás, para que salga bien.',
  otro: null,
  escena: { img: 'ensayar.webp', texto: 'El viernes, la clase de Irene hace una obra de teatro para las familias. Hoy suben al escenario del salón de actos, aunque no hay nadie mirando. Hacen la obra entera, desde el principio hasta el final. Están ensayando la obra.' },
  contextos: [
    'El coro ensaya los martes para el concierto de Navidad.',
    'Antes de la boda, mi tía ensayó lo que iba a decir.',
    'Ensayamos el baile de fin de curso en el patio.'
  ],
  gesto: 'Haz una reverencia, vuelve hacia atrás y hazla otra vez, más despacio.',
  sentido: [
    { t: 'Ensayamos la canción toda la semana para cantarla en la fiesta.', ok: true, por: 'La cantaron muchas veces antes de cantarla delante de todos.' },
    { t: 'Ensayé el bocadillo antes de comérmelo.', ok: false, por: 'Comer no es algo que se prepare para enseñarlo a los demás.' },
    { t: 'Los actores ensayan muchas veces antes del estreno.', ok: true, por: 'Lo preparan antes de hacerlo delante del público.' },
    { t: 'Ensayamos la obra después de hacerla delante de las familias.', ok: false, por: 'Se ensaya antes de enseñarla, no después.' }
  ],
  ejemplos: [
    { t: 'Repetir un baile antes de la función', ok: true },
    { t: 'Decir en casa tu parte de la obra, delante del espejo', ok: true },
    { t: 'Tocar la canción con la flauta antes del concierto', ok: true },
    { t: 'Ver una obra de teatro sentado entre el público', ok: false },
    { t: 'Bailar en una fiesta sin haberlo preparado', ok: false },
    { t: 'Aplaudir al final de la función', ok: false }
  ],
  acaba: ['Antes de una función, ensayamos para que…', 'Una vez ensayé… para…'],
  habla: '¿Habéis ensayado alguna vez algo? Contad qué era, dónde lo ensayasteis y cómo salió el día de verdad.',
  rel: { parecida: ['practicar antes de actuar'], contraria: [], familia: ['ensayo'], mas: ['practicar', 'repetir', 'memorizar'] }
});

PALABRA({
  id: 'recitar', palabra: 'recitar', silabas: ['re', 'ci', 'tar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 14, bloque: 'pensar',
  def: 'Recitar es decir en voz alta y de memoria un poema o un texto, con buen ritmo.',
  otro: null,
  escena: { img: 'recitar.webp', texto: 'Es el Día del Libro y Lucía sale delante de la clase. Pone las manos detrás de la espalda y mira a sus compañeros. Dice un poema de memoria, sin papel, despacio y con ritmo. Lucía está recitando.' },
  contextos: [
    'El Día de Andalucía, Hugo recitó un poema sobre el mar.',
    'Mi abuelo todavía recita los poemas que aprendió de pequeño.',
    'Recitamos todos juntos los días de la semana.'
  ],
  gesto: 'Pon las manos detrás de la espalda, mira al frente y mueve la cabeza al ritmo de un poema.',
  sentido: [
    { t: 'Recité el poema de la primavera sin mirar el libro.', ok: true, por: 'Lo dijo en voz alta y de memoria.' },
    { t: 'Recité el poema en silencio, solo con los ojos.', ok: false, por: 'Se recita en voz alta; eso es leer callado.' },
    { t: 'En el concurso, Nora recitó una poesía muy larga.', ok: true, por: 'La dijo de memoria delante de todos.' },
    { t: 'Recité el cuento: lo copié en el cuaderno.', ok: false, por: 'Copiar es escribir; se recita con la voz.' }
  ],
  ejemplos: [
    { t: 'Decir un poema de memoria delante de la clase', ok: true },
    { t: 'Decir un trabalenguas en voz alta sin mirar', ok: true },
    { t: 'Decir la poesía de Navidad en la fiesta del cole', ok: true },
    { t: 'Leer un cuento en silencio', ok: false },
    { t: 'Copiar un poema en el cuaderno', ok: false },
    { t: 'Escuchar a otro decir un poema', ok: false }
  ],
  acaba: ['Si tengo que recitar delante de todos, yo…', 'Me gustaría recitar… porque…'],
  habla: 'Recítale a tu compañero algo que te sepas de memoria: un poema, una retahíla o una canción de echar suertes.',
  rel: { parecida: ['decir de memoria'], contraria: [], familia: ['recital'], mas: ['leer', 'memorizar', 'declamar'] }
});

PALABRA({
  id: 'artista', palabra: 'artista', silabas: ['ar', 'tis', 'ta'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 14, bloque: 'pensar',
  def: 'Un artista es una persona que crea cosas bonitas o que emocionan: cuadros, canciones, bailes…',
  otro: null,
  pregunta: '¿Es artista?',
  escena: { img: 'artista.webp', texto: 'En la plaza del barrio hay una mujer con un caballete. Mira la fuente un buen rato y la pinta con colores muy vivos. La gente se para a mirar el cuadro. Es una artista.' },
  contextos: [
    'En el museo vimos los cuadros de un artista muy famoso.',
    'Mi vecino es artista: hace figuras de barro.',
    'En el circo, los artistas saludaron al público.'
  ],
  gesto: 'Pinta en el aire con un pincel imaginario y luego mira tu cuadro con la cabeza ladeada.',
  sentido: [
    { t: 'La bailarina es una gran artista: todos aplauden cuando baila.', ok: true, por: 'Crea algo bonito con su baile.' },
    { t: 'Mi primo es artista porque se ha comido toda la paella.', ok: false, por: 'Comer mucho no es crear nada.' },
    { t: 'Ese escultor es un artista: hace estatuas de piedra.', ok: true, por: 'Crea figuras que la gente mira y admira.' },
    { t: 'El artista de la panadería me cobró el pan.', ok: false, por: 'Quien cobra en la tienda es el dependiente, no un artista.' }
  ],
  ejemplos: [
    { t: 'Una mujer que pinta cuadros', ok: true },
    { t: 'Un hombre que compone canciones', ok: true },
    { t: 'Una chica que hace esculturas de barro', ok: true },
    { t: 'Un niño que mira un cuadro en el museo', ok: false },
    { t: 'Una señora que compra pinceles', ok: false },
    { t: 'Un hombre que lee el periódico', ok: false }
  ],
  acaba: ['Si yo fuera artista, haría… porque…', 'Un artista que me gusta es… porque…'],
  habla: 'En clase todos podemos ser artistas. ¿Qué te gusta crear: dibujos, canciones, bailes, cuentos? Cuéntaselo a tu compañero.',
  rel: { parecida: [], contraria: [], familia: ['arte', 'artística'], mas: ['pintor', 'músico', 'crear'] },
  fam: {
    si: [
      { p: 'arte', t: 'En la clase de ___ pintamos con las manos.' },
      { p: 'artística', t: 'Mi prima hace gimnasia ___ y da volteretas.' }
    ],
    no: [
      { p: 'ardilla', por: 'Una ardilla es un animal que sube a los árboles; no tiene que ver con crear cosas bonitas.' },
      { p: 'armario', por: 'Un armario es un mueble para guardar ropa; no tiene que ver con crear cosas bonitas.' }
    ]
  }
});

PALABRA({
  id: 'tenso', palabra: 'tenso', silabas: ['ten', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 14, bloque: 'como-son',
  def: 'Algo está tenso cuando está muy estirado, tirando fuerte de los dos lados.',
  otro: 'También está tensa una persona nerviosa, con el cuerpo duro y apretado.',
  escena: { img: 'tenso.webp', texto: 'Jorge y su padre montan una tienda de campaña en el campo. Jorge tira fuerte de una cuerda y la sujeta al suelo con una estaca. La cuerda queda recta y dura, sin colgar nada. La cuerda está tensa.' },
  contextos: [
    'Las cuerdas de la guitarra están tensas para que suenen.',
    'El tendedero va tenso de una pared a la otra.',
    'Al jugar a tirar de la cuerda, la cuerda se pone muy tensa.'
  ],
  gesto: 'Tira con fuerza de una cuerda imaginaria con las dos manos, una hacia cada lado.',
  sentido: [
    { t: 'Ató la cuerda tan fuerte entre los árboles que quedó tensa.', ok: true, por: 'Quedó muy estirada.' },
    { t: 'La cuerda estaba tensa: colgaba hasta el suelo.', ok: false, por: 'Si cuelga, no está estirada.' },
    { t: 'El tambor suena bien porque su piel está tensa.', ok: true, por: 'La piel del tambor está muy estirada.' },
    { t: 'El cordón está tenso porque nadie lo ha atado.', ok: false, por: 'Un cordón sin atar está suelto, no estirado.' }
  ],
  ejemplos: [
    { t: 'Una cuerda de tender bien estirada', ok: true },
    { t: 'Una goma estirada entre dos dedos', ok: true },
    { t: 'El hilo de una cometa cuando el viento tira de ella', ok: true },
    { t: 'Un cordón suelto', ok: false },
    { t: 'Una cuerda enrollada en un cajón', ok: false },
    { t: 'Una bufanda colgada de la percha', ok: false }
  ],
  acaba: ['La cuerda tiene que estar tensa para que…', 'Si tiro de una goma por los dos lados, se pone…'],
  habla: 'Busca con tu compañero algo de la clase que se pueda poner tenso, como un cordón o una goma, y ponedlo tenso entre los dos.',
  rel: { parecida: ['tirante'], contraria: ['flojo'], familia: ['tensar', 'tensión'], mas: ['estirado', 'nervioso', 'rígido'] }
});

PALABRA({
  id: 'flojo', palabra: 'flojo', silabas: ['flo', 'jo'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 14, bloque: 'como-son',
  def: 'Algo está flojo cuando no está bien apretado o estirado, y se mueve o cuelga.',
  otro: null,
  escena: { img: 'flojo.webp', texto: 'Al día siguiente, Jorge y su padre vuelven a la tienda de campaña. Una cuerda se ha soltado un poco por la noche. Ahora cuelga hacia abajo y ese lado de la tienda se arruga. La cuerda está floja.' },
  contextos: [
    'Tengo un diente flojo que se mueve cuando como.',
    'El tornillo de la silla está flojo y la silla baila.',
    'Llevo los cordones flojos y se me va a salir la zapatilla.'
  ],
  gesto: 'Deja colgar un brazo suelto y balancéalo despacio, como una cuerda que cuelga.',
  sentido: [
    { t: 'Ese nudo está flojo: se va a deshacer.', ok: true, por: 'No está bien apretado.' },
    { t: 'El tapón está flojo: no hay quien lo abra.', ok: false, por: 'Si no se puede abrir, está muy apretado.' },
    { t: 'La goma del pelo se me ha quedado floja y se me cae.', ok: true, por: 'No aprieta bien y se mueve.' },
    { t: 'La cuerda está floja: recta y dura de un árbol a otro.', ok: false, por: 'Recta y dura, está tensa.' }
  ],
  ejemplos: [
    { t: 'Un diente de leche que se mueve', ok: true },
    { t: 'Una cuerda que cuelga entre dos palos', ok: true },
    { t: 'Un tornillo que gira solo con los dedos', ok: true },
    { t: 'Un nudo muy apretado', ok: false },
    { t: 'Una cuerda de tender bien tirante', ok: false },
    { t: 'Un tapón que no hay manera de abrir', ok: false }
  ],
  acaba: ['Si un tornillo está flojo, hay que…', 'Cuando tuve un diente flojo, yo…'],
  habla: '¿Tenéis algún diente flojo, o lo habéis tenido? Contaos qué pasó con él.',
  rel: { parecida: ['suelto'], contraria: ['tenso', 'apretado'], familia: ['aflojar', 'flojito'], mas: ['blando', 'débil'] },
  fam: {
    si: [
      { p: 'aflojar', t: 'El cinturón me aprieta: voy a ___ la hebilla.', pieza: 'a-en' },
      { p: 'flojito', t: 'Átame el lazo ___, que no me apriete.', pieza: 'ito' }
    ],
    no: [
      { p: 'flor', por: 'Una flor es parte de una planta; no tiene que ver con algo que no está apretado.' },
      { p: 'flecha', por: 'Una flecha es un palo con punta o un dibujo que señala; no tiene que ver con algo que no está apretado.' }
    ]
  }
});

PALABRA({
  id: 'presumido', palabra: 'presumido', silabas: ['pre', 'su', 'mi', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 14, bloque: 'convivir',
  def: 'Alguien es presumido cuando quiere que todos miren y admiren lo que tiene o cómo va.',
  otro: null,
  escena: { img: 'presumido.webp', texto: 'Bruno estrena unas zapatillas con luces. En el recreo pasa una y otra vez por delante de todos, levantando los pies. «Las mías son las mejores del cole», repite. Hoy, Bruno está muy presumido.' },
  contextos: [
    '¡Qué presumida está mi hermana con su vestido nuevo!',
    'El pavo real abre la cola como si fuera presumido.',
    'No seas presumido: todos los dibujos son bonitos.'
  ],
  gesto: 'Échate el pelo hacia atrás con la mano y mira a todos lados para que te vean.',
  sentido: [
    { t: 'Laura se miraba en todos los cristales con su gorra nueva: ¡qué presumida!', ok: true, por: 'Quería que todos la miraran.' },
    { t: 'Pablo es muy presumido: nunca enseña sus cosas a nadie.', ok: false, por: 'El presumido quiere que todos vean lo suyo.' },
    { t: 'Mi primo, muy presumido, enseñaba su bici nueva a todo el que pasaba.', ok: true, por: 'Quería que todos admiraran su bici.' },
    { t: 'Marina es presumida: presta su bici nueva sin darse importancia.', ok: false, por: 'Prestar sin darse importancia es lo contrario.' }
  ],
  ejemplos: [
    { t: 'Enseñar a todos tu mochila nueva una y otra vez', ok: true },
    { t: 'Decir a todos que tu dibujo es el mejor de la clase', ok: true },
    { t: 'Pasearte con tus zapatillas nuevas para que todos las miren', ok: true },
    { t: 'Prestar tus rotuladores nuevos sin darte importancia', ok: false },
    { t: 'Decir «gracias» cuando te dicen que tu dibujo es bonito', ok: false },
    { t: 'Ponerte el abrigo porque hace frío', ok: false }
  ],
  acaba: ['Si un amigo está muy presumido, yo le digo…', 'Puedo estar contento con algo nuevo sin ser presumido si…'],
  habla: '¿Es lo mismo estar contento con algo tuyo que ser presumido? Habladlo con vuestro compañero y poned un ejemplo.',
  rel: { parecida: ['creído'], contraria: [], familia: ['presumir'], mas: ['orgulloso', 'chulo', 'fanfarrón', 'humilde'] }
});
```

## La pieza de la semana: `-ista`

Sale cuando `artista` ya está presentada (regla P2). Todos los ejemplos se desmontan en «palabra que ya
sé + pieza»; casi todas pierden su última letra al juntarse (pian**o** → pianista, tax**i** → taxista),
y se dice. Vale igual para chicos y chicas: el pianista, la pianista.

```js
PIEZA({
  id: 'ista', curso: 2, semana: 14, tipo: 'sufijo', forma: '-ista',
  idea: 'Con -ista nombramos a quien toca, hace o conduce algo: piano, pianista.',
  ancla: ['artista'],
  ejemplos: [
    { a: 'piano', b: 'pianista', t: 'Mi tía toca el piano: es pianista.' },
    { a: 'guitarra', b: 'guitarrista', t: 'En el grupo, el que toca la guitarra es el guitarrista.' },
    { a: 'taxi', b: 'taxista', t: 'La taxista nos llevó en su taxi hasta la estación.' },
    { a: 'fútbol', b: 'futbolista', t: 'Mi prima juega al fútbol en un equipo: es futbolista.' },
    { a: 'tenis', b: 'tenista', t: 'Mi vecino juega al tenis todas las tardes: es tenista.' },
    { a: 'arte', b: 'artista', t: 'Quien hace arte, como pintar o bailar, es artista.' }
  ],
  prueba: [
    { t: 'De «violín» sale «violinista»: quien toca el violín.', ok: true, por: 'Violín y -ista: quien lo toca.' },
    { t: '«Lista» lleva la pieza -ista.', ok: false, por: 'Acaba en -ista, pero «l» no existe: una lista son cosas escritas una debajo de otra.' },
    { t: 'De «flauta» sale «flautista».', ok: true, por: 'Flauta y -ista: quien toca la flauta.' },
    { t: '«Pista» es quien hace «p».', ok: false, por: 'Acaba en -ista, pero «p» no existe: una pista nos ayuda a adivinar algo.' }
  ],
  habla: 'Elige un instrumento o un deporte y dile a tu compañero cómo se llama quien lo toca o lo juega.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** ensayar, recitar, artista, tenso, flojo, presumido.
- `ensayar` frente a `practicar` (1.º, semana 27): se practica **para hacerlo cada vez mejor**; se
  ensaya **antes de enseñarlo a los demás** (una función, un concierto). El no-ejemplo «Bailar en una
  fiesta sin haberlo preparado» y la escena (sin nadie mirando) lo marcan. **Cambio en `practicar`**
  (punto 119, como los puntos 46 y 52): «ensayar» pasa de `rel.parecida` a `rel.mas` (le queda
  «entrenar»). Sin `fam` (regla F10): «ensayo» es la única de su familia.
- `recitar` frente a `memorizar` (semana 13) y a leer: se memoriza para aprender; se recita **delante,
  en voz alta y sin papel**. Los dos «no» del sentido son leer callado y copiar. El contexto del Día de
  Andalucía se puede cambiar por otra fiesta del centro. Sin `fam` (regla F10).
- `artista` es la palabra ancla de la pieza `-ista`. Es un nombre de persona: su `pregunta` es «¿Es
  artista?», sin artículo, porque los ejemplos son hombres y mujeres. Los «no» son personas que miran,
  compran o leen, nunca un oficio que parezca menos. «artística» se pregunta con la gimnasia, que es
  como la oyen. Sin pregunta de `relaciona`: «pintor» o «músico» son solo una clase de artista (van en
  `rel.mas`).
- `tenso` y `flojo` son contrarias y **comparten historia y niño** (Jorge y su padre con la tienda de
  campaña, dos días seguidos): se presentan en días distintos y en ese orden (marca `sep` común
  `tenso-flojo`). Las dos imágenes, con la misma tienda, Jorge y su padre. Se preguntan la una a la otra
  en `relaciona`. Se dicen con **«está»** (es un momento).
- `tenso`: **segundo significado (`otro`)**, una persona tensa, como pedía la lista. Sin `fam` (regla
  F10): «tensar» y «tensión» no las usa un niño de 7 años en este sentido.
- `flojo`: también pregunta **«lo contrario de apretado»** (1.º, semana 26). `apretado` pregunta «lo
  contrario de suelto» y `flojo`, «se parece a suelto»: no chocan. «aflojar» lleva la pieza `a-en` de la
  semana 13 y «flojito», la `ito` de la semana 11. El contexto del diente que se mueve es el más suyo a
  esta edad. Sin `otro`: «estar flojo en algo» pone una etiqueta a un niño.
- `presumido` se dice con **«está»** en la escena y en un contexto («¡qué presumida está!»), para no dejar
  a nadie como «el presumido». Un `acaba` y el `habla` separan estar contento con algo tuyo de presumir.
  Sin contraria en `relaciona`: «humilde» casi no la conocen (va en `rel.mas`). Sin `fam` (regla F10):
  «presumir» es la única de su familia.
- **`familia`:** la llevan artista y flojo. No la llevan ensayar, recitar, tenso ni presumido (regla
  F10). **Cuenta de 2.º: 48 de 84.**
- **Gestos cercanos a vigilar:** `artista` (pincel) y `crear` (1.º, semana 26); `ensayar` (reverencia) y
  `educado` (1.º, quitarse el sombrero); `flojo` (brazo que cuelga) y `agotado` (1.º, dejar caer los
  hombros); `recitar` y `repasar` (semana 12). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** `artista` es la ancla. En `prueba`, los dos «no» acaban en -ista sin llevar la pieza
  («lista», «pista»; `pista` es palabra de 1.º). «dentista» no se usa: «dent» no es una palabra que
  conozcan.
