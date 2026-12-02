# 2.º · Semana 19 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s19-<id>.js` y la pieza
a `src/js/piezas/2s19-mal-bien.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'cifra', palabra: 'cifra', silabas: ['ci', 'fra'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 19, bloque: 'pensar',
  def: 'Una cifra es cada signo con el que escribimos los números, del 0 al 9.',
  otro: null,
  pregunta: '¿Es una cifra?',
  escena: { img: 'cifra.webp', texto: 'En la pizarra pone el número 25. La maestra pregunta: «¿Cuántas cifras tiene?». Marcos mira bien: hay un 2 y un 5. Marcos lo sabe: el 25 tiene dos cifras.' },
  contextos: [
    'El candado de mi bici se abre con tres cifras.',
    'Escribe en tu cuaderno un número de dos cifras.',
    'El número de mi casa tiene una sola cifra: es el 4.'
  ],
  gesto: 'Dibuja en el aire con un dedo, uno detrás de otro, un 2 y un 5.',
  sentido: [
    { t: 'El número 8 tiene una sola cifra.', ok: true, por: 'Se escribe con un solo signo.' },
    { t: 'El número 100 tiene dos cifras.', ok: false, por: 'El 100 se escribe con tres: un 1 y dos 0.' },
    { t: 'Para escribir el 47 uso dos cifras: el 4 y el 7.', ok: true, por: 'Son los dos signos que forman el número.' },
    { t: 'La letra M es una cifra.', ok: false, por: 'La M es una letra: las cifras son para escribir números.' }
  ],
  ejemplos: [
    { t: 'El 7', ok: true },
    { t: 'El 0', ok: true },
    { t: 'El 3', ok: true },
    { t: 'El 15', ok: false },
    { t: 'La letra A', ok: false },
    { t: 'El signo +', ok: false }
  ],
  acaba: ['Mi edad se escribe con … cifra, porque…', 'Un número de dos cifras que me gusta es…'],
  habla: 'Decid a vuestro compañero un número muy largo, como un teléfono inventado, y que cuente cuántas cifras tiene.',
  rel: { parecida: [], contraria: [], familia: [], mas: ['número', 'letra', 'signo'] }
});

PALABRA({
  id: 'docena', palabra: 'docena', silabas: ['do', 'ce', 'na'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 19, bloque: 'pensar',
  def: 'Una docena son doce cosas juntas, como los huevos de una caja grande.',
  otro: null,
  pregunta: '¿Es una docena?',
  escena: { img: 'docena.webp', texto: 'Lucía va con su padre a comprar huevos. El tendero le da una caja con dos filas de seis huevos. Lucía los cuenta con el dedo: ¡doce! Han comprado una docena de huevos.' },
  contextos: [
    'En la frutería compramos una docena de naranjas.',
    'En mi clase hay más de una docena de niñas.',
    'El pastelero ha hecho una docena de magdalenas.'
  ],
  gesto: 'Abre las dos manos, con los diez dedos, y luego levanta dos dedos más.',
  sentido: [
    { t: 'Compré una docena de huevos y, al contarlos, había doce.', ok: true, por: 'Una docena son doce.' },
    { t: 'Una docena de lápices son tres lápices.', ok: false, por: 'Tres es muy poco: una docena son doce.' },
    { t: 'Seis y seis hacen una docena.', ok: true, por: 'Seis y seis son doce.' },
    { t: 'Tengo una docena de manos.', ok: false, por: 'Tienes dos manos, no doce.' }
  ],
  ejemplos: [
    { t: '12 huevos', ok: true },
    { t: '12 lápices', ok: true },
    { t: '6 pares de calcetines', ok: true },
    { t: '10 huevos', ok: false },
    { t: '6 lápices', ok: false },
    { t: '20 caramelos', ok: false }
  ],
  acaba: ['Si tengo una docena de cromos y regalo dos, me quedan…', 'Algo de lo que hay una docena en mi casa es…'],
  habla: 'Buscad en la clase algo de lo que haya una docena justa. ¿Lo habéis contado bien?',
  rel: { parecida: [], contraria: [], familia: ['doce'], mas: ['par', 'decena', 'media docena'] }
});

PALABRA({
  id: 'malgastar', palabra: 'malgastar', silabas: ['mal', 'gas', 'tar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 19, bloque: 'pensar',
  def: 'Malgastar es gastar algo sin sentido, usando más de lo que hace falta o tirándolo.',
  otro: null,
  escena: { img: 'malgastar.webp', texto: 'Marta se lava los dientes con el grifo abierto. El agua corre y corre por el lavabo, y nadie la usa. Su hermano cierra el grifo y dice: «¡Así se va mucha agua!». Marta estaba malgastando el agua.' },
  contextos: [
    'No malgastes papel: usa la hoja por los dos lados.',
    'Mi tío malgastó su dinero en un juguete que se rompió enseguida.',
    'Dejar la luz encendida sin nadie en el cuarto es malgastar.'
  ],
  gesto: 'Haz como que tiras puñados de algo por encima del hombro, sin mirar.',
  sentido: [
    { t: 'Dejé la tele encendida toda la tarde sin verla: malgasté luz.', ok: true, por: 'Gastó luz sin que sirviera para nada.' },
    { t: 'Malgasté agua: cerré el grifo mientras me enjabonaba.', ok: false, por: 'Cerrar el grifo es ahorrar agua.' },
    { t: 'Malgastó toda la paga en chucherías que tiró sin probar.', ok: true, por: 'Gastó el dinero sin sentido.' },
    { t: 'Malgasté el dinero comprando el pan que necesitábamos.', ok: false, por: 'Si hacía falta, el dinero está bien gastado.' }
  ],
  ejemplos: [
    { t: 'Dejar el grifo abierto sin usar el agua', ok: true },
    { t: 'Tirar media hoja de papel en blanco', ok: true },
    { t: 'Encender la luz con el sol entrando por la ventana', ok: true },
    { t: 'Cerrar el grifo mientras te enjabonas', ok: false },
    { t: 'Comprar lo que de verdad hace falta', ok: false },
    { t: 'Usar la hoja por los dos lados', ok: false }
  ],
  acaba: ['En casa, para no malgastar agua, yo…', 'Una cosa que a veces malgastamos en clase es…'],
  habla: 'Pensad tres cosas que se malgastan en el cole. ¿Qué podéis hacer para que no pase?',
  rel: { parecida: ['derrochar'], contraria: ['ahorrar'], familia: ['gastar', 'gastado'], mas: ['tirar', 'desperdiciar', 'reciclar'] },
  fam: {
    si: [
      { p: 'gastar', t: 'Hoy no voy a ___ nada: guardo la paga en la hucha.' },
      { p: 'gastado', t: 'Mis zapatillas están muy ___ de tanto correr.' }
    ],
    no: [
      { p: 'gato', por: 'Un gato es un animal; no tiene que ver con usar dinero o cosas.' },
      { p: 'gaviota', por: 'Una gaviota es un pájaro del mar; no tiene que ver con usar dinero o cosas.' }
    ]
  }
});

PALABRA({
  id: 'caro', palabra: 'caro', silabas: ['ca', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 19, bloque: 'como-son',
  def: 'Algo es caro cuando cuesta mucho dinero.',
  otro: null,
  escena: { img: 'caro.webp', texto: 'En la juguetería, Nora y su madre miran un patinete. En la etiqueta pone 90 euros. Su madre dice: «Es mucho dinero; no nos llega». El patinete es caro.' },
  contextos: [
    'Las entradas del circo eran caras, así que fuimos solo una vez.',
    'Un coche nuevo es muy caro.',
    'En el aeropuerto, una botella de agua es más cara que en la tienda del barrio.'
  ],
  gesto: 'Coge un billete imaginario tras otro y amontónalos muy alto con la mano.',
  sentido: [
    { t: 'Esa bici cuesta muchísimo: es muy cara.', ok: true, por: 'Cuesta mucho dinero.' },
    { t: 'El chicle es caro: cuesta solo unos céntimos.', ok: false, por: 'Si cuesta muy poco, es barato.' },
    { t: 'No compramos el juguete porque era muy caro.', ok: true, por: 'Costaba más de lo que tenían.' },
    { t: 'Es tan caro que me llega con una moneda de la hucha.', ok: false, por: 'Si llega con una moneda, es barato.' }
  ],
  ejemplos: [
    { t: 'Un coche nuevo', ok: true },
    { t: 'Una casa', ok: true },
    { t: 'Un viaje en avión', ok: true },
    { t: 'Un chicle', ok: false },
    { t: 'Un lápiz', ok: false },
    { t: 'Una pegatina', ok: false }
  ],
  acaba: ['Algo muy caro que me gustaría tener es…', 'Si algo es demasiado caro, mi familia…'],
  habla: '¿Qué cosas caras hay en una casa? Haced una lista entre los dos, de la más cara a la menos.',
  rel: { parecida: ['que cuesta mucho'], contraria: ['barato'], familia: ['carísimo', 'encarecer'], mas: ['valioso', 'precio', 'dinero'] }
});

PALABRA({
  id: 'barato', palabra: 'barato', silabas: ['ba', 'ra', 'to'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 19, bloque: 'como-son',
  def: 'Algo es barato cuando cuesta poco dinero.',
  otro: null,
  escena: { img: 'barato.webp', texto: 'Otro día, en el mercadillo, Nora y su madre ven un patinete usado, pero bonito. Cuesta 10 euros. «¡Este sí nos llega!», dice su madre. Ese patinete es barato.' },
  contextos: [
    'En las rebajas, la ropa está más barata.',
    'Un lápiz es barato: lo puedo comprar con mi paga.',
    'En el mercadillo compramos fruta barata.'
  ],
  gesto: 'Deja caer una sola moneda imaginaria en la palma de la otra mano: «¡clinc!».',
  sentido: [
    { t: 'La pegatina es barata: cuesta muy poco.', ok: true, por: 'Cuesta poco dinero.' },
    { t: 'La casa nueva es tan barata que la pagamos con la paga.', ok: false, por: 'Una casa cuesta muchísimo: es cara.' },
    { t: 'En las rebajas encontré una camiseta barata.', ok: true, por: 'Costaba menos que otros días.' },
    { t: 'Este lápiz es barato: cuesta lo mismo que un coche.', ok: false, por: 'Un coche cuesta muchísimo; así sería caro.' }
  ],
  ejemplos: [
    { t: 'Un chicle', ok: true },
    { t: 'Un lápiz', ok: true },
    { t: 'Una pegatina', ok: true },
    { t: 'Un coche nuevo', ok: false },
    { t: 'Una casa', ok: false },
    { t: 'Un viaje en avión', ok: false }
  ],
  acaba: ['Algo barato que puedo comprar con mi paga es…', 'Si dos juguetes son iguales, elijo el más barato porque…'],
  habla: 'Si tuvieras dos euros, ¿qué cosa barata comprarías? Contádselo al compañero y decid por qué.',
  rel: { parecida: ['que cuesta poco'], contraria: ['caro'], familia: ['baratito', 'abaratar'], mas: ['económico', 'rebajas', 'gratis'] }
});

PALABRA({
  id: 'egoista', palabra: 'egoísta', silabas: ['e', 'go', 'ís', 'ta'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 19, bloque: 'convivir',
  def: 'Alguien es egoísta cuando solo piensa en lo suyo y no en lo que necesitan los demás.',
  otro: null,
  escena: { img: 'egoista.webp', texto: 'En la mesa hay plastilina para los cuatro del equipo. Leo coge toda la de colores y la pone delante de él. Los demás se quedan solo con la blanca. Leo ha sido egoísta.' },
  contextos: [
    'No seas egoísta: deja que tu hermano juegue también con la pelota.',
    'En el cuento, el rey egoísta guardaba toda la comida para él.',
    'Coger el último trozo de tarta sin preguntar es un poco egoísta.'
  ],
  gesto: 'Rodea con los brazos un montón imaginario sobre la mesa y apártalo de los demás.',
  sentido: [
    { t: 'Lucas fue egoísta: se comió todas las galletas y no dejó ninguna a su hermana.', ok: true, por: 'Pensó solo en él.' },
    { t: 'Fue egoísta: repartió sus cromos entre todos sus amigos.', ok: false, por: 'Repartir es pensar en los demás: eso es ser generoso.' },
    { t: 'Fui un poco egoísta: no presté mis rotuladores aunque a Ana le faltaban.', ok: true, por: 'No pensó en lo que Ana necesitaba.' },
    { t: 'Es egoísta porque siempre ayuda a recoger la clase.', ok: false, por: 'Ayudar a todos es pensar en los demás.' }
  ],
  ejemplos: [
    { t: 'Quedarte los columpios para ti solo', ok: true },
    { t: 'No pasar nunca la pelota en el partido', ok: true },
    { t: 'Coger el trozo más grande sin preguntar', ok: true },
    { t: 'Partir el bocadillo con quien no tiene', ok: false },
    { t: 'Dejar tu turno a un compañero que tiene prisa', ok: false },
    { t: 'Prestar tus colores', ok: false }
  ],
  acaba: ['Una vez fui un poco egoísta cuando…', 'Si un amigo es egoísta conmigo, yo le digo…'],
  habla: '¿Está bien pensar a veces en ti? ¿Cuándo pensar solo en ti es ser egoísta? Habladlo con vuestro compañero.',
  rel: { parecida: ['tacaño'], contraria: ['generoso'], familia: ['egoísmo'], mas: ['compartir', 'avaricioso', 'solidario'] }
});
```

## La pieza de la semana: `mal-`, `bien-`

Sale cuando `malgastar` ya está presentada (regla P2). Todos los ejemplos se desmontan en «palabra que
ya sé + pieza». Para que se desmonte, «bienvenido» sale de «venido» (de venir).

```js
PIEZA({
  id: 'mal-bien', curso: 2, semana: 19, tipo: 'prefijo', forma: 'mal-, bien-',
  idea: 'Con mal- algo sale o está mal; con bien-, está bien: gastar, malgastar.',
  ancla: ['malgastar'],
  ejemplos: [
    { a: 'gastar', b: 'malgastar', t: 'Si gasto el agua mal, sin que sirva, la malgasto.' },
    { a: 'educado', b: 'maleducado', t: 'Quien no se porta de forma educada es un maleducado.' },
    { a: 'estar', b: 'malestar', t: 'Cuando me duele la tripa y no estoy bien, siento malestar.' },
    { a: 'estar', b: 'bienestar', t: 'Después de un baño calentito siento bienestar: estoy bien.' },
    { a: 'venido', b: 'bienvenido', t: 'Si has venido y nos alegra que estés aquí, eres bienvenido.' }
  ],
  prueba: [
    { t: '«Malhumorado» es quien está de mal humor.', ok: true, por: 'Mal y humor: de mal humor.' },
    { t: '«Maleta» es algo que está mal.', ok: false, por: 'Empieza por mal, pero una maleta es una bolsa grande para viajar.' },
    { t: '«Malpensado» es quien piensa mal de los demás.', ok: true, por: 'Mal y pensado: piensa mal.' },
    { t: '«Malabares» son cosas que salen mal.', ok: false, por: 'Empieza por mal, pero los malabares son un juego de lanzar pelotas sin que se caigan.' }
  ],
  habla: '¿Cuándo sentís bienestar? ¿Y malestar? Contádselo a vuestro compañero con un ejemplo de cada uno.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** cifra, docena, malgastar, caro, barato, egoísta.
- `cifra` es un nombre de los enunciados («un número de dos cifras»). Frente a `número`: el 15 es un
  número con dos cifras; por eso «El 15» es el no-ejemplo importante. Un `acaba` deja el hueco «…» en
  mitad de la frase para que digan cuántas. Sin pregunta de `relaciona` y sin `fam`.
- `docena`: sus ejemplos van por parejas (12 huevos / 10 huevos, 12 lápices / 6 lápices). «6 lápices»
  es media docena: se puede decir. Sin pregunta de `relaciona` («doce» es de su familia) y sin `fam`
  (regla F10: «doce» no comparte significado con la docena tanto como para una frase de hueco).
- `malgastar` es la ancla de la pieza `mal-, bien-`. Su contraria es `ahorrar` (1.º, semana 30), que ya
  la tenía como contraria: se preguntan la una a la otra. `fam`: «gastar» y «gastado»; las intrusas,
  «gato» y «gaviota».
- `caro` y `barato` son contrarias y **comparten historia y niña** (Nora y su madre buscan un patinete:
  la juguetería y el mercadillo): se presentan en días distintos y en ese orden (marca `sep` común
  `caro-barato`). Las dos imágenes, con Nora y su madre. Comparten los seis ejemplos, al revés, y se
  preguntan la una a la otra en `relaciona`. Sin `fam` (regla F10). Las cifras de euros son números
  redondos para que no haga falta saber de dinero.
- `egoísta`: su contraria es `generoso` (semana 3), que ya la tenía de contraria. La escena dice «ha
  sido egoísta» (lo que hizo), no «es egoísta», para no dejar a nadie como «el egoísta»; el `habla`
  separa pensar en ti, que está bien, de pensar **solo** en ti. Sin `fam` (regla F10).
- Punto 119: «malgastar», «caro» y «egoísta» ya salían en fichas hechas (`ahorrar`, `valioso` y
  `generoso`). Las tres son contrarias de verdad o ya estaban en `rel.mas`: no cambia nada.
- **`familia`:** solo la lleva malgastar. **Cuenta de 2.º: 56 de 114.**
- **Gestos cercanos a vigilar:** `cifra` (dibujar números en el aire) y `numerar` (semana 11);
  `docena` (diez dedos y dos más) y `doble` (1.º, dedos levantados); `egoísta` (abrazar un montón) y
  `valioso` (1.º, apretar un tesoro contra el pecho); `barato` (una moneda que cae) y `escaso` (1.º).
  No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** `educado` es de 1.º (semana 26) y ya tenía «maleducado» en su familia. En `prueba`,
  los «no» empiezan por «mal» sin llevar la pieza (maleta, malabares), como pide la norma.
