PALABRA({
  id: 'contaminar', palabra: 'contaminar', silabas: ['con', 'ta', 'mi', 'nar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 30, orden: 3, bloque: 'medio',
  def: 'Contaminar es ensuciar el aire, el agua o la tierra con cosas que hacen daño.',
  otro: null,
  escena: { img: 'contaminar.webp', texto: 'Rocío va al cole andando con su madre. Hay un atasco y los coches echan humo gris. Rocío se tapa la nariz: «¡Qué mal huele!». «Ese humo contamina el aire», le dice su madre.' },
  contextos: [
    'En casa no tiramos el aceite por el fregadero, porque contamina el agua.',
    'En el cole nos gusta venir andando, en bici o en autobús, que contamina menos.',
    'En la playa vimos plásticos en la arena: contaminan el mar.'
  ],
  gesto: 'Tápate la nariz con dos dedos y aparta con la otra mano un humo imaginario.',
  sentido: [
    { t: 'Las fábricas que echan humo negro contaminan el aire.', ok: true, por: 'Ese humo ensucia el aire y hace daño.' },
    { t: 'Regué las plantas y contaminé el jardín.', ok: false, por: 'Regar con agua limpia no ensucia ni hace daño.' },
    { t: 'Si tiramos pilas a la tierra, la contaminamos.', ok: true, por: 'Las pilas sueltan cosas que hacen daño a la tierra.' },
    { t: 'Planté un árbol para contaminar el bosque.', ok: false, por: 'Plantar árboles cuida el bosque, no lo ensucia.' }
  ],
  ejemplos: [
    { t: 'Tirar una lata al río', ok: true },
    { t: 'Un coche viejo que echa humo negro', ok: true },
    { t: 'Dejar bolsas de plástico en la playa', ok: true },
    { t: 'Plantar un árbol', ok: false },
    { t: 'Ir en bici al cole', ok: false },
    { t: 'Recoger los papeles del suelo del parque', ok: false }
  ],
  acaba: ['Si tiramos basura al mar…', 'Para no contaminar, yo puedo…'],
  habla: 'Buscad entre los dos algo de vuestra calle que contamine. ¿Qué se podría hacer para que contamine menos?',
  rel: { parecida: ['ensuciar'], contraria: [], familia: ['contaminación', 'contaminado'], mas: ['residuo', 'humo', 'medio ambiente', 'limpiar'] }
});
