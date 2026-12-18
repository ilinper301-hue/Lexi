PALABRA({
  id: 'decidir', palabra: 'decidir', silabas: ['de', 'ci', 'dir'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 16, orden: 2, bloque: 'pensar',
  def: 'Decidir es pensar qué vas a hacer y dejar de dudar.',
  otro: null,
  escena: { img: 'decidir.webp', texto: 'Iker no sabe si ir a la piscina o a casa de su primo. Lo piensa un rato sentado en el sofá. Al final se levanta y dice: «¡Me voy a la piscina!». Iker ya ha decidido.' },
  contextos: [
    'En la asamblea decidimos entre todos a qué jugar en el recreo.',
    'Mi madre ha decidido pintar la cocina de amarillo.',
    'El árbitro decidió que había sido falta.'
  ],
  gesto: 'Da un golpe suave en la mesa con la mano abierta: ¡ya está!',
  sentido: [
    { t: 'Después de pensarlo mucho, decidí apuntarme a baloncesto.', ok: true, por: 'Dejó de dudar y supo qué hacer.' },
    { t: 'He decidido qué hacer, pero no sé qué voy a hacer.', ok: false, por: 'Si ya lo has decidido, sabes qué vas a hacer.' },
    { t: 'La clase decidió con una votación el nombre del hámster.', ok: true, por: 'Pensaron y se quedaron con un nombre.' },
    { t: 'Decidí que mañana va a llover.', ok: false, por: 'Decides lo que haces tú, no el tiempo que hará.' }
  ],
  ejemplos: [
    { t: 'Pensar qué cuento leer y quedarte con uno', ok: true },
    { t: 'Votar en clase a qué jugamos', ok: true },
    { t: 'Pensar si ir al parque o a la piscina, y escoger', ok: true },
    { t: 'Seguir dudando entre dos helados', ok: false },
    { t: 'Estornudar', ok: false },
    { t: 'Tener hipo', ok: false }
  ],
  acaba: ['Hoy he decidido… porque…', 'Cuando no sé qué hacer, para decidir yo…'],
  habla: '¿Qué has decidido tú hoy? ¿Y qué han decidido otros por ti?',
  rel: { parecida: ['elegir'], contraria: ['dudar'], familia: ['decisión'] }
});
