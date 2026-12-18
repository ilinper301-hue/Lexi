PALABRA({
  id: 'util', palabra: 'útil', silabas: ['ú', 'til'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 18, orden: 4, bloque: 'como-son',
  def: 'Algo es útil cuando sirve para hacer algo o te ayuda.',
  otro: null,
  escena: { img: 'util.webp', texto: 'A Leo se le ha caído una canica debajo del sofá. No llega con la mano. Su abuela le da una regla larga y Leo la saca. ¡La regla ha sido muy útil!' },
  contextos: [
    'En casa, una linterna es útil cuando se va la luz.',
    'La goma de borrar es muy útil en clase.',
    'Por la calle, un paraguas es útil cuando llueve.'
  ],
  gesto: 'Haz como que clavas un clavo con un martillo: toc, toc.',
  sentido: [
    { t: 'Una mochila es útil para llevar los libros.', ok: true, por: 'Sirve para algo.' },
    { t: 'Un paraguas roto es muy útil cuando llueve.', ok: false, por: 'Si está roto, no sirve.' },
    { t: 'La linterna fue útil en la excursión de noche.', ok: true, por: 'Les ayudó a ver.' },
    { t: 'Las tijeras son útiles para beber agua.', ok: false, por: 'Las tijeras no sirven para beber.' }
  ],
  ejemplos: [
    { t: 'Un abrigo cuando hace frío', ok: true },
    { t: 'Una cuchara para tomar sopa', ok: true },
    { t: 'Una escalera para llegar arriba', ok: true },
    { t: 'Un tenedor para tomar sopa', ok: false },
    { t: 'Un bolígrafo sin tinta', ok: false },
    { t: 'Un globo pinchado', ok: false }
  ],
  acaba: ['Lo más útil de mi mochila es… porque…', 'Para ir de excursión es útil llevar… porque sirve para…'],
  habla: 'Busca en la clase algo útil y explica a tu compañero para qué sirve.',
  rel: { parecida: ['que sirve'], contraria: [], familia: ['utilizar'], mas: ['inútil', 'necesario', 'práctico'] }
});
