PALABRA({
  id: 'titulo', palabra: 'título', silabas: ['tí', 'tu', 'lo'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 14, orden: 2, bloque: 'pensar',
  def: 'El título es el nombre de un cuento, un libro, una película o una canción.',
  otro: null,
  escena: { img: 'titulo.webp', texto: 'Leo ha escrito un cuento sobre su perra, que se escapó al parque. Antes de dárselo a la maestra, piensa cómo llamarlo. Arriba del todo escribe, en letras grandes: «Luna se escapa». Ese es el título.' },
  contextos: [
    'Lee el título y adivina de qué trata el cuento.',
    'Mi abuela no se acuerda del título de su canción favorita.',
    'En el cine, el título de la película sale al principio.'
  ],
  gesto: 'Pon una mano plana, como una hoja, y toca con un dedo de la otra su parte de arriba.',
  sentido: [
    { t: 'El título del cuento es «El dragón dormilón».', ok: true, por: 'Es el nombre del cuento.' },
    { t: 'El título está al final de todo, después de «fin».', ok: false, por: 'El título va al principio, arriba o en la portada.' },
    { t: 'Antes de leer, miramos el título para saber de qué trata.', ok: true, por: 'El nombre del cuento da una pista.' },
    { t: 'El título de mi perro es Toby.', ok: false, por: 'Toby es su nombre; un perro no tiene título.' }
  ],
  ejemplos: [
    { t: '«Un viaje a la Luna»', ok: true },
    { t: '«La niña que contaba estrellas»', ok: true },
    { t: '«Aventuras en el fondo del mar»', ok: true },
    { t: 'El nombre de tu hermano', ok: false },
    { t: 'La última frase de un cuento', ok: false },
    { t: 'Un dibujo de la portada', ok: false }
  ],
  pregunta: '¿Es un título?',
  acaba: ['Si escribiera un cuento sobre mi familia, el título sería…', 'Leo el título antes de empezar porque…'],
  habla: 'Inventa con tu compañero un título para un cuento de piratas.',
  rel: { parecida: ['nombre del cuento'], contraria: [], familia: [] }
});
