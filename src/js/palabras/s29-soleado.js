PALABRA({
  id: 'soleado', palabra: 'soleado', silabas: ['so', 'le', 'a', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 29, orden: 3, bloque: 'como-son', sep: 'soleado-nublado',
  def: 'Un día está soleado cuando el sol brilla en el cielo y casi no hay nubes.',
  otro: null,
  escena: { img: 'soleado.webp', texto: 'Hugo se despierta y sube la persiana. El cielo está azul y el sol le calienta la cara. Coge la gorra y la crema para ir a la playa. ¡Hace un día soleado!' },
  contextos: [
    'En casa tendemos la ropa en los días soleados, porque se seca enseguida.',
    'En el cole, cuando el día está soleado, el recreo es en el patio grande.',
    'En la playa, en un día soleado, hay que ponerse crema y gorra.'
  ],
  gesto: 'Haz un círculo con los brazos por encima de la cabeza y abre los dedos, como rayos.',
  sentido: [
    { t: 'Era un día soleado y nos pusimos las gafas de sol.', ok: true, por: 'El sol brillaba mucho.' },
    { t: 'El día estaba muy soleado: el cielo estaba gris y lleno de nubes.', ok: false, por: 'Con el cielo gris y lleno de nubes, no se ve el sol.' },
    { t: 'Como la tarde estaba soleada, fuimos a merendar al parque.', ok: true, por: 'Hacía sol y se estaba bien fuera.' },
    { t: 'A medianoche, el cielo estaba soleadísimo.', ok: false, por: 'De noche no se ve el sol.' }
  ],
  ejemplos: [
    { t: 'Un cielo azul con el sol brillando', ok: true },
    { t: 'Una mañana de playa sin una sola nube', ok: true },
    { t: 'Una tarde en la que hay que llevar gorra', ok: true },
    { t: 'Un día gris de tormenta', ok: false },
    { t: 'Una mañana de niebla', ok: false },
    { t: 'Una noche estrellada', ok: false }
  ],
  acaba: ['En un día soleado, a mí me gusta…', 'Sé que el día está soleado porque…'],
  habla: 'Contad entre los dos qué hacéis en un día soleado y qué ropa os ponéis.',
  rel: { parecida: [], contraria: ['nublado'], familia: ['sol'], mas: ['despejado', 'caluroso', 'luminoso'] }
});
