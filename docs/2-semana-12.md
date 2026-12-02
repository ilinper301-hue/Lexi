# 2.º · Semana 12 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s12-<id>.js` y la pieza
a `src/js/piezas/2s12-mente.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'emparejar', palabra: 'emparejar', silabas: ['em', 'pa', 're', 'jar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 12, bloque: 'pensar',
  def: 'Emparejar es juntar las cosas de dos en dos, cada una con la que le va.',
  otro: null,
  escena: { img: 'emparejar.webp', texto: 'Al recoger la ropa, Pablo encuentra un montón de calcetines sueltos. Busca el que tiene las mismas rayas y los junta. Al final no queda ninguno solo. Pablo ha emparejado los calcetines.' },
  contextos: [
    'En la ficha emparejamos cada animal con su cría.',
    'Para el baile de fin de curso nos emparejaron por alturas.',
    'En el juego de memoria hay que emparejar las cartas iguales.'
  ],
  gesto: 'Coge un calcetín imaginario con cada mano y dóblalos juntos.',
  sentido: [
    { t: 'Emparejé cada palabra con su dibujo, uniéndolos con flechas.', ok: true, por: 'Juntó cada palabra con la que le iba.' },
    { t: 'Emparejé los zapatos: dejé uno en el armario y otro debajo de la cama.', ok: false, por: 'Separarlos es lo contrario de juntarlos.' },
    { t: 'La maestra nos emparejó para leer: cada uno con un compañero.', ok: true, por: 'Los juntó de dos en dos.' },
    { t: 'Emparejé las canicas en grupos de diez.', ok: false, por: 'Grupos de diez no son de dos en dos: eso es agrupar.' }
  ],
  ejemplos: [
    { t: 'Juntar cada guante con el otro que le va', ok: true },
    { t: 'Unir con flechas cada animal con su casa', ok: true },
    { t: 'Ponerse de dos en dos para bailar', ok: true },
    { t: 'Hacer grupos de cinco para jugar', ok: false },
    { t: 'Guardar todos los guantes revueltos en un cajón', ok: false },
    { t: 'Dar un guante a cada niño', ok: false }
  ],
  acaba: ['En el juego de memoria, emparejo dos cartas cuando…', 'Si emparejo los calcetines al recoger, …'],
  habla: 'Pensad juntos cosas que van de dos en dos, como los zapatos. Emparejadlas: ¿qué va con qué?',
  rel: { parecida: ['juntar de dos en dos'], contraria: [], familia: ['pareja', 'desparejado'], mas: ['unir', 'relacionar'] },
  fam: {
    si: [
      { p: 'pareja', t: 'Para bailar, cada uno busca su ___.' },
      { p: 'desparejado', t: 'Este calcetín se ha quedado solo: está ___.', pieza: 'des' }
    ],
    no: [
      { p: 'empanada', por: 'Una empanada es una comida con relleno; no tiene que ver con juntar de dos en dos.' },
      { p: 'empujar', por: 'Empujar es mover algo con fuerza; no tiene que ver con juntar de dos en dos.' }
    ]
  }
});

PALABRA({
  id: 'trazar', palabra: 'trazar', silabas: ['tra', 'zar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 12, bloque: 'pensar',
  def: 'Trazar es dibujar una línea con cuidado, muchas veces con la regla.',
  otro: null,
  escena: { img: 'trazar.webp', texto: 'En la ficha de mates hay que unir dos puntos. Sara coloca la regla y la sujeta fuerte. Pasa el lápiz de un punto a otro sin que le tiemble la mano. Sara ha trazado una línea.' },
  contextos: [
    'Con la regla trazamos el margen del cuaderno.',
    'En el patio, el monitor trazó con tiza la línea de salida.',
    'En el mapa trazamos con el dedo el camino hasta el río.'
  ],
  gesto: 'Sujeta una regla imaginaria con una mano y pasa el lápiz por su borde con la otra.',
  sentido: [
    { t: 'Tracé una línea recta debajo del título.', ok: true, por: 'Dibujó una línea.' },
    { t: 'Tracé un cuento larguísimo en mi cuaderno.', ok: false, por: 'Un cuento se escribe; trazar es dibujar líneas.' },
    { t: 'Con el compás, trazamos un círculo.', ok: true, por: 'Dibujaron la línea del círculo.' },
    { t: 'Tracé el zumo en un vaso.', ok: false, por: 'El zumo se sirve; trazar es dibujar líneas.' }
  ],
  ejemplos: [
    { t: 'Dibujar una línea con la regla entre dos puntos', ok: true },
    { t: 'Hacer con el lápiz el camino de un laberinto', ok: true },
    { t: 'Pintar con tiza la raya del campo en el patio', ok: true },
    { t: 'Colorear un dibujo', ok: false },
    { t: 'Escribir tu nombre', ok: false },
    { t: 'Borrar una línea mal hecha', ok: false }
  ],
  acaba: ['Para trazar una línea recta, necesito…', 'En el patio trazamos con tiza…'],
  habla: 'Traza en el aire, con el dedo, una forma. Tu compañero adivina qué es. Después, al revés.',
  rel: { parecida: ['dibujar una línea'], contraria: [], familia: ['trazo'], mas: ['dibujar', 'subrayar'] }
});

PALABRA({
  id: 'repasar', palabra: 'repasar', silabas: ['re', 'pa', 'sar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 12, bloque: 'pensar',
  def: 'Repasar es volver a mirar o a estudiar algo que ya sabes, para que no se te olvide.',
  otro: 'También repasamos cuando pasamos el lápiz por encima de una línea de puntitos.',
  escena: { img: 'repasar.webp', texto: 'Mañana hay dictado de palabras con «ll». Después de merendar, Óscar saca la lista y la lee otra vez despacio. Luego su hermana se las pregunta. Óscar ha repasado las palabras.' },
  contextos: [
    'Antes de las vacaciones repasamos todo lo que habíamos aprendido.',
    'Mi madre repasa la lista de la compra antes de salir.',
    'El actor repasó su papel antes de salir al escenario.'
  ],
  gesto: 'Pasa el dedo por las líneas de un libro imaginario, de arriba abajo, moviendo los labios.',
  sentido: [
    { t: 'Repasé las tablas antes del examen para no olvidarlas.', ok: true, por: 'Volvió a estudiar algo que ya sabía.' },
    { t: 'Repasé un juego que no había visto nunca.', ok: false, por: 'Solo se repasa lo que ya has visto antes.' },
    { t: 'Antes del concierto, la banda repasó las canciones.', ok: true, por: 'Las volvió a tocar para que salieran bien.' },
    { t: 'Repasé tanto la canción que ya no me acuerdo de ella.', ok: false, por: 'Repasar sirve para acordarse mejor, no para olvidar.' }
  ],
  ejemplos: [
    { t: 'Leer otra vez las palabras del dictado del viernes', ok: true },
    { t: 'Decir las tablas en voz alta antes del examen', ok: true },
    { t: 'Volver a mirar el mapa del camino antes de salir', ok: true },
    { t: 'Aprender un juego nuevo', ok: false },
    { t: 'Buscar las faltas de tu dictado para corregirlas', ok: false },
    { t: 'Leer un cuento por primera vez', ok: false }
  ],
  acaba: ['Antes de un examen repaso… porque…', 'Si no repaso lo que he aprendido, …'],
  habla: 'Repasad juntos lo que aprendisteis ayer en clase: uno pregunta y el otro contesta. Después, al revés.',
  rel: { parecida: ['estudiar otra vez'], contraria: [], familia: ['repaso'], mas: ['revisar', 'estudiar', 'recordar'] }
});

PALABRA({
  id: 'agil', palabra: 'ágil', silabas: ['á', 'gil'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 12, bloque: 'como-son',
  def: 'Alguien es ágil cuando se mueve deprisa y con facilidad, sin chocarse ni caerse.',
  otro: 'También tiene la mente ágil quien piensa rápido.',
  pregunta: '¿Es ágil?',
  escena: { img: 'agil.webp', texto: 'En Educación Física hay un circuito con aros, conos y una cuerda. Clara salta los aros, rodea los conos y pasa por debajo de la cuerda sin tocarla. Lo hace rápido y sin caerse. Clara es muy ágil.' },
  contextos: [
    'El gato es ágil: salta del suelo a la valla de un brinco.',
    'Mi abuela sigue ágil y sube la escalera muy deprisa.',
    'Para jugar de portero hay que ser ágil.'
  ],
  gesto: 'Mueve el cuerpo rápido a un lado y al otro, como esquivando una pelota.',
  sentido: [
    { t: 'La ardilla es ágil: salta de rama en rama sin caerse.', ok: true, por: 'Se mueve deprisa y con facilidad.' },
    { t: 'Mi perro es tan ágil que tropieza con todo.', ok: false, por: 'Quien tropieza con todo no se mueve con facilidad.' },
    { t: 'El bailarín es muy ágil: gira y salta sin esfuerzo.', ok: true, por: 'Se mueve con facilidad.' },
    { t: 'La tortuga es muy ágil: tarda una hora en cruzar el patio.', ok: false, por: 'Moverse tan despacio no es ser ágil.' }
  ],
  ejemplos: [
    { t: 'Un mono que salta de árbol en árbol', ok: true },
    { t: 'Una niña que esquiva todas las pelotas en el balón prisionero', ok: true },
    { t: 'Un gato que salta desde la mesa y cae de pie', ok: true },
    { t: 'Alguien que tropieza con sus propios pies', ok: false },
    { t: 'Alguien que tira el vaso al coger la jarra', ok: false },
    { t: 'Un niño con unas botas enormes que se cae a cada paso', ok: false }
  ],
  acaba: ['Para ser ágil en el patio, hay que…', 'El animal más ágil que conozco es… porque…'],
  habla: '¿Qué animal es el más ágil que conocéis? Imitad cómo se mueve y explicad por qué es ágil.',
  rel: { parecida: ['que se mueve con facilidad'], contraria: ['torpe'], familia: ['agilidad', 'ágilmente'], mas: ['veloz', 'rápido', 'ligero'] },
  fam: {
    si: [
      { p: 'agilidad', t: 'El gato salta la valla con mucha ___.' },
      { p: 'ágilmente', t: 'La gimnasta saltó ___ por encima de la barra.', pieza: 'mente' }
    ],
    no: [
      { p: 'águila', por: 'El águila es un pájaro grande; no tiene que ver con moverse con facilidad.' },
      { p: 'agujero', por: 'Un agujero es un hueco; no tiene que ver con moverse con facilidad.' }
    ]
  }
});

PALABRA({
  id: 'torpe', palabra: 'torpe', silabas: ['tor', 'pe'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 12, bloque: 'como-son',
  def: 'Alguien está torpe cuando se mueve mal y se tropieza o se le caen las cosas.',
  otro: null,
  pregunta: '¿Está torpe?',
  escena: { img: 'torpe.webp', texto: 'En el mismo circuito, Leo se ha puesto las botas grandes de su padre para hacer reír. Tropieza con los aros y tira los conos. Todos se ríen, y él también. Con esas botas, Leo está torpe.' },
  contextos: [
    'Con los guantes de nieve puestos, estoy torpe para atarme los cordones.',
    'Recién despierto, mi padre está torpe y se le cae la cuchara.',
    'Al principio, todos somos un poco torpes con los patines.'
  ],
  gesto: 'Echa el cuerpo hacia delante de golpe y abre los brazos, como quien tropieza y no quiere caerse.',
  sentido: [
    { t: 'Con los ojos tapados estaba torpe y chocaba con las sillas.', ok: true, por: 'Se movía mal y chocaba.' },
    { t: 'Estaba tan torpe que atrapé todas las pelotas al vuelo.', ok: false, por: 'Atrapar todas las pelotas es moverse muy bien.' },
    { t: 'Fuera del agua, el pato está torpe: anda dando tumbos.', ok: true, por: 'Se mueve mal.' },
    { t: 'La gimnasta está tan torpe que hace la voltereta perfecta.', ok: false, por: 'Hacer la voltereta perfecta es moverse muy bien.' }
  ],
  ejemplos: [
    { t: 'Alguien que tropieza con sus propios pies', ok: true },
    { t: 'Alguien que tira el vaso al coger la jarra', ok: true },
    { t: 'Un niño con unas botas enormes que se cae a cada paso', ok: true },
    { t: 'Un mono que salta de árbol en árbol', ok: false },
    { t: 'Una niña que esquiva todas las pelotas en el balón prisionero', ok: false },
    { t: 'Un gato que salta desde la mesa y cae de pie', ok: false }
  ],
  acaba: ['Cuando tengo mucho sueño, estoy torpe y…', 'Si un compañero está torpe con algo nuevo, le puedo…'],
  habla: '¿Con qué estabais torpes al principio y ahora os sale bien? Contádselo a vuestro compañero.',
  rel: { parecida: ['patoso'], contraria: ['ágil'], familia: ['torpeza', 'torpemente'], mas: ['desmañado'] },
  fam: {
    si: [
      { p: 'torpeza', t: 'Con mi ___, tiré el vaso de agua al suelo.' },
      { p: 'torpemente', t: 'Con los guantes puestos, cogí el lápiz muy ___.', pieza: 'mente' }
    ],
    no: [
      { p: 'torre', por: 'Una torre es un edificio alto; no tiene que ver con moverse mal.' },
      { p: 'tormenta', por: 'Una tormenta es lluvia con truenos; no tiene que ver con moverse mal.' }
    ]
  }
});

PALABRA({
  id: 'harto', palabra: 'harto', silabas: ['har', 'to'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 12, bloque: 'sentir',
  def: 'Estás harto cuando algo te ha molestado tantas veces que ya no lo aguantas más.',
  otro: 'También estás harto cuando has comido tanto que no te cabe nada más.',
  escena: { img: 'harto.webp', texto: 'Desde la ventana de Ana se oye la alarma de un coche. Suena por la mañana, suena a mediodía y suena por la tarde. Ana se tapa los oídos y resopla: «¡Otra vez no!». Ana está harta.' },
  contextos: [
    'Mi hermano está harto de que le coja sus cosas sin pedírselas.',
    'La maestra está harta de repetir que no corramos por el pasillo.',
    'Los vecinos están hartos de los ladridos del perro de abajo.'
  ],
  gesto: 'Pon los ojos en blanco y cruza los brazos.',
  sentido: [
    { t: 'Estoy harto de que mi hermana me despierte cada mañana tocando el tambor.', ok: true, por: 'Le molesta algo que pasa una y otra vez.' },
    { t: 'Estoy harto: es la primera vez que pruebo este juego.', ok: false, por: 'Algo que pasa una sola vez no te harta.' },
    { t: 'El perro está harto de que le tiren de la cola.', ok: true, por: 'Le molestan una y otra vez.' },
    { t: 'Estoy harta de mi regalo nuevo: me encanta.', ok: false, por: 'Si te encanta, no estás harta.' }
  ],
  ejemplos: [
    { t: 'Que te corten cada vez que hablas, una y otra vez', ok: true },
    { t: 'Oír la misma canción cien veces seguidas', ok: true },
    { t: 'Que tu hermano te quite el lápiz todos los días', ok: true },
    { t: 'Escuchar una canción nueva por primera vez', ok: false },
    { t: 'Esperar un ratito en la fila', ok: false },
    { t: 'Estar cansado después de correr', ok: false }
  ],
  acaba: ['Estoy harto de… porque…', 'Cuando estoy harta de algo, lo digo así: …'],
  habla: '¿De qué estáis hartos? Decídselo con calma a vuestro compañero y pensad juntos una solución.',
  rel: { parecida: ['cansado de aguantar'], contraria: [], familia: ['hartarse'], mas: ['aburrido', 'agotado', 'molesto'] }
});
```

## La pieza de la semana: `-mente`

Sale cuando `agil` y `torpe` ya están presentadas (regla P2). Todos los ejemplos se desmontan en «palabra
que ya sé + pieza»; cuatro salen de palabras de 1.º (tranquilo, suave, cuidadoso) y de esta semana.

```js
PIEZA({
  id: 'mente', curso: 2, semana: 12, tipo: 'sufijo', forma: '-mente',
  idea: 'Con -mente decimos cómo se hace algo: si es rápido, rápidamente.',
  ancla: ['agil', 'torpe'],
  ejemplos: [
    { a: 'rápido', b: 'rápidamente', t: 'Recogimos la clase de forma rápida: rápidamente.' },
    { a: 'tranquilo', b: 'tranquilamente', t: 'El gato duerme tranquilo: duerme tranquilamente.' },
    { a: 'suave', b: 'suavemente', t: 'Acaricio al perro de forma suave: suavemente.' },
    { a: 'cuidadoso', b: 'cuidadosamente', t: 'Pegó las piezas con mucho cuidado: cuidadosamente.' },
    { a: 'ágil', b: 'ágilmente', t: 'La ardilla sube al árbol de forma ágil: ágilmente.' },
    { a: 'torpe', b: 'torpemente', t: 'Con los guantes, ató los cordones de forma torpe: torpemente.' }
  ],
  prueba: [
    { t: 'De «fácil» sale «fácilmente»: de forma fácil.', ok: true, por: 'Fácil y -mente: cómo se hace algo.' },
    { t: '«Mente» lleva la pieza -mente.', ok: false, por: 'Se escribe igual, pero la mente es con lo que pensamos: no sale de ninguna palabra.' },
    { t: 'De «lento» sale «lentamente».', ok: true, por: 'Lento y -mente: de forma lenta.' },
    { t: 'De «silla» sale «sillamente».', ok: false, por: 'No se dice: -mente va con palabras que dicen cómo es algo, no con cosas.' }
  ],
  habla: 'Haz algo con las manos y que tu compañero diga cómo lo haces con una palabra acabada en -mente: «lo haces lentamente».'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** emparejar, trazar, repasar, ágil, torpe, harto.
- `emparejar` frente a `agrupar` (semana 11): emparejar es **de dos en dos**; agrupar, en grupos más
  grandes. El sentido «Emparejé las canicas en grupos de diez» y el no-ejemplo «Hacer grupos de cinco»
  los separan. No se usa «par» en la ficha: es palabra de la semana 21. «desparejado» lleva la pieza
  `des` (semana 7). «hacer parejas» no es pregunta de `relaciona` porque lleva «pareja», de su familia.
- `trazar` frente a `subrayar` (semana 1): subrayar es trazar una línea **debajo** de algo; trazar es
  cualquier línea. Por eso «subrayar» va en `rel.mas`. Sin `fam` (regla F10): «trazo» es la única de
  su familia que conoce un niño de 7 años. Gesto cercano al de `subrayar` (dedo recto por la mesa): el
  de `trazar` lleva regla; no ponerlos juntos en «¿Qué palabra es?».
- `repasar` frente a `revisar` (semana 6): se repasa **para no olvidar**; se revisa **para buscar
  errores**. El no-ejemplo «Buscar las faltas de tu dictado» los separa. **Cambio en `revisar`**
  (punto 119): «repasar» pasa de `rel.parecida` a `rel.mas` (le queda «mirar otra vez»). Su `otro`
  (repasar con el lápiz una línea de puntitos) es el que más oyen en 1.º. Sin `fam` (regla F10):
  «repaso» es la única de su familia. «re + pasar» no se enseña: «pasar» no quiere decir lo mismo.
- `agil` (id sin tilde) y `torpe` son contrarias y **comparten historia** (el circuito de Educación
  Física): se presentan en días distintos y en ese orden (marca `sep` común `agil-torpe`). Las dos
  imágenes, con el mismo circuito y con Clara y Leo en las dos. Comparten los seis ejemplos, al revés,
  y se preguntan la una a la otra en `relaciona`.
- `torpe` se dice con **«está»** (pregunta «¿Está torpe?»): estar torpe es un momento, no cómo es
  alguien. La escena es de risa (las botas del padre) y los contextos tienen una causa (guantes,
  sueño, patines nuevos), para que ningún niño quede como «el torpe». Su `acaba` pide ayudar.
  «torpeza» llevará la pieza `eza` cuando se escriba la semana 24.
- `harto` frente a `aburrido` (1.º, semana 19) y `agotado` (1.º, semana 4): harto es **cansado de
  aguantar algo que se repite**. El no-ejemplo «Estar cansado después de correr» los separa. Su
  `acaba` enseña a decirlo con palabras. Sin `fam` (regla F10): «hartarse» es la única de su familia.
- **`familia`:** la llevan emparejar, ágil y torpe. No la llevan trazar, repasar ni harto (regla F10).
  **Cuenta de 2.º: 44 de 72.**
- **Gestos cercanos a vigilar:** `trazar` y `subrayar`; `agil` (esquivar) y `veloz` (1.º); `torpe`
  (tropezar) y `equivocarse` (1.º). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** `agil` y `torpe` son las anclas. En `prueba`, un «no» se escribe igual sin llevar la
  pieza («mente») y otro enseña que -mente no va con cosas («sillamente»).
