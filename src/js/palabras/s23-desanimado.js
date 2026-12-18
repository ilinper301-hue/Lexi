PALABRA({
  id: 'desanimado', palabra: 'desanimado', silabas: ['de', 'sa', 'ni', 'ma', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 23, orden: 5, bloque: 'sentir',
  def: 'Estás desanimado cuando has perdido las ganas y piensas que algo no te va a salir.',
  otro: null,
  escena: { img: 'desanimado.webp', texto: 'Pablo lleva toda la semana entrenando para la carrera del cole. Hoy ha llegado el último. Se sienta en un banco, con la cabeza baja, y dice: «No quiero correr nunca más». Pablo está desanimado.' },
  contextos: [
    'En casa, mi hermana estaba desanimada porque su torre de bloques se caía una y otra vez.',
    'En clase, cuando un dibujo no me sale, a veces me siento desanimado.',
    'En la piscina, Leo estaba desanimado porque todavía no sabía flotar.'
  ],
  gesto: 'Deja caer los hombros y la cabeza, despacio, con un suspiro.',
  sentido: [
    { t: 'Estaba desanimada porque mi planta no crecía, y ya no quería regarla.', ok: true, por: 'Perdió las ganas porque pensaba que no iba a salir.' },
    { t: 'Estaba tan desanimado que salté de alegría.', ok: false, por: 'Si saltas de alegría, estás contento, no desanimado.' },
    { t: 'Después de perder tres partidos, el equipo estaba desanimado.', ok: true, por: 'Ya no tenían ganas de seguir.' },
    { t: 'Me puse desanimado porque el puzle me salió a la primera.', ok: false, por: 'Si te sale a la primera, no pierdes las ganas.' }
  ],
  ejemplos: [
    { t: 'Dejar el puzle porque no encuentras ninguna pieza', ok: true },
    { t: 'No tener ganas de jugar después de perder', ok: true },
    { t: 'Pensar «nunca me va a salir»', ok: true },
    { t: 'Querer jugar otra vez porque te ha encantado', ok: false },
    { t: 'Dar saltos de alegría', ok: false },
    { t: 'Gritar y patalear porque algo no te sale', ok: false }
  ],
  acaba: ['Me siento desanimado cuando…', 'Si un amigo está desanimado, le puedo decir…'],
  habla: 'Pensad entre los dos: ¿qué podemos hacer cuando estamos desanimados?',
  rel: { parecida: ['sin ganas'], contraria: [], familia: ['desanimarse', 'ánimo'], mas: ['animado', 'frustrado', 'triste'] }
});
