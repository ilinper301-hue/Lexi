PALABRA({
  id: 'proponer', palabra: 'proponer', silabas: ['pro', 'po', 'ner'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 21, orden: 2, bloque: 'pensar', sep: 'opinar-proponer',
  def: 'Proponer es contar a los demás una idea para hacer algo, por si quieren hacerla.',
  otro: null,
  escena: { img: 'proponer.webp', texto: 'Llueve y no se puede salir al recreo. Hugo mira a sus amigos y dice: «¿Y si jugamos a las adivinanzas?». Todos dicen que sí. Hugo ha propuesto un juego.' },
  contextos: [
    'En casa propuse merendar todos juntos en el balcón.',
    'La maestra nos propone dos cuentos y votamos uno.',
    'En el parque, mi amiga propuso jugar al escondite.'
  ],
  gesto: 'Con las dos manos, deja algo imaginario en el centro de la mesa y mira a los demás.',
  sentido: [
    { t: 'Propuse a mi familia ir al campo el domingo.', ok: true, por: 'Contó su idea por si querían ir.' },
    { t: 'Le propuse a Leo jugar a la pelota y lo obligué a jugar.', ok: false, por: 'Si propones, los demás pueden decir que no.' },
    { t: 'Ana propuso pintar el mural de azul, y lo votamos.', ok: true, por: 'Dio una idea para que los demás la pensaran.' },
    { t: 'Propuse que ayer fuera mi cumpleaños.', ok: false, por: 'Lo que ya pasó no se propone: se propone lo que se puede hacer.' }
  ],
  ejemplos: [
    { t: '«¿Y si hacemos una cabaña con cojines?»', ok: true },
    { t: '«Podemos regar las plantas entre todos, ¿os parece?»', ok: true },
    { t: '«¿Jugamos a las palmas en el recreo?»', ok: true },
    { t: '«¡Recoge ya los juguetes!»', ok: false },
    { t: '«Este cuento es precioso»', ok: false },
    { t: '«Ayer jugamos a las palmas»', ok: false }
  ],
  acaba: ['Para el recreo de mañana propongo… porque…', 'Si propongo algo y a los demás no les gusta, …'],
  habla: 'Propón a tu compañero un juego para un día de lluvia. ¿Le parece bien?',
  rel: { parecida: ['dar una idea'], contraria: [], familia: ['propuesta'], mas: ['sugerir', 'decidir', 'mandar'] }
});
