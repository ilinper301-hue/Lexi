PALABRA({
  id: 'equivocarse', palabra: 'equivocarse', silabas: ['e', 'qui', 'vo', 'car', 'se'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 18, orden: 2, bloque: 'pensar',
  def: 'Te equivocas cuando haces o dices algo mal sin querer, creyendo que estaba bien.',
  otro: null,
  escena: { img: 'equivocarse.webp', texto: 'Pedro va a jugar a casa de su amiga Laia. Llama al timbre y le abre una señora que no conoce. ¡Es la puerta de al lado! Pedro se ha equivocado de puerta.' },
  contextos: [
    'Esta mañana me equivoqué y me puse los zapatos al revés.',
    'Si me equivoco en una suma, la reviso y la arreglo.',
    'Nos equivocamos de autobús y tuvimos que bajarnos.'
  ],
  gesto: 'Date un toquecito en la frente con la palma de la mano: ¡uy!',
  sentido: [
    { t: 'Me equivoqué de mochila y me llevé la de Pablo.', ok: true, por: 'Se la llevó sin querer, creyendo que era la suya.' },
    { t: 'Me equivoqué a propósito para hacer reír a mi hermano.', ok: false, por: 'Equivocarse es sin querer.' },
    { t: 'Dije que la araña tenía seis patas, pero me equivoqué: tiene ocho.', ok: true, por: 'Lo dijo mal creyendo que estaba bien.' },
    { t: 'Me equivoqué: me salió todo bien.', ok: false, por: 'Si te equivocas, algo te sale mal.' }
  ],
  ejemplos: [
    { t: 'Ponerte el jersey del revés sin darte cuenta', ok: true },
    { t: 'Decir que 2 y 2 son 5', ok: true },
    { t: 'Llamar «mamá» a la maestra sin querer', ok: true },
    { t: 'Acertar una adivinanza', ok: false },
    { t: 'Escribir bien tu nombre', ok: false },
    { t: 'Ponerte el jersey del revés para hacer una broma', ok: false }
  ],
  acaba: ['Una vez me equivoqué y…', 'Cuando me equivoco, lo que hago es…'],
  habla: 'Cuenta a tu compañero una vez que te equivocaste. ¿Pasó algo malo?',
  rel: { parecida: ['fallar'], contraria: ['acertar'], familia: ['equivocación'], mas: ['confundirse', 'error'] }
});
