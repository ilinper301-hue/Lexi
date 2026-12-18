PALABRA({
  id: 'saludable', palabra: 'saludable', silabas: ['sa', 'lu', 'da', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 15, orden: 6, bloque: 'medio',
  def: 'Algo es saludable cuando es bueno para el cuerpo y ayuda a estar sano.',
  otro: null,
  escena: { img: 'saludable.webp', texto: 'En el desayuno, Omar toma leche, pan con tomate y una naranja. Después va andando al cole con su madre. Por la noche se acuesta pronto. Omar lleva una vida saludable.' },
  contextos: [
    'La fruta es un alimento saludable.',
    'Los viernes traemos al cole un almuerzo saludable.',
    'Pasear por el campo es muy saludable.'
  ],
  gesto: 'Mueve los brazos como si corrieras, sentado en la silla.',
  sentido: [
    { t: 'Beber agua cuando tienes sed es saludable.', ok: true, por: 'Es bueno para el cuerpo.' },
    { t: 'Lo más saludable es comer solo chucherías.', ok: false, por: 'Muchas chucherías no son buenas para el cuerpo.' },
    { t: 'Andar un rato cada día es saludable.', ok: true, por: 'Moverse ayuda a estar sano.' },
    { t: 'Quedarse despierto toda la noche es muy saludable.', ok: false, por: 'El cuerpo necesita dormir para estar sano.' }
  ],
  ejemplos: [
    { t: 'Una pieza de fruta', ok: true },
    { t: 'Montar en bici', ok: true },
    { t: 'Dormir las horas que tocan', ok: true },
    { t: 'Comer chuches todos los días', ok: false },
    { t: 'Pasar toda la tarde con la tableta', ok: false },
    { t: 'Acostarse muy tarde', ok: false }
  ],
  acaba: ['Algo saludable que hago cada día es…', 'Un desayuno saludable lleva…'],
  habla: 'Inventa con tu compañero un almuerzo saludable para mañana.',
  rel: { parecida: ['sano'], contraria: [], familia: ['salud'], mas: ['perjudicial'] }
});
