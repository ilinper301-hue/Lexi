PALABRA({
  id: 'consolar', palabra: 'consolar', silabas: ['con', 'so', 'lar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 23, orden: 6, bloque: 'convivir',
  def: 'Consolar es ayudar a alguien que está triste para que se sienta un poco mejor.',
  otro: null,
  escena: { img: 'consolar.webp', texto: 'Pablo sigue en el banco, triste porque ha perdido la carrera. Nora se sienta a su lado y le da un abrazo. «Yo también llegué la última el año pasado», le dice. Nora consuela a Pablo.' },
  contextos: [
    'En casa consolé a mi hermano pequeño cuando se le escapó el globo.',
    'En el cole, cuando me caí en el recreo, un amigo me consoló.',
    'En el parque, mi padre consoló a un niño perdido hasta que llegó su madre.'
  ],
  gesto: 'Con un dedo, haz como que secas una lágrima en la cara de alguien.',
  sentido: [
    { t: 'Cuando mi amiga lloró, la consolé con un abrazo.', ok: true, por: 'La ayudó a sentirse mejor.' },
    { t: 'Consolé a mi primo riéndome de él porque lloraba.', ok: false, por: 'Reírse de alguien que llora no le ayuda: le hace sentir peor.' },
    { t: 'Mi perro me consuela: se tumba a mi lado cuando estoy triste.', ok: true, por: 'Con él cerca se siente mejor.' },
    { t: 'Consolé a mi amigo porque estaba muy contento con su regalo.', ok: false, por: 'Se consuela a alguien que está triste, no contento.' }
  ],
  ejemplos: [
    { t: 'Dar un abrazo a un amigo que llora', ok: true },
    { t: 'Decir «no pasa nada, te ayudo» a quien se ha caído', ok: true },
    { t: 'Sentarte al lado de alguien que está triste', ok: true },
    { t: 'Felicitar a alguien por su cumpleaños', ok: false },
    { t: 'Reírte de alguien que se ha caído', ok: false },
    { t: 'Contar un chiste en una fiesta', ok: false }
  ],
  acaba: ['Cuando estoy triste, me consuela…', 'Para consolar a un amigo, yo…'],
  habla: 'Imagina que tu compañero está triste. ¿Qué le dirías para consolarlo? Probadlo.',
  rel: { parecida: [], contraria: [], familia: ['consuelo'], mas: ['animar', 'abrazar', 'acompañar'] }
});
