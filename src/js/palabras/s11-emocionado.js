PALABRA({
  id: 'emocionado', palabra: 'emocionado', silabas: ['e', 'mo', 'cio', 'na', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 11, orden: 6, bloque: 'sentir',
  def: 'Estás emocionado cuando sientes mucha alegría y muchas ganas por algo que pasa o va a pasar.',
  otro: null,
  escena: { img: 'emocionado.webp', texto: 'La abuela de Irene vuelve de un viaje muy largo. Cuando la ve en la puerta, Irene corre a abrazarla. Las dos se ríen y a la abuela le caen lágrimas de alegría. Están muy emocionadas.' },
  contextos: [
    'Toda la clase está emocionada: hoy viene un cuentacuentos.',
    'Cuando nuestro equipo marcó el gol, la gente del campo se emocionó.',
    'Papá se emocionó al ver mi primer dibujo de la familia.'
  ],
  gesto: 'Aprieta los puños junto al pecho y da un saltito, sonriendo.',
  sentido: [
    { t: 'Estoy emocionado: ¡mañana vamos al zoo!', ok: true, por: 'Tiene muchas ganas y mucha alegría.' },
    { t: 'Estaba emocionado porque no pasaba nada en toda la tarde.', ok: false, por: 'Si no pasa nada, no hay nada que dé ganas ni alegría.' },
    { t: 'Cuando abrí la carta de mi prima, me emocioné.', ok: true, por: 'Sintió mucha alegría.' },
    { t: 'Estoy tan emocionado con la excursión que no quiero ir.', ok: false, por: 'Si no quiere ir, no tiene ganas.' }
  ],
  ejemplos: [
    { t: 'Volver a ver a tu abuela después de mucho tiempo', ok: true },
    { t: 'Abrir el regalo que tanto querías', ok: true },
    { t: 'Ver a tu equipo ganar la final', ok: true },
    { t: 'Hacer la cama como cada día', ok: false },
    { t: 'Tener miedo de una tormenta', ok: false },
    { t: 'Esperar en la cola del súper', ok: false }
  ],
  acaba: ['Me emociono mucho cuando…', 'Sé que mi amiga estaba emocionada porque…'],
  habla: 'Cuenta a tu compañero un día en que estabas muy emocionado. ¿Qué pasó?',
  rel: { parecida: ['con muchas ganas'], contraria: [], familia: ['emoción', 'emocionante', 'emocionarse'], mas: ['ilusionado', 'entusiasmado'] }
});
