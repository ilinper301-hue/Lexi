PALABRA({
  id: 'crear', palabra: 'crear', silabas: ['cre', 'ar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 26, orden: 2, bloque: 'pensar', sep: 'imitar-crear',
  def: 'Crear es hacer algo nuevo que sale de tu cabeza, como un cuento, un dibujo o una canción.',
  otro: null,
  escena: { img: 'crear.webp', texto: 'Antes de dormir, Dani le pide a su padre un cuento. «Hoy no lo leemos», dice su padre, «nos lo inventamos». Juntos piensan un dragón que tiene miedo a las moscas. ¡Han creado un cuento nuevo!' },
  contextos: [
    'En casa creé una canción para mi perro.',
    'En clase creamos entre todos un cuento con dibujos.',
    'En la playa, mi prima creó un juego nuevo con conchas.'
  ],
  gesto: 'Haz como que coges algo de tu cabeza con los dedos y lo dejas encima de la mesa.',
  sentido: [
    { t: 'Mi hermano creó un baile nuevo y ahora lo bailamos todos.', ok: true, por: 'Antes no existía: lo sacó de su cabeza.' },
    { t: 'Creé un dibujo copiando el de mi libro.', ok: false, por: 'Copiar no es crear: el dibujo no es nuevo.' },
    { t: 'La clase creó un nombre para la mascota: «Bigotes».', ok: true, por: 'Se les ocurrió un nombre nuevo.' },
    { t: 'Para crear la canción, cantamos la de siempre.', ok: false, por: 'Si es la de siempre, no hay nada nuevo.' }
  ],
  ejemplos: [
    { t: 'Inventar una historia de piratas', ok: true },
    { t: 'Hacer un dibujo que sale de tu cabeza', ok: true },
    { t: 'Pensar la letra de una canción nueva', ok: true },
    { t: 'Copiar un dibujo de la pizarra', ok: false },
    { t: 'Cantar una canción que ya sabes', ok: false },
    { t: 'Montar un puzle siguiendo la foto de la caja', ok: false }
  ],
  acaba: ['Si pudiera crear un animal nuevo, tendría…', 'Me gusta crear… porque…'],
  habla: 'Cread entre los dos el nombre de un planeta nuevo. ¿Cómo es y quién vive allí?',
  rel: { parecida: [], contraria: ['copiar'], familia: ['creación', 'creativo'], mas: ['imaginar', 'inventar', 'construir', 'imitar'] }
});
