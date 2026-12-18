PALABRA({
  id: 'descansar', palabra: 'descansar', silabas: ['des', 'can', 'sar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 15, orden: 5, bloque: 'medio',
  def: 'Descansar es parar un rato o dormir para que el cuerpo recupere fuerzas.',
  otro: null,
  escena: { img: 'descansar.webp', texto: 'Laura ha jugado toda la mañana al fútbol en el patio. Tiene las piernas muy flojas. Se sienta a la sombra, bebe agua y se queda quieta un buen rato. Laura descansa.' },
  contextos: [
    'Por la noche descanso en mi cama.',
    'En la excursión paramos a descansar debajo de un árbol.',
    'Después de la clase de gimnasia, descansamos un poco antes de seguir.'
  ],
  gesto: 'Junta las manos junto a la mejilla e inclina la cabeza, como sobre una almohada.',
  sentido: [
    { t: 'Después de nadar, me tumbé en la toalla a descansar.', ok: true, por: 'Paró para recuperar fuerzas.' },
    { t: 'Para descansar, me puse a correr sin parar.', ok: false, por: 'Correr sin parar cansa más.' },
    { t: 'Los domingos descanso y duermo un poco más.', ok: true, por: 'Duerme más y recupera fuerzas.' },
    { t: 'El caballo descansa tirando del carro todo el día.', ok: false, por: 'Tirar del carro es trabajar, no descansar.' }
  ],
  ejemplos: [
    { t: 'Dormir la siesta', ok: true },
    { t: 'Sentarse un rato después de correr', ok: true },
    { t: 'Tumbarse con los ojos cerrados', ok: true },
    { t: 'Subir una montaña', ok: false },
    { t: 'Bailar sin parar', ok: false },
    { t: 'Cargar con una mochila pesada', ok: false }
  ],
  acaba: ['Necesito descansar cuando…', 'Me gusta descansar en… porque…'],
  habla: '¿Dónde y cómo te gusta descansar? Cuéntaselo a tu compañero.',
  rel: { parecida: ['parar un rato'], contraria: [], familia: ['descanso', 'cansado'], mas: ['reposar', 'agotado'] }
});
