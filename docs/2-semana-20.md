# 2.º · Semana 20 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s20-<id>.js` y la pieza
a `src/js/piezas/2s20-al.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`). Semana entera de Conocimiento
del Medio: las plantas y el campo.

## Las seis palabras

```js
PALABRA({
  id: 'tallo', palabra: 'tallo', silabas: ['ta', 'llo'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'El tallo es la parte de la planta que sujeta las hojas y las flores.',
  otro: null,
  pregunta: '¿Es un tallo?',
  escena: { img: 'tallo.webp', texto: 'Nuria riega la planta de su balcón. Ve que se dobla hacia un lado, porque la parte de abajo está muy fina. Su madre le pone un palito al lado y la ata con cuidado. Ahora el tallo está derecho.' },
  contextos: [
    'Corta la rosa por el tallo, con cuidado de no pincharte.',
    'El tallo del girasol es muy alto y fuerte.',
    'Por el tallo sube el agua desde la raíz hasta las hojas.'
  ],
  gesto: 'Pon el antebrazo de pie sobre la mesa y abre los dedos arriba, como una flor.',
  sentido: [
    { t: 'El tallo de la margarita sujeta su flor.', ok: true, por: 'Es lo que hace el tallo.' },
    { t: 'El tallo está bajo la tierra y chupa el agua.', ok: false, por: 'Esa es la raíz: el tallo sale fuera de la tierra.' },
    { t: 'Le pusimos un palito a la planta porque su tallo estaba torcido.', ok: true, por: 'El palito ayuda a que el tallo crezca derecho.' },
    { t: 'La manzana roja y dulce es el tallo del manzano.', ok: false, por: 'La manzana es el fruto; el tallo la sujeta.' }
  ],
  ejemplos: [
    { t: 'El palo verde de una flor del jardín', ok: true },
    { t: 'La parte que sube del suelo en una tomatera', ok: true },
    { t: 'El tronco de un árbol, que es un tallo muy duro', ok: true },
    { t: 'Una hoja', ok: false },
    { t: 'La raíz, bajo la tierra', ok: false },
    { t: 'Una flor', ok: false }
  ],
  acaba: ['El tallo de una planta sirve para…', 'Si el tallo de una flor se rompe, …'],
  habla: 'Buscad una planta en la clase o en el patio y señalad su tallo. ¿Es fino o grueso? ¿Blando o duro?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['tronco', 'raíz', 'hoja', 'rama'] }
});

PALABRA({
  id: 'fruto', palabra: 'fruto', silabas: ['fru', 'to'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'El fruto es la parte de la planta que nace de la flor y guarda dentro las semillas.',
  otro: null,
  pregunta: '¿Es un fruto?',
  escena: { img: 'fruto.webp', texto: 'En primavera, el limonero del patio de Hugo se llena de flores blancas. Pasan las semanas y las flores se caen. Donde estaban, crecen bolitas verdes que se van poniendo amarillas. Son los frutos del limonero: los limones.' },
  contextos: [
    'El tomate es un fruto, aunque no sea dulce.',
    'Las ardillas guardan frutos secos para el invierno.',
    'Si abres un melón, ves las semillas dentro del fruto.'
  ],
  gesto: 'Abre los dedos de una mano como una flor y ciérralos despacio hasta hacer una bola.',
  sentido: [
    { t: 'La naranja es el fruto del naranjo.', ok: true, por: 'Nace de su flor y tiene semillas.' },
    { t: 'La zanahoria es un fruto que cuelga de las ramas.', ok: false, por: 'La zanahoria es una raíz: crece bajo la tierra.' },
    { t: 'Dentro del pimiento, que es un fruto, hay muchas semillas.', ok: true, por: 'Los frutos guardan las semillas.' },
    { t: 'En el limonero, los frutos salen antes que las flores.', ok: false, por: 'El fruto nace de la flor: primero sale la flor.' }
  ],
  ejemplos: [
    { t: 'Una manzana', ok: true },
    { t: 'Un tomate', ok: true },
    { t: 'Una bellota', ok: true },
    { t: 'Una hoja de lechuga', ok: false },
    { t: 'Una zanahoria', ok: false },
    { t: 'Una rama de árbol', ok: false }
  ],
  acaba: ['Un fruto que me gusta comer es…', 'Sé que el tomate es un fruto porque…'],
  habla: 'Pensad en frutos que no son dulces, como el tomate. ¿Cuántos encontráis entre los dos?',
  rel: { parecida: [], contraria: [], familia: ['fruta', 'frutal', 'frutero'], mas: ['semilla', 'flor', 'cosecha'] },
  fam: {
    si: [
      { p: 'frutal', t: 'En el huerto del abuelo hay un árbol ___ que da peras.' },
      { p: 'frutero', t: 'El ___ del mercado nos vende las naranjas.', pieza: 'ero' }
    ],
    no: [
      { p: 'frotar', por: 'Frotar es pasar algo una y otra vez; no tiene que ver con las plantas.' },
      { p: 'frente', por: 'La frente es la parte de la cara encima de los ojos; no tiene que ver con las plantas.' }
    ]
  }
});

PALABRA({
  id: 'germinar', palabra: 'germinar', silabas: ['ger', 'mi', 'nar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'Germinar es lo que hace una semilla cuando se abre y le sale el primer brote.',
  otro: null,
  escena: { img: 'germinar.webp', texto: 'En clase, Paula pone unas lentejas sobre un algodón mojado, dentro de un vaso. Cada día les echa un poco de agua. Al cuarto día, de una lenteja sale una raicita blanca. ¡La lenteja ha germinado!' },
  contextos: [
    'Con la lluvia de primavera, las semillas del campo germinan.',
    'Pusimos garbanzos en un bote para verlos germinar.',
    'Si guardas las semillas secas en un sobre, no germinan.'
  ],
  gesto: 'Cierra una mano como una semilla y saca despacio un dedo por arriba, como un brote.',
  sentido: [
    { t: 'La semilla de judía germinó en el algodón mojado.', ok: true, por: 'Se abrió y le salió un brote.' },
    { t: 'La semilla germinó dentro del bote seco, sin nada de agua.', ok: false, por: 'Para germinar, la semilla necesita agua.' },
    { t: 'A los pocos días de sembrar, las semillas de trigo germinaron.', ok: true, por: 'Empezaron a brotar.' },
    { t: 'La flor del rosal germinó y se cayó.', ok: false, por: 'Las que germinan son las semillas, no las flores.' }
  ],
  ejemplos: [
    { t: 'Una lenteja que echa una raicita en el algodón', ok: true },
    { t: 'Una bellota que se abre y saca un brote', ok: true },
    { t: 'Unas semillas que asoman verdes en la maceta', ok: true },
    { t: 'Una semilla seca guardada en un sobre', ok: false },
    { t: 'Un árbol grande que da sombra', ok: false },
    { t: 'Una flor que se abre por la mañana', ok: false }
  ],
  acaba: ['Para que una semilla germine, necesita…', 'Cuando vea que mi semilla ha germinado, …'],
  habla: '¿Qué semillas podríamos poner a germinar en clase? ¿Qué les haría falta? Pensadlo entre los dos.',
  rel: { parecida: ['brotar'], contraria: [], familia: [], mas: ['semilla', 'nacer', 'crecer', 'brote'] }
});

PALABRA({
  id: 'arbusto', palabra: 'arbusto', silabas: ['ar', 'bus', 'to'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'Un arbusto es una planta más baja que un árbol, con muchas ramas que salen desde abajo.',
  otro: null,
  pregunta: '¿Es un arbusto?',
  escena: { img: 'arbusto.webp', texto: 'Jaime juega al escondite en el parque. Se agacha detrás de una planta bajita, llena de ramas desde el suelo. No tiene un tronco alto, como los árboles. Nadie lo ve detrás del arbusto.' },
  contextos: [
    'El jardinero recorta los arbustos para que queden redondos.',
    'En el monte hay muchos arbustos de romero y tomillo.',
    'Un pajarito ha hecho su nido dentro del arbusto.'
  ],
  gesto: 'Junta las muñecas sobre la mesa y abre los dedos hacia los lados, como ramas que salen desde el suelo.',
  sentido: [
    { t: 'El arbusto es más bajo que el árbol que tiene al lado.', ok: true, por: 'Los arbustos son más bajos que los árboles.' },
    { t: 'El arbusto era tan alto que llegaba al tercer piso.', ok: false, por: 'Eso sería un árbol: los arbustos son bajitos.' },
    { t: 'Me escondí detrás de un arbusto lleno de ramas.', ok: true, por: 'Sus ramas, desde abajo, te tapan.' },
    { t: 'El arbusto tiene un tronco gordo y solo tiene ramas muy arriba.', ok: false, por: 'Eso es un árbol: el arbusto tiene ramas desde abajo.' }
  ],
  ejemplos: [
    { t: 'Una mata de romero', ok: true },
    { t: 'Un rosal', ok: true },
    { t: 'El seto que rodea el parque', ok: true },
    { t: 'Un pino muy alto', ok: false },
    { t: 'La hierba del césped', ok: false },
    { t: 'Una margarita', ok: false }
  ],
  acaba: ['Un arbusto que conozco es…', 'Sé que es un arbusto y no un árbol porque…'],
  habla: 'Pensad en el parque o en el patio: ¿qué arbustos hay? ¿Para qué les sirven a los pájaros?',
  rel: { parecida: ['mata'], contraria: [], familia: [], mas: ['árbol', 'seto', 'rama', 'hierba'] }
});

PALABRA({
  id: 'olivo', palabra: 'olivo', silabas: ['o', 'li', 'vo'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'El olivo es un árbol de hojas pequeñas y plateadas que da aceitunas.',
  otro: null,
  pregunta: '¿Es un olivo?',
  escena: { img: 'olivo.webp', texto: 'Rocío pasea con su abuelo por el campo. Se para junto a un árbol de tronco retorcido y hojas plateadas. Entre las hojas cuelgan bolitas verdes y negras: son aceitunas. Ese árbol es un olivo.' },
  contextos: [
    'En Andalucía hay muchísimos olivos.',
    'El olivo de la plaza tiene más de cien años.',
    'Con las aceitunas del olivo se hace el aceite.'
  ],
  gesto: 'Retuerce los dos antebrazos uno alrededor del otro, despacio, como un tronco viejo y torcido.',
  sentido: [
    { t: 'Del olivo cogemos aceitunas.', ok: true, por: 'Es el árbol que da aceitunas.' },
    { t: 'Del olivo cogemos naranjas.', ok: false, por: 'Las naranjas son del naranjo.' },
    { t: 'El olivo no pierde sus hojas en invierno.', ok: true, por: 'Sus hojas aguantan todo el año.' },
    { t: 'El olivo da unas flores rojas enormes.', ok: false, por: 'Sus flores son blancas y muy pequeñas.' }
  ],
  ejemplos: [
    { t: 'El árbol que da aceitunas', ok: true },
    { t: 'Un árbol de hojas plateadas y tronco retorcido', ok: true },
    { t: 'El árbol de donde sale el aceite', ok: true },
    { t: 'El árbol que da naranjas', ok: false },
    { t: 'Un pino', ok: false },
    { t: 'Una tomatera', ok: false }
  ],
  acaba: ['Con las aceitunas del olivo se hace…', 'Sé que un árbol es un olivo porque…'],
  habla: '¿Habéis visto olivos? ¿Dónde? Contad a vuestro compañero cómo eran.',
  rel: { parecida: [], contraria: [], familia: ['olivar', 'oliva'], mas: ['aceituna', 'aceite', 'árbol'] },
  fam: {
    si: [
      { p: 'olivar', t: 'Desde el tren vimos un campo enorme lleno de olivos: un ___.', pieza: 'al' },
      { p: 'oliva', t: 'Para la ensalada usamos aceite de ___.' }
    ],
    no: [
      { p: 'olvidar', por: 'Olvidar es no acordarse de algo; no tiene que ver con los árboles.' },
      { p: 'olla', por: 'Una olla es para cocinar; no tiene que ver con los árboles.' }
    ]
  }
});

PALABRA({
  id: 'cosecha', palabra: 'cosecha', silabas: ['co', 'se', 'cha'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 20, bloque: 'medio',
  def: 'La cosecha es recoger del campo los frutos cuando ya están maduros.',
  otro: 'También es cosecha todo lo que se ha recogido: «Este año hay buena cosecha».',
  pregunta: '¿Es la cosecha?',
  escena: { img: 'cosecha.webp', texto: 'En invierno, Rocío vuelve al campo con su abuelo. Ponen unas mantas grandes bajo el olivo y el abuelo mueve las ramas. Las aceitunas caen sobre las mantas y Rocío las mete en cajas. Es la cosecha de la aceituna.' },
  contextos: [
    'En septiembre es la cosecha de la uva.',
    'Este año ha llovido poco y la cosecha ha sido pequeña.',
    'En el huerto del cole hicimos la cosecha de las lechugas.'
  ],
  gesto: 'Haz como que coges frutos de una rama y los echas en un cesto a tu lado, uno tras otro.',
  sentido: [
    { t: 'En la cosecha recogemos los tomates maduros.', ok: true, por: 'Se recoge lo que ha dado el campo.' },
    { t: 'En la cosecha enterramos las semillas.', ok: false, por: 'Eso es sembrar: la cosecha es al final, cuando se recoge.' },
    { t: 'Hubo tanta lluvia buena que la cosecha fue enorme.', ok: true, por: 'Se recogió muchísimo.' },
    { t: 'Hicimos la cosecha de las manzanas cuando aún eran flores.', ok: false, por: 'Se recoge cuando el fruto está maduro.' }
  ],
  ejemplos: [
    { t: 'Recoger las aceitunas en invierno', ok: true },
    { t: 'Coger los tomates maduros del huerto', ok: true },
    { t: 'Recoger el trigo dorado en verano', ok: true },
    { t: 'Enterrar semillas en la tierra', ok: false },
    { t: 'Regar el huerto', ok: false },
    { t: 'Comprar fruta en la tienda', ok: false }
  ],
  acaba: ['En la cosecha de la aceituna, la gente…', 'Si no llueve nada, la cosecha…'],
  habla: 'Imaginad que tenéis un huerto en el cole. ¿Qué plantaríais? ¿Cuándo sería la cosecha?',
  rel: { parecida: ['recogida'], contraria: ['siembra'], familia: ['cosechar'], mas: ['recolectar', 'maduro', 'sembrar'] }
});
```

## La pieza de la semana: `-al`, `-ar`

Sale cuando `olivo` ya está presentada (regla P2): un campo de olivos es un olivar. Todos los
ejemplos se desmontan en «planta que ya sé + pieza».

```js
PIEZA({
  id: 'al', curso: 2, semana: 20, tipo: 'sufijo', forma: '-al, -ar',
  idea: 'Con -al o -ar decimos que en un sitio hay muchas plantas iguales: olivo, olivar.',
  ancla: ['olivo'],
  ejemplos: [
    { a: 'olivo', b: 'olivar', t: 'Un campo lleno de olivos es un olivar.' },
    { a: 'naranjo', b: 'naranjal', t: 'Donde hay muchos naranjos juntos, hay un naranjal.' },
    { a: 'trigo', b: 'trigal', t: 'En verano, el trigal se pone dorado.' },
    { a: 'pino', b: 'pinar', t: 'Paseamos por un pinar lleno de piñas.' },
    { a: 'maíz', b: 'maizal', t: 'En el maizal, las plantas de maíz son más altas que yo.' },
    { a: 'arroz', b: 'arrozal', t: 'Un arrozal es un campo de arroz lleno de agua.' }
  ],
  prueba: [
    { t: '«Manzanar» es un sitio con muchos manzanos.', ok: true, por: 'Manzano y -ar: muchos manzanos.' },
    { t: '«Pulgar» es un sitio con muchas pulgas.', ok: false, por: 'Suena así, pero el pulgar es el dedo gordo de la mano.' },
    { t: '«Palmeral» es un sitio con muchas palmeras.', ok: true, por: 'Palmera y -al: muchas palmeras.' },
    { t: '«Lunar» es un sitio con muchas lunas.', ok: false, por: 'Acaba en -ar, pero un lunar es una manchita en la piel.' }
  ],
  habla: 'Inventad sitios con muchas plantas: si hay muchos girasoles, ¿cómo lo llamaríais? ¿Y con muchas fresas?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** tallo, fruto, germinar, arbusto, olivo, cosecha.
- Semana entera del bloque `medio`, como la 20 de 1.º (semilla, raíz, nacer…), que aquí sigue: el
  ciclo de la planta (germinar, tallo, fruto) y el campo (arbusto, olivo, cosecha).
- `tallo`: el no-ejemplo importante es «La raíz, bajo la tierra» (`raíz`, 1.º). El tronco cuenta
  como tallo (es un tallo duro), y así lo dice el ejemplo, para que el docente lo comente. «tallo» ya
  estaba en `rel.mas` de `raíz` (1.º): no cambia nada (punto 119). Sin `fam`.
- `fruto` frente a `fruta`: el fruto es la parte de la planta que guarda las semillas, sea dulce o no
  (tomate, pimiento, bellota); la zanahoria es raíz. `fam`: «frutal» y «frutero» (pieza `ero`, semana
  10); las intrusas, «frotar» y «frente».
- `germinar` sigue a `semilla` y `nacer` (1.º, semana 20). La escena es el experimento de las lentejas,
  que se puede hacer en clase. Sin `fam`.
- `arbusto` frente a `árbol`: el arbusto es bajo y tiene ramas **desde abajo**; los «no» son un árbol
  alto, la hierba y una flor. Sin `fam`.
- `olivo` y `cosecha` **comparten historia y niña** (Rocío y su abuelo en el campo: el olivo y la
  recogida de la aceituna). No son contrarias, pero van en ese orden y en días distintos (marca `sep`
  común `olivo-cosecha`). Las dos imágenes, con Rocío, su abuelo y el mismo olivo.
- `olivo` es la ancla de la pieza `-al, -ar`. `fam`: «olivar» (pieza `al`) y «oliva»; las intrusas,
  «olvidar» (semana 13) y «olla». La escena no dice «olivar», para que lo descubran con la pieza.
- `cosecha`: **segundo significado (`otro`)**, lo que se recoge («buena cosecha»). Su contraria es
  «siembra». Su `pregunta` es «¿Es la cosecha?» y sus ejemplos son tareas del campo. Sin `fam`
  (regla F10: «cosechar» es la única).
- **`familia`:** la llevan fruto y olivo. **Cuenta de 2.º: 58 de 120.**
- **Gestos cercanos a vigilar:** `germinar` (un dedo que sale del puño) y `semilla` (1.º, meter algo
  en la tierra); `tallo` (antebrazo de pie) y `vertical` (semana 17, mano de pie); `arbusto` (dedos que
  salen desde la mesa) y `medio ambiente` (1.º, dedos que crecen como un bosque); `fruto` (cerrar los
  dedos en bola) y `brillante` (1.º, abrir y cerrar los dedos); `cosecha` (coger frutos de una rama) y
  `decorar` (1.º, colgar adornos). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** en `prueba`, los «no» acaban en -ar sin ser un sitio de plantas (pulgar, lunar), como
  pide la norma. «Manzanar» y «palmeral» son los «sí» porque se desmontan igual que los ejemplos.
- **Imágenes:** sin texto; plantas reconocibles (un limonero con flores y limones, olivos de Andalucía).
