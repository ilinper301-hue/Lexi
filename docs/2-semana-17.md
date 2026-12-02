# 2.º · Semana 17 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s17-<id>.js` y la pieza
a `src/js/piezas/2s17-compuestas.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'mediodia', palabra: 'mediodía', silabas: ['me', 'dio', 'dí', 'a'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 17, bloque: 'pensar',
  def: 'El mediodía es el centro del día, hacia las doce, cuando el sol está más alto.',
  otro: null,
  pregunta: '¿Es a mediodía?',
  escena: { img: 'mediodia.webp', texto: 'Lucas mira el reloj de la clase: las dos agujas apuntan arriba, al doce. Por la ventana, el sol está altísimo y el patio casi no tiene sombras. A Lucas le suena la tripa. Es mediodía.' },
  contextos: [
    'Los domingos comemos a mediodía en casa de la abuela.',
    'En verano, a mediodía hace tanto calor que es mejor estar a la sombra.',
    'El autobús de la excursión volverá al cole a mediodía.'
  ],
  gesto: 'Junta las dos manos encima de la cabeza, con los dedos hacia el techo, como las agujas del reloj a las doce.',
  sentido: [
    { t: 'A mediodía el sol está muy alto en el cielo.', ok: true, por: 'A esa hora el sol está en lo más alto.' },
    { t: 'A mediodía salen las estrellas.', ok: false, por: 'Las estrellas se ven de noche, no en el centro del día.' },
    { t: 'Comimos a mediodía, después de la clase de la mañana.', ok: true, por: 'Es la hora de comer, en mitad del día.' },
    { t: 'Me levanto a mediodía para llegar al cole a las nueve.', ok: false, por: 'Las nueve es antes: el mediodía llega mucho más tarde.' }
  ],
  ejemplos: [
    { t: 'Cuando el reloj marca las doce del día', ok: true },
    { t: 'Cuando el sol está en lo más alto', ok: true },
    { t: 'La hora de comer, después de la mañana', ok: true },
    { t: 'Cuando sale el sol, muy temprano', ok: false },
    { t: 'La hora de cenar, cuando ya es de noche', ok: false },
    { t: 'A medianoche, cuando todos duermen', ok: false }
  ],
  acaba: ['A mediodía, un día de cole, yo…', 'Sé que es mediodía porque…'],
  habla: '¿Qué hacéis a mediodía un día de cole? ¿Y un sábado? Contádselo a vuestro compañero.',
  rel: { parecida: ['las doce'], contraria: ['medianoche'], familia: [], mas: ['mañana', 'tarde', 'sobremesa'] }
});

PALABRA({
  id: 'localizar', palabra: 'localizar', silabas: ['lo', 'ca', 'li', 'zar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 17, bloque: 'pensar',
  def: 'Localizar es encontrar dónde está algo, por ejemplo en un mapa, en un dibujo o en un texto.',
  otro: null,
  escena: { img: 'localizar.webp', texto: 'En la ficha pone: «Localiza el río en el mapa». Irene pasa el dedo despacio por el mapa, buscando una línea azul. ¡Ahí está, entre dos montañas! Irene pone el dedo encima: ha localizado el río.' },
  contextos: [
    'Con el plano del parque localizamos los columpios.',
    'Mamá no encuentra las llaves: ¿me ayudas a localizarlas?',
    'En el cuento, localiza la palabra «lobo» y rodéala.'
  ],
  gesto: 'Haz unos prismáticos con las manos, mira a un lado y a otro, y para de golpe: «¡ahí está!».',
  sentido: [
    { t: 'Localicé mi casa en el mapa del pueblo y le puse una cruz.', ok: true, por: 'Encontró dónde estaba.' },
    { t: 'He localizado mi estuche, pero no sé dónde está.', ok: false, por: 'Si lo has localizado, sabes dónde está.' },
    { t: 'La bombera localizó al gatito: estaba arriba del árbol.', ok: true, por: 'Encontró el sitio donde estaba el gato.' },
    { t: 'Para localizar la palabra «sol» en el texto, cerré el libro.', ok: false, por: 'Para encontrarla hay que mirar el texto, no cerrarlo.' }
  ],
  ejemplos: [
    { t: 'Encontrar tu pueblo en un mapa', ok: true },
    { t: 'Buscar en el dibujo dónde está el gato y señalarlo', ok: true },
    { t: 'Encontrar en qué página empieza un cuento', ok: true },
    { t: 'Mirar un mapa sin buscar nada', ok: false },
    { t: 'Esconder la pelota detrás de un árbol', ok: false },
    { t: 'Inventarte una isla que no existe', ok: false }
  ],
  acaba: ['Para localizar mi colegio en un mapa, yo…', 'Si no localizo mi estuche, …'],
  habla: 'Pensad algo de la clase sin decirlo. Tu compañero lo tiene que localizar con tus pistas: «está cerca de…».',
  rel: { parecida: ['encontrar dónde está'], contraria: [], familia: ['localidad', 'localización'], mas: ['buscar', 'señalar', 'descubrir', 'mapa'] },
  fam: {
    si: [
      { p: 'localidad', t: 'Mi pueblo es la ___ donde vivo.' },
      { p: 'localización', t: 'El móvil de mamá enseña en el mapa la ___ del parque.', pieza: 'cion' }
    ],
    no: [
      { p: 'loro', por: 'Un loro es un pájaro que repite lo que oye; no tiene que ver con encontrar un sitio.' },
      { p: 'lomo', por: 'El lomo es la espalda de un animal o una carne; no tiene que ver con encontrar un sitio.' }
    ]
  }
});

PALABRA({
  id: 'instruccion', palabra: 'instrucción', silabas: ['ins', 'truc', 'ción'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 17, bloque: 'pensar',
  def: 'Una instrucción es una orden corta que te dice qué tienes que hacer o cómo hacerlo.',
  otro: null,
  pregunta: '¿Es una instrucción?',
  escena: { img: 'instruccion.webp', texto: 'Álex y su padre van a montar una cometa. En el papel pone: «Primero, une los dos palos en cruz. Después, ata la tela». Álex lo hace todo en orden y la cometa vuela. Ha seguido las instrucciones.' },
  contextos: [
    'Antes de empezar la ficha, lee bien las instrucciones.',
    'La lavadora nueva trae un librito de instrucciones.',
    'El socorrista da instrucciones por el altavoz de la piscina.'
  ],
  gesto: 'Mira un papel imaginario en una mano y, con la otra, encaja una pieza, como quien monta un juguete.',
  sentido: [
    { t: 'La maestra dio la instrucción: «Sacad el lápiz rojo».', ok: true, por: 'Dice qué hay que hacer.' },
    { t: 'La instrucción del juego decía: «Hoy hace sol».', ok: false, por: 'Eso cuenta cómo está el día; no dice qué hacer.' },
    { t: 'Seguí las instrucciones de la receta y salió un bizcocho riquísimo.', ok: true, por: 'La receta dice los pasos para hacerlo.' },
    { t: 'Las instrucciones del puzle me contaron un chiste.', ok: false, por: 'Un chiste no te dice qué tienes que hacer.' }
  ],
  ejemplos: [
    { t: '«Rodea la respuesta correcta.»', ok: true },
    { t: '«Pon la mesa antes de comer.»', ok: true },
    { t: '«Lava la fruta y córtala en trozos.»', ok: true },
    { t: '«¡Qué bonito día hace!»', ok: false },
    { t: '«Ayer fui al parque.»', ok: false },
    { t: '«¿Te gusta el chocolate?»', ok: false }
  ],
  acaba: ['Una instrucción que me dan en casa es…', 'Si no sigo las instrucciones de un juego, …'],
  habla: 'Dale a tu compañero tres instrucciones cortas («tócate la nariz, levántate, siéntate») y que las siga en orden. Luego, al revés.',
  rel: { parecida: [], contraria: [], familia: [], mas: ['orden', 'paso', 'norma', 'receta'] }
});

PALABRA({
  id: 'horizontal', palabra: 'horizontal', silabas: ['ho', 'ri', 'zon', 'tal'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 17, bloque: 'como-son',
  def: 'Algo es horizontal cuando está tumbado de lado a lado, como el suelo o una mesa.',
  otro: null,
  pregunta: '¿Está en horizontal?',
  escena: { img: 'horizontal.webp', texto: 'En la playa, Óscar y su madre extienden la toalla sobre la arena. La toalla queda tumbada y plana, como el mar a lo lejos. Óscar se echa encima y mira al cielo. La toalla está en horizontal.' },
  contextos: [
    'En la estantería, los libros tumbados están en horizontal.',
    'Dibuja una línea horizontal debajo de tu nombre.',
    'En el parque, la barra de arriba de los columpios está en horizontal.'
  ],
  gesto: 'Pon una mano de pie sobre la mesa y túmbala despacio hasta dejarla plana.',
  sentido: [
    { t: 'La mesa está en horizontal: los lápices no se caen.', ok: true, por: 'Está plana, de lado a lado.' },
    { t: 'El palo de la bandera es horizontal: sube muy alto.', ok: false, por: 'Si sube hacia arriba, es vertical.' },
    { t: 'En la hamaca me quedo tumbado en horizontal.', ok: true, por: 'Tumbado, de lado a lado.' },
    { t: 'Pongo el vaso de agua en horizontal para que no se derrame.', ok: false, por: 'Tumbado, el agua se sale; para que no se derrame, el vaso va de pie.' }
  ],
  ejemplos: [
    { t: 'El suelo de la clase', ok: true },
    { t: 'Una persona tumbada en la cama', ok: true },
    { t: 'La línea donde el mar toca el cielo', ok: true },
    { t: 'Una farola', ok: false },
    { t: 'Un árbol alto y recto', ok: false },
    { t: 'Una persona de pie', ok: false }
  ],
  acaba: ['Algo de la clase que está en horizontal es…', 'Si pongo un vaso lleno en horizontal, …'],
  habla: 'Mirad por la ventana: ¿qué cosas están en horizontal? Decídselas al compañero para que las busque.',
  rel: { parecida: ['tumbado'], contraria: ['vertical'], familia: ['horizonte'], mas: ['plano', 'acostado', 'recto'] }
});

PALABRA({
  id: 'vertical', palabra: 'vertical', silabas: ['ver', 'ti', 'cal'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 17, bloque: 'como-son',
  def: 'Algo es vertical cuando está de pie, derecho de abajo arriba, como un árbol o una farola.',
  otro: null,
  pregunta: '¿Está en vertical?',
  escena: { img: 'vertical.webp', texto: 'Después, la madre de Óscar clava la sombrilla en la arena. El palo queda derecho, de abajo arriba, sin caerse a ningún lado. Óscar lo mira desde la toalla. La sombrilla está en vertical.' },
  contextos: [
    'Las farolas de la calle están en vertical.',
    'Escribe los números en una columna vertical, uno debajo de otro.',
    'Los troncos de los pinos suben en vertical, buscando la luz.'
  ],
  gesto: 'Pon una mano plana sobre la mesa y levántala hasta dejarla de pie, con los dedos hacia el techo.',
  sentido: [
    { t: 'La farola está en vertical, de pie junto a la acera.', ok: true, por: 'Está derecha, de abajo arriba.' },
    { t: 'El suelo de la cocina es vertical.', ok: false, por: 'El suelo está tumbado: es horizontal.' },
    { t: 'En el columpio, las cadenas cuelgan en vertical, de arriba abajo.', ok: true, por: 'Van de arriba abajo, derechas.' },
    { t: 'Para dormir me pongo en vertical en la cama.', ok: false, por: 'Para dormir te tumbas: estás en horizontal.' }
  ],
  ejemplos: [
    { t: 'Una farola', ok: true },
    { t: 'Un árbol alto y recto', ok: true },
    { t: 'Una persona de pie', ok: true },
    { t: 'El suelo de la clase', ok: false },
    { t: 'Una persona tumbada en la cama', ok: false },
    { t: 'La línea donde el mar toca el cielo', ok: false }
  ],
  acaba: ['Algo de la calle que está en vertical es…', 'Una torre de bloques tiene que estar en vertical porque…'],
  habla: 'Buscad en la clase tres cosas verticales y tres horizontales. ¿De cuáles hay más?',
  rel: { parecida: ['de pie'], contraria: ['horizontal'], familia: [], mas: ['derecho', 'recto', 'columna'] }
});

PALABRA({
  id: 'satisfecho', palabra: 'satisfecho', silabas: ['sa', 'tis', 'fe', 'cho'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 17, bloque: 'sentir',
  def: 'Estás satisfecho cuando estás contento porque algo ha salido como querías.',
  otro: 'También estás satisfecho cuando has comido bastante y ya no tienes hambre.',
  escena: { img: 'satisfecho.webp', texto: 'Carmen lleva toda la tarde haciendo un puzle de cien piezas. Pone la última pieza y mira el dibujo entero: no falta nada. Sonríe y respira hondo. Carmen está satisfecha.' },
  contextos: [
    'El hortelano mira su huerto lleno de tomates y está satisfecho.',
    'Después de ensayar mucho, la clase quedó satisfecha con la obra de teatro.',
    'Mi madre está satisfecha con su tarta: le ha salido esponjosa.'
  ],
  gesto: 'Mira algo que has hecho sobre la mesa, sonríe y asiente despacio dos veces.',
  sentido: [
    { t: 'Terminé el dibujo con mucho cuidado y me quedé satisfecho.', ok: true, por: 'Le salió como quería.' },
    { t: 'Estoy satisfecha: el castillo de arena se cayó antes de acabarlo.', ok: false, por: 'Si no sale como querías, no estás satisfecho.' },
    { t: 'El equipo perdió, pero jugó muy bien y se fue satisfecho.', ok: true, por: 'Estaban contentos con cómo habían jugado.' },
    { t: 'Estoy satisfecho con los deberes, aunque todavía no los he empezado.', ok: false, por: 'Para estar satisfecho, algo tiene que haber salido bien.' }
  ],
  ejemplos: [
    { t: 'Acabar un puzle difícil y verlo entero', ok: true },
    { t: 'Ver crecer la planta que has cuidado', ok: true },
    { t: 'Leer tu cuento y pensar «me ha quedado bien»', ok: true },
    { t: 'Romper sin querer la torre que estabas construyendo', ok: false },
    { t: 'Esperar mucho rato el autobús', ok: false },
    { t: 'Enfadarte porque el dibujo te ha salido mal', ok: false }
  ],
  acaba: ['Me quedé muy satisfecho cuando…', 'Para que un trabajo me deje satisfecho, tengo que…'],
  habla: 'Cuéntale a tu compañero algo que hiciste y te dejó satisfecho. ¿Qué hiciste para que saliera bien?',
  rel: { parecida: ['contento'], contraria: ['decepcionado'], familia: ['satisfacción', 'insatisfecho'], mas: ['orgulloso', 'alegre', 'lleno', 'feliz'] }
});
```

## La pieza de la semana: compuestas, dos palabras en una

**Tipo nuevo** (`compuesta`, punto 114). Sale cuando `mediodía` ya está presentada (regla P2): ella
misma es «medio + día». Cada ejemplo se dibuja «saca **+** puntas **→** sacapuntas»: las dos palabras
que ya conocen y la que sale al juntarlas. En `a` van las dos partes separadas por « + ».

```js
PIEZA({
  id: 'compuestas', curso: 2, semana: 17, tipo: 'compuesta', forma: 'Dos palabras en una',
  idea: 'A veces juntamos dos palabras y sale una nueva: medio y día, mediodía.',
  ancla: ['mediodia'],
  ejemplos: [
    { a: 'medio + día', b: 'mediodía', t: 'En medio del día, cuando el sol está arriba, es mediodía.' },
    { a: 'saca + puntas', b: 'sacapuntas', t: 'Con el sacapuntas le saco punta al lápiz.' },
    { a: 'para + aguas', b: 'paraguas', t: 'El paraguas para el agua de la lluvia.' },
    { a: 'gira + sol', b: 'girasol', t: 'El girasol gira buscando el sol.' },
    { a: 'cumple + años', b: 'cumpleaños', t: 'El día de tu cumpleaños cumples un año más.' },
    { a: 'abre + latas', b: 'abrelatas', t: 'Con el abrelatas abrimos las latas de atún.' }
  ],
  prueba: [
    { t: '«Lavaplatos» junta lava y platos.', ok: true, por: 'Es la máquina que lava los platos.' },
    { t: '«Caracol» junta cara y col.', ok: false, por: 'Cara y col son palabras, pero un caracol no tiene nada que ver con una cara ni con una col.' },
    { t: '«Telaraña» junta tela y araña.', ok: true, por: 'Es la tela que teje la araña.' },
    { t: '«Soldado» junta sol y dado.', ok: false, por: 'Sol y dado son palabras, pero un soldado no tiene nada que ver con el sol ni con un dado.' }
  ],
  habla: 'Juntad dos palabras e inventad una cosa nueva: «limpia + mesas = limpiamesas». ¿Qué haría? ¿Existe de verdad?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** mediodía, localizar, instrucción, horizontal, vertical, satisfecho.
- `mediodía` es un nombre (`pregunta`: «¿Es a mediodía?») y es la ancla de la pieza. Su contraria es
  «medianoche», que sale como no-ejemplo y como pregunta de `relaciona`. La hora de comer cuenta como
  mediodía porque así se dice en casa («comemos a mediodía»). Sin `fam` (regla F10): es una compuesta.
- `localizar` es la palabra de los enunciados («Localiza en el mapa…»). Frente a `descubrir` (1.º):
  se localiza **dónde está** algo que ya sabemos que existe. El no-ejemplo «Mirar un mapa sin buscar
  nada» lo separa de `observar`. `fam`: «localidad» (semana 10) y «localización» (pieza `cion`,
  semana 2); las intrusas, «loro» y «lomo».
- `instrucción` es un nombre de los enunciados; casi siempre sale en plural («las instrucciones»),
  y así va en la escena. Frente a `norma` (1.º): la norma vale siempre; la instrucción dice qué hacer
  ahora o cómo hacer algo. Sus ejemplos son frases entre comillas: las «sí» mandan hacer algo; las
  «no» cuentan, exclaman o preguntan. Sin pregunta de `relaciona` («orden» confunde con `ordenar`) y
  sin `fam`.
- `horizontal` y `vertical` son contrarias y **comparten historia y niño** (Óscar y su madre en la
  playa: la toalla y la sombrilla): se presentan en días distintos y en ese orden (marca `sep` común
  `horizontal-vertical`). Las dos imágenes, con la misma playa, Óscar y su madre. Comparten los seis
  ejemplos, al revés, y se preguntan la una a la otra en `relaciona`. Llevan `pregunta` («¿Está en
  horizontal?»). Sin `fam` (regla F10: «horizonte» es la única).
- Sus gestos son **uno el contrario del otro** (tumbar la mano y ponerla de pie): sirven para
  distinguirlas, pero `vertical` se parece a `crecer` (1.º, subir la mano) y `horizontal` a `torcido`
  (1.º, inclinar la mano). No ponerlos juntos en «¿Qué palabra es?».
- `satisfecho`: **segundo significado (`otro`)**, haber comido bastante. Frente a `orgulloso` (1.º):
  satisfecho es estar contento **con cómo ha salido algo**, aunque no lo vea nadie; el sentido del
  equipo que pierde y se va satisfecho lo enseña. Su contraria es `decepcionado` (semana 6), que ya
  tenía «satisfecho» en `rel.mas`. Sin `fam` (regla F10).
- Punto 119: «satisfecho» ya salía en `rel.mas` de `orgulloso` (1.º) y de `decepcionado`: no cambia nada.
- **`familia`:** solo la lleva localizar. **Cuenta de 2.º: 54 de 102.**
- **Gestos cercanos a vigilar:** `mediodía` (manos juntas encima de la cabeza) y `soleado` (1.º,
  círculo con los brazos sobre la cabeza); `localizar` (prismáticos) y `pista` (1.º, una lupa en un
  ojo); `instrucción` (mirar un papel y encajar una pieza) y `memorizar` (semana 13, leer una hoja);
  `satisfecho` (asentir mirando lo hecho) y `maduro` (1.º, asentir). No ponerlos juntos en «¿Qué
  palabra es?».
- **La pieza (tipo nuevo `compuesta`):** la pantalla es la de siempre; en el paso 2 se dibujan las
  dos palabras con « + », la flecha y la palabra nueva, y la clase da **una palmada entre las dos
  partes**. «paraguas» pierde una «a» al juntarse (para + aguas), y se dice. En `prueba`, los «no» se
  pueden partir en dos palabras que existen, pero el significado no se suma (caracol, soldado), como
  pide la norma.
