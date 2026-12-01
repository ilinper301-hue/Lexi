# 2.º · Semana 8 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s08-<id>.js` y la pieza
a `src/js/piezas/2s08-in.js`.

**Pendiente de la revisión de Iván.**

## Las seis palabras

```js
PALABRA({
  id: 'causa', palabra: 'causa', silabas: ['cau', 'sa'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 8, bloque: 'pensar',
  def: 'La causa es lo que hace que algo pase: el porqué de las cosas.',
  otro: null,
  pregunta: '¿Lo primero causa lo segundo?',
  escena: { img: 'causa.webp', texto: 'Bruno entra en clase y ve el suelo lleno de agua. «¿Qué ha pasado aquí?», pregunta. Mira alrededor y ve la ventana abierta: anoche llovió mucho. La ventana abierta es la causa del charco.' },
  contextos: [
    'El viento tan fuerte fue la causa de que se cayera el árbol.',
    'La causa de mi dolor de barriga fue comer tantas chucherías.',
    'Buscamos la causa de que se secara la planta de la clase: nadie la regó.'
  ],
  gesto: 'Da un golpe suave con el puño sobre la palma de la otra mano: «esto es lo que lo provocó».',
  sentido: [
    { t: 'La causa del apagón fue un rayo que cayó en un cable.', ok: true, por: 'El rayo hizo que se fuera la luz.' },
    { t: 'La causa de la lluvia es que abrí el paraguas.', ok: false, por: 'Está al revés: abrimos el paraguas porque llueve.' },
    { t: 'El frío fue la causa de que el agua del cubo se helara.', ok: true, por: 'El frío hizo que el agua se convirtiera en hielo.' },
    { t: 'La causa de que me mojara fue que hacía un sol radiante.', ok: false, por: 'El sol no moja: no hace que te mojes.' }
  ],
  ejemplos: [
    { t: 'Pisar un charco → los calcetines mojados', ok: true },
    { t: 'Tener frío → ponerse la bufanda', ok: true },
    { t: 'Regar la planta → que crezca bonita', ok: true },
    { t: 'Ponerse la bufanda → que haga frío', ok: false },
    { t: 'Abrir el paraguas → que llueva', ok: false },
    { t: 'Llevar zapatos rojos → sacar buena nota', ok: false }
  ],
  acaba: ['La causa de que llegara tarde al cole fue…', 'Las hojas del árbol se movían; la causa era…'],
  habla: 'Busca por la clase algo que esté roto, sucio o fuera de su sitio. Piensa con tu compañero cuál pudo ser la causa.',
  rel: { parecida: ['motivo'], contraria: ['consecuencia'], familia: ['causar'], mas: ['razón', 'el porqué', 'porque'] }
});

PALABRA({
  id: 'consecuencia', palabra: 'consecuencia', silabas: ['con', 'se', 'cuen', 'cia'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 8, bloque: 'pensar',
  def: 'La consecuencia es lo que pasa después, a causa de otra cosa.',
  otro: null,
  pregunta: '¿Lo segundo es la consecuencia?',
  escena: { img: 'consecuencia.webp', texto: 'Anoche la ventana de la clase se quedó abierta y llovió mucho. Por la mañana, Bruno encuentra el suelo encharcado y los cuadernos de la estantería empapados. «Ya sé por qué ha sido», dice mirando la ventana. El suelo y los cuadernos mojados son la consecuencia.' },
  contextos: [
    'No repasé las tablas y la consecuencia fue que me equivoqué en tres.',
    'Una consecuencia de la lluvia es que salen los caracoles.',
    'Saltarse una norma del juego tiene una consecuencia: te quedas un turno sin jugar.'
  ],
  gesto: 'Abre de golpe los dedos de una mano, como algo que salta, y mira lo que ha salido: «y pasó esto».',
  sentido: [
    { t: 'Me dejé la bici bajo la lluvia y, como consecuencia, se oxidó la cadena.', ok: true, por: 'La cadena se oxidó por culpa de la lluvia.' },
    { t: 'La consecuencia de comer mucho fue que tenía muchísima hambre.', ok: false, por: 'Después de comer mucho no se tiene hambre: se está lleno.' },
    { t: 'Como consecuencia de la nevada, cerraron la carretera.', ok: true, por: 'Cerraron la carretera por la nieve.' },
    { t: 'La consecuencia de regar la planta fue que se secó.', ok: false, por: 'Regar una planta hace que esté bien, no que se seque.' }
  ],
  ejemplos: [
    { t: 'Dejar el helado al sol → se derrite', ok: true },
    { t: 'Correr un buen rato → tener calor', ok: true },
    { t: 'Acostarse muy tarde → tener sueño por la mañana', ok: true },
    { t: 'Ponerse el pijama → que se haga de noche', ok: false },
    { t: 'Sudar → correr un buen rato', ok: false },
    { t: 'Comerse un bocadillo → que llueva', ok: false }
  ],
  acaba: ['Si no riego las plantas, la consecuencia será…', 'Me puse a jugar sin recoger, y la consecuencia fue…'],
  habla: 'Piensa con tu compañero: ¿qué consecuencias tendría que mañana no sonara ningún despertador?',
  rel: { parecida: ['lo que pasa después'], contraria: ['causa'], familia: [], mas: ['resultado', 'efecto', 'por eso'] }
});

PALABRA({
  id: 'ejemplo', palabra: 'ejemplo', silabas: ['e', 'jem', 'plo'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 8, bloque: 'pensar',
  def: 'Un ejemplo es una cosa que enseñamos para que se entienda mejor lo que decimos.',
  otro: 'También das ejemplo cuando haces algo bien y los demás aprenden de ti.',
  pregunta: '¿Es un buen ejemplo?',
  escena: { img: 'ejemplo.webp', texto: 'La maestra explica que los mamíferos, de pequeños, toman leche de su madre. Óscar no lo entiende del todo. «Mira», le dice la maestra, «los cachorros de perro maman de su madre». Ahora Óscar lo entiende: el perro es un ejemplo de mamífero.' },
  contextos: [
    'Antes de la ficha, la maestra hace un ejemplo en la pizarra.',
    'Le pedí a mi padre un ejemplo de animal que sale de noche y me dijo: «el búho».',
    'La encina es un ejemplo de árbol que no pierde las hojas en invierno.'
  ],
  gesto: 'Pon el dedo índice sobre la palma de la otra mano, como quien enseña una cosa concreta: «mira, como esta».',
  sentido: [
    { t: 'Un ejemplo de animal que vive en el agua es la ballena.', ok: true, por: 'La ballena vive en el agua.' },
    { t: 'Un ejemplo de fruta es la zanahoria.', ok: false, por: 'La zanahoria es una hortaliza, no una fruta.' },
    { t: 'Para explicar qué es «redondo», puso de ejemplo una pelota.', ok: true, por: 'La pelota ayuda a entender qué es redondo.' },
    { t: 'Un ejemplo de color es el martes.', ok: false, por: 'El martes es un día de la semana, no un color.' }
  ],
  ejemplos: [
    { t: 'De animal con plumas: la gallina', ok: true },
    { t: 'De medio de transporte: el autobús', ok: true },
    { t: 'De estación del año: el otoño', ok: true },
    { t: 'De animal con plumas: el gato', ok: false },
    { t: 'De fruta: el pan', ok: false },
    { t: 'De medio de transporte: la mesa', ok: false }
  ],
  acaba: ['Un ejemplo de cosa que flota en el agua es…', 'Para que mi compañero entienda qué es «frágil», le pongo el ejemplo de…'],
  habla: 'Di a tu compañero una palabra, como «juguete» o «deporte». Él te da un ejemplo. Después, al revés.',
  rel: { parecida: [], contraria: [], familia: ['ejemplar'], mas: ['muestra', 'modelo', 'por ejemplo'] }
});

PALABRA({
  id: 'visible', palabra: 'visible', silabas: ['vi', 'si', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 8, bloque: 'como-son',
  def: 'Algo es visible cuando se puede ver con los ojos.',
  otro: null,
  pregunta: '¿Es visible?',
  escena: { img: 'visible.webp', texto: 'Nerea dibuja con rotulador negro un sol enorme en una hoja blanca. Lo pega en la ventana de su cuarto. Desde la calle, su abuelo lo ve enseguida y la saluda. El sol de Nerea es bien visible.' },
  contextos: [
    'Con el chaleco amarillo, el ciclista es visible de noche.',
    'Algunas mañanas, la luna todavía es visible en el cielo.',
    'Escribe la fecha en un sitio visible de la pizarra.'
  ],
  gesto: 'Señálate un ojo con un dedo y después apunta con él hacia delante: «ahí está, lo veo».',
  sentido: [
    { t: 'Desde la ventana del cole es visible la torre de la iglesia.', ok: true, por: 'Se puede ver desde allí.' },
    { t: 'La hormiga que estaba debajo de la piedra era muy visible.', ok: false, por: 'Debajo de la piedra no se puede ver.' },
    { t: 'Pinté el cartel con letras grandes para que fuera bien visible.', ok: true, por: 'Así se ve bien desde lejos.' },
    { t: 'El tesoro estaba muy visible: enterrado bajo la arena.', ok: false, por: 'Si está enterrado, no se ve.' }
  ],
  ejemplos: [
    { t: 'Un árbol del patio', ok: true },
    { t: 'La luna llena en una noche sin nubes', ok: true },
    { t: 'Tu propia mano delante de los ojos', ok: true },
    { t: 'El aire que respiramos', ok: false },
    { t: 'El olor del pan recién hecho', ok: false },
    { t: 'Un mensaje escrito con zumo de limón', ok: false }
  ],
  acaba: ['Para que los coches me vean de noche, me pongo algo visible, como…', 'Desde mi ventana es visible…'],
  habla: 'Mira a tu alrededor. Dile a tu compañero tres cosas visibles desde tu sitio y una que no lo sea.',
  rel: { parecida: ['que se ve'], contraria: [], familia: ['ver', 'vista', 'invisible'], mas: ['a la vista', 'oculto'] },
  fam: {
    si: [
      { p: 'ver', t: 'Con las gafas puedo ___ la pizarra muy bien.' },
      { p: 'vista', t: 'Desde lo alto de la montaña hay una ___ preciosa.' },
      { p: 'invisible', t: 'El aire es ___: no lo podemos ver.', pieza: 'in' }
    ],
    no: [
      { p: 'violín', por: 'Un violín es un instrumento de música; no tiene que ver con poder ver algo.' },
      { p: 'vinagre', por: 'El vinagre se echa a la ensalada; no tiene que ver con poder ver algo.' }
    ]
  }
});

PALABRA({
  id: 'invisible', palabra: 'invisible', silabas: ['in', 'vi', 'si', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 8, bloque: 'como-son',
  def: 'Algo es invisible cuando no se puede ver, aunque esté ahí.',
  otro: null,
  pregunta: '¿Es invisible?',
  escena: { img: 'invisible.webp', texto: 'Nerea escribe un mensaje secreto con zumo de limón en una hoja. Cuando se seca, la hoja parece vacía. Su amigo la mira por los dos lados y no ve nada. El mensaje es invisible.' },
  contextos: [
    'El aire es invisible, pero lo notamos cuando sopla el viento.',
    'Algunos bichitos son tan pequeños que son invisibles sin lupa.',
    'En el cuento, el mago se pone una capa y se vuelve invisible.'
  ],
  gesto: 'Sujeta entre dos dedos algo que no está y enséñaselo a todos, con cara de misterio.',
  sentido: [
    { t: 'El olor de la tarta es invisible, pero llega hasta mi cuarto.', ok: true, por: 'El olor no se ve, pero está ahí.' },
    { t: 'Mi perro es invisible: es grande y de color marrón.', ok: false, por: 'Si sabes cómo es de grande y de qué color, es que lo ves.' },
    { t: 'Con la luz apagada, el ratón parecía invisible.', ok: true, por: 'A oscuras no se podía ver, aunque estaba allí.' },
    { t: 'Pinté la casa de rojo para que fuera invisible.', ok: false, por: 'Pintar algo de un color no hace que deje de verse.' }
  ],
  ejemplos: [
    { t: 'El aire que respiramos', ok: true },
    { t: 'El olor del pan recién hecho', ok: true },
    { t: 'Un mensaje escrito con zumo de limón', ok: true },
    { t: 'Un árbol del patio', ok: false },
    { t: 'La luna llena en una noche sin nubes', ok: false },
    { t: 'Tu propia mano delante de los ojos', ok: false }
  ],
  acaba: ['El aire es invisible, pero sé que está ahí porque…', 'Si yo fuera invisible un día, …'],
  habla: 'Piensa con tu compañero cosas que existen aunque sean invisibles, como el aire. ¿Cuántas encontráis?',
  rel: { parecida: ['que no se ve'], contraria: [], familia: ['visible', 'ver'], mas: ['escondido', 'transparente'] },
  fam: {
    si: [
      { p: 'visible', t: 'Me pongo el chaleco amarillo para ser ___ en la carretera.' },
      { p: 'ver', t: 'Desde aquí no puedo ___ nada: hay mucha niebla.' }
    ],
    no: [
      { p: 'invierno', por: 'El invierno es la estación del frío; no tiene que ver con no poder ver algo.' },
      { p: 'invitar', por: 'Invitar es pedir a alguien que venga; no tiene que ver con no poder ver algo.' }
    ]
  }
});

PALABRA({
  id: 'sincero', palabra: 'sincero', silabas: ['sin', 'ce', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 8, bloque: 'convivir',
  def: 'Una persona es sincera cuando dice lo que de verdad piensa o lo que de verdad pasó.',
  otro: null,
  escena: { img: 'sincero.webp', texto: 'Jugando al balón en el pasillo, Yago rompe la maceta de la entrada. Nadie lo ha visto. Cuando su madre pregunta quién ha sido, Yago respira hondo y dice: «He sido yo». Yago ha sido sincero.' },
  contextos: [
    'Mi abuela es muy sincera: si algo no le gusta, lo dice con cariño.',
    'Le dije a mi amiga, con cariño y siendo sincero, que al dibujo le faltaba color.',
    'En el partido, la jugadora fue sincera y avisó de que la pelota había salido.'
  ],
  gesto: 'Mira de frente y levanta la mano abierta a la altura del hombro, como quien promete: «es la verdad».',
  sentido: [
    { t: 'Fui sincera y le dije a la maestra que no había hecho los deberes.', ok: true, por: 'Dijo la verdad, aunque no fuera fácil.' },
    { t: 'Soy muy sincero: dije que había ordenado mi cuarto, pero era mentira.', ok: false, por: 'Decir una mentira es lo contrario de ser sincero.' },
    { t: 'Mi amigo, sincero, me dijo que el chiste no le había hecho gracia.', ok: true, por: 'Dijo lo que de verdad pensaba.' },
    { t: 'Para ser sincero, me callé quién había roto el cristal y culpé a mi hermano.', ok: false, por: 'Culpar a otro es mentir: no es ser sincero.' }
  ],
  ejemplos: [
    { t: 'Decir «he sido yo» cuando has roto algo', ok: true },
    { t: 'Contar que no has entendido la explicación', ok: true },
    { t: 'Reconocer que el otro equipo ha jugado mejor', ok: true },
    { t: 'Decir que has recogido tu cuarto cuando no es verdad', ok: false },
    { t: 'Echarle la culpa a tu hermano de lo que hiciste tú', ok: false },
    { t: 'Decir que has hecho tú solo un trabajo que te hicieron', ok: false }
  ],
  acaba: ['Una vez fui sincero y dije que…', 'Cuando alguien es sincero conmigo, yo me siento…'],
  habla: '¿Es fácil ser sincero cuando has hecho algo mal? Cuéntale a tu compañero qué piensas y por qué.',
  rel: { parecida: ['que dice la verdad'], contraria: ['mentiroso'], familia: ['sinceridad', 'sinceramente'], mas: ['honesto', 'franco'] },
  fam: {
    si: [
      { p: 'sinceridad', t: 'Me gusta la ___ de mi amiga: siempre me dice la verdad.' },
      { p: 'sinceramente', t: '___, no me ha gustado nada la película.' }
    ],
    no: [
      { p: 'cinturón', por: 'Un cinturón sujeta el pantalón; no tiene que ver con decir la verdad.' },
      { p: 'cine', por: 'El cine es donde vemos películas; no tiene que ver con decir la verdad.' }
    ]
  }
});
```

## La pieza de la semana: `in-, im-`

Sale cuando `invisible` ya está presentada (regla P2). Los ejemplos de la lista aprobada (invisible,
imposible, incompleto, innecesario) más dos que también se desmontan en «pieza + palabra que ya sé»:
incómodo (`cómodo`, 1.º, semana 26) e inútil (`útil`, 1.º, semana 18).

```js
PIEZA({
  id: 'in', curso: 2, semana: 8, tipo: 'prefijo', forma: 'in-, im-',
  idea: 'Con in- o im- delante, decimos lo contrario: invisible es lo que no es visible.',
  ancla: ['invisible'],
  ejemplos: [
    { a: 'visible', b: 'invisible', t: 'La luna es visible; el aire, en cambio, es invisible.' },
    { a: 'posible', b: 'imposible', t: 'Saltar un charco es posible; saltar un río, imposible.' },
    { a: 'completo', b: 'incompleto', t: 'Al puzle le falta una pieza: está incompleto.' },
    { a: 'necesario', b: 'innecesario', t: 'Con este sol, llevar paraguas es innecesario.' },
    { a: 'cómodo', b: 'incómodo', t: 'El sofá es cómodo; esa silla tan dura es incómoda.' },
    { a: 'útil', b: 'inútil', t: 'Un paraguas roto es inútil: no sirve para nada.' }
  ],
  prueba: [
    { t: '«Impaciente» es el que no es paciente.', ok: true, por: 'Im- y paciente: no tiene paciencia.' },
    { t: '«Invierno» lleva la pieza in-.', ok: false, por: 'Empieza igual, pero no es «in + vierno»: «vierno» no existe.' },
    { t: '«Incorrecto» es lo que no está correcto.', ok: true, por: 'In- y correcto: no está bien.' },
    { t: '«Insecto» es lo contrario de «secto».', ok: false, por: 'Empieza por in-, pero «secto» no existe: un insecto es un bicho, como la hormiga.' }
  ],
  habla: 'Di a tu compañero una cosa incómoda, una inútil y una imposible. ¿Estáis de acuerdo?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** causa, consecuencia, ejemplo, visible, invisible, sincero.
- `causa` y `consecuencia` son contrarias y **comparten historia y niño** (Bruno y la ventana
  abierta): se presentan en días distintos y en ese orden (marca `sep` común `causa-consecuencia`).
  Las dos imágenes deben mostrar al mismo niño y la misma clase. Aquí sí se preguntan la una a la otra
  en `relaciona`: no son de la misma familia.
- `por eso` (semana 5) las prepara: «Llovió; por eso hay charco» = causa → consecuencia. «porque» va
  al revés (consecuencia → causa); está en `rel.mas` de `causa` y no se pregunta.
- **Ejemplos de `causa` y `consecuencia`:** son parejas con una flecha («Pisar un charco → los
  calcetines mojados»). Las preguntas (campo `pregunta`) son «¿Lo primero causa lo segundo?» y «¿Lo
  segundo es la consecuencia?». Los «no» son parejas **al revés** o que **no tienen nada que ver**.
  Si la flecha no se ve bien con la fuente Fredoka, cambiarla por « y luego ».
- `causa` y `consecuencia` no llevan `fam` (regla F10): «causar» es la única de su familia que
  conoce un niño de 7 años, y «consecuencia» no tiene ninguna. Les quedan `acaba`, `habla` y
  `relaciona`.
- `ejemplo` se llama igual que la tarea `ejemplo` (`docs/segundo.md`, apartado 6). No chocan, pero
  ojo al programar: su pregunta en esa tarea es «¿Es un buen ejemplo?», y cada texto es «De
  categoría: cosa». Tiene `otro`: dar ejemplo. No lleva `fam` ni pregunta de `relaciona` (como
  `imaginar` de 1.º): «muestra» y «modelo» son difíciles y van en `rel.mas`.
- En la escena de `ejemplo` la palabra solo sale al final, a propósito: la maestra pone el ejemplo
  sin decir «ejemplo», y la última frase le pone nombre.
- `visible` e `invisible` son contrarias y **comparten protagonista** (Nerea): se presentan en días
  distintos y en ese orden (marca `sep` común `visible-invisible`). Las dos imágenes deben mostrar a
  la misma niña. Comparten los seis ejemplos, al revés. Preguntas: «¿Es visible?» y «¿Es invisible?».
  No se preguntan la una a la otra en `relaciona` (misma familia).
- `invisible` no es `transparente` (semana 4): el cristal es transparente, pero se ve. Tampoco es
  `escondido`: lo que está en una caja cerrada no se ve, pero no es invisible. Por eso los
  no-ejemplos de `visible` son cosas que no se ven nunca (el aire, el olor, la tinta de limón) y no
  cosas tapadas.
- `sincero` es de «Para convivir». El tono es el de `responsable` (semana 7): ser sincero cuesta
  cuando has hecho algo mal. Los contextos dejan claro que se puede ser sincero **con cariño**.
  «sinceramente» lleva su hueco al principio de la frase, con mayúscula.
- **`familia`:** la llevan visible, invisible y sincero. No la llevan causa, consecuencia ni ejemplo
  (regla F10). **Cuenta de 2.º: 32 de 48** (el cálculo del punto 43 era de unas 38 de 60).
- **La pieza y sus palabras:** `invisible` es la palabra ancla. `imposible` es de la semana 7: la
  pieza la recupera. `incompleto`, `innecesario`, `incómodo` e `inútil` son de familia de palabras de
  1.º (`completar`, `necesario`, `cómodo`, `útil`; regla P5). En `prueba`, los dos «no» empiezan por
  in- sin llevar la pieza («invierno», «insecto»).
- **Por qué unas veces «in-» y otras «im-»:** delante de «p» y de «b» se escribe «im-» (imposible,
  impaciente). No sale en pantalla: si un niño lo pregunta, el docente lo explica.
- **Gestos cercanos a vigilar:** `visible` (señalar el ojo y apuntar) y `señalar` (1.º, semana 2);
  `sincero` (mano levantada, como quien promete) y `responsable` (semana 7: mano levantada bien
  alta); `causa` (puño contra la palma) y `por eso` (semana 5: empujar una ficha). No ponerlos juntos
  en «¿Qué palabra es?».
