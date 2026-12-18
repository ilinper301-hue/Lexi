PALABRA({
  id: 'faltar', palabra: 'faltar', silabas: ['fal', 'tar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 13, orden: 1, bloque: 'pensar', sep: 'faltar-sobrar',
  def: 'Falta algo cuando no está y debería estar, o cuando no hay bastante para todos.',
  otro: 'También es no ir a un sitio: «Hoy ha faltado Raúl a clase».',
  escena: { img: 'faltar.webp', texto: 'Paula pone la mesa para cenar: en su casa son cuatro. Coloca un plato, dos, tres… y se queda mirando. Solo hay tres platos y son cuatro. Falta un plato.' },
  contextos: [
    'Tengo cinco cromos y quiero ocho: me faltan tres.',
    'Al puzle le falta una pieza y no lo podemos terminar.',
    'En el parque falta un columpio: se lo han llevado para arreglarlo.'
  ],
  gesto: 'Abre los brazos con las palmas hacia arriba y mira a los lados, buscando.',
  sentido: [
    { t: 'Somos seis y hay cinco sillas: falta una.', ok: true, por: 'No hay bastantes para todos.' },
    { t: 'Somos seis y hay ocho sillas: faltan dos.', ok: false, por: 'Hay más sillas que niños: no falta ninguna, sobran.' },
    { t: 'Al cuento le faltan las últimas páginas y no sé cómo acaba.', ok: true, por: 'Las páginas deberían estar y no están.' },
    { t: 'Me falta el zapato izquierdo: lo llevo puesto.', ok: false, por: 'Si lo lleva puesto, está: no falta.' }
  ],
  ejemplos: [
    { t: 'Cuatro niños y tres galletas', ok: true },
    { t: 'Una bici con una sola rueda', ok: true },
    { t: 'Un puzle sin una pieza', ok: true },
    { t: 'Cuatro niños y cuatro galletas', ok: false },
    { t: 'Cinco niños y ocho galletas', ok: false },
    { t: 'Un puzle con todas sus piezas', ok: false }
  ],
  pregunta: '¿Falta algo?',
  acaba: ['Somos veinte en clase y hay dieciocho lápices: faltan… porque…', 'Si a mi bici le falta una rueda, …'],
  habla: 'Mira la clase. ¿Falta algo que debería estar? Díselo a tu compañero.',
  rel: { parecida: [], contraria: ['sobrar'], familia: ['falta'], mas: ['hacer falta'] }
});
