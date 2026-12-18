PALABRA({
  id: 'fresco', palabra: 'fresco', silabas: ['fres', 'co'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 28, orden: 4, bloque: 'como-son',
  def: 'Un alimento es fresco cuando está recién hecho o recién cogido, y no lleva días guardado.',
  otro: 'También es el aire que da un poco de frío: «Por la mañana hace fresco».',
  escena: { img: 'fresco.webp', texto: 'Por la mañana, Samuel acompaña a su madre al mercado. El pescadero acaba de traer el pescado del puerto: brilla y huele a mar. «Queremos este», dice su madre. ¡Es pescado fresco!' },
  contextos: [
    'En casa, mi abuelo trae pan fresco de la panadería cada mañana.',
    'En el comedor del cole nos dan fruta fresca de postre.',
    'En el huerto cogemos lechugas frescas y nos las comemos ese mismo día.'
  ],
  gesto: 'Haz como que arrancas una zanahoria de la tierra y le das un mordisco.',
  sentido: [
    { t: 'Las fresas que cogimos esta mañana están muy frescas.', ok: true, por: 'Están recién cogidas.' },
    { t: 'Este pan está fresquísimo: lo compramos hace dos semanas.', ok: false, por: 'Con dos semanas, el pan ya está duro y pasado.' },
    { t: 'Mi tía vende huevos frescos de sus gallinas, puestos esta mañana.', ok: true, por: 'Son de hoy mismo.' },
    { t: 'La leche estaba muy fresca: olía mal y estaba agria.', ok: false, por: 'Si huele mal, está pasada, no fresca.' }
  ],
  ejemplos: [
    { t: 'Una lechuga recién cogida del huerto', ok: true },
    { t: 'Pan recién hecho', ok: true },
    { t: 'Un huevo puesto esta mañana', ok: true },
    { t: 'Un yogur abierto hace semanas', ok: false },
    { t: 'Una manzana arrugada de hace muchos días', ok: false },
    { t: 'Un pan duro de la semana pasada', ok: false }
  ],
  acaba: ['Un alimento fresco que me encanta es…', 'Sé que un alimento está fresco porque…'],
  habla: 'Contad entre los dos qué alimentos frescos habéis comido esta semana.',
  rel: { parecida: ['recién hecho'], contraria: ['pasado'], familia: ['frescura', 'refrescar'], mas: ['maduro', 'nuevo', 'caducado'] }
});
