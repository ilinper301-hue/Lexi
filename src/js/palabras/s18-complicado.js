PALABRA({
  id: 'complicado', palabra: 'complicado', silabas: ['com', 'pli', 'ca', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 18, orden: 3, bloque: 'como-son',
  def: 'Algo es complicado cuando tiene muchos pasos o partes y cuesta entenderlo o hacerlo.',
  otro: null,
  escena: { img: 'complicado.webp', texto: 'Marina quiere montar una nave espacial con piezas. Las instrucciones tienen muchísimas páginas y muchísimas piezas pequeñas. Marina pasa las hojas y no sabe por dónde seguir. ¡Qué nave tan complicada!' },
  contextos: [
    'Hacer una tarta de tres pisos es complicado.',
    'Este problema es complicado: hay que leerlo despacio.',
    'El camino a casa de mi tía es complicado: tiene muchas curvas y cruces.'
  ],
  gesto: 'Mueve las dos manos en el aire como si deshicieras un nudo de lana.',
  sentido: [
    { t: 'Un puzle de mil piezas es complicado.', ok: true, por: 'Tiene muchas piezas y cuesta hacerlo.' },
    { t: 'Abrir esta puerta es complicado: solo hay que empujar.', ok: false, por: 'Si solo hay que empujar, es sencillo.' },
    { t: 'Las normas del juego eran tan complicadas que no las entendimos.', ok: true, por: 'Costaba entenderlas.' },
    { t: 'El laberinto era complicado: tenía un solo camino recto.', ok: false, por: 'Un camino recto es fácil de seguir.' }
  ],
  ejemplos: [
    { t: 'Un puzle de muchísimas piezas', ok: true },
    { t: 'Un laberinto lleno de caminos', ok: true },
    { t: 'Un nudo con muchas vueltas', ok: true },
    { t: 'Un puzle de cuatro piezas', ok: false },
    { t: 'Encender la luz', ok: false },
    { t: 'Sumar 1 y 1', ok: false }
  ],
  acaba: ['Para mí es complicado… porque…', 'Cuando algo es complicado, yo…'],
  habla: 'Di algo que antes te parecía complicado y ahora te sale. ¿Qué pasó?',
  rel: { parecida: ['difícil'], contraria: ['sencillo', 'fácil'], familia: ['complicar'], mas: ['enredado'] }
});
