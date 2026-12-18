PALABRA({
  id: 'importante', palabra: 'importante', silabas: ['im', 'por', 'tan', 'te'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 21, orden: 3, bloque: 'como-son', sep: 'importante-valioso',
  def: 'Algo es importante cuando cuenta mucho y no lo podemos olvidar ni dejar para luego.',
  otro: null,
  escena: { img: 'importante.webp', texto: 'Mañana es la excursión a la granja. La maestra lo repite dos veces: «Traed gorra y agua». Raúl lo dibuja en un papel y lo pega en la nevera. ¡Es algo muy importante!' },
  contextos: [
    'En casa es importante cerrar el grifo para no gastar agua.',
    'En clase, escuchar cuando habla otro es importante.',
    'En la calle es importante cruzar por el paso de cebra.'
  ],
  gesto: 'Da dos golpecitos fuertes en la mesa con el dedo índice: «¡esto!».',
  sentido: [
    { t: 'Es importante ponerse el casco para montar en bici.', ok: true, por: 'Cuenta mucho: protege la cabeza.' },
    { t: 'El color de mis calcetines es lo más importante de la excursión.', ok: false, por: 'Eso no cuenta nada: lo que cuenta es llevar gorra y agua.' },
    { t: 'Antes de comer es importante lavarse las manos.', ok: true, por: 'No se nos puede olvidar.' },
    { t: 'Tengo una noticia importante: he pestañeado.', ok: false, por: 'Pestañear pasa siempre: no cuenta nada.' }
  ],
  ejemplos: [
    { t: 'Abrocharse el cinturón en el coche', ok: true },
    { t: 'Cruzar la calle con el semáforo en verde', ok: true },
    { t: 'Avisar a un adulto si alguien se hace daño', ok: true },
    { t: 'El color del lápiz con el que escribes', ok: false },
    { t: 'Qué calcetín te pones primero', ok: false },
    { t: 'Si la pelota del recreo es roja o azul', ok: false }
  ],
  acaba: ['Para mí, lo más importante de un amigo es… porque…', 'Antes de salir de casa es importante no olvidar… porque…'],
  habla: 'Decid entre los dos una norma importante de la clase. ¿Por qué lo es?',
  rel: { parecida: ['que cuenta mucho'], contraria: ['que da igual'], familia: ['importar', 'importancia'], mas: ['principal', 'necesario', 'valioso'] }
});
