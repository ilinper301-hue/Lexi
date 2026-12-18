PALABRA({
  id: 'extrano', palabra: 'extraño', silabas: ['ex', 'tra', 'ño'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 22, orden: 4, bloque: 'como-son', sep: 'extrano-unico',
  def: 'Algo es extraño cuando es muy distinto de lo normal y no sabes muy bien qué es.',
  otro: null,
  escena: { img: 'extrano.webp', texto: 'Martín abre la nevera para coger la leche. Dentro, junto a los yogures, hay un zapato. Martín cierra la puerta y la vuelve a abrir. ¡Qué cosa tan extraña!' },
  contextos: [
    'Anoche oí un ruido extraño en la cocina: era el gato.',
    'En el bosque encontramos una seta extraña, con lunares azules.',
    'En el colegio pasó algo extraño: el timbre sonó tres veces seguidas.'
  ],
  gesto: 'Inclina la cabeza y arruga la nariz mirando algo imaginario.',
  sentido: [
    { t: 'Mi perro hoy está extraño: no quiere salir a pasear.', ok: true, por: 'No hace lo de siempre.' },
    { t: 'Es muy extraño que el sol salga por la mañana.', ok: false, por: 'Eso pasa todos los días: es lo normal.' },
    { t: 'En el cuento sale un animal extraño, con orejas de conejo y trompa de elefante.', ok: true, por: 'No se parece a ningún animal que conozcamos.' },
    { t: 'Me pareció extraño ver a mi madre en casa, porque vivimos juntos.', ok: false, por: 'Si vivís juntos, es lo normal.' }
  ],
  ejemplos: [
    { t: 'Un pez que camina por la calle', ok: true },
    { t: 'Nieve en pleno verano', ok: true },
    { t: 'Un ruido que no sabes de dónde sale', ok: true },
    { t: 'Un perro que ladra', ok: false },
    { t: 'Llevar zapatos en los pies', ok: false },
    { t: 'Un collar que solo tiene tu abuela', ok: false }
  ],
  acaba: ['Lo más extraño que he visto es… porque…', 'Sería muy extraño que en clase…'],
  habla: 'Inventad entre los dos un animal extraño. ¿Cómo es?',
  rel: { parecida: ['raro'], contraria: ['normal'], familia: ['extrañeza'], mas: ['curioso', 'sorprendente', 'diferente'] }
});
