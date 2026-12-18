PALABRA({
  id: 'serie', palabra: 'serie', silabas: ['se', 'rie'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 23, orden: 2, bloque: 'pensar',
  def: 'Una serie es una fila de cosas que se repiten siempre en el mismo orden.',
  otro: 'También es una historia de la tele que se ve en muchos capítulos.',
  escena: { img: 'serie.webp', texto: 'Alba hace un collar con bolitas: una roja, una azul, una roja, una azul… Su hermano le pregunta: «¿Y ahora cuál va?». Alba sonríe y coge una roja. ¡Está haciendo una serie!' },
  contextos: [
    'En casa hicimos una guirnalda con una serie de estrellas y lunas.',
    'En clase continuamos la serie: círculo, cuadrado, círculo, cuadrado…',
    'En el parque, las baldosas forman una serie: blanca, gris, blanca, gris.'
  ],
  gesto: 'Toca la mesa así: puño, palma, puño, palma, puño… y para.',
  sentido: [
    { t: 'Mi camiseta tiene una serie de rayas: verde, blanca, verde, blanca.', ok: true, por: 'Los colores se repiten siempre igual.' },
    { t: 'Hice una serie con cinco lápices puestos de cualquier manera.', ok: false, por: 'Si no hay un orden que se repite, no es una serie.' },
    { t: 'Si la serie es «gato, perro, gato, perro», lo siguiente es gato.', ok: true, por: 'Se sigue el mismo orden.' },
    { t: 'En la serie «sol, luna, sol, luna», después de luna va una estrella.', ok: false, por: 'Después de luna toca sol: la serie se repite.' }
  ],
  ejemplos: [
    { t: 'Rojo, azul, rojo, azul, rojo', ok: true },
    { t: 'Palmada, pie, palmada, pie', ok: true },
    { t: 'Un collar de bola grande, bola pequeña, bola grande…', ok: true },
    { t: 'Un montón de bolas de colores revueltas', ok: false },
    { t: 'Un solo cuadrado', ok: false },
    { t: 'El dibujo de una casa con un árbol', ok: false }
  ],
  pregunta: '¿Es una serie?',
  acaba: ['Voy a inventar una serie con colores: …', 'En la ropa de la clase hay una serie en…'],
  habla: 'Haz una serie con palmadas y pies. ¿Sabe tu compañero cómo sigue?',
  rel: { parecida: [], contraria: [], familia: [], mas: ['fila', 'orden', 'patrón'] }
});
