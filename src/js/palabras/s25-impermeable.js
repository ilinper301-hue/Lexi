PALABRA({
  id: 'impermeable', palabra: 'impermeable', silabas: ['im', 'per', 'me', 'a', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 25, orden: 5, bloque: 'medio',
  def: 'Algo es impermeable cuando no deja pasar el agua: lo de dentro no se moja.',
  otro: 'También es un abrigo que te pones para no mojarte cuando llueve.',
  escena: { img: 'impermeable.webp', texto: 'Llueve y Rocío tiene que llevar su dibujo al cole. Lo mete en una bolsa de papel, pero se moja enseguida. Entonces lo mete en una bolsa de plástico, y el dibujo llega sequito. ¡El plástico es impermeable!' },
  contextos: [
    'En casa, el mantel de la cocina es impermeable: si se cae el zumo, se limpia con un trapo.',
    'En el cole, los días de lluvia venimos con botas impermeables.',
    'En el campo, las plumas de los patos son impermeables.'
  ],
  gesto: 'Cierra una mano en puño y, con los dedos de la otra, deja caer gotas encima: resbalan y no entran.',
  sentido: [
    { t: 'Mis botas de agua son impermeables: salté en los charcos y no me mojé.', ok: true, por: 'No dejan pasar el agua.' },
    { t: 'Mi camiseta de algodón es impermeable: con la lluvia me mojé entera.', ok: false, por: 'Si te calas, deja pasar el agua.' },
    { t: 'La tienda de campaña es impermeable, y dentro no entra la lluvia.', ok: true, por: 'El agua se queda fuera.' },
    { t: 'La esponja es impermeable porque se llena de agua.', ok: false, por: 'La esponja chupa el agua: es lo contrario.' }
  ],
  ejemplos: [
    { t: 'Un paraguas', ok: true },
    { t: 'Unas botas de agua', ok: true },
    { t: 'Una bolsa de plástico', ok: true },
    { t: 'Una servilleta de papel', ok: false },
    { t: 'Un calcetín de lana', ok: false },
    { t: 'Una toalla', ok: false }
  ],
  pregunta: '¿Es impermeable?',
  acaba: ['Si fuera de excursión con lluvia, me llevaría algo impermeable, como…', 'Las botas de agua tienen que ser impermeables porque…'],
  habla: 'Pensad entre los dos cómo haríais un barquito que no se hunda. ¿Qué material impermeable usaríais?',
  rel: { parecida: ['que no se moja'], contraria: [], familia: ['impermeabilizar'], mas: ['chubasquero', 'material', 'transparente'] }
});
