PALABRA({
  id: 'opinar', palabra: 'opinar', silabas: ['o', 'pi', 'nar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 21, orden: 1, bloque: 'pensar', sep: 'opinar-proponer',
  def: 'Opinar es decir lo que tú piensas de algo, aunque otros piensen distinto.',
  otro: null,
  escena: { img: 'opinar.webp', texto: 'La maestra enseña la portada de un cuento nuevo y pregunta: «¿Os gusta?». Irene levanta la mano. «A mí me gusta mucho, porque el dragón parece simpático», dice. Irene ha opinado.' },
  contextos: [
    'En casa, cada uno opina qué película vemos el sábado.',
    'En la asamblea, todos opinamos sobre el nombre de la mascota de la clase.',
    'Mi abuelo opina que el parque es más bonito en otoño.'
  ],
  gesto: 'Señálate el pecho con el pulgar y después abre la mano hacia los demás.',
  sentido: [
    { t: 'Opino que el helado de fresa es el más rico.', ok: true, por: 'Dice lo que piensa; a otro le puede gustar otro.' },
    { t: 'Opino que hoy es lunes.', ok: false, por: 'Eso no se opina: se mira en el calendario.' },
    { t: 'Le pregunté a mi hermana qué opinaba de mi dibujo.', ok: true, por: 'Quería saber lo que ella pensaba.' },
    { t: 'Opiné muy bien, pero solo dentro de mi cabeza.', ok: false, por: 'Si no lo dices, lo piensas, pero no opinas.' }
  ],
  ejemplos: [
    { t: 'Decir que un cuento te ha parecido divertido', ok: true },
    { t: 'Decir qué juego te parece mejor para el recreo', ok: true },
    { t: 'Decir si te gusta más la playa o la montaña', ok: true },
    { t: 'Decir cuántas patas tiene una araña', ok: false },
    { t: 'Leer en voz alta el título de un cuento', ok: false },
    { t: 'Pensar algo y no decírselo a nadie', ok: false }
  ],
  acaba: ['Yo opino que el mejor juego del recreo es… porque…', 'Cuando alguien opina distinto que yo, …'],
  habla: 'Opina con tu compañero: ¿qué es mejor, el verano o el invierno? ¿Por qué?',
  rel: { parecida: ['decir lo que piensas'], contraria: [], familia: ['opinión'], mas: ['pensar', 'creer'] }
});
