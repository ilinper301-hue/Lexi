PALABRA({
  id: 'puntiagudo', palabra: 'puntiagudo', silabas: ['pun', 'tia', 'gu', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 24, orden: 5, bloque: 'como-son',
  def: 'Algo es puntiagudo cuando termina en una punta muy fina, que a veces pincha.',
  otro: null,
  escena: { img: 'puntiagudo.webp', texto: 'En casa de su tía, Nico ve un cactus lleno de pinchos. Acerca un dedo, pero su tía le dice: «¡Con cuidado, que pincha!». Nico lo mira de cerca: cada pincho acaba en una punta finísima. ¡Es muy puntiagudo!' },
  contextos: [
    'En casa, el lápiz recién afilado está muy puntiagudo.',
    'En clase dibujé un castillo con torres puntiagudas.',
    'En el campo vimos una montaña con la cima puntiaguda.'
  ],
  gesto: 'Junta las puntas de los dedos de una mano y tócalas con cuidado con un dedo de la otra: ¡ay!',
  sentido: [
    { t: 'El erizo tiene el cuerpo lleno de púas puntiagudas.', ok: true, por: 'Las púas acaban en punta fina.' },
    { t: 'La pelota es tan puntiaguda que rueda muy bien.', ok: false, por: 'La pelota es redonda: no tiene punta.' },
    { t: 'Las tijeras de cocina son puntiagudas; las del cole, no.', ok: true, por: 'Las de cocina acaban en punta y pueden pinchar.' },
    { t: 'Me pinché con una almohada muy puntiaguda.', ok: false, por: 'Una almohada es blanda y no tiene punta.' }
  ],
  ejemplos: [
    { t: 'Un lápiz con mucha punta', ok: true },
    { t: 'Los pinchos de un cactus', ok: true },
    { t: 'El gorro de un mago', ok: true },
    { t: 'Una pelota de playa', ok: false },
    { t: 'Un cojín', ok: false },
    { t: 'Una goma de borrar redonda', ok: false }
  ],
  acaba: ['Una cosa puntiaguda que hay en mi casa es…', 'Con las cosas puntiagudas hay que…'],
  habla: 'Buscad tres cosas puntiagudas en la clase, sin tocarlas. ¿Cómo hay que cogerlas?',
  rel: { parecida: ['que acaba en punta'], contraria: [], familia: ['punta'], mas: ['afilado', 'pincho', 'redondo'] }
});
