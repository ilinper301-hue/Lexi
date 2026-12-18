PALABRA({
  id: 'timido', palabra: 'tímido', silabas: ['tí', 'mi', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 12, orden: 6, bloque: 'sentir',
  def: 'Una persona es tímida cuando le da vergüenza hablar o jugar con gente que no conoce bien.',
  otro: null,
  escena: { img: 'timido.webp', texto: 'Hoy llega a clase una niña nueva, Amira. Se queda junto a la puerta, mirando al suelo, y habla muy bajito. Cuando Pedro la invita a jugar, sonríe un poco. Amira es tímida.' },
  contextos: [
    'Mi primo es tímido: cuando viene alguien a casa, se esconde detrás de mi tía.',
    'Al principio de curso yo era tímido, pero ahora hablo con todos.',
    'El gatito del vecino es tímido: se esconde cuando ve gente.'
  ],
  gesto: 'Encoge los hombros, baja la cabeza y mira de reojo.',
  sentido: [
    { t: 'Mi hermana es tímida y le cuesta saludar a los invitados.', ok: true, por: 'Le da vergüenza la gente que no conoce.' },
    { t: 'Es tan tímido que habla con todo el mundo sin parar.', ok: false, por: 'A quien es tímido le cuesta hablar con los demás.' },
    { t: 'El primer día en la piscina, Leo estaba tímido y no hablaba con nadie.', ok: true, por: 'No conocía a nadie y le daba vergüenza.' },
    { t: 'Soy tímida: me encanta subir al escenario y que todos me miren.', ok: false, por: 'A quien es tímido le da vergüenza que lo miren.' }
  ],
  ejemplos: [
    { t: 'Hablar muy bajito con alguien que no conoces', ok: true },
    { t: 'Esconderte detrás de mamá cuando llega una visita', ok: true },
    { t: 'Mirar al suelo al decir tu nombre en un sitio nuevo', ok: true },
    { t: 'Esconderte en el juego del escondite', ok: false },
    { t: 'Presentarte con voz fuerte a una clase nueva', ok: false },
    { t: 'Hablar sin parar con un niño que acabas de conocer', ok: false }
  ],
  acaba: ['Me siento tímido cuando…', 'Si un compañero es tímido, puedo ayudarle…'],
  habla: '¿Qué podemos hacer para que un niño tímido se sienta bien en clase? Pensad dos ideas.',
  rel: { parecida: ['vergonzoso'], contraria: [], familia: ['timidez'], mas: ['lanzado'] }
});
