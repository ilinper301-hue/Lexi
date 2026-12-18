PALABRA({
  id: 'raiz', palabra: 'raíz', silabas: ['ra', 'íz'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 20, orden: 5, bloque: 'medio',
  def: 'La raíz es la parte de la planta que está bajo tierra: la sujeta y bebe agua.',
  otro: null,
  escena: { img: 'raiz.webp', texto: 'Mateo arranca una hierba del huerto de su abuelo. Tira y tira, y por fin sale. De abajo cuelgan unos pelillos llenos de tierra. ¡Son las raíces!' },
  contextos: [
    'En casa riego la maceta para que la raíz tenga agua.',
    'En clase vimos crecer las raíces de una judía en un vaso.',
    'En la calle, las raíces de un árbol levantaron la acera.'
  ],
  gesto: 'Pon una mano boca abajo, con los dedos separados, y bájala despacio como si se metiera en la tierra.',
  sentido: [
    { t: 'La raíz del árbol está debajo de la tierra.', ok: true, por: 'Las raíces están bajo tierra.' },
    { t: 'Las raíces del naranjo son las naranjas.', ok: false, por: 'Las naranjas son los frutos y cuelgan de las ramas.' },
    { t: 'La planta no se cae porque sus raíces la sujetan.', ok: true, por: 'Las raíces la agarran a la tierra.' },
    { t: 'La raíz de la planta está arriba del todo, encima de las flores.', ok: false, por: 'La raíz está abajo, bajo tierra.' }
  ],
  ejemplos: [
    { t: 'Lo que sujeta a un árbol bajo la tierra', ok: true },
    { t: 'Los pelillos de abajo de una planta arrancada', ok: true },
    { t: 'Una zanahoria', ok: true },
    { t: 'Una hoja', ok: false },
    { t: 'Una flor', ok: false },
    { t: 'El tronco', ok: false }
  ],
  pregunta: '¿Es una raíz?',
  acaba: ['La raíz está bajo la tierra para…', 'Si arranco una planta, en las raíces veo…'],
  habla: '¿Por qué crees que un árbol tan grande no se cae con el viento? Explícaselo a tu compañero.',
  rel: { parecida: [], contraria: [], familia: ['enraizar'], mas: ['tronco', 'tallo'] }
});
