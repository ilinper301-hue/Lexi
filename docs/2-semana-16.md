# 2.º · Semana 16 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s16-<id>.js` y la pieza
a `src/js/piezas/2s16-on.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'exagerar', palabra: 'exagerar', silabas: ['e', 'xa', 'ge', 'rar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 16, bloque: 'pensar',
  def: 'Exagerar es contar algo como si fuera más grande, más fuerte o más importante de lo que es.',
  otro: null,
  escena: { img: 'exagerar.webp', texto: 'Mateo ha visto un perro en el parque. En clase dice: «¡Era más grande que un caballo y ladraba como un trueno!». Su amiga Nora estaba allí, y el perro era mediano. Mateo ha exagerado.' },
  contextos: [
    'No exageres: solo te has hecho un rasguño.',
    'Mi tío exagera mucho cuando cuenta sus aventuras, y nos reímos.',
    'En algunos chistes se exagera para que hagan más gracia.'
  ],
  gesto: 'Separa mucho las manos, como diciendo «así de grande», y luego júntalas casi del todo.',
  sentido: [
    { t: 'Dije que había mil niños en la fila, y había veinte.', ok: true, por: 'Lo contó mucho más grande de lo que era.' },
    { t: 'Dije que en la caja había seis lápices, y había seis.', ok: false, por: 'Contó lo que había, ni más ni menos.' },
    { t: 'Mi hermano dice que se muere de hambre, y merendó hace un rato.', ok: true, por: 'Lo cuenta más fuerte de lo que es.' },
    { t: 'Lucía contó que se cayó y se hizo un rasguño, tal como pasó.', ok: false, por: 'Lo contó tal como fue.' }
  ],
  ejemplos: [
    { t: 'Decir que has esperado cien años porque tardaron un poco', ok: true },
    { t: 'Gritar «¡me he roto la pierna!» por un golpecito', ok: true },
    { t: 'Contar que la pelota subió hasta las nubes', ok: true },
    { t: 'Decir que tienes 7 años cuando tienes 7', ok: false },
    { t: 'Contar lo que pasó tal como fue', ok: false },
    { t: 'Decir que llueve cuando está lloviendo', ok: false }
  ],
  acaba: ['Una vez exageré cuando dije que…', 'Si un amigo exagera mucho, yo…'],
  habla: 'Cuéntale a tu compañero algo que te pasó, primero tal como fue y después exagerando. ¿Qué cambia?',
  rel: { parecida: [], contraria: [], familia: ['exagerado', 'exageración'], mas: ['mentir', 'aumentar', 'presumir'] },
  fam: {
    si: [
      { p: 'exagerado', t: '¡Qué ___ eres! No había tantos mosquitos.' },
      { p: 'exageración', t: 'Decir que el examen duró un año es una ___.', pieza: 'cion' }
    ],
    no: [
      { p: 'examen', por: 'Un examen es una prueba en clase; no tiene que ver con contar algo más grande.' },
      { p: 'extraño', por: 'Extraño es algo raro; no tiene que ver con contar algo más grande.' }
    ]
  }
});

PALABRA({
  id: 'justificar', palabra: 'justificar', silabas: ['jus', 'ti', 'fi', 'car'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 16, bloque: 'pensar',
  def: 'Justificar es explicar por qué has dicho o hecho algo, dando razones.',
  otro: null,
  escena: { img: 'justificar.webp', texto: 'En el problema pone: «¿Quién tiene más canicas? Justifica tu respuesta». Hugo escribe: «Marta, porque tiene 15 y yo tengo 12». No pone solo el nombre: dice por qué. Hugo ha justificado su respuesta.' },
  contextos: [
    'La maestra nos pidió que justificáramos por qué elegimos ese cuento.',
    'Si llegas tarde, justifícalo: di qué ha pasado.',
    'En el examen ponía: «Elige una y justifica tu respuesta».'
  ],
  gesto: 'Pon un dedo en la mesa, como diciendo «esta», y luego abre la mano hacia los demás: «porque…».',
  sentido: [
    { t: 'Justifiqué mi respuesta: «El 20 es mayor, porque tiene más decenas».', ok: true, por: 'Dijo por qué.' },
    { t: 'Justifiqué mi respuesta: solo escribí «sí».', ok: false, por: 'Escribir «sí» sin decir por qué no es justificar.' },
    { t: 'Ana justificó por qué quería ser la portera: «Paro muchos balones».', ok: true, por: 'Dio una razón.' },
    { t: 'Justifiqué el dibujo pintándolo de azul.', ok: false, por: 'Pintar no es dar razones.' }
  ],
  ejemplos: [
    { t: 'Decir «elijo el verano porque hay piscina»', ok: true },
    { t: 'Explicar por qué una suma está mal', ok: true },
    { t: 'Dar una razón para cambiar de juego', ok: true },
    { t: 'Decir solo «sí» o «no»', ok: false },
    { t: 'Copiar la respuesta de la pizarra', ok: false },
    { t: 'Elegir un color sin decir por qué', ok: false }
  ],
  acaba: ['Mi estación favorita es…, y lo justifico así: porque…', 'Cuando me piden que justifique, yo…'],
  habla: 'Elige entre dos cosas (playa o montaña, perro o gato) y justifica tu elección a tu compañero con dos razones.',
  rel: { parecida: ['decir por qué'], contraria: [], familia: ['justificación'], mas: ['explicar', 'razón', 'convencer'] }
});

PALABRA({
  id: 'total', palabra: 'total', silabas: ['to', 'tal'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 16, bloque: 'pensar',
  def: 'El total es todo junto: lo que sale al sumar todas las partes.',
  otro: null,
  pregunta: '¿Es el total?',
  escena: { img: 'total.webp', texto: 'Paula tiene 5 cromos y su hermano le regala 3 más. Los pone todos juntos en la mesa y los cuenta. Le salen 8. En total, Paula tiene 8 cromos.' },
  contextos: [
    'En la clase hay 12 niños y 11 niñas: 23 en total.',
    'El total de la compra fueron 10 euros.',
    '¿Cuántas patas tienen en total dos perros?'
  ],
  gesto: 'Señala varias cosas por separado y luego haz un círculo en el aire alrededor de todas.',
  sentido: [
    { t: 'Tengo 4 canicas rojas y 6 azules: 10 en total.', ok: true, por: 'Juntas, son 10.' },
    { t: 'Tengo 4 canicas rojas y 6 azules: el total es 4.', ok: false, por: '4 son solo las rojas; el total es todo junto.' },
    { t: 'Sumamos las páginas que leyó cada uno: el total fue 40.', ok: true, por: 'Es lo que salió al sumarlo todo.' },
    { t: 'El total de la tarta es el trozo que me comí.', ok: false, por: 'Un trozo es una parte; el total sería la tarta entera.' }
  ],
  ejemplos: [
    { t: '3 niños y 2 niñas: 5', ok: true },
    { t: '10 lápices y 10 más: 20', ok: true },
    { t: 'Una caja con 6 huevos y otra con 6: 12', ok: true },
    { t: '3 niños y 2 niñas: 3', ok: false },
    { t: '10 lápices y 10 más: 10', ok: false },
    { t: 'Una caja con 6 huevos y otra con 6: 6', ok: false }
  ],
  acaba: ['Si tengo 7 y me dan 3, en total tengo…', 'Para saber el total, tengo que…'],
  habla: 'Contad cuántos lápices tenéis cada uno y después decid cuántos tenéis en total entre los dos.',
  rel: { parecida: ['todo junto'], contraria: [], familia: ['totalmente'], mas: ['suma', 'resultado', 'parte'] }
});

PALABRA({
  id: 'grueso', palabra: 'grueso', silabas: ['grue', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 16, bloque: 'como-son',
  def: 'Algo es grueso cuando es gordo de un lado al otro, como un tronco viejo o un diccionario.',
  otro: null,
  escena: { img: 'grueso.webp', texto: 'En el desayuno, el abuelo de Iris corta el pan. Le corta una rebanada tan alta que casi no le cabe en la boca. Iris se ríe con la boca llena. La rebanada es gruesa.' },
  contextos: [
    'Para el frío, me pongo un jersey grueso de lana.',
    'El tronco de ese árbol es tan grueso que no lo podemos abrazar.',
    'Haz una raya gruesa para que se vea desde lejos.'
  ],
  gesto: 'Sujeta algo gordo imaginario entre el pulgar y los otros dedos, con la mano muy abierta.',
  sentido: [
    { t: 'El diccionario es tan grueso que pesa mucho.', ok: true, por: 'Es muy gordo de una tapa a la otra.' },
    { t: 'El folio es grueso: se rompe con nada.', ok: false, por: 'Un folio es muy delgado: es fino.' },
    { t: 'Me puse unos calcetines gruesos para la nieve.', ok: true, por: 'Son gordos y abrigan.' },
    { t: 'El hilo de coser es grueso como un tronco.', ok: false, por: 'El hilo es muy delgado: es fino.' }
  ],
  ejemplos: [
    { t: 'Un diccionario', ok: true },
    { t: 'El tronco de un árbol viejo', ok: true },
    { t: 'Un jersey de lana para la nieve', ok: true },
    { t: 'Una hoja de papel', ok: false },
    { t: 'Un hilo de coser', ok: false },
    { t: 'Un fideo', ok: false }
  ],
  acaba: ['El libro más grueso que tengo es…', 'Para la nieve me pongo algo grueso porque…'],
  habla: 'Buscad en la clase la cosa más gruesa que encontréis y explicad cómo lo sabéis.',
  rel: { parecida: ['gordo'], contraria: ['fino'], familia: ['grosor'], mas: ['delgado', 'ancho', 'grande', 'pesado'] }
});

PALABRA({
  id: 'fino', palabra: 'fino', silabas: ['fi', 'no'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 16, bloque: 'como-son',
  def: 'Algo es fino cuando es muy delgado, como un hilo, una hoja de papel o un fideo.',
  otro: 'También es fina una persona educada, que habla y come con cuidado.',
  escena: { img: 'fino.webp', texto: 'Otro día, en el desayuno, el abuelo de Iris corta queso con mucho cuidado. Las lonchas le salen tan delgadas que casi se ve a través de ellas. Iris levanta una y mira por ella. Las lonchas son finas.' },
  contextos: [
    'La tela de las cortinas es tan fina que pasa la luz.',
    'Con el lápiz afilado hago líneas muy finas.',
    'El hielo del charco era fino y se rompió al pisarlo.'
  ],
  gesto: 'Pasa los dedos por el borde de una hoja imaginaria, de arriba abajo, con mucho cuidado.',
  sentido: [
    { t: 'El papel de seda es tan fino que se rompe enseguida.', ok: true, por: 'Es muy delgado.' },
    { t: 'El tronco del roble viejo es fino como un fideo.', ok: false, por: 'Un tronco viejo es gordo: es grueso.' },
    { t: 'Pinto los bigotes del gato con un pincel fino.', ok: true, por: 'Un pincel delgado hace rayas pequeñas.' },
    { t: 'El colchón es tan fino que casi llega a la ventana.', ok: false, por: 'Si es tan alto, es grueso.' }
  ],
  ejemplos: [
    { t: 'Una hoja de papel', ok: true },
    { t: 'Un hilo de coser', ok: true },
    { t: 'Un fideo', ok: true },
    { t: 'Un diccionario', ok: false },
    { t: 'El tronco de un árbol viejo', ok: false },
    { t: 'Un jersey de lana para la nieve', ok: false }
  ],
  acaba: ['Para pintar algo muy pequeño, uso un pincel fino porque…', 'Algo tan fino que se rompe enseguida es…'],
  habla: 'Buscad en la clase la cosa más fina que encontréis. ¿Se puede doblar? ¿Se rompe?',
  rel: { parecida: ['delgado'], contraria: ['grueso'], familia: ['finito', 'afinar'], mas: ['estrecho', 'ligero', 'educado'] },
  fam: {
    si: [
      { p: 'finito', t: 'Con un hilo ___ cosí el botón.', pieza: 'ito' },
      { p: 'afinar', t: 'Antes del concierto hay que ___ la guitarra.', pieza: 'a-en' }
    ],
    no: [
      { p: 'final', por: 'El final es cuando algo acaba; no tiene que ver con ser delgado.' },
      { p: 'firma', por: 'Una firma es tu nombre escrito a tu manera; no tiene que ver con ser delgado.' }
    ]
  }
});

PALABRA({
  id: 'travieso', palabra: 'travieso', silabas: ['tra', 'vie', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 16, bloque: 'convivir',
  def: 'Alguien es travieso cuando hace trastadas, cosas que no debe, aunque sin querer hacer daño.',
  otro: null,
  escena: { img: 'travieso.webp', texto: 'Mientras su padre hace la comida, Nico esconde las zapatillas de toda la familia dentro de la bañera. Luego se ríe escondido detrás de la cortina. Nadie encuentra sus zapatillas. ¡Qué travieso está hoy Nico!' },
  contextos: [
    'El gatito travieso tiró el ovillo de lana y lo enredó todo.',
    'De pequeño, mi padre era muy travieso: se escondía en el armario para asustar a su hermana.',
    'El duende travieso del cuento cambia las cosas de sitio.'
  ],
  gesto: 'Mira a los lados de puntillas, coge algo a escondidas y guárdalo detrás de la espalda.',
  sentido: [
    { t: 'El perrito travieso se llevó un calcetín y no había quien lo cogiera.', ok: true, por: 'Hizo una trastada, pero sin maldad.' },
    { t: 'Mi hermana está muy traviesa: se ha pasado la tarde quieta leyendo.', ok: false, por: 'Estar quieta leyendo no es hacer trastadas.' },
    { t: 'Le cambié el azúcar por la sal a mi tío, de broma: ¡qué travieso!', ok: true, por: 'Es una trastada pequeña, sin hacer daño.' },
    { t: 'El niño travieso empujó a su compañero para hacerle daño.', ok: false, por: 'Querer hacer daño no es una travesura: eso está mal de verdad.' }
  ],
  ejemplos: [
    { t: 'Esconder las llaves de papá para gastarle una broma', ok: true },
    { t: 'Meter el dedo en la tarta antes de soplar las velas', ok: true },
    { t: 'Atar entre sí los cordones de tu hermano mientras duerme', ok: true },
    { t: 'Ayudar a poner la mesa', ok: false },
    { t: 'Romper a propósito el juguete de otro', ok: false },
    { t: 'Hacer los deberes en silencio', ok: false }
  ],
  acaba: ['Una travesura que no hace daño a nadie es…', 'Cuando un gatito está travieso, …'],
  habla: 'Contad la travesura más graciosa que hayáis hecho, o que hiciera alguien de vuestra familia de pequeño. ¿Hizo daño a alguien?',
  rel: { parecida: ['revoltoso'], contraria: ['obediente'], familia: ['travesura'], mas: ['pillo', 'juguetón', 'bromista'] }
});
```

## La pieza de la semana: `-ón`, `-azo`, `-aza`

Sale cuando `exagerar` ya está presentada (regla P2): cuando exageramos, solemos usar estas palabras
(«¡un perrazo así de grande!»). Todos los ejemplos se desmontan en «palabra que ya sé + pieza»;
«goterón» mete una sílaba de más (got-**er**-ón), y se dice.

```js
PIEZA({
  id: 'on', curso: 2, semana: 16, tipo: 'sufijo', forma: '-ón, -azo, -aza',
  idea: 'Con -ón, -azo o -aza decimos que algo es muy grande o muy fuerte: mano, manaza.',
  ancla: ['exagerar'],
  ejemplos: [
    { a: 'cuchara', b: 'cucharón', t: 'Para servir la sopa uso una cuchara muy grande: un cucharón.' },
    { a: 'gota', b: 'goterón', t: 'Empezó a llover con unas gotas enormes: ¡goterones!' },
    { a: 'perro', b: 'perrazo', t: 'El perro del vecino es tan grande que lo llamamos perrazo.' },
    { a: 'mano', b: 'manaza', t: 'El gigante del cuento tenía unas manos enormes: unas manazas.' },
    { a: 'gol', b: 'golazo', t: 'Metió un gol tan bueno desde lejos que todos gritaron: ¡golazo!' }
  ],
  prueba: [
    { t: 'De «coche» sale «cochazo»: un coche muy grande.', ok: true, por: 'Coche y -azo: muy grande.' },
    { t: '«Cajón» es una caja muy grande.', ok: false, por: 'Suena así, pero un cajón es la parte de un mueble que se abre y se cierra.' },
    { t: 'De «zapato» sale «zapatón»: un zapato enorme.', ok: true, por: 'Zapato y -ón: muy grande.' },
    { t: '«Camión» es una cama muy grande.', ok: false, por: 'Acaba en -ón, pero un camión no tiene nada que ver con una cama.' }
  ],
  habla: 'Elegid cosas de la clase y hacedlas grandes con -ón, -azo o -aza: «un librazo, un lapizón…». ¿Cuáles suenan bien?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** exagerar, justificar, total, grueso, fino, travieso.
- `exagerar` frente a mentir: al exagerar, lo que pasó es verdad, pero se cuenta **más grande**. La
  escena tiene a alguien que estaba allí (Nora) para que se vea la diferencia. «mentir» va en
  `rel.mas`. Sin pregunta de `relaciona`: «agrandar las cosas» es de la pieza de la semana 13 y suena
  raro. «exageración» lleva la pieza `cion` (semana 2). Es la ancla de la pieza `-ón, -azo, -aza`.
- `justificar` es la palabra de los enunciados («Justifica tu respuesta»). Frente a `explicar` (1.º):
  se justifica **diciendo por qué**. Los dos «no» del sentido son contestar sin razón y hacer otra cosa.
  No tiene que ver con `justo` (semana 9), aunque empiece igual. Sin `fam` (regla F10).
- `total` es un nombre de los enunciados («¿Cuántos hay en total?»). Su `pregunta` es «¿Es el total?» y
  sus ejemplos son parejas «lo que se junta: un número», con los mismos tres casos dos veces (el total
  bueno y una de las partes). Su no-ejemplo de la tarta prepara `entero` (1.º, semana 23) y `trozo`
  (semana 11). Sin `fam` (regla F10): «totalmente» es la única de su familia.
- `grueso` y `fino` son contrarias y **comparten historia y niña** (Iris y su abuelo en el desayuno:
  la rebanada de pan y las lonchas de queso): se presentan en días distintos y en ese orden (marca `sep`
  común `grueso-fino`). Las dos imágenes, con la misma cocina, Iris y su abuelo. Comparten los seis
  ejemplos, al revés, y se preguntan la una a la otra en `relaciona`.
- `grueso` pregunta «gordo», que es como lo dicen ellos de las cosas. «delgado» va en `rel.mas` de
  `grueso` y es la pregunta de `fino` («se parece a delgado»). Sin `fam` (regla F10: «grosor»).
- `fino`: **segundo significado (`otro`)**, una persona educada, como pedía la lista. «finito» lleva la
  pieza `ito` (semana 11) y «afinar», la `a-en` (semana 13: hacer que algo se ponga fino, como el sonido
  de la guitarra). «final» es la intrusa que más se le parece.
- `travieso` se dice con **«está»** en la escena («¡Qué travieso está hoy!»), como `torpe` y
  `presumido`. Frente a portarse mal: travieso es **sin querer hacer daño**; el sentido «empujó para
  hacerle daño» lo separa a propósito. Contraria «obediente». Sin `fam` (regla F10): «travesura» es la
  única de su familia, y sale en el `acaba` y el `habla`.
- **`familia`:** la llevan exagerar y fino. No la llevan justificar, total, grueso ni travieso (regla
  F10). **Cuenta de 2.º: 53 de 96.**
- **Gestos cercanos a vigilar:** `exagerar` (manos muy separadas) y `enorme` (1.º, abrir los brazos);
  `grueso` (mano abierta que sujeta algo gordo) y `diminuto` (1.º, pulgar e índice casi juntos);
  `total` (círculo alrededor de todo) y `rodear` (1.º, semana 4: dibujar un círculo); `travieso` (coger
  algo a escondidas) y `recitar` (semana 14: manos detrás de la espalda). No ponerlos juntos en «¿Qué
  palabra es?».
- **La pieza:** `exagerar` es la ancla. «golazo» no es un gol más grande, sino muy bueno: por eso la
  idea dice «muy grande o muy fuerte». En `prueba`, los dos «no» acaban en -ón sin ser algo grande
  («cajón», «camión»), como pedía la lista. «sillón» no se usa: no es una silla grande, sino otro mueble.
