PALABRA({
  id: 'material', palabra: 'material', silabas: ['ma', 'te', 'rial'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 25, orden: 2, bloque: 'medio', sep: 'objeto-material',
  def: 'Un material es lo que se usa para hacer las cosas: madera, plástico, cristal, tela…',
  otro: null,
  escena: { img: 'material.webp', texto: 'Sara y su padre van a hacer una casita para pájaros. «¿Con qué la hacemos?», pregunta Sara. «Con madera», dice su padre, «que es fuerte». ¡Ya han elegido el material!' },
  contextos: [
    'En casa, mis vasos son de un material que no se rompe: el plástico.',
    'En clase hacemos máscaras con materiales como cartón, lana y papel.',
    'En la calle, los obreros descargan materiales: ladrillos, arena y cemento.'
  ],
  gesto: 'Pellizca con cuidado la tela de tu manga y frótala entre los dedos.',
  sentido: [
    { t: 'Mi botella es de cristal y la de mi hermano, de plástico: son de materiales distintos.', ok: true, por: 'El cristal y el plástico son materiales.' },
    { t: 'El material de mi jersey es el color rojo.', ok: false, por: 'El rojo es su color; su material es la lana o el algodón.' },
    { t: 'Para el disfraz, la maestra trajo materiales: telas, cartón y cinta.', ok: true, por: 'Con ellos se puede hacer el disfraz.' },
    { t: 'Mi mesa es de un material muy grande.', ok: false, por: 'Grande es su tamaño; su material es la madera o el metal.' }
  ],
  ejemplos: [
    { t: 'La madera', ok: true },
    { t: 'El plástico', ok: true },
    { t: 'La lana', ok: true },
    { t: 'Una silla', ok: false },
    { t: 'El color azul', ok: false },
    { t: 'Un balón', ok: false }
  ],
  pregunta: '¿Es un material?',
  acaba: ['Mi juguete favorito está hecho de un material que se llama…', 'Para hacer un barco que flote, yo usaría un material como…'],
  habla: 'Elegid entre los dos un objeto de la clase. ¿De qué material está hecho? ¿Lo haríais de otro?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['objeto', 'madera', 'plástico', 'metal'] }
});
