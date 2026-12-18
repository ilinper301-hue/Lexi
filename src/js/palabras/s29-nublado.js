PALABRA({
  id: 'nublado', palabra: 'nublado', silabas: ['nu', 'bla', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 29, orden: 4, bloque: 'como-son', sep: 'soleado-nublado',
  def: 'Un día está nublado cuando hay muchas nubes en el cielo y tapan el sol.',
  otro: null,
  escena: { img: 'nublado.webp', texto: 'Daniela quiere ir a la piscina. Pero, al salir de casa, ve el cielo gris. Unas nubes grandes tapan el sol. «Hoy no hay piscina», dice su padre, «está nublado».' },
  contextos: [
    'En casa, en los días nublados, encendemos la luz por la mañana.',
    'En el cole, cuando está nublado, llevamos el chubasquero por si llueve.',
    'En el campo, la tarde se puso nublada y no pudimos ver la puesta de sol.'
  ],
  gesto: 'Por encima de la cabeza, mueve despacio las dos manos ahuecadas, como algodón que pasa por el cielo.',
  sentido: [
    { t: 'El cielo estaba nublado y no se veía el sol.', ok: true, por: 'Las nubes tapaban el sol.' },
    { t: 'Era un día muy nublado, sin ni una nube en el cielo.', ok: false, por: 'Sin nubes, el día no puede estar nublado.' },
    { t: 'Como estaba nublado, la maestra dijo: «Coged el chubasquero, por si acaso».', ok: true, por: 'Con muchas nubes, puede llover.' },
    { t: 'Estaba tan nublado que el sol nos quemó la nariz.', ok: false, por: 'Si las nubes tapan el sol, no quema.' }
  ],
  ejemplos: [
    { t: 'Un cielo gris lleno de nubes', ok: true },
    { t: 'Una mañana en la que las nubes no dejan ver el sol', ok: true },
    { t: 'Una tarde gris en la que parece que va a llover', ok: true },
    { t: 'Un cielo azul y limpio', ok: false },
    { t: 'Un mediodía de playa con mucho sol', ok: false },
    { t: 'Una mañana despejada de verano', ok: false }
  ],
  acaba: ['Cuando el día está nublado, yo me pongo…', 'Sé que está nublado porque…'],
  habla: '¿Os gustan más los días nublados o los soleados? Contadlo entre los dos y decid por qué.',
  rel: { parecida: [], contraria: ['soleado'], familia: ['nube', 'nublarse'], mas: ['gris', 'lluvioso', 'despejado'] }
});
