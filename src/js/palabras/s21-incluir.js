PALABRA({
  id: 'incluir', palabra: 'incluir', silabas: ['in', 'clu', 'ir'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 21, orden: 6, bloque: 'convivir',
  def: 'Incluir es hacer sitio a alguien en un juego o en un grupo para que esté con todos.',
  otro: null,
  escena: { img: 'incluir.webp', texto: 'En el recreo, unos niños saltan a la comba. Nadia, la niña nueva, los mira desde lejos. Pablo se acerca y le dice: «¿Saltas con nosotros?». Pablo ha incluido a Nadia en el juego.' },
  contextos: [
    'En casa, mis hermanos mayores me incluyen en sus juegos de mesa.',
    'En clase incluimos a todos cuando hacemos los grupos.',
    'En el parque, unos niños incluyeron a mi primo en su partido.'
  ],
  gesto: 'Mueve la mano hacia ti varias veces, como diciendo «¡ven con nosotros!».',
  sentido: [
    { t: 'Incluimos a Mario en el equipo, aunque llegó tarde.', ok: true, por: 'Le hicieron sitio para jugar con ellos.' },
    { t: 'Incluimos a Lucía y le dijimos que no podía jugar.', ok: false, por: 'Si no la dejas jugar, la dejas fuera.' },
    { t: 'La maestra incluyó a todos en la obra de teatro.', ok: true, por: 'Todos tenían un sitio en la obra.' },
    { t: 'Para incluir a mi amigo, me fui a jugar yo solo.', ok: false, por: 'Incluir es estar juntos, no irse solo.' }
  ],
  ejemplos: [
    { t: 'Invitar a jugar a un niño que está solo', ok: true },
    { t: 'Hacer sitio en la mesa a un compañero nuevo', ok: true },
    { t: 'Cambiar un poco el juego para que todos puedan jugar', ok: true },
    { t: 'Decir «tú no juegas»', ok: false },
    { t: 'Jugar siempre con los mismos y no dejar entrar a nadie', ok: false },
    { t: 'Mirar desde lejos cómo juegan otros', ok: false }
  ],
  acaba: ['Para incluir a un niño nuevo, yo…', 'Me gusta que me incluyan porque…'],
  habla: 'Pensad juntos un juego en el que puedan jugar todos los de la clase.',
  rel: { parecida: ['dejar jugar'], contraria: ['dejar fuera'], familia: ['incluido'], mas: ['excluir', 'apartar', 'invitar'] }
});
