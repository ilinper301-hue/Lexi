PALABRA({
  id: 'confiar', palabra: 'confiar', silabas: ['con', 'fiar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 29, orden: 6, bloque: 'convivir',
  def: 'Confías en alguien cuando sabes que no te va a fallar y te sientes seguro con él.',
  otro: null,
  escena: { img: 'confiar.webp', texto: 'En el patio, Vera se tapa los ojos con un pañuelo. Su amigo Teo la lleva de la mano: «Cuidado, ahora un escalón». Vera camina tranquila, sin miedo. ¡Vera confía en Teo!' },
  contextos: [
    'En casa, mis padres confían en mí y me dejan regar las plantas yo solo.',
    'En el cole, confío en mi amiga Laia: nunca cuenta mis secretos.',
    'En la piscina, me tiré al agua porque confiaba en mi monitor, que me esperaba dentro.'
  ],
  gesto: 'Cierra los ojos y deja una mano abierta hacia un lado, como si alguien te fuera a guiar.',
  sentido: [
    { t: 'Confío en mi abuela: cuando dice que vendrá a buscarme, siempre viene.', ok: true, por: 'Sabe que su abuela no le va a fallar.' },
    { t: 'Confío mucho en Leo, porque siempre me engaña.', ok: false, por: 'Si alguien te engaña siempre, no te sientes seguro con él.' },
    { t: 'Le conté mi secreto a Sara porque confío en ella.', ok: true, por: 'Sabe que Sara no lo contará.' },
    { t: 'Confío en mi amigo, así que nunca le dejo mis cosas.', ok: false, por: 'Si confías en alguien, te sientes seguro dejándole tus cosas.' }
  ],
  ejemplos: [
    { t: 'Contarle un secreto a tu mejor amiga', ok: true },
    { t: 'Dejar que un amigo te lleve con los ojos tapados', ok: true },
    { t: 'Saltar a los brazos de tu padre en la piscina', ok: true },
    { t: 'Esconder tus cosas para que tu amigo no las toque', ok: false },
    { t: 'No creer nada de lo que te dice tu compañero', ok: false },
    { t: 'Pensar que tu amigo te va a hacer trampas', ok: false }
  ],
  acaba: ['Confío en… porque…', 'Sé que puedo confiar en alguien cuando…'],
  habla: 'Contad entre los dos en quién confiáis mucho y por qué. Si un secreto te da miedo o te hace sentir mal, se lo cuentas a un adulto.',
  rel: { parecida: ['fiarse'], contraria: [], familia: ['confianza', 'desconfiar'], mas: ['creer', 'amistad', 'secreto'] }
});
