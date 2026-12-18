PALABRA({
  id: 'articulacion', palabra: 'articulación', silabas: ['ar', 'ti', 'cu', 'la', 'ción'],
  tipo: 'nombre', nivel: 3, curso: 1, semana: 15, orden: 3, bloque: 'medio',
  def: 'Una articulación es la parte del cuerpo donde se juntan dos huesos y por donde se dobla.',
  otro: null,
  escena: { img: 'articulacion.webp', texto: 'Daniel hace de robot en el patio: anda con las piernas tiesas, sin doblar nada. Luego dobla las rodillas, los codos y las muñecas. ¡Ahora se mueve como una persona! Rodillas, codos y muñecas son articulaciones.' },
  contextos: [
    'Jugando al fútbol me hice daño en una articulación: el tobillo.',
    'Antes de la carrera, movemos las articulaciones para calentar.',
    'Los dedos tienen muchas articulaciones; por eso podemos coger un lápiz.'
  ],
  gesto: 'Dobla y estira el codo despacio, dos veces.',
  sentido: [
    { t: 'La rodilla es una articulación: por ella se dobla la pierna.', ok: true, por: 'Ahí se juntan huesos y la pierna se dobla.' },
    { t: 'La nariz es una articulación porque está en la cara.', ok: false, por: 'La nariz no se dobla: ahí no se juntan dos huesos.' },
    { t: 'Cuando escribo, muevo la articulación de la muñeca.', ok: true, por: 'La muñeca se dobla para mover la mano.' },
    { t: 'El pelo tiene muchas articulaciones para moverse con el viento.', ok: false, por: 'El pelo no tiene huesos, así que no tiene articulaciones.' }
  ],
  ejemplos: [
    { t: 'La rodilla', ok: true },
    { t: 'El codo', ok: true },
    { t: 'El tobillo', ok: true },
    { t: 'La nariz', ok: false },
    { t: 'La uña', ok: false },
    { t: 'El pelo', ok: false }
  ],
  pregunta: '¿Es una articulación?',
  acaba: ['Si no tuviera articulaciones en las rodillas, no podría…', 'Para coger un lápiz, doblo la articulación de…'],
  habla: 'Busca en tu cuerpo tres articulaciones y dóblalas. Tu compañero busca otras tres.',
  rel: { parecida: [], contraria: [], familia: ['articular'], mas: ['hueso', 'esqueleto', 'músculo'] }
});
