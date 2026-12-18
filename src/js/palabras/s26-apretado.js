PALABRA({
  id: 'apretado', palabra: 'apretado', silabas: ['a', 'pre', 'ta', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 26, orden: 4, bloque: 'como-son', sep: 'comodo-apretado',
  def: 'Algo está apretado cuando no tiene sitio y queda muy justo, sin nada de hueco.',
  otro: null,
  escena: { img: 'apretado.webp', texto: 'Este verano Bruno ha crecido mucho. Se pone su camiseta favorita y casi no le entra por la cabeza. Ahora le tira de los hombros y no puede mover bien los brazos. ¡La camiseta le queda apretada!' },
  contextos: [
    'En casa, la tapa del bote estaba tan apretada que mi padre no podía abrirla.',
    'En el autobús del cole íbamos apretados como sardinas.',
    'En el parque, el nudo del columpio está bien apretado para que no se suelte.'
  ],
  gesto: 'Junta mucho los codos y las rodillas y hazte pequeñito, como en un ascensor lleno.',
  sentido: [
    { t: 'Los zapatos de mi hermana me quedan apretados: me hacen daño en los dedos.', ok: true, por: 'Le quedan tan justos que no hay sitio para los dedos.' },
    { t: 'El pantalón de mi padre me queda apretado: se me cae.', ok: false, por: 'Si se cae, le queda grande, no apretado.' },
    { t: 'En el ascensor íbamos tan apretados que no cabía nadie más.', ok: true, por: 'No quedaba nada de sitio.' },
    { t: 'En el patio vacío estábamos muy apretados.', ok: false, por: 'En un patio vacío sobra sitio.' }
  ],
  ejemplos: [
    { t: 'Un guante pequeño en una mano grande', ok: true },
    { t: 'Muchos lápices en un estuche que casi no cierra', ok: true },
    { t: 'Un nudo muy fuerte', ok: true },
    { t: 'Un abrigo grande que se te cae de los hombros', ok: false },
    { t: 'Una caja con un solo lápiz', ok: false },
    { t: 'Unos zapatos de tu talla', ok: false }
  ],
  acaba: ['Una vez me quedaba apretado… y…', 'Cuando la ropa te queda apretada, hay que…'],
  habla: 'Contad entre los dos alguna vez que estuvisteis muy apretados. ¿Dónde fue?',
  rel: { parecida: [], contraria: ['suelto'], familia: ['apretar', 'apretón'], mas: ['incómodo', 'lleno', 'ancho', 'estrecho'] }
});
