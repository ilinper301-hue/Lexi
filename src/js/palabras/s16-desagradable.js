PALABRA({
  id: 'desagradable', palabra: 'desagradable', silabas: ['de', 'sa', 'gra', 'da', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 16, orden: 4, bloque: 'como-son', sep: 'agradable-desagradable',
  def: 'Algo es desagradable cuando no te gusta nada y te hace sentir mal.',
  otro: null,
  escena: { img: 'desagradable.webp', texto: 'Pablo abre la fiambrera que olvidó el viernes en la mochila. El bocadillo está verde y huele fatal. Pablo cierra la tapa a toda prisa. ¡Qué olor tan desagradable!' },
  contextos: [
    'El olor del cubo de basura es desagradable.',
    'Cuando alguien grita en clase, es desagradable para todos.',
    'Ese jarabe tiene un sabor muy desagradable.'
  ],
  gesto: 'Arruga la nariz y aparta la cara hacia un lado.',
  sentido: [
    { t: 'Pisar un charco con calcetines es desagradable.', ok: true, por: 'Mojarse los pies sin querer no gusta.' },
    { t: 'Mi tarta favorita es tan desagradable que siempre repito.', ok: false, por: 'Si repites, te gusta: es agradable.' },
    { t: 'El ruido de la tiza al chirriar en la pizarra es desagradable.', ok: true, por: 'Molesta a casi todos.' },
    { t: 'Qué día tan desagradable: sol, calorcito y una brisa suave.', ok: false, por: 'Eso es un día agradable.' }
  ],
  ejemplos: [
    { t: 'Pisar un chicle', ok: true },
    { t: 'Un olor a huevo podrido', ok: true },
    { t: 'Tener arena dentro del zapato', ok: true },
    { t: 'Oler unas flores', ok: false },
    { t: 'Un chocolate caliente en invierno', ok: false },
    { t: 'Tumbarte en la hierba al sol', ok: false }
  ],
  acaba: ['Me parece desagradable cuando…', 'Un sabor desagradable para mí es…'],
  habla: 'Cuenta a tu compañero algo desagradable que te pasó. ¿Qué hiciste?',
  rel: { parecida: ['molesto'], contraria: [], familia: [], mas: ['agradable'] }
});
