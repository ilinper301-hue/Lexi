PALABRA({
  id: 'ligero', palabra: 'ligero', silabas: ['li', 'ge', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 11, orden: 5, bloque: 'como-son', sep: 'pesado-ligero',
  def: 'Algo es ligero cuando pesa poco y se puede levantar o llevar sin esfuerzo.',
  otro: null,
  escena: { img: 'ligero.webp', texto: 'Pablo vacía su mochila al llegar a casa: saca los libros, el estuche y la fiambrera. Luego la levanta con un solo dedo. «¡Ya no pesa nada!», dice. Ahora la mochila es ligera.' },
  contextos: [
    'Las plumas son tan ligeras que el viento se las lleva.',
    'Mi bici nueva es ligera: la subo yo sola por la escalera.',
    'En clase hacemos aviones de papel, porque el papel es ligero y vuela.'
  ],
  gesto: 'Sopla sobre la palma de la mano, como si echaras a volar una pluma.',
  sentido: [
    { t: 'La caja de pañuelos es tan ligera que la levanto con un dedo.', ok: true, por: 'Pesa muy poco.' },
    { t: 'El camión es tan ligero que lo empujo con un dedo.', ok: false, por: 'Un camión pesa muchísimo.' },
    { t: 'Mi gatito es ligero: lo cojo en brazos muy fácilmente.', ok: true, por: 'Pesa poco y no cuesta cogerlo.' },
    { t: 'Esa piedra es tan ligera que entre cuatro no podemos moverla.', ok: false, por: 'Si cuatro no la mueven, pesa mucho.' }
  ],
  ejemplos: [
    { t: 'Una pluma', ok: true },
    { t: 'Un globo', ok: true },
    { t: 'Una mochila vacía', ok: true },
    { t: 'Una sandía', ok: false },
    { t: 'Un piano', ok: false },
    { t: 'Una mochila llena de libros', ok: false }
  ],
  acaba: ['Una cosa ligera de mi clase es… porque…', 'Puedo llevar algo ligero con una mano porque…'],
  habla: '¿Qué es más ligero, una hoja o un libro? Pensad juntos otras dos parejas.',
  rel: { parecida: ['que pesa poco'], contraria: ['pesado'], familia: ['ligereza'], mas: ['liviano'] }
});
