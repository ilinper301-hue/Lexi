PALABRA({
  id: 'marcar', palabra: 'marcar', silabas: ['mar', 'car'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 11, orden: 2, bloque: 'pensar', sep: 'tachar-marcar',
  def: 'Marcar es poner una señal, como una cruz o un color, para que se vea cuál es.',
  otro: 'También es meter un gol: «Lucía marcó dos goles en el recreo».',
  escena: { img: 'marcar.webp', texto: 'Rocío y su abuelo miran el folleto del zoo. «¿Qué animales quieres ver?», pregunta él. Rocío pone una cruz junto al león y otra junto a la jirafa. Ha marcado sus animales favoritos.' },
  contextos: [
    'Marca con una cruz la respuesta correcta.',
    'En el bosque, unas flechas pintadas en los árboles marcan el camino.',
    'Mamá marca con rotulador la ropa de mi hermano para el campamento.'
  ],
  gesto: 'Con el dedo, haz una cruz pequeña sobre la mesa, apretando.',
  sentido: [
    { t: 'Marqué con una cruz el dibujo que más me gusta.', ok: true, por: 'La cruz enseña cuál ha elegido.' },
    { t: 'Marqué la respuesta con una cruz para que nadie supiera cuál era.', ok: false, por: 'Se marca para que se vea, no para esconderlo.' },
    { t: 'La maestra marca en verde las palabras bien escritas.', ok: true, por: 'El color enseña cuáles están bien.' },
    { t: 'Marqué la página del libro con una cinta para no encontrarla nunca más.', ok: false, por: 'Se marca la página para encontrarla rápido.' }
  ],
  ejemplos: [
    { t: 'Poner una cruz en la casilla de la respuesta', ok: true },
    { t: 'Pintar de rojo el número que buscas', ok: true },
    { t: 'Poner una pegatina en tu percha', ok: true },
    { t: 'Hacer una raya encima de lo que sobra', ok: false },
    { t: 'Borrar la cruz con la goma', ok: false },
    { t: 'Dejar la ficha en blanco', ok: false }
  ],
  acaba: ['Para encontrar rápido una página del libro, la marco con…', 'Si la ficha dice «marca con una cruz», yo…'],
  habla: 'Piensa en algo que marcas en casa o en clase. ¿Con qué lo marcas y para qué?',
  rel: { parecida: ['señalar'], contraria: [], familia: ['marca', 'marcador'] }
});
