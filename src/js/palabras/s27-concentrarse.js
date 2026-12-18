PALABRA({
  id: 'concentrarse', palabra: 'concentrarse', silabas: ['con', 'cen', 'trar', 'se'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 27, orden: 3, bloque: 'pensar',
  def: 'Te concentras cuando pones toda tu atención en una sola cosa y no te distraes.',
  otro: null,
  escena: { img: 'concentrarse.webp', texto: 'Gabriel está haciendo un puzle de cien piezas. Su hermana pone música y su perro ladra. Pero Gabriel no levanta la vista y busca la pieza que falta. ¡Está muy concentrado!' },
  contextos: [
    'En casa, cuando hago los deberes, apago la tele para concentrarme.',
    'En clase, en la hora de lectura, todos estamos concentrados en nuestro libro.',
    'En el río, el señor que pescaba estaba tan concentrado que no nos oyó.'
  ],
  gesto: 'Pon las manos a los lados de los ojos, como las anteojeras de un caballo, y mira solo al frente.',
  sentido: [
    { t: 'Me concentro tanto pintando que no oigo que me llaman.', ok: true, por: 'Toda su atención está en pintar.' },
    { t: 'Me concentré en la ficha mientras hablaba con todos y miraba por la ventana.', ok: false, por: 'Si haces muchas cosas a la vez, te distraes.' },
    { t: 'La portera se concentra en la pelota para pararla.', ok: true, por: 'Solo mira la pelota.' },
    { t: 'Estaba muy concentrado en la carrera, así que me puse a contar las nubes.', ok: false, por: 'Contar nubes es distraerse de la carrera.' }
  ],
  ejemplos: [
    { t: 'Mirar solo la pelota antes de chutar', ok: true },
    { t: 'Leer sin hacer caso al ruido', ok: true },
    { t: 'Pensar en silencio una suma difícil', ok: true },
    { t: 'Mirar a todos lados mientras te hablan', ok: false },
    { t: 'Jugar con el estuche mientras la maestra explica', ok: false },
    { t: 'Ver la tele mientras haces los deberes', ok: false }
  ],
  acaba: ['Me concentro mejor cuando…', 'Si alguien se está concentrando, yo…'],
  habla: 'Contad entre los dos qué os distrae más y qué os ayuda a concentraros.',
  rel: { parecida: [], contraria: ['distraerse'], familia: ['concentración', 'concentrado'], mas: ['fijarse', 'atención', 'despistarse'] }
});
