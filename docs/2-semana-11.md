# 2.º · Semana 11 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s11-<id>.js` y la pieza
a `src/js/piezas/2s11-ito.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'numerar', palabra: 'numerar', silabas: ['nu', 'me', 'rar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 11, bloque: 'pensar',
  def: 'Numerar es poner números en orden a las cosas, para saber cuál va antes y cuál después.',
  otro: null,
  escena: { img: 'numerar.webp', texto: 'La maestra reparte cuatro viñetas de un cuento, todas mezcladas. Irene las mira y piensa qué pasa primero. Escribe un 1, un 2, un 3 y un 4 en las esquinas. Irene ha numerado las viñetas.' },
  contextos: [
    'En el examen, la maestra numeró las preguntas del 1 al 10.',
    'Las casas de mi calle están numeradas: la mía es la del 14.',
    'Numeramos los pasos de la receta para no liarnos.'
  ],
  gesto: 'Escribe en el aire con el dedo un 1, un 2 y un 3, cada uno un poco más a la derecha.',
  sentido: [
    { t: 'Numeré las hojas del cuaderno para no perder ninguna.', ok: true, por: 'Les puso números en orden.' },
    { t: 'Numeré los colores: los guardé todos en el estuche.', ok: false, por: 'Guardar no es poner números.' },
    { t: 'En la carrera numeraron a los corredores con un dorsal.', ok: true, por: 'Cada corredor llevaba su número.' },
    { t: 'Numeré las viñetas pintándolas de rojo.', ok: false, por: 'Pintar no es poner números.' }
  ],
  ejemplos: [
    { t: 'Escribir 1, 2, 3 y 4 al lado de los dibujos de un cuento', ok: true },
    { t: 'Poner un número a cada percha de la clase', ok: true },
    { t: 'Escribir el número de cada página del cuaderno', ok: true },
    { t: 'Contar cuántas sillas hay en la clase', ok: false },
    { t: 'Ordenar los lápices de más largo a más corto', ok: false },
    { t: 'Sumar los puntos de dos dados', ok: false }
  ],
  acaba: ['Si numero las viñetas de un cuento, sé…', 'Numeramos las fotos de la excursión para…'],
  habla: 'Pensad tres cosas que hacéis por la mañana antes de venir al cole. Numeradlas en orden con los dedos y contádselas a tu compañero.',
  rel: { parecida: ['poner números'], contraria: [], familia: ['número', 'numeración'], mas: ['ordenar', 'contar'] },
  fam: {
    si: [
      { p: 'número', t: 'Mi casa tiene el ___ siete.' },
      { p: 'numeración', t: 'En clase estudiamos la ___ hasta el cien.', pieza: 'cion' }
    ],
    no: [
      { p: 'nudo', por: 'Un nudo es lo que hacemos con los cordones; no tiene que ver con poner números.' },
      { p: 'nuez', por: 'Una nuez es un fruto seco; no tiene que ver con poner números.' }
    ]
  }
});

PALABRA({
  id: 'agrupar', palabra: 'agrupar', silabas: ['a', 'gru', 'par'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 11, bloque: 'pensar',
  def: 'Agrupar es juntar cosas en grupos, como de diez en diez o de cuatro en cuatro.',
  otro: null,
  escena: { img: 'agrupar.webp', texto: 'Mario tiene un montón de palillos y quiere saber cuántos hay. Hace montoncitos de diez y los ata con una goma. Le salen tres montones y cuatro palillos sueltos. Mario ha agrupado los palillos.' },
  contextos: [
    'La maestra nos agrupó de cuatro en cuatro para hacer el mural.',
    'En el huerto agrupamos las semillas en cajitas de diez.',
    'Cuando hace frío, las ovejas se agrupan para calentarse.'
  ],
  gesto: 'Con las dos manos, arrastra cosas imaginarias por la mesa hasta juntarlas en un montón.',
  sentido: [
    { t: 'Agrupamos los cromos de diez en diez para contarlos mejor.', ok: true, por: 'Los juntaron en grupos.' },
    { t: 'Agrupé los lápices: dejé uno en cada mesa.', ok: false, por: 'Dejar uno en cada sitio es separarlos, no juntarlos.' },
    { t: 'El monitor agrupó a los niños de cinco en cinco.', ok: true, por: 'Los juntó en grupos.' },
    { t: 'Agrupé mi única goma de borrar.', ok: false, por: 'Una sola cosa no se puede juntar en grupos.' }
  ],
  ejemplos: [
    { t: 'Juntar las canicas de diez en diez', ok: true },
    { t: 'Formar equipos de cinco para jugar', ok: true },
    { t: 'Hacer montones de tres con las fichas', ok: true },
    { t: 'Dar una canica a cada niño', ok: false },
    { t: 'Contar las canicas una a una', ok: false },
    { t: 'Tirar todas las canicas por el suelo', ok: false }
  ],
  acaba: ['Si agrupo los palillos de diez en diez, …', 'En clase nos agrupamos para… porque…'],
  habla: 'Mira lo que hay en tu mesa. ¿Cómo lo agruparías? Explícaselo a tu compañero y que él lo agrupe de otra manera.',
  rel: { parecida: ['juntar en grupos'], contraria: [], familia: ['grupo', 'grupito'], mas: ['clasificar', 'reunir', 'separar'] },
  fam: {
    si: [
      { p: 'grupo', t: 'Para el teatro, cada ___ prepara una parte del cuento.' },
      { p: 'grupito', t: 'Nos sentamos en un ___ de tres para leer.', pieza: 'ito' }
    ],
    no: [
      { p: 'agrio', por: 'Agrio es el sabor del limón; no tiene que ver con juntar en grupos.' },
      { p: 'gruñir', por: 'Gruñir es el ruido de un perro enfadado; no tiene que ver con juntar en grupos.' }
    ]
  }
});

PALABRA({
  id: 'trozo', palabra: 'trozo', silabas: ['tro', 'zo'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 11, bloque: 'pensar',
  def: 'Un trozo es una parte de algo que se ha cortado o se ha roto.',
  otro: null,
  pregunta: '¿Es un trozo?',
  escena: { img: 'trozo.webp', texto: 'Es el cumpleaños de Hugo y hay una tarta redonda de chocolate. Su madre la corta con cuidado. A cada amigo le da una parte en un plato. Hugo se come su trozo.' },
  contextos: [
    'En el recreo, Ana me dio un trozo de su bocadillo.',
    'El jarrón se cayó y se rompió en muchos trozos.',
    'En la excursión encontramos un trozo de corteza de pino.'
  ],
  gesto: 'Haz como que partes una tableta de chocolate con las dos manos.',
  sentido: [
    { t: 'Mi hermano me dio un trozo de su pan y se quedó el resto.', ok: true, por: 'Le dio una parte del pan.' },
    { t: 'Compré un trozo de bicicleta para ir al parque.', ok: false, por: 'Con una parte de bicicleta no puedes montar: se compra entera.' },
    { t: 'Me comí un trozo de sandía bien fresquito.', ok: true, por: 'Es una parte de la sandía.' },
    { t: 'Me comí un trozo de tarta: ¡la tarta entera!', ok: false, por: 'Si te comes la tarta entera, no es un trozo: un trozo es solo una parte.' }
  ],
  ejemplos: [
    { t: 'Una porción de pizza', ok: true },
    { t: 'La parte que queda de un papel que has roto', ok: true },
    { t: 'Una raja de melón', ok: true },
    { t: 'Una pizza entera', ok: false },
    { t: 'Un melón sin cortar', ok: false },
    { t: 'Una pelota nueva', ok: false }
  ],
  acaba: ['Si se rompe un plato, quedan…', 'Le di un trozo de mi merienda a… porque…'],
  habla: '¿Qué se puede partir en trozos y qué no? Decid dos cosas de cada con vuestro compañero.',
  rel: { parecida: ['pedazo'], contraria: [], familia: ['trocito', 'trocear'], mas: ['parte', 'porción', 'mitad', 'destrozar'] },
  fam: {
    si: [
      { p: 'trocito', t: 'Del pan tan grande solo me queda un ___ muy pequeño.', pieza: 'ito' },
      { p: 'trocear', t: 'Para la ensalada, papá va a ___ el tomate en cachitos.' }
    ],
    no: [
      { p: 'trompeta', por: 'Una trompeta es un instrumento para soplar; no tiene que ver con una parte de algo.' },
      { p: 'trono', por: 'Un trono es la silla de un rey; no tiene que ver con una parte de algo.' }
    ]
  }
});

PALABRA({
  id: 'anterior', palabra: 'anterior', silabas: ['an', 'te', 'rior'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 11, bloque: 'como-son',
  def: 'Lo anterior es lo que va justo antes de otra cosa: el 6 es el anterior al 7.',
  otro: null,
  pregunta: '¿Va justo antes?',
  escena: { img: 'anterior.webp', texto: 'En la fila del comedor van Iker, Lola y Pablo, en ese orden. La monitora toca el hombro de Lola y pregunta: «¿Quién va justo antes que ella?». Todos miran a Iker. Iker va en el sitio anterior.' },
  contextos: [
    'El número anterior al 20 es el 19.',
    'El domingo es el día anterior al lunes.',
    'Antes de empezar, leímos otra vez la página anterior.'
  ],
  gesto: 'Con el dedo, da un salto en el aire hacia tu izquierda, como en la recta de los números.',
  sentido: [
    { t: 'El 9 es el anterior al 10.', ok: true, por: 'El 9 va justo antes del 10.' },
    { t: 'El 12 es el anterior al 11.', ok: false, por: 'El 12 va después del 11: es el posterior.' },
    { t: 'El viernes es el día anterior al sábado.', ok: true, por: 'El viernes va justo antes del sábado.' },
    { t: 'La página anterior a la 5 es la 8.', ok: false, por: 'La 8 va después; la anterior a la 5 es la 4.' }
  ],
  ejemplos: [
    { t: 'El 14 y el 15: el 14', ok: true },
    { t: 'El sábado y el domingo: el sábado', ok: true },
    { t: 'La A y la B: la A', ok: true },
    { t: 'El 30 y el 31: el 31', ok: false },
    { t: 'Marzo y abril: abril', ok: false },
    { t: 'El 5 y el 9: el 5', ok: false }
  ],
  acaba: ['El número anterior al 50 es… porque…', 'El día anterior a mi cumpleaños, yo…'],
  habla: 'Di un número a tu compañero. Él te dice su anterior. Después, al revés.',
  rel: { parecida: [], contraria: ['posterior'], familia: [], mas: ['antes', 'previo'] }
});

PALABRA({
  id: 'posterior', palabra: 'posterior', silabas: ['pos', 'te', 'rior'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 11, bloque: 'como-son',
  def: 'Lo posterior es lo que va justo después de otra cosa: el 8 es el posterior al 7.',
  otro: null,
  pregunta: '¿Va justo después?',
  escena: { img: 'posterior.webp', texto: 'En la misma fila del comedor van Iker, Lola y Pablo. Ahora la monitora pregunta: «¿Y quién va justo después de Lola?». Pablo levanta la mano. Pablo va en el sitio posterior.' },
  contextos: [
    'El número posterior al 29 es el 30.',
    'El martes es el día posterior al lunes.',
    'El final del cuento está en la página posterior.'
  ],
  gesto: 'Con el dedo, da un salto en el aire hacia tu derecha, como en la recta de los números.',
  sentido: [
    { t: 'El 21 es el posterior al 20.', ok: true, por: 'El 21 va justo después del 20.' },
    { t: 'El 6 es el posterior al 7.', ok: false, por: 'El 6 va antes del 7: es el anterior.' },
    { t: 'Febrero es el mes posterior a enero.', ok: true, por: 'Febrero va justo después de enero.' },
    { t: 'El día posterior al jueves es el miércoles.', ok: false, por: 'El miércoles va antes; el posterior es el viernes.' }
  ],
  ejemplos: [
    { t: 'El 30 y el 31: el 31', ok: true },
    { t: 'Marzo y abril: abril', ok: true },
    { t: 'La A y la B: la B', ok: true },
    { t: 'El 14 y el 15: el 14', ok: false },
    { t: 'El sábado y el domingo: el sábado', ok: false },
    { t: 'El 5 y el 9: el 9', ok: false }
  ],
  acaba: ['El número posterior al 99 es…', 'El día posterior a la excursión, nosotros…'],
  habla: 'Decid juntos los días de la semana: uno dice un día y el otro, su posterior. Después, al revés.',
  rel: { parecida: ['el siguiente'], contraria: ['anterior'], familia: [], mas: ['después', 'detrás'] }
});

PALABRA({
  id: 'ilusionado', palabra: 'ilusionado', silabas: ['i', 'lu', 'sio', 'na', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 11, bloque: 'sentir',
  def: 'Estás ilusionado cuando esperas algo bonito que va a pasar y tienes muchas ganas.',
  otro: null,
  escena: { img: 'ilusionado.webp', texto: 'Dentro de tres días, Marta se va de excursión a una granja. Cada noche mira la mochila y cuenta los días que faltan. Ya se imagina dando de comer a los conejos. Marta está ilusionada.' },
  contextos: [
    'Mi abuelo está ilusionado con su huerto nuevo.',
    'La clase está ilusionada con la obra de teatro de fin de curso.',
    'Estoy ilusionado porque pronto nacerá mi primo.'
  ],
  gesto: 'Tacha con el dedo días en un calendario imaginario, uno tras otro, sonriendo.',
  sentido: [
    { t: 'Estoy ilusionado porque el sábado vamos a la playa.', ok: true, por: 'Espera algo bonito que va a pasar.' },
    { t: 'Estoy ilusionado porque mañana voy al dentista y me da mucho miedo.', ok: false, por: 'Si te da miedo, no estás deseando que llegue.' },
    { t: 'Lucas está ilusionado con su primer partido de fútbol.', ok: true, por: 'Tiene muchas ganas de que llegue.' },
    { t: 'Estaba ilusionada porque la fiesta no me importaba nada.', ok: false, por: 'Si no te importa, no tienes ganas de que llegue.' }
  ],
  ejemplos: [
    { t: 'Contar los días que faltan para tu cumpleaños', ok: true },
    { t: 'Preparar la mochila la noche antes de la excursión, con muchas ganas', ok: true },
    { t: 'Esperar con ganas a que llegue tu prima de visita', ok: true },
    { t: 'Estar triste porque se acaban las vacaciones', ok: false },
    { t: 'Estar enfadado porque has perdido un juego', ok: false },
    { t: 'Estar aburrido sin saber qué hacer', ok: false }
  ],
  acaba: ['Estoy ilusionado porque pronto…', 'Cuando estoy ilusionada, cuento…'],
  habla: '¿Con qué estás ilusionado ahora? Cuéntaselo a tu compañero y explícale por qué tienes tantas ganas.',
  rel: { parecida: ['deseando que llegue'], contraria: [], familia: ['ilusión', 'ilusionarse', 'desilusionado'], mas: ['emocionado', 'entusiasmado'] },
  fam: {
    si: [
      { p: 'ilusión', t: 'Me hace mucha ___ ir a ver a mis abuelos.' },
      { p: 'desilusionado', t: 'Se suspendió la excursión y me quedé ___.', pieza: 'des' }
    ],
    no: [
      { p: 'iluminar', por: 'Iluminar es dar luz; no tiene que ver con tener ganas de algo.' },
      { p: 'isla', por: 'Una isla es tierra con agua alrededor; no tiene que ver con tener ganas de algo.' }
    ]
  }
});
```

## La pieza de la semana: `-ito`, `-ita`

Sale cuando `trozo` ya está presentada (regla P2). Todos los ejemplos se desmontan en «palabra que ya
sé + pieza»; el último cambia una letra al escribirse (troz**o** → tro**c**ito), y se dice.

```js
PIEZA({
  id: 'ito', curso: 2, semana: 11, tipo: 'sufijo', forma: '-ito, -ita',
  idea: 'Con -ito o -ita decimos que algo es pequeño o que lo queremos mucho.',
  ancla: ['trozo'],
  ejemplos: [
    { a: 'casa', b: 'casita', t: 'Una casa pequeña es una casita.' },
    { a: 'perro', b: 'perrito', t: 'El perro de mi vecina es tan pequeño que le llamamos perrito.' },
    { a: 'mesa', b: 'mesita', t: 'Al lado de la cama tengo una mesita.' },
    { a: 'libro', b: 'librito', t: 'Este libro es tan chico que cabe en el bolsillo: es un librito.' },
    { a: 'abuela', b: 'abuelita', t: 'Llamo abuelita a mi abuela porque la quiero mucho.' },
    { a: 'trozo', b: 'trocito', t: 'Me dejó un trozo tan pequeño que era un trocito.' }
  ],
  prueba: [
    { t: 'De «mano» sale «manita»: una mano pequeña.', ok: true, por: 'Mano y -ita: una mano pequeña.' },
    { t: '«Grito» sale de «gr».', ok: false, por: 'Acaba en -ito, pero «gr» no existe: un grito es hablar muy fuerte.' },
    { t: 'De «gato» sale «gatito».', ok: true, por: 'Gato y -ito: un gato pequeño.' },
    { t: '«Apetito» es un «apet» pequeño.', ok: false, por: 'Acaba en -ito, pero «apet» no existe: el apetito son las ganas de comer.' }
  ],
  habla: 'Busca en la clase tres cosas y dile a tu compañero cómo se llamarían si fueran pequeñitas: «un lapicito…».'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** numerar, agrupar, trozo, anterior, posterior, ilusionado.
- `numerar` frente a `ordenar` (1.º, semana 1): ordenar es colocar; numerar es **poner números**. El
  no-ejemplo «Ordenar los lápices…» los separa. «numeración» lleva la pieza `cion` (semana 2).
  «nueve» no se usa de intrusa: es un número y despistaría.
- `agrupar` frente a `clasificar` (1.º, semana 3): se clasifica **según cómo son** (por colores, por
  formas); se agrupa **en grupos de un número** (de diez en diez), como en las decenas. La escena es de
  decenas. «grupito» lleva la pieza `ito` de esta misma semana. Sin contraria en `relaciona`: «lo
  contrario de separar» ya es la pregunta de `unir` (1.º, semana 4). **Cambio en `clasificar`**
  (punto 119): «agrupar» pasa de `rel.parecida` a `rel.mas` (le queda «separar por grupos»).
- `trozo` es la palabra ancla de la pieza `-ito`. Su no-ejemplo «Una pizza entera» prepara `entero`
  (1.º, semana 23). «destrozar» es de la familia, pero no se pregunta (`rel.mas`): un niño no ve que
  sea «hacer trozos».
- `anterior` y `posterior` son contrarias y **comparten historia y niños** (Iker, Lola y Pablo en la
  fila del comedor): se presentan en días distintos y en ese orden (marca `sep` común
  `anterior-posterior`). Las dos imágenes, con los mismos niños. Comparten los seis ejemplos, al revés,
  y se preguntan la una a la otra en `relaciona`. Sin `fam` (regla F10): sus familias no las conoce
  un niño de 7 años. **Cambio en `antes`** (1.º, semana 19, punto 120): «anterior» pasa de
  `rel.familia` a `rel.mas`.
- Los gestos de `anterior` y `posterior` son el mismo salto hacia lados distintos, como en la recta de
  los números (vista desde la clase). Añadir `anterior-posterior` a `GESTOS_PARECIDOS`.
- `ilusionado` frente a `emocionado` (1.º, semana 11): emocionado es lo que sientes **ahora**, muy
  fuerte; ilusionado es esperar con ganas **algo que va a pasar**. Por eso su pregunta de `relaciona`
  es «deseando que llegue» y no «con muchas ganas» (la de `emocionado`). «desilusionado» lleva la pieza
  `des` (semana 7) y es la `parecida` de `decepcionado` (semana 6): aquí va solo en la familia.
- **`familia`:** la llevan numerar, agrupar, trozo e ilusionado. No la llevan anterior ni posterior
  (regla F10). **Cuenta de 2.º: 41 de 66.**
- **Gestos cercanos a vigilar:** `numerar` (escribir números en el aire) y `estación` (1.º, contar
  cuatro con los dedos); `agrupar` (arrastrar cosas hasta un montón) y `unir` (1.º); `trozo` (partir
  chocolate) y `repartir` (1.º). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** `trozo` es la ancla. «abuelita» enseña el otro uso (cariño), que es el que más oyen.
  En `prueba`, los dos «no» acaban en -ito sin llevar la pieza («grito», «apetito»). No se usa
  «mosquito»: sí sale de «mosca» y despistaría.
