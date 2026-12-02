# 2.º · Semana 24 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s24-<id>.js` y la pieza
a `src/js/piezas/2s24-eza-ura.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'comprender', palabra: 'comprender', silabas: ['com', 'pren', 'der'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 24, bloque: 'pensar',
  def: 'Comprender algo es entenderlo bien: saber qué quiere decir y por qué es así.',
  otro: null,
  pregunta: '¿Es comprender algo?',
  escena: { img: 'comprender.webp', texto: 'Mateo no entiende por qué la luna cambia de forma. Su abuela coge una linterna y una pelota y se lo enseña en el cuarto a oscuras. Mateo mira, piensa y sonríe. ¡Ahora lo comprende!' },
  contextos: [
    'En clase, la maestra repite el problema hasta que todos lo comprendemos.',
    'Mi hermano pequeño aún no comprende por qué no puede comer chuches cada día.',
    'En la excursión, al ver las flechas del mapa, comprendí por dónde se iba al río.'
  ],
  gesto: 'Junta con las dos manos dos piezas imaginarias de un puzle y asiente despacio: encajan.',
  sentido: [
    { t: 'Cuando la maestra lo dibujó en la pizarra, comprendí por qué se derrite el hielo.', ok: true, por: 'Al verlo dibujado, lo entendió bien.' },
    { t: 'Comprendí el cuento sin leerlo ni escucharlo.', ok: false, por: 'Para comprender algo, antes hay que leerlo, oírlo o verlo.' },
    { t: 'No comprendo esta frase: ¿me la explicas otra vez?', ok: true, por: 'Todavía no la entiende y pide ayuda.' },
    { t: 'Comprendí la canción tan alto que me oyeron todos.', ok: false, por: 'Comprender pasa en la cabeza: no se hace alto ni bajo. Eso es cantar.' }
  ],
  ejemplos: [
    { t: 'Saber por qué las plantas necesitan agua', ok: true },
    { t: 'Entender las normas de un juego nuevo', ok: true },
    { t: 'Darte cuenta de por qué tu amigo está triste', ok: true },
    { t: 'Repetir una frase en un idioma que no conoces', ok: false },
    { t: 'Copiar la pizarra sin pensar en lo que dice', ok: false },
    { t: 'Mirar un dibujo sin saber qué es', ok: false }
  ],
  acaba: ['Comprendí la lección cuando…', 'Si no comprendo algo en clase, yo…'],
  habla: 'Cuéntale a tu compañero algo que comprendiste hace poco. ¿Qué te ayudó?',
  rel: { parecida: ['entender'], contraria: [], familia: ['comprensión', 'comprensivo'], mas: ['explicar', 'saber', 'darse cuenta'] },
  fam: {
    si: [
      { p: 'comprensión', t: 'Hoy hacemos una ficha de ___ lectora: leemos y contestamos.' },
      { p: 'comprensivo', t: 'Mi abuelo es muy ___: siempre entiende cómo me siento.' }
    ],
    no: [
      { p: 'comprar', por: 'Comprar es pagar por algo en una tienda; no tiene que ver con entender.' },
      { p: 'compañero', por: 'Un compañero es quien está contigo en clase; no tiene que ver con entender.' }
    ]
  }
});

PALABRA({
  id: 'ilustrar', palabra: 'ilustrar', silabas: ['i', 'lus', 'trar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 24, bloque: 'pensar',
  def: 'Ilustrar es hacer dibujos para un texto, para que se entienda mejor lo que cuenta.',
  otro: null,
  pregunta: '¿Es ilustrar?',
  escena: { img: 'ilustrar.webp', texto: 'La clase de Alma escribe un cuento sobre un dragón miedoso. Alma dibuja al dragón escondido detrás de una roca, con cara de susto. Pega su dibujo al lado del texto. Alma ha ilustrado el cuento.' },
  contextos: [
    'El libro de la biblioteca está ilustrado con dibujos de animales.',
    'En casa, ilustré la receta del bizcocho con un dibujo de cada paso.',
    'Para la fiesta del barrio, ilustramos los carteles con farolillos.'
  ],
  gesto: 'Sujeta con una mano un libro abierto imaginario y, con la otra, dibuja en la página de al lado.',
  sentido: [
    { t: 'Ilustré mi poema con unas flores y un sol.', ok: true, por: 'Hizo dibujos que acompañan al poema.' },
    { t: 'Ilustré el cuento leyéndolo en voz alta a mi hermano.', ok: false, por: 'Leer en voz alta no es ilustrar: ilustrar es hacer dibujos.' },
    { t: 'Este libro de dinosaurios está ilustrado: cada página tiene un dibujo grande.', ok: true, por: 'Tiene dibujos que enseñan lo que dice.' },
    { t: 'Ilustré la pared pintándola toda de blanco.', ok: false, por: 'Pintar una pared de un color no es hacer dibujos para un texto.' }
  ],
  ejemplos: [
    { t: 'Dibujar el castillo del que habla tu cuento', ok: true },
    { t: 'Hacer un dibujo de cada paso de una receta', ok: true },
    { t: 'Pintar los animales que salen en tu poema', ok: true },
    { t: 'Copiar un texto con buena letra', ok: false },
    { t: 'Leer un cuento en voz alta', ok: false },
    { t: 'Pintar la valla del jardín', ok: false }
  ],
  acaba: ['Si ilustro un cuento de piratas, dibujo…', 'Me gustan los libros ilustrados porque…'],
  habla: '¿Cómo ilustraríais el último cuento que habéis leído en clase? ¿Qué dibujaríais?',
  rel: { parecida: ['dibujar para un texto'], contraria: [], familia: ['ilustración', 'ilustradora'], mas: ['dibujar', 'decorar', 'imagen'] },
  fam: {
    si: [
      { p: 'ilustración', t: 'En la portada del libro hay una ___ de un barco en el mar.', pieza: 'cion' },
      { p: 'ilustradora', t: 'La ___ de este cuento ha hecho unos dibujos preciosos.', pieza: 'or' }
    ],
    no: [
      { p: 'ilusión', por: 'Tener ilusión es estar deseando algo; no tiene que ver con dibujar.' },
      { p: 'iglú', por: 'Un iglú es una casa de hielo; no tiene que ver con dibujar.' }
    ]
  }
});

PALABRA({
  id: 'dato', palabra: 'dato', silabas: ['da', 'to'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 24, bloque: 'pensar',
  def: 'Un dato es algo que sabemos y nos sirve para contestar una pregunta o resolver un problema.',
  otro: null,
  pregunta: '¿Es un dato?',
  escena: { img: 'dato.webp', texto: 'Lía lee el problema: «En el autobús van doce niños y suben cinco más». Antes de sumar, rodea con el lápiz el doce y el cinco. Así sabe con qué números tiene que contar. Lía ha encontrado los datos.' },
  contextos: [
    'En el problema de mates, el dato que faltaba era el precio del lápiz.',
    'En casa, la receta nos da un dato importante: el bizcocho va veinte minutos al horno.',
    'En la excursión, el guía nos dio un dato curioso: ese árbol tiene trescientos años.'
  ],
  gesto: 'Haz como que sacas un papelito del bolsillo, lo lees y asientes: «esto ya lo sé».',
  sentido: [
    { t: 'Para saber cuántas sillas faltan, necesito un dato: cuántos niños somos.', ok: true, por: 'Saber cuántos niños hay sirve para resolverlo.' },
    { t: 'El dato del problema es la pregunta: ¿cuántos quedan?', ok: false, por: 'La pregunta es lo que hay que averiguar; los datos son lo que ya sabemos.' },
    { t: 'En la ficha del lobo apuntamos un dato: vive en manada.', ok: true, por: 'Es algo que se sabe del lobo.' },
    { t: 'Como dato, puse que la luna está hecha de queso.', ok: false, por: 'Eso es inventado; un dato tiene que ser verdad.' }
  ],
  ejemplos: [
    { t: 'La hora a la que sale el tren', ok: true },
    { t: 'Cuántos niños hay en la clase', ok: true },
    { t: 'La fecha de tu cumpleaños', ok: true },
    { t: 'La pregunta «¿cuántos caramelos quedan?»', ok: false },
    { t: 'Lo que crees que pasará mañana', ok: false },
    { t: 'Un deseo: «ojalá nieve»', ok: false }
  ],
  acaba: ['Para saber cuánto cuesta todo, me falta un dato:…', 'Un dato que sé de mi familia es…'],
  habla: 'Decid a vuestro compañero tres datos sobre vosotros: cuántos años tenéis, cuántos hermanos…',
  rel: { parecida: [], contraria: [], familia: [], mas: ['información', 'número', 'pregunta', 'problema', 'tabla'] }
});

PALABRA({
  id: 'tierno', palabra: 'tierno', silabas: ['tier', 'no'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 24, bloque: 'como-son',
  def: 'Algo está tierno cuando está blandito y se corta o se muerde fácilmente, como el pan recién hecho.',
  otro: 'También es tierno un bebé o un gatito: da ganas de abrazarlo con cariño.',
  escena: { img: 'tierno.webp', texto: 'Por la mañana, Daniel acompaña a su abuela a la panadería. Le dan una barra recién hecha, todavía calentita. Daniel aprieta un poco la punta y se hunde. ¡El pan está tierno!' },
  contextos: [
    'En casa, la carne del guiso está tan tierna que se corta con el tenedor.',
    'En primavera, las hojas nuevas del árbol son tiernas.',
    'En el comedor nos pusieron unos guisantes muy tiernos.'
  ],
  gesto: 'Parte con las dos manos un pan imaginario, sin ningún esfuerzo, y huélelo.',
  sentido: [
    { t: 'Las magdalenas recién hechas están tiernas y esponjosas.', ok: true, por: 'Están blanditas y se muerden fácil.' },
    { t: 'Este turrón está tan tierno que casi me rompo un diente.', ok: false, por: 'Si casi te rompes un diente, está duro.' },
    { t: 'El bebé come verduras tiernas porque aún tiene pocos dientes.', ok: true, por: 'Las tiernas se mastican fácil.' },
    { t: 'El pan de hace una semana está muy tierno: hay que darle golpes para partirlo.', ok: false, por: 'Si hay que darle golpes, está duro.' }
  ],
  ejemplos: [
    { t: 'El pan recién salido del horno', ok: true },
    { t: 'Un plátano maduro', ok: true },
    { t: 'Una magdalena recién hecha', ok: true },
    { t: 'El pan de hace una semana', ok: false },
    { t: 'Una nuez con su cáscara', ok: false },
    { t: 'Un caramelo de los que no se pueden morder', ok: false }
  ],
  acaba: ['Sé que el pan está tierno porque…', 'Para un bebé con pocos dientes, la comida tiene que estar tierna porque…'],
  habla: 'Decid tres alimentos que os gusten tiernos. ¿Hay alguno que os guste más duro?',
  rel: { parecida: ['fácil de morder'], contraria: ['duro'], familia: ['ternura'], mas: ['blando', 'recién hecho', 'esponjoso', 'cariñoso'] }
});

PALABRA({
  id: 'duro', palabra: 'duro', silabas: ['du', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 24, bloque: 'como-son',
  def: 'Algo es duro cuando no se deja apretar, doblar ni morder con facilidad, como una piedra.',
  otro: 'Algo duro es también algo que cuesta mucho: «un trabajo duro».',
  escena: { img: 'duro.webp', texto: 'Al día siguiente, Daniel encuentra en la cocina el trozo de pan que sobró. Lo aprieta y no se hunde nada. Intenta morderlo y le cuesta muchísimo. Ahora el pan está duro.' },
  contextos: [
    'En casa, la cáscara de la nuez es tan dura que hace falta un cascanueces.',
    'En el patio el suelo es duro: por eso nos ponemos rodilleras para patinar.',
    'Las tortugas tienen un caparazón duro que las protege.'
  ],
  gesto: 'Intenta morder algo imaginario con cara de esfuerzo y llévate la mano a la mandíbula.',
  sentido: [
    { t: 'Las piedras del río son duras: no se pueden aplastar con la mano.', ok: true, por: 'No se dejan apretar.' },
    { t: 'La almohada es tan dura que la aprieto y se hunde hasta abajo.', ok: false, por: 'Si se hunde al apretarla, es blanda.' },
    { t: 'El caramelo estaba tan duro que tuve que chuparlo en vez de morderlo.', ok: true, por: 'No se podía morder fácil.' },
    { t: 'Mi bufanda es muy dura: es suavecita y se dobla como quieras.', ok: false, por: 'Lo que se dobla fácil y es suave no es duro.' }
  ],
  ejemplos: [
    { t: 'El pan de hace una semana', ok: true },
    { t: 'Una nuez con su cáscara', ok: true },
    { t: 'Un caramelo de los que no se pueden morder', ok: true },
    { t: 'El pan recién salido del horno', ok: false },
    { t: 'Un plátano maduro', ok: false },
    { t: 'Una magdalena recién hecha', ok: false }
  ],
  acaba: ['Sé que algo es duro porque…', 'Si el pan se pone duro, podemos…'],
  habla: 'Buscad en la clase tres cosas duras y una blanda. ¿Cómo lo habéis comprobado?',
  rel: { parecida: [], contraria: ['blando', 'tierno'], familia: ['dureza', 'endurecer'], mas: ['resistente', 'sólido', 'macizo', 'difícil'] },
  fam: {
    si: [
      { p: 'dureza', t: 'La ___ de la piedra hace que no se rompa al golpearla.', pieza: 'eza-ura' },
      { p: 'endurecer', t: 'Si dejas la plastilina fuera de la caja, se va a ___.', pieza: 'a-en' }
    ],
    no: [
      { p: 'dulce', por: 'Dulce es el sabor del azúcar; no tiene que ver con ser duro.' },
      { p: 'ducha', por: 'La ducha es para lavarse; no tiene que ver con ser duro.' }
    ]
  }
});

PALABRA({
  id: 'arrepentido', palabra: 'arrepentido', silabas: ['a', 'rre', 'pen', 'ti', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 24, bloque: 'sentir',
  def: 'Alguien está arrepentido cuando siente pena por algo que hizo mal y le gustaría no haberlo hecho.',
  otro: null,
  pregunta: '¿Te sentirías arrepentido?',
  escena: { img: 'arrepentido.webp', texto: 'En el recreo, Samuel le quita la pelota a Clara y le grita. Clara se va llorando a un rincón. Samuel se queda quieto y piensa en lo que ha hecho. Samuel está arrepentido.' },
  contextos: [
    'En casa, mi hermana está arrepentida de haber roto mi dibujo y me ha hecho otro.',
    'En clase, Rocío está arrepentida de no haber dejado jugar a la niña nueva.',
    'En el parque, el niño estaba arrepentido de haber pisado las flores.'
  ],
  gesto: 'Tápate la boca con la mano, mira al suelo y niega despacio con la cabeza.',
  sentido: [
    { t: 'Le dije una palabra fea a mi amigo y ahora estoy arrepentido.', ok: true, por: 'Hizo algo mal y le da pena haberlo hecho.' },
    { t: 'Estoy arrepentida de haber ayudado a mi abuelo a llevar la compra.', ok: false, por: 'Ayudar no es hacer algo mal: no hay nada que lamentar.' },
    { t: 'Me comí a escondidas las galletas de mi hermano y luego me sentí arrepentido.', ok: true, por: 'Hizo algo mal y ahora le gustaría no haberlo hecho.' },
    { t: 'Estaba arrepentido porque mi equipo perdió el partido.', ok: false, por: 'Perder no es hacer algo mal; eso es estar triste o desanimado.' }
  ],
  ejemplos: [
    { t: 'Haber empujado a un compañero en la fila', ok: true },
    { t: 'Haberte reído de alguien que se cayó', ok: true },
    { t: 'Haber roto el juguete de tu hermano por enfado', ok: true },
    { t: 'Haber ayudado a recoger la clase', ok: false },
    { t: 'Haber perdido una carrera', ok: false },
    { t: 'Haber compartido tu merienda', ok: false }
  ],
  acaba: ['Una vez estuve arrepentido de… y entonces…', 'Cuando estoy arrepentido, puedo arreglarlo si…'],
  habla: 'Si alguien está arrepentido de algo que te hizo, ¿qué puede hacer para arreglarlo? Pensadlo por parejas.',
  rel: { parecida: ['que siente haberlo hecho'], contraria: [], familia: ['arrepentirse', 'arrepentimiento'], mas: ['disculparse', 'perdonar', 'avergonzado', 'triste'] }
});
```

## La pieza de la semana: `-eza`, `-ura`

Sale cuando `tierno` y `duro` ya están presentadas (regla P2). Igual que `-ción` (semana 2) convierte
lo que hacemos en un nombre, `-eza` y `-ura` convierten **cómo es algo** en un nombre. Los seis ejemplos
aprobados.

```js
PIEZA({
  id: 'eza-ura', curso: 2, semana: 24, tipo: 'sufijo', forma: '-eza, -ura',
  idea: 'Con -eza o -ura, cómo es algo se convierte en un nombre: triste, tristeza.',
  ancla: ['tierno', 'duro'],
  ejemplos: [
    { a: 'triste', b: 'tristeza', t: 'Cuando se fue mi amiga a otra ciudad, sentí mucha tristeza.' },
    { a: 'limpio', b: 'limpieza', t: 'Los sábados hacemos la limpieza de la casa entre todos.' },
    { a: 'duro', b: 'dureza', t: 'Por su dureza, la piedra no se rompe con un martillo de juguete.' },
    { a: 'tierno', b: 'ternura', t: 'El abuelo coge al bebé con mucha ternura.' },
    { a: 'alto', b: 'altura', t: 'Desde esa altura se ve todo el pueblo.' },
    { a: 'dulce', b: 'dulzura', t: 'Un poco de miel le da dulzura al yogur.' }
  ],
  prueba: [
    { t: 'De «fresco» sale «frescura»: lo fresco que está algo.', ok: true, por: 'Fresco y -ura: un nombre para cómo es algo.' },
    { t: '«Cabeza» sale de «cabe», como «tristeza» de «triste».', ok: false, por: 'Acaba en -eza, pero no se desmonta: la cabeza es una parte del cuerpo.' },
    { t: 'De «ancho» sale «anchura»: lo ancho que es algo.', ok: true, por: 'Ancho y -ura: un nombre para cómo es algo.' },
    { t: '«Basura» es lo «bas» que es algo.', ok: false, por: '«Bas» no es nada: basura no se puede partir. Son los restos que tiramos.' }
  ],
  habla: 'Sacad con vuestro compañero el nombre de «rico», «bello» y «loco». ¿Qué quiere decir cada uno?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** comprender, ilustrar, dato, tierno, duro, arrepentido.
- `comprender` frente a `explicar` (1.º, semana 3): comprender pasa **en tu cabeza**; explicar es
  contarlo a otro para que lo comprenda. Los «no» de `ejemplos` separan comprender de repetir y copiar
  sin pensar (`memorizar`, semana 14). Su parecida es «entender», la palabra de todos los días. Lleva
  `pregunta` («¿Es comprender algo?») porque sus ejemplos son situaciones. `fam`: «comprensión» (la
  ficha de comprensión lectora) y «comprensivo»; las intrusas, «comprar» y «compañero». Gesto (encajar
  dos piezas de un puzle): no ponerlo junto a `unir` (1.º, semana 4) en «¿Qué palabra es?».
- `ilustrar`: palabra de los enunciados («Ilustra el cuento»). Lleva `pregunta` («¿Es ilustrar?»). Los
  «no» separan ilustrar de copiar, leer y pintar sin más. `fam`: «ilustración» (pieza `-ción`, semana 2)
  e «ilustradora» (pieza `-or`, semana 3), las dos ya presentadas; las intrusas, «ilusión» e «iglú».
  Gesto cercano a `artista` (semana 14, pincel en el aire): no ponerlos juntos.
- `dato`: nombre de los enunciados de problemas («Rodea los datos»). Lleva `pregunta` («¿Es un
  dato?»). Los no-ejemplos son lo que **no** es un dato: la pregunta, una suposición y un deseo. Sin
  pregunta de `relaciona` («información» no la usa un niño de 7 años; va en `rel.mas`, con «pregunta»,
  que es la contraria de `respuesta`). Sin `fam` (regla F10). En la escena los números van escritos con
  letras; en la imagen, ninguno.
- `tierno` y `duro` son contrarias y **comparten historia y niño** (Daniel y su abuela: el pan recién
  hecho y el mismo pan al día siguiente). Se presentan en días distintos y en ese orden (marca `sep`
  común `tierno-duro`). Las dos imágenes, con Daniel y la misma barra de pan. Comparten los seis ejemplos,
  al revés, y se preguntan la una a la otra en `relaciona`. `tierno` se dice con «está» (el pan está
  tierno); `duro`, con «es» y con «está» (la piedra es dura; el pan está duro): las dos valen.
- `tierno`: primer significado, **blandito para cortar o morder** (es la pareja de `duro`); segundo
  significado (`otro`), un bebé o un gatito tiernos. Sin `fam` (regla F10: «ternura» es la única, y va en
  la pieza). Su gesto (partir un pan sin esfuerzo) se eligió para no repetir el de `maduro` (1.º,
  semana 28, apretar una fruta con el pulgar).
- `duro`: segundo significado (`otro`), algo que cuesta mucho («un trabajo duro»). Contrarias: «blando»
  y `tierno`. `fam`: «dureza» (pieza `-eza, -ura`, espera a que se presente) y «endurecer» (pieza `a-,
  en-`, semana 13); las intrusas, «dulce» y «ducha». «durar» y `durante` no salen de intrusas: son
  parientes lejanas. Su gesto no llama con los nudillos para no repetir el de `macizo` (semana 22).
- `arrepentido` (bloque `sentir`): se dice con «está». Frente a `disculparse` (semana 9): arrepentido es
  lo que **sientes**; disculparse es lo que **haces** después. Frente a `avergonzado` (semana 4): la
  vergüenza puede venir sin haber hecho nada mal. Los «no» separan el arrepentimiento de la tristeza por
  perder. Lleva `pregunta` («¿Te sentirías arrepentido?») porque sus ejemplos son cosas que has hecho.
  Sin `fam` (regla F10: «arrepentirse» es la única que usa un niño de 7 años).
- **`familia`:** la llevan comprender, ilustrar y duro. **Cuenta de 2.º: 64 de 144.**
- **Punto 119** (pistas de fichas hechas): «duro» pasa a `rel.mas` de `frágil` (1.º, semana 1: el cristal
  es duro **y** frágil) y de `resistente` (1.º, semana 8: una goma es resistente y no es dura), también en
  `src/`. «tierno» pasa a `rel.mas` de `cariñoso` (1.º, semana 28, solo `docs/`): ahora `tierno` es
  palabra propia con otro primer significado. `cariñoso` se queda sin pregunta de `relaciona` (le quedan
  `acaba` y `habla`).
- **La pieza:** tipo `sufijo`, como `-ción`. Los ejemplos se desmontan: la palabra que dice cómo es algo
  y la pieza. En `ternura` cambia una letra (tierno → ternura) y en `dulzura` también (dulce → dulzura): si
  alguien lo pregunta, se comenta. `ternura` sale del segundo significado de `tierno` (el cariño): se
  presenta la pieza aunque la clase no haya visto aún ese significado, porque la frase lo explica. En
  `prueba`, «cabeza» y «basura» llevan esas letras sin la pieza; «fresco» (1.º, semana 28) y «ancho»
  (semana 1) son palabras del paquete.
- **Palabras con `-eza` o `-ura` en fichas hechas:** «anchura» (`ancho`), «torpeza» (`torpe`) y
  «dulzura» (`dulce`) están en `fam.si` sin `pieza`. No se les pone `pieza: 'eza-ura'`: las tres fichas
  tienen solo 2 palabras de familia y se quedarían sin tarea `familia` hasta la semana 24 (regla F1).
  Solo cambia que en «Saca la palabra» no sale el botón «Una pista».
- **Imágenes:** sin texto ni números. En `dato`, el problema se ve como dibujo (un autobús con niños),
  sin cifras.
