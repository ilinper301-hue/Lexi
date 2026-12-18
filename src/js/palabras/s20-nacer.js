PALABRA({
  id: 'nacer', palabra: 'nacer', silabas: ['na', 'cer'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 20, orden: 3, bloque: 'medio',
  def: 'Nacer es empezar a vivir: salir de la tripa de mamá, de un huevo o de una semilla.',
  otro: null,
  escena: { img: 'nacer.webp', texto: 'En el patio del cole hay un nido con tres huevos. Una mañana, Hugo oye «pío, pío». Uno de los huevos tiene una grieta y asoma un piquito. ¡Ha nacido un pollito!' },
  contextos: [
    'Mi prima nació en verano y ya va a cumplir un año.',
    'En la granja de la escuela han nacido tres conejitos.',
    'En primavera nacen muchas flores en el campo.'
  ],
  gesto: 'Junta las manos cerradas como un huevo y ábrelas despacio, como si algo saliera.',
  sentido: [
    { t: 'Los pollitos nacen de un huevo.', ok: true, por: 'Empiezan a vivir al salir del huevo.' },
    { t: 'Mi abuelo nació ayer y ya tiene ochenta años.', ok: false, por: 'Quien acaba de nacer es un bebé.' },
    { t: 'El potro nació y a los pocos minutos se puso de pie.', ok: true, por: 'Salió de la tripa de su madre y empezó a vivir.' },
    { t: 'La mesa nació en la carpintería.', ok: false, por: 'La mesa no es un ser vivo: se fabrica.' }
  ],
  ejemplos: [
    { t: 'Un pollito que sale del huevo', ok: true },
    { t: 'Un bebé que llega al mundo', ok: true },
    { t: 'Una planta que asoma de la tierra', ok: true },
    { t: 'Un perro que se hace viejo', ok: false },
    { t: 'Un huevo que se rompe al caer al suelo', ok: false },
    { t: 'Una flor que se seca', ok: false }
  ],
  acaba: ['Cuando nace un bebé, la familia…', 'Los pájaros nacen de…'],
  habla: '¿Qué animal te gustaría ver nacer? Cuéntaselo a tu compañero.',
  rel: { parecida: ['venir al mundo'], contraria: ['morir'], familia: ['nacimiento', 'nacido'], mas: ['crecer'] }
});
