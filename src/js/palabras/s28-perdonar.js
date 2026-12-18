PALABRA({
  id: 'perdonar', palabra: 'perdonar', silabas: ['per', 'do', 'nar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 28, orden: 5, bloque: 'convivir',
  def: 'Perdonar es dejar de estar enfadado con alguien que te ha hecho algo malo, y hacer las paces.',
  otro: null,
  escena: { img: 'perdonar.webp', texto: 'Jorge rompe sin querer el avión de papel de Elsa. Elsa se enfada mucho. Jorge le dice: «Lo siento, te ayudo a hacer otro». Elsa lo piensa, sonríe y le da la mano. ¡Elsa ha perdonado a Jorge!' },
  contextos: [
    'En casa, mi hermano me pidió perdón por coger mis cromos y yo lo perdoné.',
    'En el cole, después de discutir, nos perdonamos y seguimos jugando.',
    'En el parque, una niña me tiró arena sin querer; me pidió perdón y la perdoné.'
  ],
  gesto: 'Cruza los brazos con cara de enfado y, despacio, descrúzalos y tiende la mano.',
  sentido: [
    { t: 'Mi amiga me pidió perdón por empujarme y yo la perdoné: seguimos jugando.', ok: true, por: 'Dejó de estar enfadado e hicieron las paces.' },
    { t: 'Perdoné a mi primo y no le hablé en toda la semana.', ok: false, por: 'Si sigues enfadado, no has perdonado.' },
    { t: 'El abuelo perdonó al perro por morder la zapatilla.', ok: true, por: 'Ya no está enfadado con él.' },
    { t: 'Mi hermana me perdonó y me dijo: «Nunca más jugaré contigo».', ok: false, por: 'Eso es seguir enfadada, no perdonar.' }
  ],
  ejemplos: [
    { t: 'Hacer las paces después de discutir', ok: true },
    { t: 'Decir «no pasa nada» cuando alguien te pide perdón', ok: true },
    { t: 'Volver a jugar con quien te molestó sin querer', ok: true },
    { t: 'Seguir enfadado toda la tarde', ok: false },
    { t: 'No hablar más a quien te pidió perdón', ok: false },
    { t: 'Romper algo sin querer', ok: false }
  ],
  acaba: ['Cuando alguien me pide perdón, yo…', 'Me cuesta perdonar cuando…'],
  habla: 'Contad entre los dos alguna vez que perdonasteis a alguien. ¿Cómo os sentisteis después?',
  rel: { parecida: ['hacer las paces'], contraria: [], familia: ['perdón'], mas: ['pedir perdón', 'disculparse', 'enfadarse'] }
});
