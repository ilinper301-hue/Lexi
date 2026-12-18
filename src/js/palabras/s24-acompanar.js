PALABRA({
  id: 'acompanar', palabra: 'acompañar', silabas: ['a', 'com', 'pa', 'ñar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 24, orden: 6, bloque: 'convivir',
  def: 'Acompañar es ir o estar con alguien para que no se quede solo.',
  otro: null,
  escena: { img: 'acompanar.webp', texto: 'Hoy es el primer día de Omar en el cole nuevo. No conoce a nadie y no sabe dónde está su clase. Julia se le acerca y le dice: «Ven conmigo, yo te llevo». Julia acompaña a Omar hasta la puerta.' },
  contextos: [
    'En casa acompaño a mi abuelo a dar un paseo por la tarde.',
    'En el cole acompañé a un niño pequeño, que se había perdido, hasta su fila.',
    'En el parque, mi perro me acompaña a todas partes.'
  ],
  gesto: 'Dobla el brazo y ofrécelo a alguien imaginario a tu lado, como diciendo «vamos juntos».',
  sentido: [
    { t: 'Mi madre me acompaña al médico cuando estoy malo.', ok: true, por: 'Va con él para que no vaya solo.' },
    { t: 'Acompañé a mi amiga a casa y me fui por otra calle.', ok: false, por: 'Si te vas por otro lado, no vas con ella.' },
    { t: 'Me quedé con mi hermano en la parada del autobús para que no esperara solo.', ok: true, por: 'Estuvo con él todo el rato.' },
    { t: 'Acompañé a mi primo dejándolo solo en el parque.', ok: false, por: 'Acompañar es lo contrario de dejar solo.' }
  ],
  ejemplos: [
    { t: 'Ir con tu abuela a comprar el pan', ok: true },
    { t: 'Quedarte con un amigo que espera a su madre', ok: true },
    { t: 'Llevar a un compañero nuevo hasta el comedor', ok: true },
    { t: 'Irte corriendo y dejar a tu amigo atrás', ok: false },
    { t: 'Dormir la siesta', ok: false },
    { t: 'Dejar a tu hermano esperando solo en la parada', ok: false }
  ],
  acaba: ['Me gusta que me acompañe… cuando…', 'Si un compañero no sabe adónde ir, puedo…'],
  habla: 'Dile a tu compañero adónde te gustaría que te acompañara y por qué.',
  rel: { parecida: ['ir con'], contraria: ['dejar solo'], familia: ['compañero', 'compañía'], mas: ['consolar', 'incluir', 'invitar'] }
});
