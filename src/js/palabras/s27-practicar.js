PALABRA({
  id: 'practicar', palabra: 'practicar', silabas: ['prac', 'ti', 'car'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 27, orden: 1, bloque: 'pensar', sep: 'practicar-mejorar',
  def: 'Practicar es hacer algo muchas veces para que cada vez te salga mejor.',
  otro: null,
  escena: { img: 'practicar.webp', texto: 'Nuria quiere aprender a saltar a la comba. El primer día se enreda todo el rato. Pero cada tarde salta un ratito en el patio de su casa. ¡Nuria practica y practica!' },
  contextos: [
    'En casa practico las letras en una pizarrita.',
    'En el cole practicamos el baile para la fiesta de fin de curso.',
    'En el parque, mi hermano practica con la bici sin ruedecitas.'
  ],
  gesto: 'Haz como que tocas una flauta, moviendo los dedos una y otra vez.',
  sentido: [
    { t: 'Mi prima practica con el violín todas las tardes.', ok: true, por: 'Lo toca muchas veces para que le salga mejor.' },
    { t: 'Para practicar natación, me quedé en casa viendo la tele.', ok: false, por: 'Para practicar hay que hacerlo, y muchas veces.' },
    { t: 'Practicamos la poesía en voz alta hasta que nos la supimos.', ok: true, por: 'La dijeron muchas veces para aprenderla.' },
    { t: 'Practiqué a montar en patinete una sola vez y lo dejé.', ok: false, por: 'Una sola vez no es practicar: hace falta hacerlo muchas.' }
  ],
  ejemplos: [
    { t: 'Leer un poco cada día para leer mejor', ok: true },
    { t: 'Entrenar los penaltis toda la semana', ok: true },
    { t: 'Ensayar la canción para la fiesta', ok: true },
    { t: 'Hacer una voltereta una sola vez', ok: false },
    { t: 'Mirar cómo otros juegan al fútbol', ok: false },
    { t: 'Dormir la siesta', ok: false }
  ],
  acaba: ['Si practico mucho…, al final…', 'Lo que más practico es… porque…'],
  habla: 'Contad entre los dos algo que os salía mal y ahora os sale bien. ¿Cómo lo practicasteis?',
  rel: { parecida: ['entrenar'], contraria: [], familia: ['práctica'], mas: ['ensayar', 'repetir', 'mejorar', 'esforzarse'] }
});
