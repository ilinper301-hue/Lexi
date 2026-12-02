# 2.º · Semana 22 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s22-<id>.js` y la pieza
a `src/js/piezas/2s22-ero-guardar.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'recipiente', palabra: 'recipiente', silabas: ['re', 'ci', 'pien', 'te'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 22, bloque: 'pensar',
  def: 'Un recipiente es cualquier cosa que sirve para meter algo dentro: un vaso, una caja, una botella.',
  otro: null,
  pregunta: '¿Es un recipiente?',
  escena: { img: 'recipiente.webp', texto: 'Ana se va de excursión. Quiere llevar agua, galletas y fresas. Su padre le da una botella, una caja y una fiambrera. Cada cosa va en su recipiente.' },
  contextos: [
    'En la cocina hay recipientes de muchos tamaños: ollas, jarras y botes.',
    'En el huerto, el abuelo coge agua de la acequia con un recipiente.',
    'En clase guardamos las pinturas en un recipiente de plástico.'
  ],
  gesto: 'Haz como que sujetas un bote con una mano y, con la otra, metes algo dentro y lo tapas.',
  sentido: [
    { t: 'La olla es un recipiente: dentro cocinamos la sopa.', ok: true, por: 'En la olla metemos la comida.' },
    { t: 'Una piedra es un recipiente porque es dura.', ok: false, por: 'En una piedra no se puede meter nada: no tiene sitio dentro.' },
    { t: 'Guardé los botones en un recipiente: un bote de cristal con tapa.', ok: true, por: 'El bote tiene sitio dentro para guardarlos.' },
    { t: 'La tapa del bote es el recipiente donde guardo los botones.', ok: false, por: 'La tapa cierra el bote; los botones van dentro del bote.' }
  ],
  ejemplos: [
    { t: 'Una botella', ok: true },
    { t: 'Una caja de zapatos', ok: true },
    { t: 'Una olla', ok: true },
    { t: 'Una tapa', ok: false },
    { t: 'Una pelota', ok: false },
    { t: 'Un lápiz', ok: false }
  ],
  acaba: ['Para llevar la merienda al cole uso un recipiente como…', 'Para guardar agua no me sirve un recipiente con agujeros porque…'],
  habla: 'Buscad en la clase tres recipientes y decid qué se guarda en cada uno.',
  rel: { parecida: ['envase'], contraria: [], familia: [], mas: ['bote', 'tarro', 'caja', 'vaso'] }
});

PALABRA({
  id: 'capacidad', palabra: 'capacidad', silabas: ['ca', 'pa', 'ci', 'dad'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 22, bloque: 'pensar',
  def: 'La capacidad de un recipiente es todo lo que cabe dentro de él.',
  otro: null,
  pregunta: '¿Es medir la capacidad?',
  escena: { img: 'capacidad.webp', texto: 'Leo y su madre preparan limonada. Echan en la jarra un vaso, otro y otro. Al cuarto vaso, ¡la limonada se sale! En la jarra caben tres vasos: esa es su capacidad.' },
  contextos: [
    'En casa, la capacidad de este cubo es de cinco litros.',
    'Compara la capacidad de la taza y la del vaso: ¿en cuál cabe más?',
    'La piscina del pueblo tiene mucha capacidad: caben miles de litros.'
  ],
  gesto: 'Pon una mano plana en alto, como el borde de una jarra, y sube la otra desde abajo hasta tocarla.',
  sentido: [
    { t: 'La bañera tiene más capacidad que el vaso: en ella cabe mucha más agua.', ok: true, por: 'La capacidad es lo que cabe dentro.' },
    { t: 'Mi mochila tiene mucha capacidad porque pesa poco.', ok: false, por: 'La capacidad no es el peso: es lo que cabe dentro.' },
    { t: 'Para medir la capacidad de la botella, la llené con vasos de agua.', ok: true, por: 'Así sabes cuánto cabe dentro.' },
    { t: 'La capacidad de la mesa es un metro de largo.', ok: false, por: 'Eso es lo que mide de largo; en una mesa no se mete nada dentro.' }
  ],
  ejemplos: [
    { t: 'Saber cuánta agua cabe en una botella', ok: true },
    { t: 'Saber cuántos vasos de leche caben en una jarra', ok: true },
    { t: 'Saber cuánta agua cabe en la piscina', ok: true },
    { t: 'Saber cuánto pesa una mochila', ok: false },
    { t: 'Saber cuánto mide de largo la mesa', ok: false },
    { t: 'Saber de qué color es la botella', ok: false }
  ],
  acaba: ['Un vaso tiene menos capacidad que una jarra porque…', 'Para saber la capacidad de un cubo, yo…'],
  habla: 'Mirad dos recipientes de la clase. ¿Cuál tiene más capacidad? ¿Cómo podríais comprobarlo?',
  rel: { parecida: ['lo que cabe'], contraria: [], familia: [], mas: ['caber', 'litro', 'lleno', 'vacío'] }
});

PALABRA({
  id: 'litro', palabra: 'litro', silabas: ['li', 'tro'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 22, bloque: 'pensar',
  def: 'Un litro es una medida para saber cuánto líquido cabe o hay, como en un cartón de leche.',
  otro: null,
  pregunta: '¿Es un litro, más o menos?',
  escena: { img: 'litro.webp', texto: 'Iker va a la tienda con su abuela. Ella dice: «Necesitamos un litro de leche». Iker busca y coge un cartón. En ese cartón cabe justo un litro.' },
  contextos: [
    'En casa compramos la leche en cartones de un litro.',
    'Para la excursión, cada uno lleva una botella de medio litro.',
    'El maestro llenó una jarra de un litro con cuatro vasos de agua.'
  ],
  gesto: 'Con las dos manos, inclina un cartón imaginario y vacíalo despacio en una jarra.',
  sentido: [
    { t: 'En un cartón de leche cabe un litro.', ok: true, por: 'Es lo que cabe en un cartón normal de leche.' },
    { t: 'En una cucharilla cabe un litro de jarabe.', ok: false, por: 'En una cucharilla cabe muy poquito; un litro es un cartón entero.' },
    { t: 'Con cuatro vasos de agua lleno una jarra de un litro.', ok: true, por: 'Cuatro vasos, más o menos, son un litro.' },
    { t: 'Mi hermano mide un litro.', ok: false, por: 'El litro sirve para los líquidos; para lo largo usamos los metros.' }
  ],
  ejemplos: [
    { t: 'Un cartón de leche', ok: true },
    { t: 'Una botella de aceite', ok: true },
    { t: 'Cuatro vasos de agua', ok: true },
    { t: 'Un vaso de agua', ok: false },
    { t: 'Una cucharada de jarabe', ok: false },
    { t: 'La piscina llena', ok: false }
  ],
  acaba: ['Un litro es más o menos lo que cabe en…', 'Para saber si en un cubo cabe un litro, puedo…'],
  habla: 'Pensad cosas que se compran por litros. ¿Y algo que nunca se mide en litros?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['medio litro', 'capacidad', 'líquido', 'metro'] }
});

PALABRA({
  id: 'hueco', palabra: 'hueco', silabas: ['hue', 'co'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 22, bloque: 'como-son',
  def: 'Algo es hueco cuando por dentro está vacío, como un tubo o un tronco viejo.',
  otro: 'Un hueco es también un sitio libre: «Hazme un hueco en el banco».',
  escena: { img: 'hueco.webp', texto: 'Lola y su abuelo pasean por el bosque. Ven un tronco viejo tirado en el suelo. Lola mira por un lado y ve al abuelo por el otro. El tronco está hueco.' },
  contextos: [
    'El balón está hueco: dentro solo tiene aire.',
    'En el parque hay un tubo hueco para pasar gateando.',
    'Algunos pájaros hacen el nido en un árbol hueco.'
  ],
  gesto: 'Forma una bola con las dos manos, dejando aire dentro, y acércala al oído.',
  sentido: [
    { t: 'La flauta está hueca: por dentro pasa el aire.', ok: true, por: 'Por dentro está vacía.' },
    { t: 'La canica está hueca: es de cristal por dentro y por fuera.', ok: false, por: 'Si está llena de cristal por dentro, no está hueca: es maciza.' },
    { t: 'El tronco estaba hueco y dentro vivía una lechuza.', ok: true, por: 'Por dentro no tenía madera: había sitio.' },
    { t: 'Esta piedra está hueca porque pesa mucho.', ok: false, por: 'Hueco quiere decir vacío por dentro; una piedra que pesa mucho está llena.' }
  ],
  ejemplos: [
    { t: 'Un tubo', ok: true },
    { t: 'Una flauta', ok: true },
    { t: 'Un tronco con un agujero de lado a lado', ok: true },
    { t: 'Una piedra', ok: false },
    { t: 'Una canica', ok: false },
    { t: 'Una bola de plastilina', ok: false }
  ],
  acaba: ['Sé que algo está hueco cuando…', 'Si un tronco está hueco, dentro puede…'],
  habla: 'Dad golpecitos suaves a cosas de la clase. ¿Cuáles suenan a hueco? ¿Lo están de verdad?',
  rel: { parecida: ['vacío por dentro'], contraria: ['macizo'], familia: ['ahuecar'], mas: ['agujero', 'vacío', 'tubo'] }
});

PALABRA({
  id: 'macizo', palabra: 'macizo', silabas: ['ma', 'ci', 'zo'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 22, bloque: 'como-son',
  def: 'Algo es macizo cuando por dentro está lleno del todo, sin ningún hueco.',
  otro: null,
  escena: { img: 'macizo.webp', texto: 'Otro día, Lola y su abuelo ven en el bosque un tronco recién cortado. Lola le da golpecitos: suena duro. Por dentro todo es madera, sin agujeros. Ese tronco es macizo.' },
  contextos: [
    'La mesa del comedor es de madera maciza y pesa mucho.',
    'Las canicas son macizas: son de cristal por dentro y por fuera.',
    'En la plaza hay una estatua de piedra maciza.'
  ],
  gesto: 'Llama dos veces con los nudillos en la mesa y asiente: suena duro.',
  sentido: [
    { t: 'La bola de plastilina es maciza: está llena de plastilina por dentro.', ok: true, por: 'No tiene ningún hueco dentro.' },
    { t: 'El tubo es macizo: por dentro pasa el agua.', ok: false, por: 'Si pasa el agua, está vacío por dentro: es hueco.' },
    { t: 'La puerta de madera maciza pesa muchísimo.', ok: true, por: 'Está llena de madera por dentro; por eso pesa.' },
    { t: 'El globo es macizo porque es redondo.', ok: false, por: 'Ser redondo no importa: el globo solo tiene aire dentro.' }
  ],
  ejemplos: [
    { t: 'Una piedra', ok: true },
    { t: 'Una canica', ok: true },
    { t: 'Una bola de plastilina', ok: true },
    { t: 'Un tubo', ok: false },
    { t: 'Una flauta', ok: false },
    { t: 'Un tronco con un agujero de lado a lado', ok: false }
  ],
  acaba: ['Un huevo de chocolate con sorpresa no es macizo porque…', 'Una bola maciza pesa más que una hueca del mismo tamaño porque…'],
  habla: '¿Un tambor tiene que ser hueco o macizo? ¿Y la pata de una mesa? Decid por qué a vuestro compañero.',
  rel: { parecida: ['lleno por dentro'], contraria: ['hueco'], familia: [], mas: ['sólido', 'compacto', 'pesado'] }
});

PALABRA({
  id: 'despistado', palabra: 'despistado', silabas: ['des', 'pis', 'ta', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 22, bloque: 'convivir',
  def: 'Alguien está despistado cuando no se fija en lo que pasa y se le olvidan las cosas.',
  otro: null,
  escena: { img: 'despistado.webp', texto: 'Marina sale al recreo pensando en sus cosas. Se deja el bocadillo en la mesa y se pone la chaqueta de Pablo. Pablo se ríe: «¡Marina, esa es mía!». Hoy Marina está muy despistada.' },
  contextos: [
    'Mi padre está despistado: ha salido de casa sin las llaves.',
    'Si estás despistado en clase, no oyes lo que hay que hacer.',
    'En el parque, el perro despistado no vio la pelota que le tiraban.'
  ],
  gesto: 'Mira por la ventana con la boca un poco abierta y deja caer el lápiz sin darte cuenta.',
  sentido: [
    { t: 'Estaba tan despistado que salí de casa con un calcetín de cada color.', ok: true, por: 'No se fijó en lo que se ponía.' },
    { t: 'Estaba muy despistada y por eso lo hice todo con mucha atención.', ok: false, por: 'Quien está despistado no presta atención.' },
    { t: 'Iba despistado mirando las nubes y pasé de largo mi casa.', ok: true, por: 'No se fijó por dónde iba.' },
    { t: 'Como estaba despistado, me acordé de todo lo que tenía que llevar.', ok: false, por: 'Si está despistado, se le olvidan las cosas.' }
  ],
  ejemplos: [
    { t: 'Ponerte el jersey del revés sin darte cuenta', ok: true },
    { t: 'Dejarte la mochila en el parque', ok: true },
    { t: 'No oír tu nombre cuando te llaman', ok: true },
    { t: 'Escuchar con atención lo que hay que hacer', ok: false },
    { t: 'Preparar la mochila la noche antes', ok: false },
    { t: 'Mirar a los dos lados antes de cruzar', ok: false }
  ],
  acaba: ['Una vez estaba tan despistado que…', 'Para no estar despistado en clase, me ayuda…'],
  habla: '¿Qué podemos hacer para no despistarnos tanto? Pensad dos trucos con vuestro compañero.',
  rel: { parecida: ['distraído'], contraria: ['atento'], familia: ['despistarse', 'despiste'], mas: ['olvidadizo', 'confundido', 'estar en las nubes'] },
  fam: {
    si: [
      { p: 'despiste', t: '¡Qué ___! Me he dejado el estuche en casa.' },
      { p: 'despistarse', t: 'En el súper no hay que ___, que te puedes perder.' }
    ],
    no: [
      { p: 'despertador', por: 'Un despertador suena para que te levantes; no tiene que ver con no fijarse.' },
      { p: 'despedirse', por: 'Despedirse es decir adiós; no tiene que ver con no fijarse.' }
    ]
  }
});
```

## La pieza de la semana: `-ero`, `-era` otra vez

Sale cuando `recipiente` ya está presentada (regla P2). En la semana 10, `-ero` y `-era` decían
**quién trabaja** con algo (panadero); ahora dicen **dónde se guarda** algo (salero). Enseña que una
misma pieza puede querer decir dos cosas (punto 116). Los cinco ejemplos aprobados más uno que también
se desmonta: llavero.

```js
PIEZA({
  id: 'ero-guardar', curso: 2, semana: 22, tipo: 'sufijo', forma: '-ero, -era',
  idea: 'Con -ero o -era también decimos dónde se guarda algo: sal, salero; papel, papelera.',
  ancla: ['recipiente'],
  ejemplos: [
    { a: 'sal', b: 'salero', t: 'En el salero guardamos la sal para echarla en la comida.' },
    { a: 'papel', b: 'papelera', t: 'Los papeles que ya no sirven van a la papelera.' },
    { a: 'azúcar', b: 'azucarero', t: 'Para el desayuno, saco el azucarero con el azúcar.' },
    { a: 'joya', b: 'joyero', t: 'Mi abuela guarda sus pendientes y sus joyas en el joyero.' },
    { a: 'moneda', b: 'monedero', t: 'Llevo las monedas en el monedero para que no se pierdan.' },
    { a: 'llave', b: 'llavero', t: 'En el llavero van todas las llaves de casa juntas.' }
  ],
  prueba: [
    { t: 'De «pan» sale «panera»: donde guardamos el pan.', ok: true, por: 'Pan y -era: el sitio donde se guarda el pan.' },
    { t: '«Pantera» es donde guardamos el pan.', ok: false, por: 'Empieza por pan y acaba en -era, pero una pantera es un animal salvaje.' },
    { t: 'De «flor» sale «florero»: donde ponemos las flores.', ok: true, por: 'Flor y -ero: el sitio donde van las flores.' },
    { t: '«Panadero» es donde se guarda el pan.', ok: false, por: 'El panadero es la persona que hace el pan: aquí la pieza dice quién trabaja con algo.' }
  ],
  habla: 'Buscad en casa o en clase algo que guarde cosas y acabe en -ero o -era. ¿Qué guarda?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** recipiente, capacidad, litro, hueco, macizo, despistado.
- `recipiente` es un nombre de los enunciados de medida («¿Qué recipiente tiene más capacidad?») y la
  ancla de la pieza. Los no-ejemplos son cosas que no guardan nada aunque se parezcan (la tapa del
  bote, una pelota). Su pregunta de `relaciona` es «envase», la palabra de todos los días. Sin `fam`
  (regla F10).
- `capacidad` y `litro` siguen a `recipiente`: son el bloque de medida de 2.º. `capacidad` lleva
  `pregunta` («¿Es medir la capacidad?») porque sus ejemplos son situaciones; los no-ejemplos son las
  otras medidas que ya conocen: peso, largo y color. Sin `fam` («capaz» despista con «ser capaz»).
- `litro` lleva `pregunta` («¿Es un litro, más o menos?»): basta con saber que es un cartón de leche o
  cuatro vasos. El no-ejemplo «Mi hermano mide un litro» separa el litro del metro. Sin `fam`.
- `hueco` y `macizo` son contrarias y **comparten historia y niña** (Lola y su abuelo en el bosque:
  el tronco viejo y el tronco recién cortado): se presentan en días distintos y en ese orden (marca
  `sep` común `hueco-macizo`). Las dos imágenes, con Lola, su abuelo y el mismo bosque. Comparten los
  seis ejemplos, al revés, y se preguntan la una a la otra en `relaciona`. Sin `fam` (regla F10:
  «ahuecar» es la única).
- `hueco`: **segundo significado (`otro`)**, un sitio libre («hazme un hueco»), que ya salía en fichas
  de 2.º (`estrecho`). Puede decirse «es hueco» y «está hueco»: las dos valen.
- `despistado` (bloque `convivir`): se dice con «está» (un momento, no cómo es alguien). Frente a
  `confundido` (1.º): el despistado no se fija; el confundido se fija, pero se lía. Su contraria es
  `atento` (1.º, semana 29), que ya la tenía de contraria: se preguntan la una a la otra. `fam`:
  «despiste» y «despistarse»; las intrusas, «despertador» y «despedirse». Prepara el dicho «estar en
  las nubes» (pieza de la semana 28).
- **Punto 120:** «despistado» estaba en la familia de `pista` (1.º, semana 8). Sale de ella: es otra
  idea (quien no se fija, no una ayuda para adivinar). `pista` se queda con «despistar». Cambia en
  `docs/semana-08.md` y en `src/js/palabras/s08-pista.js`.
- **`familia`:** solo la lleva despistado. **Cuenta de 2.º: 60 de 132.**
- **Gestos cercanos a vigilar:** `hueco` (bola de aire con las manos) y `ovíparo` (semana 15, un nido
  con las manos); `macizo` (llamar con los nudillos) y `serie` (1.º, puño y palma en la mesa);
  `recipiente` (tapar un bote) y `escaso` (1.º, rascar el fondo de un bote); `capacidad` (llenar hasta
  el borde) y `lleno` (1.º). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** misma forma que la de la semana 10 (`-ero, -era`), con otra idea. «joyero» también es
  quien hace joyas, y «frutero» (semana 10) también es el recipiente de la fruta: si sale, se comenta.
  En `prueba`, un «no» lleva esas letras sin la pieza (pantera) y el otro lleva la pieza con la idea de
  la semana 10 (panadero), para que vean las dos ideas.
- **Imágenes:** sin texto ni números; en `litro`, un cartón de leche sin letras.
