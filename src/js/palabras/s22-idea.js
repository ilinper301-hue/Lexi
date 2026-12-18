PALABRA({
  id: 'idea', palabra: 'idea', silabas: ['i', 'de', 'a'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 22, orden: 3, bloque: 'pensar',
  def: 'Una idea es algo que se te ocurre en la cabeza, como un plan o un invento.',
  otro: null,
  escena: { img: 'idea.webp', texto: 'Paula y Mateo quieren jugar al fútbol en el parque, pero no tienen portería. Mateo mira a su alrededor y ve sus dos mochilas. «¡Ya sé! Las ponemos como postes», dice. ¡Qué buena idea!' },
  contextos: [
    'A mi hermana se le ocurrió la idea de hacer un fuerte con cojines.',
    'En clase, cada grupo dio una idea para decorar la puerta.',
    'En la playa tuve una idea: hacer un río para el castillo de arena.'
  ],
  gesto: 'Cierra el puño encima de la cabeza y ábrelo de golpe, como una bombilla que se enciende.',
  sentido: [
    { t: 'Tengo una idea: ¡vamos a regalarle a mamá un dibujo!', ok: true, por: 'Se le ha ocurrido algo para hacer.' },
    { t: 'Tengo una idea en el bolsillo; si quieres, te la presto.', ok: false, por: 'Las ideas se piensan: no se guardan en el bolsillo.' },
    { t: 'Fue idea de Rosa poner música en el recreo.', ok: true, por: 'A Rosa se le ocurrió primero.' },
    { t: 'No sabía qué dibujar porque tenía muchísimas ideas.', ok: false, por: 'Si tienes muchas ideas, sí sabes qué dibujar.' }
  ],
  ejemplos: [
    { t: 'Pensar en usar una caja como barco', ok: true },
    { t: 'Que se te ocurra un nombre para el perro', ok: true },
    { t: 'Pensar un juego nuevo para el recreo', ok: true },
    { t: 'Una caja de cartón', ok: false },
    { t: 'Una piedra', ok: false },
    { t: 'Un lápiz', ok: false }
  ],
  pregunta: '¿Es una idea?',
  acaba: ['Tengo una idea para el recreo: …', 'Cuando no se me ocurre ninguna idea, yo…'],
  habla: 'Dad entre los dos una idea para que la clase esté más bonita.',
  rel: { parecida: [], contraria: [], familia: ['idear'], mas: ['plan', 'ocurrencia', 'pensamiento'] }
});
