PALABRA({
  id: 'educado', palabra: 'educado', silabas: ['e', 'du', 'ca', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 26, orden: 6, bloque: 'convivir',
  def: 'Alguien es educado cuando saluda, pide las cosas por favor y da las gracias.',
  otro: null,
  escena: { img: 'educado.webp', texto: 'Sofía entra en la panadería con su madre. «¡Buenos días!», dice. Pide una barra «por favor» y, al cogerla, dice «gracias». La panadera sonríe: «¡Qué niña tan educada!».' },
  contextos: [
    'En casa, mi primo es muy educado: siempre da las gracias por la comida.',
    'En clase levantamos la mano para hablar, porque somos educados.',
    'En el autobús, una chica educada le dejó el asiento a un señor mayor.'
  ],
  gesto: 'Haz como que te quitas un sombrero y saludas con él.',
  sentido: [
    { t: 'Mi hermano es educado: siempre pide las cosas por favor.', ok: true, por: 'Pedir por favor es de buenos modales.' },
    { t: 'Fue muy educado: me quitó el lápiz sin preguntar.', ok: false, por: 'Coger algo sin pedir permiso no es de buenos modales.' },
    { t: 'Al entrar en clase, Ana dice «buenos días» a todos.', ok: true, por: 'Saludar es ser educado.' },
    { t: 'Como soy educado, hablo a gritos mientras otro habla.', ok: false, por: 'Lo educado es esperar a que el otro termine.' }
  ],
  ejemplos: [
    { t: 'Dar las gracias cuando te ayudan', ok: true },
    { t: 'Saludar al entrar', ok: true },
    { t: 'Esperar tu turno para hablar', ok: true },
    { t: 'Interrumpir a quien habla', ok: false },
    { t: 'Coger algo sin pedirlo', ok: false },
    { t: 'Irte sin decir adiós', ok: false }
  ],
  acaba: ['Cuando alguien me da algo, lo educado es…', 'Una persona educada, cuando entra en un sitio…'],
  habla: 'Pensad entre los dos tres palabras mágicas que usa una persona educada. ¿Cuándo las decís?',
  rel: { parecida: ['con buenos modales'], contraria: [], familia: ['maleducado', 'educación'], mas: ['amable', 'respetar', 'grosero'] }
});
