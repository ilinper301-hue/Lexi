PALABRA({
  id: 'helado', palabra: 'helado', silabas: ['he', 'la', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 12, orden: 4, bloque: 'como-son',
  def: 'Algo está helado cuando está tan frío que casi duele tocarlo.',
  otro: 'También es el dulce frío que se come: un helado de fresa.',
  escena: { img: 'helado.webp', texto: 'Martina vuelve del parque en invierno. Ha jugado con la nieve sin guantes. Al llegar, toca la mejilla de su padre: «¡Ay, qué frío!», grita él. Martina tiene las manos heladas.' },
  contextos: [
    'Por la mañana, el agua del charco estaba helada.',
    'Saca el zumo de la nevera: está helado.',
    'Cuando abrimos la ventana de clase, entró un aire helado.'
  ],
  gesto: 'Abrázate los hombros y tirita, apretando los dientes.',
  sentido: [
    { t: 'El agua del mar estaba helada y salí corriendo.', ok: true, por: 'Estaba muy fría.' },
    { t: 'La sopa está helada: me he quemado la lengua.', ok: false, por: 'Lo que quema está caliente, no helado.' },
    { t: 'Me puse la bufanda porque hacía un viento helado.', ok: true, por: 'El viento estaba muy frío.' },
    { t: 'En agosto, al sol, la arena de la playa estaba helada.', ok: false, por: 'Al sol, en verano, la arena quema.' }
  ],
  ejemplos: [
    { t: 'Un cubito de hielo', ok: true },
    { t: 'La nieve', ok: true },
    { t: 'Un charco congelado', ok: true },
    { t: 'Una taza de chocolate caliente', ok: false },
    { t: 'La arena al sol en verano', ok: false },
    { t: 'Un vaso de leche templada', ok: false }
  ],
  acaba: ['Mis manos se quedan heladas cuando…', 'Si toco un cubito de hielo, noto…'],
  habla: '¿Qué cosas heladas has tocado alguna vez? Cuéntaselo a tu compañero.',
  rel: { parecida: ['muy frío'], contraria: ['caliente'], familia: ['hielo', 'helar'], mas: ['congelado'] }
});
