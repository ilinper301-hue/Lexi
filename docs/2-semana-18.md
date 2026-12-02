# 2.º · Semana 18 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s18-<id>.js` y la pieza
a `src/js/piezas/2s18-parecidas-dos.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'resumir', palabra: 'resumir', silabas: ['re', 'su', 'mir'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 18, bloque: 'pensar',
  def: 'Resumir es contar lo más importante de algo, con pocas palabras.',
  otro: null,
  escena: { img: 'resumir.webp', texto: 'Ayer, Sofía vio una película muy larga. Hoy, su amigo Rubén le pregunta de qué iba. Sofía no le cuenta todo, solo le dice: «Un perro se pierde y, al final, vuelve a casa». Sofía ha resumido la película.' },
  contextos: [
    'Resume el cuento en dos frases.',
    'Papá me resumió el partido: «Ganamos en el último minuto».',
    'Antes de dormir, le resumo mi día a mamá: lo mejor y lo peor.'
  ],
  gesto: 'Levanta dos dedos, como diciendo «solo dos cosas», y cierra el puño.',
  sentido: [
    { t: 'Resumí el cuento: «Una niña pierde su gorro y lo encuentra en la nieve».', ok: true, por: 'Dijo lo más importante con pocas palabras.' },
    { t: 'Para resumir el cuento, lo leí entero en voz alta.', ok: false, por: 'Leerlo entero no es resumirlo: resumir es decirlo en pocas palabras.' },
    { t: 'Resumí la excursión: «Vimos el río y comimos en el campo».', ok: true, por: 'Contó solo lo importante.' },
    { t: 'Resumí mi fin de semana contando todo lo que hice, minuto a minuto.', ok: false, por: 'Contarlo todo con cada detalle es lo contrario de resumir.' }
  ],
  ejemplos: [
    { t: 'Contar una película en dos frases', ok: true },
    { t: 'Decir lo más importante de un cuento', ok: true },
    { t: 'Contar el partido con un «ganamos al final»', ok: true },
    { t: 'Leer el cuento entero en voz alta', ok: false },
    { t: 'Contar todo lo que pasó, con cada detalle', ok: false },
    { t: 'Copiar el texto de la pizarra', ok: false }
  ],
  acaba: ['Mi cuento favorito, resumido, es…', 'Para resumir algo, primero tengo que…'],
  habla: 'Resume a tu compañero lo que has hecho esta mañana en una sola frase. ¿Es difícil?',
  rel: { parecida: ['en pocas palabras'], contraria: [], familia: ['resumen'], mas: ['contar', 'describir', 'acortar', 'explicar'] }
});

PALABRA({
  id: 'suponer', palabra: 'suponer', silabas: ['su', 'po', 'ner'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 18, bloque: 'pensar',
  def: 'Suponer es pensar que algo es así por alguna pista, aunque no lo sabes seguro.',
  otro: null,
  escena: { img: 'suponer.webp', texto: 'Al salir del cole, Daniel ve la calle mojada y charcos por todas partes. Él no ha visto llover, porque estaba en clase. Pero dice: «Ha llovido mientras estábamos dentro». Daniel lo supone.' },
  contextos: [
    'Supongo que la abuela vendrá, porque viene todos los domingos.',
    'Su mochila no está: suponemos que Lola ya se ha ido a casa.',
    'Hay huellas de gato en el barro: supongo que ha pasado por aquí.'
  ],
  gesto: 'Señala algo a lo lejos con la barbilla y asiente despacio, como diciendo «seguro que es eso».',
  sentido: [
    { t: 'Las luces de la casa están encendidas: supongo que hay alguien.', ok: true, por: 'No lo sabe seguro, pero lo piensa por las luces.' },
    { t: 'Supongo que tengo dos manos: me las estoy mirando.', ok: false, por: 'Si lo estás viendo, lo sabes seguro: no hace falta suponerlo.' },
    { t: 'Huele a bizcocho: supongo que papá está haciendo uno.', ok: true, por: 'Lo piensa por el olor, sin verlo.' },
    { t: 'Supongo que ha llovido, aunque el suelo está seco y no hay nubes.', ok: false, por: 'Sin ninguna pista, no tiene sentido pensarlo.' }
  ],
  ejemplos: [
    { t: 'Pensar que tu amiga está enferma porque hoy no ha venido', ok: true },
    { t: 'Ver la mochila de tu hermano y pensar que ya ha llegado', ok: true },
    { t: 'Oír un ladrido y pensar que es el perro del vecino', ok: true },
    { t: 'Contar los caramelos y saber cuántos hay', ok: false },
    { t: 'Mirar el reloj y saber la hora', ok: false },
    { t: 'Inventarte un dragón para un cuento', ok: false }
  ],
  acaba: ['Si veo a la gente con los paraguas abiertos, supongo que…', 'Cuando un amigo no viene al cole, supongo que…'],
  habla: 'Mira a tu compañero y supón algo de su mañana: «supongo que has desayunado leche». ¿Has acertado?',
  rel: { parecida: ['creer'], contraria: [], familia: ['suposición'], mas: ['imaginar', 'adivinar', 'predecir', 'sospechar'] }
});

PALABRA({
  id: 'acertar', palabra: 'acertar', silabas: ['a', 'cer', 'tar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 18, bloque: 'pensar',
  def: 'Acertar es dar con la respuesta buena o llegar justo adonde querías.',
  otro: null,
  escena: { img: 'acertar.webp', texto: 'En la feria, Pablo tiene tres pelotas para tirar a las latas. La primera pasa por encima. La segunda, por un lado. La tercera da justo en el centro y las latas caen. ¡Pablo ha acertado!' },
  contextos: [
    'En el concurso de la tele, la señora acertó todas las preguntas.',
    'Acerté el problema de mates a la primera.',
    'Tiré la bola de papel y acerté en la papelera.'
  ],
  gesto: 'Lanza una pelota imaginaria y cierra el puño, contento: «¡dentro!».',
  sentido: [
    { t: 'Dije que había 12 lápices, conté y había 12: acerté.', ok: true, por: 'Dijo el número bueno.' },
    { t: 'Acerté en la portería: el balón se fue fuera.', ok: false, por: 'Si se fue fuera, falló.' },
    { t: 'En la adivinanza dije «la luna» y acerté.', ok: true, por: 'Dio con la respuesta buena.' },
    { t: 'Acerté el problema, pero me salió mal.', ok: false, por: 'Si salió mal, te equivocaste.' }
  ],
  ejemplos: [
    { t: 'Meter la pelota en la canasta', ok: true },
    { t: 'Decir 10 cuando 5 + 5 es 10', ok: true },
    { t: 'Decir «un libro» y que en el regalo haya un libro', ok: true },
    { t: 'Tirar la pelota y que caiga fuera de la canasta', ok: false },
    { t: 'Decir 9 cuando 5 + 5 es 10', ok: false },
    { t: 'Decir «un balón» y que en el regalo haya un libro', ok: false }
  ],
  acaba: ['La última vez que acerté algo difícil fue…', 'Si no acierto a la primera, yo…'],
  habla: 'Pensad un número del 1 al 5 y que el compañero intente acertarlo. ¿Cuántas veces habéis acertado?',
  rel: { parecida: [], contraria: ['equivocarse', 'fallar'], familia: ['acierto'], mas: ['adivinar', 'atinar', 'conseguir'] }
});

PALABRA({
  id: 'liso', palabra: 'liso', silabas: ['li', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 18, bloque: 'como-son',
  def: 'Algo es liso cuando no tiene bultos, arrugas ni agujeros, como un cristal o un espejo.',
  otro: 'También es liso el pelo que cae recto, sin rizos.',
  escena: { img: 'liso.webp', texto: 'En la orilla del río, Elena busca piedras con su abuelo. Coge una piedra redonda y le pasa el dedo: no tiene ni un bultito. Parece de jabón. La piedra es lisa.' },
  contextos: [
    'El hielo de la pista de patinaje es tan liso que resbalas.',
    'Plancha la camisa para que quede lisa.',
    'El cristal de la ventana es liso y frío.'
  ],
  gesto: 'Haz que tu mano resbale por la mesa como un patín sobre el hielo, sin tropezar con nada.',
  sentido: [
    { t: 'El tobogán es tan liso que bajo muy deprisa.', ok: true, por: 'No tiene bultos que te frenen.' },
    { t: 'La pared es lisa: está llena de piedrecitas que se notan.', ok: false, por: 'Con piedrecitas tiene bultos: es rugosa.' },
    { t: 'Planché la camisa y quedó lisa, sin una arruga.', ok: true, por: 'Ya no tiene arrugas.' },
    { t: 'La piña es lisa por fuera, como una bola de billar.', ok: false, por: 'La piña está llena de bultos: es rugosa.' }
  ],
  ejemplos: [
    { t: 'Un cristal', ok: true },
    { t: 'Una piedra del río', ok: true },
    { t: 'Un globo inflado', ok: true },
    { t: 'La corteza de un árbol viejo', ok: false },
    { t: 'La piel de una piña', ok: false },
    { t: 'Una nuez con su cáscara', ok: false }
  ],
  acaba: ['Algo liso que tengo en casa es…', 'Sé que algo es liso porque al tocarlo…'],
  habla: 'Cierra los ojos y que tu compañero te dé algo de la clase. ¿Es liso? ¿Cómo lo sabes?',
  rel: { parecida: [], contraria: ['rugoso'], familia: ['alisar'], mas: ['suave', 'plano', 'áspero', 'resbaladizo'] }
});

PALABRA({
  id: 'rugoso', palabra: 'rugoso', silabas: ['ru', 'go', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 18, bloque: 'como-son',
  def: 'Algo es rugoso cuando tiene bultos y arrugas que notas al tocarlo, como la corteza de un árbol.',
  otro: null,
  escena: { img: 'rugoso.webp', texto: 'Después, Elena se apoya en el tronco de un árbol viejo de la orilla. Pasa la mano por la corteza: está llena de surcos y bultos. Le hace cosquillas en la palma. La corteza es rugosa.' },
  contextos: [
    'La piel del cocodrilo es rugosa, llena de bultos.',
    'La cáscara de la nuez es rugosa: tiene muchas arrugas.',
    'La pared del patio es rugosa y raspa si te frotas.'
  ],
  gesto: 'Pasa la palma por un tronco imaginario, de arriba abajo, y deja que la mano salte con cada bulto.',
  sentido: [
    { t: 'La corteza del pino es rugosa: tiene muchos surcos.', ok: true, por: 'Tiene bultos y arrugas que se notan.' },
    { t: 'El espejo es rugoso: no tiene ni un bulto.', ok: false, por: 'Sin bultos, es liso.' },
    { t: 'Las manos del abuelo son rugosas, con muchas arrugas.', ok: true, por: 'Las arrugas se notan al tocarlas.' },
    { t: 'El tobogán es tan rugoso que bajas resbalando muy deprisa.', ok: false, por: 'Si resbalas deprisa, es liso.' }
  ],
  ejemplos: [
    { t: 'La corteza de un árbol viejo', ok: true },
    { t: 'La piel de una piña', ok: true },
    { t: 'Una nuez con su cáscara', ok: true },
    { t: 'Un cristal', ok: false },
    { t: 'Una piedra del río', ok: false },
    { t: 'Un globo inflado', ok: false }
  ],
  acaba: ['Algo rugoso del parque es…', 'Si toco algo rugoso con los ojos cerrados, noto…'],
  habla: 'Pensad en tres cosas rugosas de la calle o del campo. ¿En qué se parecen?',
  rel: { parecida: ['con bultos'], contraria: ['liso'], familia: ['arruga', 'arrugado'], mas: ['áspero', 'rasposo', 'surco'] },
  fam: {
    si: [
      { p: 'arruga', t: 'Al planchar la camisa, se quita la ___.' },
      { p: 'arrugado', t: 'Saqué el papel todo ___ de la mochila.' }
    ],
    no: [
      { p: 'rugir', por: 'Rugir es lo que hace el león; no tiene que ver con tener bultos.' },
      { p: 'rueda', por: 'Una rueda es redonda y gira; no tiene que ver con tener bultos.' }
    ]
  }
});

PALABRA({
  id: 'conversar', palabra: 'conversar', silabas: ['con', 'ver', 'sar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 18, bloque: 'convivir',
  def: 'Conversar es hablar con otras personas por turnos: uno habla y los demás escuchan.',
  otro: null,
  escena: { img: 'conversar.webp', texto: 'En un banco del parque, Inés le cuenta a su abuela cómo le ha ido en el cole. La abuela la escucha y le pregunta por sus amigas. Después, la abuela le cuenta cómo era su colegio. Inés y su abuela conversan toda la tarde.' },
  contextos: [
    'En la comida, en casa conversamos sobre el fin de semana.',
    'En la asamblea de clase conversamos sobre cómo cuidar el patio.',
    'Dos vecinos conversan en la puerta de la panadería.'
  ],
  gesto: 'Abre y cierra una mano como una boca que habla y luego la otra, que le contesta: una y otra, por turnos.',
  sentido: [
    { t: 'Conversé con mi amigo: él me contó su viaje y yo le conté el mío.', ok: true, por: 'Hablaron los dos, por turnos.' },
    { t: 'Conversé con mi primo: yo hablé todo el rato y él no pudo decir nada.', ok: false, por: 'Si solo habla uno, no es conversar.' },
    { t: 'En la cena conversamos sobre la película que vimos.', ok: true, por: 'Hablaron unos con otros.' },
    { t: 'Conversamos en clase gritando todos a la vez.', ok: false, por: 'Si todos hablan a la vez, nadie escucha.' }
  ],
  ejemplos: [
    { t: 'Contarle a tu madre tu día y escuchar el suyo', ok: true },
    { t: 'Hablar con un amigo en el recreo, por turnos', ok: true },
    { t: 'Charlar con la abuela por teléfono', ok: true },
    { t: 'Cantar solo en la ducha', ok: false },
    { t: 'Hablar todos a la vez sin escuchar', ok: false },
    { t: 'Leer un cuento en silencio', ok: false }
  ],
  acaba: ['Me gusta conversar con… porque…', 'Para conversar bien, mientras el otro habla, yo…'],
  habla: 'Conversad un minuto sobre vuestra comida favorita. Antes de contestar, repetid lo que ha dicho el compañero.',
  rel: { parecida: ['charlar'], contraria: [], familia: ['conversación'], mas: ['hablar', 'dialogar', 'escuchar', 'turno'] }
});
```

## La pieza de la semana: parecidas (2)

Segunda vez del tipo `parecidas` (la primera fue la semana 4). Sale cuando `resumir`, `suponer` y
`liso` ya están presentadas (regla P2). Cada palabra de la semana va con su parecida, que ya conocen,
y una frase que enseña **lo que tiene cada una de suyo**.

```js
PIEZA({
  id: 'parecidas-dos', curso: 2, semana: 18, tipo: 'parecidas', forma: 'Parecidas',
  idea: 'Muchas palabras tienen una parecida. Se parecen, pero no dicen exactamente lo mismo.',
  ancla: ['resumir', 'suponer', 'liso'],
  ejemplos: [
    { a: 'resumir', b: 'contar', t: 'Cuento todo lo que pasó; resumo solo lo más importante.' },
    { a: 'suponer', b: 'imaginar', t: 'Imagino un dragón que no existe; supongo algo porque veo una pista.' },
    { a: 'acertar', b: 'adivinar', t: 'Adivino cuando lo digo sin saberlo; acierto cuando me sale bien.' },
    { a: 'liso', b: 'suave', t: 'Un cristal es liso, pero no blandito; un peluche es suave y blandito.' },
    { a: 'rugoso', b: 'áspero', t: 'Una nuez es rugosa, pero no raspa; la lija es áspera y raspa.' },
    { a: 'conversar', b: 'hablar', t: 'Puedo hablar yo solo; para conversar hacen falta otros que contesten.' }
  ],
  prueba: [
    { t: '«Mirar» y «observar» son parecidas.', ok: true, por: 'Las dos son usar los ojos; al observar, miras con mucha atención.' },
    { t: '«Acertar» y «equivocarse» son parecidas.', ok: false, por: 'Son contrarias: si aciertas, no te equivocas.' },
    { t: '«Tirar» y «lanzar» son parecidas.', ok: true, por: 'Las dos son echar algo por el aire.' },
    { t: '«Resumir» y «reunir» son parecidas.', ok: false, por: 'Suenan casi igual, pero no dicen lo mismo: resumir es contar en pocas palabras; reunir es juntar.' }
  ],
  habla: 'Decid frases en las que solo valga una de las dos: ¿«hablo solo» o «converso solo»? ¿«Imagino un dragón» o «supongo un dragón»?'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** resumir, suponer, acertar, liso, rugoso, conversar.
- `resumir` frente a `describir` (1.º): describir es contar **cómo es** algo; resumir es contar **lo
  más importante** con pocas palabras. Los «no» son leerlo o contarlo entero. Sin `fam` (regla F10:
  «resumen» es la única que oyen).
- `suponer` frente a `imaginar` (1.º) y `predecir` (semana 6): se supone **por una pista** algo que
  está pasando o ya ha pasado; se predice lo que va a pasar; se imagina sin pistas. El no-ejemplo del
  dragón y el sentido del suelo seco van por ahí. Sin `fam`.
- `acertar`: su contraria es `equivocarse` (1.º, semana 18), y se preguntan la una a la otra, como
  `olvidar` y `recordar`. Sus ejemplos van por parejas (la buena y la fallada), como los de `total`.
  Sin `fam` («acierto» no lo usan).
- `liso` y `rugoso` son contrarias y **comparten historia y niña** (Elena y su abuelo en el río: la
  piedra y la corteza): se presentan en días distintos y en ese orden (marca `sep` común `liso-rugoso`).
  Las dos imágenes, con el mismo río, Elena y su abuelo. Comparten los seis ejemplos, al revés, y se
  preguntan la una a la otra en `relaciona`.
- Frente a `suave` y `áspero` (1.º, semana 4), que es lo que enseña la pieza: liso es **sin bultos**
  (un cristal es liso y no es blandito); rugoso es **con bultos o arrugas** (una nuez es rugosa y no
  raspa). `liso`: **segundo significado (`otro`)**, el pelo liso.
- `rugoso` lleva `fam`: «arruga» y «arrugado» (rugoso es «con arrugas»); las intrusas, «rugir» y
  «rueda», que empiezan igual. Su pregunta «lo contrario de liso» la comparte con `áspero` (1.º): las
  dos valen («También vale», regla L7), porque rugoso y áspero se parecen de verdad.
- `conversar` frente a `hablar`, que es lo que enseña la pieza: para conversar hacen falta **turnos**
  (`turno`, 1.º). Es lo contrario de `interrumpir` (semana 13), y su `habla` practica escuchar antes
  de contestar. Sin `fam` (regla F10: «conversación» es la única).
- **Punto 119** (pistas que ya salían en fichas hechas): `adivinar` (1.º, semana 16) tenía «acertar»
  como parecida; pasa a `rel.mas`, porque no dicen lo mismo y acertar ya es palabra del paquete.
  `suave` (1.º, semana 4) tenía «liso» como parecida; pasa a `rel.mas` (le queda «blandito»). Esto
  cambia la ficha de `suave` en la app (`src/js/palabras/s04-suave.js`). `equivocarse` sigue con
  «acertar» de contraria y `áspero` con «liso»: son contrarias de verdad. «suponer» y «rugoso» ya
  estaban en `rel.mas` (de `adivinar` y `áspero`): no cambia nada.
- **`familia`:** solo la lleva rugoso. **Cuenta de 2.º: 55 de 108.**
- **Gestos cercanos a vigilar:** `conversar` (dos manos que hablan por turnos) e `interrumpir`
  (semana 13, una mano que se mete delante de otra); `liso` (la mano resbala por la mesa) y `ancho`
  (1.º, alisar un mantel); `rugoso` (la palma salta por un tronco) y `áspero` (1.º, rascarse la palma);
  `suponer` (asentir con la barbilla) y `satisfecho` (semana 17, asentir); `resumir` (dos dedos y
  cerrar el puño) y `doble` (1.º, dedos levantados). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** las seis parejas son las de la lista; la palabra de la semana va en `a` y su parecida
  conocida en `b` (todas de 1.º salvo `contar` y `hablar`, de todos los días). En `prueba`, el «no»
  de «reunir» suena igual que `resumir` sin decir lo mismo, como «consultar» y «contestar» en la
  semana 4.
