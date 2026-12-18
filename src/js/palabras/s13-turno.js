PALABRA({
  id: 'turno', palabra: 'turno', silabas: ['tur', 'no'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 13, orden: 6, bloque: 'convivir',
  def: 'El turno es el momento en que te toca a ti hacer algo, después de otros.',
  otro: null,
  escena: { img: 'turno.webp', texto: 'En el tobogán del parque hay una fila de niños. Mateo espera detrás de una niña con coletas. Ella se tira, ¡zas!, y Mateo sube la escalera. Por fin es su turno.' },
  contextos: [
    'En la asamblea hablamos por turnos: primero Ana, luego Iker.',
    'En la frutería cogemos un número y esperamos nuestro turno.',
    'Esta noche es mi turno de poner la mesa.'
  ],
  gesto: 'Pasa con las dos manos una pelota imaginaria al compañero de al lado.',
  sentido: [
    { t: 'Esperé mi turno en la fila del columpio.', ok: true, por: 'Esperó hasta que le tocó.' },
    { t: 'Me colé delante de todos porque era mi turno.', ok: false, por: 'Colarse es saltarse el turno de los demás.' },
    { t: 'Cuando acabó Lía, fue el turno de Pablo para leer.', ok: true, por: 'Después de ella, le tocaba a él.' },
    { t: 'Jugamos a la oca y tiré yo todas las veces, porque era mi turno.', ok: false, por: 'Cada uno tira cuando le toca, no todas las veces.' }
  ],
  ejemplos: [
    { t: 'Esperar en la fila del tobogán', ok: true },
    { t: 'Levantar la mano y esperar para hablar', ok: true },
    { t: 'Tirar el dado cuando acaba tu compañero', ok: true },
    { t: 'Colarse en la fila', ok: false },
    { t: 'Hablar todos a la vez', ok: false },
    { t: 'Coger el dado y no soltarlo', ok: false }
  ],
  pregunta: '¿Respeta el turno?',
  acaba: ['En la fila espero mi turno porque…', 'Si alguien se salta mi turno, yo…'],
  habla: '¿En qué juegos hay que esperar tu turno? Díselos a tu compañero.',
  rel: { parecida: ['vez'], contraria: [], familia: ['turnarse'] }
});
