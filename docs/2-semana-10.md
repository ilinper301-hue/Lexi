# 2.º · Semana 10 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s10-<id>.js` y la pieza
a `src/js/piezas/2s10-ero.js`.

**Pendiente de la revisión de Iván.**

## Las seis palabras

```js
PALABRA({
  id: 'habitat', palabra: 'hábitat', silabas: ['há', 'bi', 'tat'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'El hábitat es el lugar donde vive un animal o una planta y encuentra lo que necesita.',
  otro: null,
  pregunta: '¿Es su hábitat?',
  escena: { img: 'habitat.webp', texto: 'En la excursión, Pablo se agacha junto a una charca. Hay agua, mosquitos para comer y plantas para esconderse. Allí vive una rana verde. La charca es el hábitat de la rana.' },
  contextos: [
    'En clase hicimos un mural con el hábitat de los osos polares.',
    'Si se corta un bosque, muchos animales se quedan sin hábitat.',
    'El terrario de mi tortuga imita su hábitat: tiene agua, piedras y sol.'
  ],
  gesto: 'Abre los brazos despacio a tu alrededor, como enseñando tu casa: «aquí lo tengo todo».',
  sentido: [
    { t: 'El hábitat de la ballena es el mar.', ok: true, por: 'En el mar vive y encuentra su comida.' },
    { t: 'El hábitat del oso polar es una playa calurosa.', ok: false, por: 'El oso polar vive donde hay hielo y frío.' },
    { t: 'Los cactus tienen su hábitat en el desierto.', ok: true, por: 'Allí viven y crecen los cactus.' },
    { t: 'El hábitat de mi lápiz es el estuche.', ok: false, por: 'Un lápiz no es un ser vivo: no tiene hábitat.' }
  ],
  ejemplos: [
    { t: 'La rana: la charca', ok: true },
    { t: 'El oso polar: el hielo', ok: true },
    { t: 'El camello: el desierto', ok: true },
    { t: 'El pingüino: el desierto', ok: false },
    { t: 'La ballena: el bosque', ok: false },
    { t: 'La ardilla: el fondo del mar', ok: false }
  ],
  acaba: ['El hábitat del pez es… porque allí…', 'Si un animal pierde su hábitat, …'],
  habla: 'Elige un animal y cuéntale a tu compañero cómo es su hábitat: qué hay, qué come y dónde se esconde.',
  rel: { parecida: ['sitio donde vive'], contraria: [], familia: ['habitantes', 'habitación'], mas: ['refugio', 'medio'] },
  fam: {
    si: [
      { p: 'habitantes', t: 'Mi pueblo es pequeño: tiene pocos ___.' },
      { p: 'habitación', t: 'Por la noche duermo en mi ___.' }
    ],
    no: [
      { p: 'haba', por: 'Un haba es una semilla verde que se come; no tiene que ver con el sitio donde se vive.' },
      { p: 'hablar', por: 'Hablar es decir palabras; no tiene que ver con el sitio donde se vive.' }
    ]
  }
});

PALABRA({
  id: 'herramienta', palabra: 'herramienta', silabas: ['he', 'rra', 'mien', 'ta'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'Una herramienta es un objeto que usamos con las manos para hacer un trabajo más fácil.',
  otro: null,
  pregunta: '¿Es una herramienta?',
  escena: { img: 'herramienta.webp', texto: 'A la silla de Inés se le ha soltado una pata. Su madre abre una caja y saca un destornillador. Aprieta el tornillo y la silla queda firme. El destornillador es una herramienta.' },
  contextos: [
    'El jardinero guarda sus herramientas en la caseta: la pala, el rastrillo y las tijeras de podar.',
    'Mi abuelo arregla la bici con las herramientas de su caja.',
    'En clase, las tijeras y la regla son herramientas para hacer los trabajos.'
  ],
  gesto: 'Haz como que sierras una tabla, moviendo el brazo adelante y atrás.',
  sentido: [
    { t: 'Para colgar el cuadro necesito una herramienta: el martillo.', ok: true, por: 'El martillo ayuda a hacer ese trabajo.' },
    { t: 'El clavo es la herramienta con la que golpeo el martillo.', ok: false, por: 'Es al revés: el martillo es la herramienta y el clavo es lo que se clava.' },
    { t: 'La pala es la herramienta para cavar en el huerto.', ok: true, por: 'Con la pala se cava mejor que con las manos.' },
    { t: 'El bocadillo es mi herramienta favorita.', ok: false, por: 'Un bocadillo se come: no sirve para hacer un trabajo.' }
  ],
  ejemplos: [
    { t: 'El martillo', ok: true },
    { t: 'Las tijeras', ok: true },
    { t: 'El destornillador', ok: true },
    { t: 'Un clavo', ok: false },
    { t: 'Una lavadora', ok: false },
    { t: 'Una tabla de madera', ok: false }
  ],
  acaba: ['Para arreglar una bici hace falta una herramienta como…', 'Una herramienta que usamos en clase es… y sirve para…'],
  habla: 'Piensa en una herramienta. Haz cómo se usa, sin hablar, y que tu compañero adivine cuál es. Después, al revés.',
  rel: { parecida: [], contraria: [], familia: [], mas: ['utensilio', 'máquina', 'objeto'] }
});

PALABRA({
  id: 'oficio', palabra: 'oficio', silabas: ['o', 'fi', 'cio'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'Un oficio es el trabajo que hace una persona y que ha aprendido a hacer bien.',
  otro: null,
  pregunta: '¿Es un oficio?',
  escena: { img: 'oficio.webp', texto: 'En la clase de Samuel, cada familia viene a contar su trabajo. La madre de Samuel trae unas tijeras y un peine. Cuenta que corta el pelo y que aprendió hace muchos años. Ser peluquera es su oficio.' },
  contextos: [
    'Mi tío es carpintero: aprendió el oficio con su abuelo.',
    'En la feria del pueblo enseñaron oficios antiguos, como el de herrero.',
    'En clase jugamos a adivinar oficios haciendo mímica.'
  ],
  gesto: 'Remángate una manga y luego la otra, como quien se pone a trabajar.',
  sentido: [
    { t: 'Mi vecino arregla coches: su oficio es el de mecánico.', ok: true, por: 'Es su trabajo y sabe hacerlo bien.' },
    { t: 'Mi oficio favorito es dormir la siesta.', ok: false, por: 'Dormir no es un trabajo.' },
    { t: 'Para aprender el oficio de cocinera hay que practicar mucho.', ok: true, por: 'Un oficio se aprende poco a poco.' },
    { t: 'El oficio de mi hermano pequeño es ser mi hermano.', ok: false, por: 'Ser hermano no es un trabajo.' }
  ],
  ejemplos: [
    { t: 'Fontanero', ok: true },
    { t: 'Peluquera', ok: true },
    { t: 'Albañil', ok: true },
    { t: 'Vecina', ok: false },
    { t: 'Hermano', ok: false },
    { t: 'Turista', ok: false }
  ],
  acaba: ['De mayor me gustaría tener el oficio de… porque…', 'Para aprender un oficio hace falta…'],
  habla: '¿Qué oficio tiene alguien que conoces? Cuéntale a tu compañero qué hace y qué herramientas usa.',
  rel: { parecida: ['trabajo'], contraria: [], familia: [], mas: ['profesión', 'empleo'] }
});

PALABRA({
  id: 'solido', palabra: 'sólido', silabas: ['só', 'li', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'Algo es sólido cuando tiene su propia forma y no se derrama: lo puedes coger con la mano.',
  otro: 'También es sólido lo que está bien hecho y es fuerte: «una casa sólida».',
  pregunta: '¿Es sólido?',
  escena: { img: 'solido.webp', texto: 'Vera saca un cubito de hielo del congelador. Lo coge con los dedos y lo deja en un plato. El cubito no cambia de forma. El hielo es sólido.' },
  contextos: [
    'Las piedras del río son sólidas.',
    'En la merienda, el queso es sólido y la leche no.',
    'En clase construimos torres con bloques sólidos de madera.'
  ],
  gesto: 'Coge con las dos manos un cubo imaginario y pásalo de una mano a la otra sin que cambie.',
  sentido: [
    { t: 'Una piedra es sólida: la puedo coger y tiene su forma.', ok: true, por: 'No se derrama y no cambia de forma.' },
    { t: 'El zumo es sólido: lo cojo con la mano.', ok: false, por: 'El zumo se escurre entre los dedos: es líquido.' },
    { t: 'El chocolate de la tableta es sólido.', ok: true, por: 'Tiene su forma y lo puedes coger.' },
    { t: 'El humo de la chimenea es sólido.', ok: false, por: 'El humo no se puede coger con la mano.' }
  ],
  ejemplos: [
    { t: 'Una piedra', ok: true },
    { t: 'Un cubito de hielo', ok: true },
    { t: 'Una galleta', ok: true },
    { t: 'El agua del vaso', ok: false },
    { t: 'El aceite', ok: false },
    { t: 'La leche', ok: false }
  ],
  acaba: ['Sé que algo es sólido porque…', 'En mi mochila hay cosas sólidas, como…'],
  habla: 'Busca con tu compañero tres cosas sólidas de la clase. ¿En qué se parecen?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['duro', 'líquido', 'gas'] }
});

PALABRA({
  id: 'liquido', palabra: 'líquido', silabas: ['lí', 'qui', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'Algo es líquido cuando corre, se derrama y toma la forma del sitio donde lo pones.',
  otro: null,
  pregunta: '¿Es líquido?',
  escena: { img: 'liquido.webp', texto: 'Al rato, Vera vuelve a la cocina. En el plato ya no hay cubito: hay un charquito que corre hacia el borde. Vera lo seca con un trapo. El agua es líquida.' },
  contextos: [
    'En la ducha, el gel es líquido y resbala por las manos.',
    'Con el calor, la nieve de la montaña se convierte en agua líquida.',
    'En clase echamos el mismo líquido en un vaso y en un plato, y cambió de forma.'
  ],
  gesto: 'Mueve una mano hacia abajo, ondulando los dedos, como agua que se escurre por la mesa.',
  sentido: [
    { t: 'El aceite es líquido: se derrama si se cae la botella.', ok: true, por: 'Corre y se derrama.' },
    { t: 'El lápiz es líquido: toma la forma del estuche.', ok: false, por: 'El lápiz tiene su propia forma: es sólido.' },
    { t: 'El agua es líquida: en la botella tiene una forma y en el vaso, otra.', ok: true, por: 'Toma la forma del sitio donde está.' },
    { t: 'Las piedras del parque son líquidas.', ok: false, por: 'Una piedra no se derrama: es sólida.' }
  ],
  ejemplos: [
    { t: 'El agua del vaso', ok: true },
    { t: 'El aceite', ok: true },
    { t: 'La leche', ok: true },
    { t: 'Una piedra', ok: false },
    { t: 'Un cubito de hielo', ok: false },
    { t: 'Una galleta', ok: false }
  ],
  acaba: ['Sé que algo es líquido porque…', 'Si dejo un helado al sol, se vuelve líquido porque…'],
  habla: 'Nombrad juntos todos los líquidos que puede haber en una cocina. ¿Cuál os gusta más?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['sólido', 'gas', 'derretido'] }
});

PALABRA({
  id: 'localidad', palabra: 'localidad', silabas: ['lo', 'ca', 'li', 'dad'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 10, bloque: 'medio',
  def: 'Una localidad es un pueblo o una ciudad, con sus casas, sus calles y su gente.',
  otro: null,
  pregunta: '¿Es una localidad?',
  escena: { img: 'localidad.webp', texto: 'Malena va en el coche con sus padres. Por la ventanilla aparecen casas blancas, una plaza y una fuente. «Ya hemos llegado al pueblo de la abuela», dice su padre. Ese pueblo es una localidad.' },
  contextos: [
    'En mi localidad hay mercado los sábados.',
    'Los niños de las localidades cercanas vienen en autobús al colegio.',
    'El río pasa por tres localidades antes de llegar al mar.'
  ],
  gesto: 'Con un dedo, dibuja en la mesa muchos tejaditos juntos, como las casas de un pueblo.',
  sentido: [
    { t: 'Mi localidad tiene un río, un parque y muchas calles.', ok: true, por: 'Habla de su pueblo o su ciudad.' },
    { t: 'Mi localidad es mi habitación.', ok: false, por: 'La habitación es una parte de la casa, no un pueblo ni una ciudad.' },
    { t: 'En verano vamos a una localidad de la costa.', ok: true, por: 'Es un pueblo o una ciudad junto al mar.' },
    { t: 'La localidad del pez es la pecera.', ok: false, por: 'Una localidad es donde vive la gente; la pecera es el sitio del pez.' }
  ],
  ejemplos: [
    { t: 'Un pueblo de la costa', ok: true },
    { t: 'Una ciudad grande', ok: true },
    { t: 'Una aldea de pocas casas', ok: true },
    { t: 'Un país', ok: false },
    { t: 'Una calle', ok: false },
    { t: 'Un colegio', ok: false }
  ],
  acaba: ['Lo que más me gusta de mi localidad es…', 'En mi localidad hay… y…'],
  habla: 'Cuéntale a tu compañero cómo se llama tu localidad y qué hay en ella que te guste.',
  rel: { parecida: ['pueblo o ciudad'], contraria: [], familia: [], mas: ['municipio', 'barrio'] }
});
```

## La pieza de la semana: `-ero`, `-era`

Sale cuando `oficio` ya está presentada (regla P2). Los ejemplos aprobados (panadero, jardinera,
frutero, cocinera, zapatero; *bombero* sale porque «bomba» despista) más uno que también se desmonta:
cartero.

```js
PIEZA({
  id: 'ero', curso: 2, semana: 10, tipo: 'sufijo', forma: '-ero, -era',
  idea: 'Con -ero o -era decimos quién trabaja con algo: pan, panadero; jardín, jardinera.',
  ancla: ['oficio'],
  ejemplos: [
    { a: 'pan', b: 'panadero', t: 'Quien hace el pan es el panadero o la panadera.' },
    { a: 'jardín', b: 'jardinera', t: 'La jardinera cuida las plantas del jardín.' },
    { a: 'fruta', b: 'frutero', t: 'El frutero vende fruta en su tienda.' },
    { a: 'cocina', b: 'cocinera', t: 'La cocinera prepara la comida en la cocina del cole.' },
    { a: 'zapato', b: 'zapatero', t: 'El zapatero arregla los zapatos rotos.' },
    { a: 'carta', b: 'cartero', t: 'El cartero nos trae las cartas a casa.' }
  ],
  prueba: [
    { t: 'De «pescado» sale «pescadera»: la que vende pescado.', ok: true, por: 'Pescado y -era: la persona que trabaja con el pescado.' },
    { t: '«Febrero» es un oficio con la pieza -ero.', ok: false, por: 'Acaba en -ero, pero es un mes del año: no es ningún oficio.' },
    { t: 'De «libro» sale «librero»: el que vende libros.', ok: true, por: 'Libro y -ero: la persona que trabaja con libros.' },
    { t: 'Quien trabaja de policía es un «policiero».', ok: false, por: 'Esa palabra no existe: decimos «el policía» o «la policía». No todos los oficios usan -ero.' }
  ],
  habla: '¿Qué oficio te gustaría tener? Di a tu compañero uno que acabe en -ero o -era y qué hace.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** hábitat, herramienta, oficio, sólido, líquido, localidad.
- Los `id` son `habitat`, `solido` y `liquido` (sin tilde).
- La semana es entera de Conocimiento del Medio (bloque `medio`), como la 10 de 1.º. En el centro se
  dan sólido, líquido y localidad en 2.º (lista aprobada).
- **Los nombres** (hábitat, herramienta, oficio, localidad) llevan `pregunta` con artículo, como los
  nombres de 1.º. Los ejemplos de `hábitat` son parejas «Animal: sitio», como los de `ejemplo`
  (semana 8); su pregunta es «¿Es su hábitat?».
- `hábitat` lo prepara `refugio` (1.º, semana 20), que está en `rel.mas`. «habitantes» y «habitación»
  comparten forma y significado (donde se vive). «habitantes» enlaza con `localidad`. Las intrusas,
  «haba» y «hablar», empiezan igual y no tienen nada que ver.
- `herramienta` frente a `máquina` (1.º, semana 25): la herramienta se mueve **con las manos**; la
  máquina funciona sola o con motor. El no-ejemplo «Una lavadora» los separa. Otro no-ejemplo
  importante: «Un clavo» (es lo que se clava, no con lo que se trabaja). No lleva `fam` ni pregunta de
  `relaciona` (no tiene familia ni sinónimo fácil): le quedan `acaba` y `habla`.
- `oficio` es la palabra ancla de la pieza. Pregunta «trabajo». No lleva `fam` (regla F10). Su escena
  acaba en «Ser peluquera es su oficio» para que la última frase diga la palabra.
- `sólido` y `líquido` **comparten historia y niña** (Vera y el cubito que se derrite): se presentan en
  días distintos y en ese orden (marca `sep` común `solido-liquido`). Las dos imágenes deben mostrar a
  la misma niña y la misma cocina. Comparten los seis ejemplos, al revés. Preguntas: «¿Es sólido?» y
  «¿Es líquido?».
- **`sólido` y `líquido` no se preguntan la una a la otra en `relaciona`**: no son contrarias de
  verdad (también está el gas, como el humo del no-ejemplo de `sólido`). Van en `rel.mas`. «duro» no se
  pregunta: el pan de molde es sólido y blando.
- `sólido` tiene `otro`: «una casa sólida». No es `resistente` (1.º, semana 8) ni `rígido` (semana 3):
  un trozo de pan es sólido aunque se aplaste.
- `localidad` pregunta «pueblo o ciudad». Sus no-ejemplos son lo que es más grande (un país) o una
  parte (una calle, un colegio). El sentido «La localidad del pez es la pecera» la separa de `hábitat`.
- **`familia`:** solo la lleva `hábitat`. Las otras cinco no tienen familia clara para un niño de 7
  años (regla F10). **Cuenta de 2.º: 37 de 60.**
- **Gestos cercanos a vigilar:** `hábitat` (abrir los brazos a tu alrededor) y `enorme` (1.º, semana 1:
  abrir los brazos todo lo que puedas); `localidad` (dibujar tejados) y `proteger` (1.º, semana 5:
  tejado sobre la cabeza); `líquido` (mano que ondula hacia abajo) e `impermeable` (1.º, semana 25:
  gotas que resbalan). No ponerlos juntos en «¿Qué palabra es?». Para `herramienta` se evitaron el
  martillo (`útil`, 1.º, semana 18) y el destornillador (`inventar`, semana 3).
- **La pieza y sus palabras:** `oficio` es la palabra ancla; la pieza no tiene ninguna palabra de la
  semana como ejemplo, porque ninguna de las seis acaba en -ero. En la pieza, «panadero» mete una sílaba
  de más (pan-**ad**-ero), como observa**dor** en la pieza `-or`: para los niños basta con «acaba en
  -ero o en -era». En `prueba`, un «no» acaba en -ero sin ser oficio («febrero») y el otro es un oficio
  que no la usa («policía»), como «cocinador» en la pieza `-or`.
