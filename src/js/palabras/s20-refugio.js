PALABRA({
  id: 'refugio', palabra: 'refugio', silabas: ['re', 'fu', 'gio'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 20, orden: 6, bloque: 'medio',
  def: 'Un refugio es un sitio donde te pones a salvo del frío, de la lluvia o del peligro.',
  otro: null,
  escena: { img: 'refugio.webp', texto: 'Leire pasea por el campo con su madre y empieza a llover fuerte. Ven una caseta de piedra con tejado y entran corriendo. Fuera cae mucha agua, pero dentro están secas. La caseta es su refugio.' },
  contextos: [
    'Cuando hay tormenta, mi gato busca refugio debajo de la cama.',
    'En la montaña hay refugios para los excursionistas.',
    'La madriguera es el refugio del conejo.'
  ],
  gesto: 'Haz una cueva con una mano y mete dentro dos dedos de la otra, que se esconden.',
  sentido: [
    { t: 'Cuando empezó la tormenta, nos refugiamos en un portal.', ok: true, por: 'En el portal estaban a salvo de la lluvia.' },
    { t: 'El ratón se metió en su refugio para que el gato lo cazara.', ok: false, por: 'Un refugio sirve para ponerse a salvo.' },
    { t: 'El nido es el refugio de los pajaritos.', ok: true, por: 'Allí están a salvo del frío y del peligro.' },
    { t: 'La cueva del oso es un buen refugio porque dentro llueve mucho.', ok: false, por: 'En un refugio estás a salvo de la lluvia.' }
  ],
  ejemplos: [
    { t: 'La madriguera de un conejo', ok: true },
    { t: 'Una cueva cuando hay tormenta', ok: true },
    { t: 'Un nido para los pajaritos', ok: true },
    { t: 'Un charco', ok: false },
    { t: 'Un campo abierto en plena tormenta', ok: false },
    { t: 'Una piedra pequeña', ok: false }
  ],
  pregunta: '¿Es un refugio?',
  acaba: ['El refugio de mi animal favorito es…', 'Si empieza a llover en la calle, busco refugio en…'],
  habla: 'Imagina que eres un animal del bosque. ¿Cómo sería tu refugio? Cuéntaselo a tu compañero.',
  rel: { parecida: ['escondite'], contraria: [], familia: ['refugiarse'], mas: ['madriguera', 'casa'] }
});
