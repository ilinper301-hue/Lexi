PALABRA({
  id: 'doble', palabra: 'doble', silabas: ['do', 'ble'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 17, orden: 3, bloque: 'pensar', sep: 'mitad-doble',
  def: 'El doble es dos veces lo que había: si tienes 3, el doble es 6.',
  otro: null,
  escena: { img: 'doble.webp', texto: 'Iris tiene 2 cromos de dinosaurios. Su abuelo le regala otros 2, iguales. Ahora tiene 4, dos veces lo que tenía. Iris tiene el doble.' },
  contextos: [
    'Mi hermano mayor come el doble que yo.',
    'En la clase aprendemos que el doble de 4 es 8.',
    'Este árbol es el doble de alto que el de la plaza.'
  ],
  gesto: 'Levanta tres dedos de una mano y, a su lado, otros tres de la otra.',
  sentido: [
    { t: 'Tenía 5 canicas y ahora tengo 10: tengo el doble.', ok: true, por: '10 son dos veces 5.' },
    { t: 'Tenía 5 canicas y ahora tengo 6: tengo el doble.', ok: false, por: 'El doble de 5 son 10, no 6.' },
    { t: 'Ayer leí 2 páginas y hoy he leído el doble: 4.', ok: true, por: '4 son dos veces 2.' },
    { t: 'Partí mi galleta en dos y me quedé con el doble.', ok: false, por: 'Al partirla, cada trozo es la mitad, no el doble.' }
  ],
  ejemplos: [
    { t: '4 caramelos, si antes había 2', ok: true },
    { t: '10 cromos, si antes había 5', ok: true },
    { t: 'Dos torres iguales, si antes había una', ok: true },
    { t: '3 caramelos, si antes había 2', ok: false },
    { t: '2 caramelos, si antes había 4', ok: false },
    { t: 'La misma torre, sin cambiar nada', ok: false }
  ],
  pregunta: '¿Es el doble?',
  acaba: ['Si tengo 3 lápices y me dan otros 3, tengo… porque…', 'Me gustaría tener el doble de… porque…'],
  habla: 'Di un número pequeño. Tu compañero enseña el doble con los dedos.',
  rel: { parecida: ['dos veces'], contraria: [], familia: [], mas: ['mitad', 'triple'] }
});
