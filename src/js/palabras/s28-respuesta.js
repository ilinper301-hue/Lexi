PALABRA({
  id: 'respuesta', palabra: 'respuesta', silabas: ['res', 'pues', 'ta'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 28, orden: 1, bloque: 'pensar', sep: 'respuesta-resultado',
  def: 'Una respuesta es lo que dices o escribes cuando alguien te hace una pregunta.',
  otro: null,
  escena: { img: 'respuesta.webp', texto: 'La maestra pregunta: «¿Qué animal hace muuu?». Muchos niños levantan la mano. Clara dice: «¡La vaca!». ¡Esa es la respuesta!' },
  contextos: [
    'En casa le escribí una carta a mi abuela y ya tengo su respuesta.',
    'En clase escribimos la respuesta debajo de cada pregunta.',
    'En la calle, le pregunté la hora a un señor y su respuesta fue: «Las cinco».'
  ],
  gesto: 'Escribe con el dedo en la mesa, debajo de una raya imaginaria, como si rellenaras un hueco.',
  sentido: [
    { t: '«¿Cuántas patas tiene un perro?». «Cuatro». Esa es la respuesta.', ok: true, por: '«Cuatro» es lo que se dice a esa pregunta.' },
    { t: 'Escribí la respuesta antes de que nadie me hiciera ninguna pregunta.', ok: false, por: 'Una respuesta va después de una pregunta.' },
    { t: 'Levanté la mano para dar la respuesta del acertijo.', ok: true, por: 'Iba a decir lo que contesta al acertijo.' },
    { t: 'La respuesta es la pregunta que hace la maestra.', ok: false, por: 'La pregunta la hace la maestra; la respuesta la damos nosotros.' }
  ],
  ejemplos: [
    { t: '«Rojo», cuando te preguntan de qué color es tu jersey', ok: true },
    { t: '«Sí, gracias», cuando te ofrecen agua', ok: true },
    { t: '«Siete años», cuando te preguntan tu edad', ok: true },
    { t: '«¿Dónde está mi lápiz?»', ok: false },
    { t: '«¿Vienes a jugar?»', ok: false },
    { t: '«¡Hola!», al llegar, sin que nadie te pregunte nada', ok: false }
  ],
  pregunta: '¿Es una respuesta?',
  acaba: ['Si me preguntan qué quiero ser de mayor, mi respuesta es…', 'Cuando no sé la respuesta, puedo…'],
  habla: 'Hazle una pregunta a tu compañero sobre su fin de semana. Escucha bien su respuesta y luego cambiáis.',
  rel: { parecida: ['contestación'], contraria: ['pregunta'], familia: ['responder'], mas: ['contestar', 'solución', 'resultado'] }
});
