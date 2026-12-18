PALABRA({
  id: 'vacio', palabra: 'vacío', silabas: ['va', 'cí', 'o'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 17, orden: 5, bloque: 'como-son', sep: 'lleno-vacio',
  def: 'Algo está vacío cuando no tiene nada dentro.',
  otro: null,
  escena: { img: 'vacio.webp', texto: 'Teo abre la caja de galletas para merendar. Mete la mano, pero no toca nada. Mira dentro: no queda ni una miga. ¡La caja está vacía!' },
  contextos: [
    'El frigorífico está vacío: hay que ir a comprar.',
    'El sábado, el colegio está vacío.',
    'En invierno, la playa está vacía.'
  ],
  gesto: 'Pon una mano como un vaso, dale la vuelta y sacúdela: no cae nada.',
  sentido: [
    { t: 'Me bebí todo el zumo y el vaso quedó vacío.', ok: true, por: 'No queda nada dentro.' },
    { t: 'La mochila está vacía: lleva todos mis libros.', ok: false, por: 'Si lleva libros, no está vacía.' },
    { t: 'Al final de la fiesta, el plato de patatas estaba vacío.', ok: true, por: 'Se comieron todas.' },
    { t: 'La pecera está vacía: tiene agua y dos peces.', ok: false, por: 'Con agua y peces tiene cosas dentro.' }
  ],
  ejemplos: [
    { t: 'Una caja sin nada dentro', ok: true },
    { t: 'Una piscina sin agua', ok: true },
    { t: 'Un cajón donde no queda nada', ok: true },
    { t: 'Un vaso de agua hasta arriba', ok: false },
    { t: 'Un autobús sin sitio para sentarse', ok: false },
    { t: 'Una botella con un poco de agua', ok: false }
  ],
  acaba: ['Sé que la caja está vacía porque…', 'Si el frigorífico está vacío, hay que…'],
  habla: 'Busca en la clase algo vacío. ¿Qué podríamos meter dentro?',
  rel: { parecida: ['sin nada dentro'], contraria: ['lleno'], familia: ['vaciar'] }
});
