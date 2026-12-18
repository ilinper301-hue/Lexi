PALABRA({
  id: 'torcido', palabra: 'torcido', silabas: ['tor', 'ci', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 19, orden: 5, bloque: 'como-son', sep: 'recto-torcido',
  def: 'Algo está torcido cuando se ha doblado o no está derecho, como debería.',
  otro: null,
  escena: { img: 'torcido.webp', texto: 'Pablo cuelga en la pared el dibujo de su perro. Se aparta para mirarlo y inclina la cabeza. El perro parece que se va a caer de lado. ¡El dibujo está torcido!' },
  contextos: [
    'En casa, el clavo se torció y no entraba en la madera.',
    'En el pasillo del cole, la fila salió torcida y la pusimos derecha.',
    'El viento ha dejado el árbol torcido.'
  ],
  gesto: 'Pon una mano plana delante e inclínala hacia un lado, despacio.',
  sentido: [
    { t: 'Me puse la gorra torcida, con la visera de lado.', ok: true, por: 'No estaba derecha: estaba de lado.' },
    { t: 'La regla está torcida: es perfecta para hacer rayas derechas.', ok: false, por: 'Con una regla torcida, la raya no sale derecha.' },
    { t: 'Me caí con la bici y el manillar se quedó torcido.', ok: true, por: 'Se dobló con el golpe.' },
    { t: 'Colgué el cuadro bien derecho y ha quedado torcido.', ok: false, por: 'Si está derecho, no está torcido.' }
  ],
  ejemplos: [
    { t: 'Un clavo doblado', ok: true },
    { t: 'Una gorra con la visera de lado', ok: true },
    { t: 'Un cuadro que cuelga de lado', ok: true },
    { t: 'Una regla nueva', ok: false },
    { t: 'Una fila bien derecha', ok: false },
    { t: 'Un cuadro bien colgado', ok: false }
  ],
  acaba: ['Una vez se me quedó algo torcido: …', 'Si veo un cuadro torcido, yo…'],
  habla: 'Cuenta a tu compañero algo que se te torció y cómo lo arreglaste.',
  rel: { parecida: ['doblado'], contraria: ['recto'], familia: ['torcer'], mas: ['ladeado', 'curvo', 'derecho'] }
});
