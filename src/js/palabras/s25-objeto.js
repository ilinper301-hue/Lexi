PALABRA({
  id: 'objeto', palabra: 'objeto', silabas: ['ob', 'je', 'to'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 25, orden: 1, bloque: 'medio', sep: 'objeto-material',
  def: 'Un objeto es una cosa que no está viva y se puede tocar, como un lápiz.',
  otro: null,
  escena: { img: 'objeto.webp', texto: 'La maestra trae una caja misteriosa. Leo mete la mano sin mirar y dice: «¡Algo redondo y blandito!». Saca una pelota, y después una cuchara, un peine y una llave. ¡En la caja hay muchos objetos!' },
  contextos: [
    'En casa, mi objeto favorito es una caja de música de mi abuela.',
    'En clase guardamos los objetos perdidos en una caja grande.',
    'En la playa encontré un objeto raro enterrado en la arena.'
  ],
  gesto: 'Cierra los ojos y palpa con las dos manos algo imaginario, como dentro de una caja misteriosa.',
  sentido: [
    { t: 'La goma, la regla y el sacapuntas son objetos de clase.', ok: true, por: 'Son cosas que se pueden tocar y no están vivas.' },
    { t: 'Mi perro es mi objeto favorito.', ok: false, por: 'Un perro está vivo: es un animal, no un objeto.' },
    { t: 'En la mochila llevo muchos objetos: un estuche, un libro y una botella.', ok: true, por: 'El estuche, el libro y la botella son cosas.' },
    { t: 'Mi sueño de anoche era un objeto muy bonito.', ok: false, por: 'Un sueño está en tu cabeza: no se puede tocar.' }
  ],
  ejemplos: [
    { t: 'Una llave', ok: true },
    { t: 'Un vaso', ok: true },
    { t: 'Una mochila', ok: true },
    { t: 'Un gato', ok: false },
    { t: 'Un árbol', ok: false },
    { t: 'Una nube', ok: false }
  ],
  pregunta: '¿Es un objeto?',
  acaba: ['Un objeto que llevo siempre en la mochila es…', 'Si solo pudiera llevarme un objeto de excursión, sería… porque…'],
  habla: 'Cierra los ojos: tu compañero te describe un objeto de la clase y tú adivinas cuál es.',
  rel: { parecida: ['cosa'], contraria: [], familia: [], mas: ['material', 'ser vivo', 'herramienta'] }
});
