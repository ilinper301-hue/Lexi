PALABRA({
  id: 'caluroso', palabra: 'caluroso', silabas: ['ca', 'lu', 'ro', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 12, orden: 5, bloque: 'como-son',
  def: 'Un día o un sitio es caluroso cuando hace tanto calor que sudas y buscas la sombra.',
  otro: null,
  escena: { img: 'caluroso.webp', texto: 'Es agosto y Samuel está en el pueblo de su abuela. El sol pica, las calles están vacías y el perro duerme a la sombra. Samuel se moja la cabeza en la fuente. Es un día muy caluroso.' },
  contextos: [
    'En los días calurosos bebemos mucha agua.',
    'El desierto es un lugar muy caluroso.',
    'En junio, las tardes en clase son calurosas y abrimos las ventanas.'
  ],
  gesto: 'Abanícate la cara con la mano.',
  sentido: [
    { t: 'Era un día tan caluroso que fuimos a la piscina.', ok: true, por: 'Hacía mucho calor.' },
    { t: 'Fue un día caluroso: nevó y nos pusimos el abrigo.', ok: false, por: 'Si nieva, hace frío.' },
    { t: 'La cocina está calurosa con el horno encendido.', ok: true, por: 'El horno da mucho calor.' },
    { t: 'Me puse gorro y bufanda porque el día era caluroso.', ok: false, por: 'Con calor no hacen falta gorro ni bufanda.' }
  ],
  ejemplos: [
    { t: 'Un día de agosto en la playa', ok: true },
    { t: 'Un desierto a mediodía', ok: true },
    { t: 'Una tarde de julio sin sombra', ok: true },
    { t: 'Un día de nieve', ok: false },
    { t: 'Una noche de invierno', ok: false },
    { t: 'Una mañana de otoño con un poco de fresco', ok: false }
  ],
  acaba: ['En un día caluroso me gusta…', 'Sé que hoy es un día caluroso porque…'],
  habla: '¿Qué haces tú en los días calurosos para no pasar calor?',
  rel: { parecida: [], contraria: ['frío'], familia: ['calor'] }
});
