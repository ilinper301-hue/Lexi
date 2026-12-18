PALABRA({
  id: 'durante', palabra: 'durante', silabas: ['du', 'ran', 'te'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 19, orden: 2, bloque: 'pensar', sep: 'antes-durante',
  def: 'Decimos «durante» para contar lo que pasa todo el rato que dura otra cosa.',
  otro: null,
  escena: { img: 'durante.webp', texto: 'Mario y su abuela van al cine. Se apagan las luces y empieza la película. Mario come palomitas sin parar, hasta que se encienden las luces. Mario come palomitas durante toda la película.' },
  contextos: [
    'En casa no vemos la tele durante la cena.',
    'Durante el recreo jugamos al pilla-pilla.',
    'Los osos duermen durante el invierno.'
  ],
  gesto: 'Pon las dos manos de canto, separadas, como las paredes de una caja, y quédate así un ratito.',
  sentido: [
    { t: 'Durante la clase de música cantamos tres canciones.', ok: true, por: 'Las canciones fueron en el rato que duró la clase.' },
    { t: 'Durante el viaje en coche, me quedé en casa todo el rato.', ok: false, por: 'Si te quedas en casa, no vas en el viaje.' },
    { t: 'Llovió durante todo el partido y acabamos empapados.', ok: true, por: 'Llovió todo el rato que duró el partido.' },
    { t: 'Durante el baño, no me mojé ni un poquito.', ok: false, por: 'Mientras te bañas, estás mojado.' }
  ],
  ejemplos: [
    { t: 'Dormir durante la noche', ok: true },
    { t: 'Aplaudir durante la canción', ok: true },
    { t: 'Llevar el casco durante el paseo en bici', ok: true },
    { t: 'Hacer un dibujo entero durante un parpadeo', ok: false },
    { t: 'Leer un cuento entero durante un estornudo', ok: false },
    { t: 'Estar seco durante el baño', ok: false }
  ],
  pregunta: '¿Está bien dicho con «durante»?',
  acaba: ['Durante el recreo, a mí me gusta…', 'Durante las vacaciones, yo…'],
  habla: '¿Qué haces durante el viaje de tu casa al cole? Cuéntaselo a tu compañero.',
  rel: { parecida: [], contraria: [], familia: ['durar', 'duración'], mas: ['mientras', 'antes'] }
});
