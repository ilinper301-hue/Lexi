PALABRA({
  id: 'planeta', palabra: 'planeta', silabas: ['pla', 'ne', 'ta'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 30, orden: 1, bloque: 'medio', sep: 'planeta-medio-ambiente',
  def: 'Un planeta es un mundo enorme y redondo que gira alrededor del sol, como la Tierra.',
  otro: null,
  escena: { img: 'planeta.webp', texto: 'Por la noche, Alba mira el cielo con su abuelo. Ve un punto que brilla mucho y no parpadea. «No es una estrella», le dice el abuelo. «Es Venus: otro planeta, como la Tierra».' },
  contextos: [
    'En casa tengo un libro con fotos de todos los planetas.',
    'En clase hicimos los planetas con bolas de papel y pintura.',
    'En el campo, de noche, a veces se ve un planeta brillando como una estrella.'
  ],
  gesto: 'Deja un puño quieto y haz que la otra mano, cerrada, dé vueltas despacio a su alrededor.',
  sentido: [
    { t: 'Vivimos en un planeta que se llama Tierra.', ok: true, por: 'La Tierra es nuestro planeta.' },
    { t: 'Mi planeta favorito es la Luna.', ok: false, por: 'La Luna no es un planeta: gira alrededor de la Tierra.' },
    { t: 'Marte es un planeta rojo que está muy lejos.', ok: true, por: 'Marte es otro mundo que gira alrededor del sol.' },
    { t: 'Encontré un planeta en el jardín y lo metí en un bote.', ok: false, por: 'Un planeta es enorme: no cabe en un bote.' }
  ],
  ejemplos: [
    { t: 'La Tierra', ok: true },
    { t: 'Marte', ok: true },
    { t: 'Júpiter', ok: true },
    { t: 'La Luna', ok: false },
    { t: 'El Sol', ok: false },
    { t: 'Un balón', ok: false }
  ],
  pregunta: '¿Es un planeta?',
  acaba: ['Si pudiera viajar a otro planeta, me llevaría…', 'Tenemos que cuidar nuestro planeta porque…'],
  habla: 'Imaginad entre los dos un planeta inventado. ¿Cómo es y quién vive allí?',
  rel: { parecida: ['mundo'], contraria: [], familia: ['planetario'], mas: ['Tierra', 'Luna', 'Sol', 'estrella'] }
});
