PALABRA({
  id: 'furioso', palabra: 'furioso', silabas: ['fu', 'rio', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 16, orden: 5, bloque: 'sentir',
  def: 'Estás furioso cuando estás muy, muy enfadado y te cuesta calmarte.',
  otro: null,
  escena: { img: 'furioso.webp', texto: 'Álex construye una torre altísima con bloques. Su primo pasa corriendo y la tira entera. Álex aprieta los puños, se pone rojo y grita. Álex está furioso.' },
  contextos: [
    'El perro se puso furioso cuando intentaron quitarle el hueso.',
    'En el cuento, el gigante se pone furioso y da un golpe en la mesa.',
    'Mi vecino estaba furioso porque alguien había roto su ventana.'
  ],
  gesto: 'Frunce el ceño y resopla fuerte por la nariz, como un toro.',
  sentido: [
    { t: 'Se puso furioso y dio un portazo.', ok: true, por: 'Estaba muy enfadado.' },
    { t: 'Estaba furioso y no paraba de reír, feliz.', ok: false, por: 'Quien está furioso no está feliz.' },
    { t: 'Cuando estoy furioso, respiro hondo para calmarme.', ok: true, por: 'Es un enfado muy fuerte que cuesta calmar.' },
    { t: 'Estaba un poquito furioso, casi nada.', ok: false, por: 'Furioso es muy enfadado, no un poquito.' }
  ],
  ejemplos: [
    { t: 'Gritar y dar un portazo de rabia', ok: true },
    { t: 'Ponerse rojo de enfado', ok: true },
    { t: 'Patalear muy enfadado', ok: true },
    { t: 'Estar un poco molesto', ok: false },
    { t: 'Estar tranquilo leyendo', ok: false },
    { t: 'Llorar de pena', ok: false }
  ],
  acaba: ['Me pongo furioso cuando…', 'Cuando estoy furioso, para calmarme yo…'],
  habla: '¿Qué te ayuda a calmarte cuando estás furioso? Cuéntaselo a tu compañero.',
  rel: { parecida: ['muy enfadado'], contraria: [], familia: ['furia'], mas: ['tranquilo', 'rabioso'] }
});
