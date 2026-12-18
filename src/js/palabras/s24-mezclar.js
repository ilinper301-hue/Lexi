PALABRA({
  id: 'mezclar', palabra: 'mezclar', silabas: ['mez', 'clar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 24, orden: 2, bloque: 'pensar',
  def: 'Mezclar es juntar cosas distintas y removerlas, hasta que quedan todas revueltas.',
  otro: null,
  escena: { img: 'mezclar.webp', texto: 'En clase de plástica, Iker tiene pintura amarilla y pintura azul. Echa un poco de cada una en el mismo vaso. Remueve con el pincel, da vueltas y más vueltas… ¡y sale verde! Iker ha mezclado los colores.' },
  contextos: [
    'En casa mezclamos harina, huevos y leche para hacer tortitas.',
    'En clase, la maestra mezcla las tarjetas para que salgan sin orden.',
    'En el parque mezclamos arena y agua, y nos salió barro.'
  ],
  gesto: 'Sujeta un bol imaginario con una mano y, con la otra, remueve con una cuchara dando vueltas.',
  sentido: [
    { t: 'Mi madre mezcla el cacao con la leche.', ok: true, por: 'Junta los dos y los remueve.' },
    { t: 'Mezclé los calcetines poniendo cada uno con su pareja.', ok: false, por: 'Eso es ordenar: poner cada cosa con la suya.' },
    { t: 'Si mezclas rojo y blanco, sale rosa.', ok: true, por: 'Al juntarlos, sale un color nuevo.' },
    { t: 'Para mezclar el agua y la arena, puse cada una en un cubo distinto.', ok: false, por: 'Si están separadas, no se mezclan.' }
  ],
  ejemplos: [
    { t: 'Remover el azúcar en la leche', ok: true },
    { t: 'Revolver las fichas del dominó antes de jugar', ok: true },
    { t: 'Juntar plastilina azul y amarilla', ok: true },
    { t: 'Separar las canicas por colores', ok: false },
    { t: 'Poner los lápices de corto a largo', ok: false },
    { t: 'Beber un vaso de agua', ok: false }
  ],
  acaba: ['Si mezclo… y…, sale…', 'En la cocina me gusta mezclar…'],
  habla: 'Inventad entre los dos una receta loca: ¿qué cosas mezclaríais?',
  rel: { parecida: ['revolver'], contraria: [], familia: ['mezcla'], mas: ['ordenar', 'separar', 'juntar', 'unir'] }
});
