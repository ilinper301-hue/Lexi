PALABRA({
  id: 'natural', palabra: 'natural', silabas: ['na', 'tu', 'ral'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 25, orden: 3, bloque: 'medio', sep: 'natural-artificial',
  def: 'Algo es natural cuando nadie lo ha fabricado: lo da la tierra, una planta o un animal.',
  otro: null,
  escena: { img: 'natural.webp', texto: 'Lucía va de excursión al bosque con su clase. Coge una piña, una pluma y una piedra lisa. Nadie las ha fabricado: las ha dado el bosque. ¡Son cosas naturales!' },
  contextos: [
    'En casa, mi abuela endulza la leche con miel, que es natural.',
    'En clase hicimos un mural con hojas, piñas y otras cosas naturales.',
    'En la playa, las conchas y la arena son naturales.'
  ],
  gesto: 'Haz como que coges una flor del suelo y la hueles.',
  sentido: [
    { t: 'La lana de mi bufanda es natural: viene de una oveja.', ok: true, por: 'La da un animal; nadie la fabrica.' },
    { t: 'Este bote de plástico es natural: lo encontré en el campo.', ok: false, por: 'El plástico lo fabrican las personas, aunque esté en el campo.' },
    { t: 'El agua del río es natural.', ok: true, por: 'Viene de la naturaleza.' },
    { t: 'Mi coche de juguete es natural porque es verde como las hojas.', ok: false, por: 'Lo han fabricado; el color no lo hace natural.' }
  ],
  ejemplos: [
    { t: 'Una piedra del río', ok: true },
    { t: 'Una manzana del árbol', ok: true },
    { t: 'Una pluma de pájaro', ok: true },
    { t: 'Una botella de plástico', ok: false },
    { t: 'Un globo', ok: false },
    { t: 'Una flor de papel', ok: false }
  ],
  pregunta: '¿Es natural?',
  acaba: ['Una cosa natural que me gusta mucho es…', 'Sé que una cosa es natural cuando…'],
  habla: 'Buscad entre los dos tres cosas naturales que haya en la clase o que se vean por la ventana.',
  rel: { parecida: [], contraria: ['artificial'], familia: ['naturaleza'], mas: ['fabricado', 'material'] }
});
