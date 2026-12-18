PALABRA({
  id: 'separar', palabra: 'separar', silabas: ['se', 'pa', 'rar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 12, orden: 3, bloque: 'pensar',
  def: 'Separar es apartar cosas o personas que estaban juntas para que queden cada una por su lado.',
  otro: null,
  escena: { img: 'separar.webp', texto: 'Elsa saca del horno las galletas con su madre. Se han pegado unas a otras y parecen una sola galleta enorme. Con cuidado, Elsa las va apartando una a una. Ha separado las galletas.' },
  contextos: [
    'Separa las sílabas con palmadas: ma-ri-po-sa.',
    'En el partido, el árbitro separó a los dos jugadores que discutían.',
    'La gallina se separa un momento de sus pollitos para buscar comida.'
  ],
  gesto: 'Junta las dos manos y luego apártalas despacio hacia los lados.',
  sentido: [
    { t: 'Separé las dos hojas pegadas para poder escribir en una.', ok: true, por: 'Estaban juntas y ahora cada una va por su lado.' },
    { t: 'Separé los colores de mi plastilina mezclándolos todos.', ok: false, por: 'Mezclar es juntar; separar es apartar.' },
    { t: 'Separé un plátano del racimo para llevármelo al cole.', ok: true, por: 'Lo apartó de los demás.' },
    { t: 'Separé las piezas del puzle encajándolas todas.', ok: false, por: 'Encajarlas es unirlas, no separarlas.' }
  ],
  ejemplos: [
    { t: 'Despegar dos pegatinas que se han pegado', ok: true },
    { t: 'Apartar las galletas que se han juntado en la bandeja', ok: true },
    { t: 'Arrancar un plátano del racimo', ok: true },
    { t: 'Pegar dos hojas con pegamento', ok: false },
    { t: 'Atar dos cordones', ok: false },
    { t: 'Montar un tren con piezas', ok: false }
  ],
  acaba: ['Para separar dos hojas pegadas, yo…', 'Separamos a los dos perros porque…'],
  habla: 'Junta tus manos con las de tu compañero y luego separadlas. ¿Qué otras cosas se pueden separar?',
  rel: { parecida: ['apartar'], contraria: ['unir', 'juntar'], familia: ['separación', 'separado'] }
});
