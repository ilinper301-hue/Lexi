PALABRA({
  id: 'plan', palabra: 'plan', silabas: ['plan'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 29, orden: 1, bloque: 'pensar',
  def: 'Un plan es lo que pensamos hacer, y en qué orden, antes de empezar.',
  otro: null,
  escena: { img: 'plan.webp', texto: 'Es sábado por la mañana. Iker y su madre se sientan a pensar: primero, al mercado; después, al parque; y por la tarde, a ver a los abuelos. Iker lo dibuja en un papel. ¡Ya tienen un plan para todo el día!' },
  contextos: [
    'En casa hicimos un plan para el cumpleaños de mi hermana: globos, tarta y juegos.',
    'En clase, antes de hacer el mural, hacemos un plan: quién pinta y quién recorta.',
    'En el campo, antes de la excursión, el monitor nos contó el plan del día.'
  ],
  gesto: 'Con un dedo, salta de un punto a otro de la mesa, como en un mapa: aquí, luego aquí y luego aquí.',
  sentido: [
    { t: 'Antes de construir la cabaña, hicimos un plan: primero las ramas y después el techo.', ok: true, por: 'Pensaron qué hacer, y en qué orden, antes de empezar.' },
    { t: 'Hicimos el plan de la excursión cuando ya habíamos vuelto a casa.', ok: false, por: 'El plan se hace antes de empezar, no al acabar.' },
    { t: 'Mi plan para el recreo es comerme el bocadillo y luego jugar a la comba.', ok: true, por: 'Es lo que piensa hacer, y en qué orden.' },
    { t: 'Me tropecé sin querer: ese era mi plan.', ok: false, por: 'Lo que pasa sin querer no se ha pensado antes.' }
  ],
  ejemplos: [
    { t: 'Pensar el sábado qué vais a hacer el domingo', ok: true },
    { t: 'Decidir antes del partido quién será el portero', ok: true },
    { t: 'Apuntar los pasos para hacer una tarta antes de empezar', ok: true },
    { t: 'Un estornudo', ok: false },
    { t: 'Caerte de la bici sin querer', ok: false },
    { t: 'Algo que ya pasó ayer', ok: false }
  ],
  pregunta: '¿Es un plan?',
  acaba: ['Mi plan para este fin de semana es…', 'Antes de hacer un dibujo grande, mi plan es…'],
  habla: 'Haced entre los dos un plan para una tarde de lluvia: ¿qué haréis primero, y después?',
  rel: { parecida: ['lo que vamos a hacer'], contraria: [], familia: ['planear', 'planificar'], mas: ['idea', 'proponer', 'organizar'] }
});
