PALABRA({
  id: 'artificial', palabra: 'artificial', silabas: ['ar', 'ti', 'fi', 'cial'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 25, orden: 4, bloque: 'medio', sep: 'natural-artificial',
  def: 'Algo es artificial cuando no viene de la naturaleza: lo han fabricado las personas.',
  otro: null,
  escena: { img: 'artificial.webp', texto: 'En una tienda, Hugo ve una planta preciosa con flores rojas. Va a olerla, pero no huele a nada. La toca: ¡es de plástico! Su madre le dice: «Es una planta artificial».' },
  contextos: [
    'En casa tenemos un árbol de Navidad artificial que guardamos en una caja.',
    'En clase, la luz de las lámparas es artificial; la del sol, no.',
    'En el parque nuevo, el césped del campo de fútbol es artificial.'
  ],
  gesto: 'Da golpecitos con una uña sobre una fruta imaginaria: suena «toc, toc», como el plástico.',
  sentido: [
    { t: 'Las flores de plástico del jarrón son artificiales.', ok: true, por: 'Las han fabricado las personas.' },
    { t: 'Esta manzana es artificial: la cogí del árbol del huerto.', ok: false, por: 'Si sale del árbol, es natural.' },
    { t: 'El lago del parque es artificial: lo hicieron con máquinas y lo llenaron de agua.', ok: true, por: 'Ese lago lo hicieron las personas.' },
    { t: 'Las nubes del cielo son artificiales.', ok: false, por: 'Las nubes no las fabrica nadie: son naturales.' }
  ],
  ejemplos: [
    { t: 'Un plátano de juguete', ok: true },
    { t: 'Un árbol de plástico', ok: true },
    { t: 'Una pelota', ok: true },
    { t: 'Un plátano', ok: false },
    { t: 'Una piña del bosque', ok: false },
    { t: 'El agua del mar', ok: false }
  ],
  pregunta: '¿Es artificial?',
  acaba: ['Una cosa artificial que parece natural es…', 'En mi clase hay cosas artificiales, como…'],
  habla: 'Pensad entre los dos algo artificial que se parezca a algo natural. ¿Cómo os dais cuenta?',
  rel: { parecida: ['fabricado'], contraria: ['natural'], familia: [], mas: ['de plástico', 'falso'] }
});
