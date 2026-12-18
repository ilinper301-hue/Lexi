PALABRA({
  id: 'asustado', palabra: 'asustado', silabas: ['a', 'sus', 'ta', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 14, orden: 6, bloque: 'sentir',
  def: 'Estás asustado cuando tienes miedo porque algo te parece peligroso o te ha dado un susto.',
  otro: null,
  escena: { img: 'asustado.webp', texto: 'Es de noche y hay tormenta. Un trueno enorme suena justo encima de la casa de Vera. Vera se tapa con la manta hasta la nariz y llama a su madre. Vera está asustada.' },
  contextos: [
    'El gatito, asustado, se escondió debajo del sofá.',
    'Me perdí en el supermercado y estaba muy asustado hasta que vi a mi padre.',
    'Los pájaros, asustados por el ruido, salieron volando del árbol.'
  ],
  gesto: 'Echa el cuerpo hacia atrás de golpe, con las manos delante.',
  sentido: [
    { t: 'Al ver la araña tan grande, me quedé asustado.', ok: true, por: 'Le dio miedo.' },
    { t: 'Estaba tan asustado que me reía tranquilo en el sofá.', ok: false, por: 'Quien tiene miedo no está tranquilo.' },
    { t: 'El perro estaba asustado con los petardos y temblaba.', ok: true, por: 'Los petardos le daban miedo.' },
    { t: 'Me asusté porque me dieron un abrazo calentito.', ok: false, por: 'Un abrazo no da miedo.' }
  ],
  ejemplos: [
    { t: 'Oír un ruido raro de noche', ok: true },
    { t: 'Ver un perro enorme que ladra', ok: true },
    { t: 'Perderte en un sitio con mucha gente', ok: true },
    { t: 'Abrazar a tu peluche', ok: false },
    { t: 'Merendar con tu familia', ok: false },
    { t: 'Recibir una sorpresa bonita', ok: false }
  ],
  acaba: ['Me asusto cuando…', 'Si un amigo está asustado, yo…'],
  habla: '¿Qué haces cuando estás asustado? ¿Qué te ayuda a calmarte?',
  rel: { parecida: ['con miedo'], contraria: ['valiente'], familia: ['susto', 'asustar'], mas: ['aterrorizado'] }
});
