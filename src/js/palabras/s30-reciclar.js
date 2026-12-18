PALABRA({
  id: 'reciclar', palabra: 'reciclar', silabas: ['re', 'ci', 'clar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 30, orden: 5, bloque: 'medio',
  def: 'Reciclar es separar la basura en su contenedor para que con ella se hagan cosas nuevas.',
  otro: null,
  escena: { img: 'reciclar.webp', texto: 'En la clase de Amaia guardan los papeles usados en una caja azul. Un día, la maestra trae unos cuadernos nuevos hechos con papel viejo. «¡Son como nuestros papeles!», dice Amaia. ¡Para eso reciclamos!' },
  contextos: [
    'En casa, mi padre y yo bajamos las botellas de cristal al contenedor verde para reciclarlas.',
    'En el cole reciclamos el papel en la papelera azul.',
    'En la calle hay contenedores amarillos para reciclar latas, briks y plásticos.'
  ],
  gesto: 'Haz como que coges una botella y la metes por el agujero redondo de un contenedor.',
  sentido: [
    { t: 'Echamos las latas al contenedor amarillo para reciclarlas.', ok: true, por: 'Así, con ellas se pueden hacer cosas nuevas.' },
    { t: 'Reciclé el papel tirándolo al río.', ok: false, por: 'Tirarlo al río es ensuciar; reciclar es echarlo en su contenedor.' },
    { t: 'Con botellas de plástico recicladas se hacen bancos para los parques.', ok: true, por: 'Lo que se tiró sirve para hacer cosas nuevas.' },
    { t: 'Para reciclar, mezclé en la misma bolsa el cristal, el papel y la comida.', ok: false, por: 'Para reciclar hay que separar cada cosa en su contenedor.' }
  ],
  ejemplos: [
    { t: 'Echar el periódico viejo al contenedor azul', ok: true },
    { t: 'Llevar las botellas de cristal al contenedor verde', ok: true },
    { t: 'Separar los envases en el cubo amarillo', ok: true },
    { t: 'Tirar una lata al suelo del parque', ok: false },
    { t: 'Echarlo todo junto en la misma bolsa', ok: false },
    { t: 'Dejar las botellas en la arena de la playa', ok: false }
  ],
  acaba: ['Para reciclar en casa, yo…', 'Si reciclamos el papel…'],
  habla: 'Decid entre los dos en qué contenedor echáis el brik de leche, el periódico y el tarro de cristal.',
  rel: { parecida: [], contraria: [], familia: ['reciclaje', 'reciclado'], mas: ['reutilizar', 'residuo', 'contenedor', 'separar'] }
});
