PALABRA({
  id: 'gracioso', palabra: 'gracioso', silabas: ['gra', 'cio', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 14, orden: 4, bloque: 'como-son', sep: 'gracioso-serio',
  def: 'Algo o alguien es gracioso cuando te hace reír.',
  otro: null,
  escena: { img: 'gracioso.webp', texto: 'Bruno hace de pingüino en la función del cole. Camina balanceándose, mueve las alas y hace como que resbala en el hielo. El público se ríe a carcajadas. Bruno está muy gracioso.' },
  contextos: [
    'Mi tío cuenta chistes muy graciosos.',
    'Los monos del zoo hacen cosas graciosas.',
    'En el libro de clase hay un dibujo gracioso de una vaca con gafas.'
  ],
  gesto: 'Tápate la boca con la mano y ríete por lo bajo.',
  sentido: [
    { t: 'El payaso era tan gracioso que no paraba de reírme.', ok: true, por: 'Le hacía reír.' },
    { t: 'La película era tan graciosa que lloré de pena.', ok: false, por: 'Lo gracioso hace reír, no llorar de pena.' },
    { t: 'Mi hermano pequeño dice «tolate» por «chocolate», y es muy gracioso.', ok: true, por: 'Su forma de hablar hace reír.' },
    { t: 'El chiste era tan gracioso que nadie se rio.', ok: false, por: 'Si nadie se ríe, no es gracioso.' }
  ],
  ejemplos: [
    { t: 'Un perro con gafas de sol', ok: true },
    { t: 'Un chiste que te hace reír', ok: true },
    { t: 'Un payaso haciendo payasadas', ok: true },
    { t: 'Una rodilla con una herida', ok: false },
    { t: 'Una regañina', ok: false },
    { t: 'Un cuento triste', ok: false }
  ],
  acaba: ['Lo más gracioso que me ha pasado es…', 'Mi amigo es gracioso porque…'],
  habla: 'Cuenta a tu compañero algo gracioso que hayas visto. ¿Os reís?',
  rel: { parecida: ['divertido'], contraria: ['serio'], familia: ['gracia'], mas: ['chistoso'] }
});
