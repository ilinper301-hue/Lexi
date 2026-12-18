PALABRA({
  id: 'entre', palabra: 'entre', silabas: ['en', 'tre'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 12, orden: 1, bloque: 'pensar',
  def: 'Decimos «entre» cuando algo está en medio de dos cosas: una a cada lado.',
  otro: 'También quiere decir «juntos»: entre todos, recogemos la clase.',
  escena: { img: 'entre.webp', texto: 'Lucas ve una película en el sofá con sus padres. Su madre se sienta a un lado y su padre al otro. Lucas se acurruca en el hueco del medio. Lucas está sentado entre los dos.' },
  contextos: [
    'Dibuja una flor entre los dos árboles.',
    'El río pasa entre las dos montañas.',
    'La panadería está entre la farmacia y el quiosco.'
  ],
  gesto: 'Abre dos dedos de una mano, como una V, y mete en medio un dedo de la otra.',
  sentido: [
    { t: 'El jamón va entre las dos rebanadas de pan.', ok: true, por: 'Está en medio: un pan a cada lado.' },
    { t: 'Me senté entre mi hermano y mi hermana, pero los dos estaban al mismo lado.', ok: false, por: 'Para estar entre, uno tiene que estar a cada lado.' },
    { t: 'El martes está entre el lunes y el miércoles.', ok: true, por: 'Va en medio de los dos.' },
    { t: 'El 5 está entre el 8 y el 9.', ok: false, por: 'El 5 va antes que el 8: no está en medio.' }
  ],
  ejemplos: [
    { t: 'El 2, entre el 1 y el 3', ok: true },
    { t: 'La nariz, entre los dos ojos', ok: true },
    { t: 'El jueves, entre el miércoles y el viernes', ok: true },
    { t: 'El 7, entre el 1 y el 2', ok: false },
    { t: 'El zapato, entre los dos ojos', ok: false },
    { t: 'El domingo, entre el lunes y el martes', ok: false }
  ],
  pregunta: '¿Está bien dicho con «entre»?',
  acaba: ['En mi mesa, entre el estuche y el cuaderno, hay…', 'En la fila, yo estoy entre… y…'],
  habla: 'Mira la clase y di qué hay entre la puerta y la pizarra. Tu compañero busca otra cosa.',
  rel: { parecida: ['en medio'], contraria: [], familia: [] }
});
