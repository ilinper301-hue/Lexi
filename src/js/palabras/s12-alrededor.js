PALABRA({
  id: 'alrededor', palabra: 'alrededor', silabas: ['al', 're', 'de', 'dor'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 12, orden: 2, bloque: 'pensar',
  def: 'Decimos «alrededor» cuando algo rodea a otra cosa por todos sus lados.',
  otro: null,
  escena: { img: 'alrededor.webp', texto: 'Es el cumpleaños de Nora y la tarta está en el centro de la mesa. Sus amigos se sientan en todas las sillas, uno al lado de otro. Cantan mientras Nora sopla las velas. Todos están alrededor de la mesa.' },
  contextos: [
    'Dibuja flores alrededor de tu nombre.',
    'Los planetas giran alrededor del Sol.',
    'Hay una valla alrededor del parque.'
  ],
  gesto: 'Haz un aro con los brazos delante de ti, como si abrazaras un tronco.',
  sentido: [
    { t: 'Nos sentamos en corro alrededor de la maestra para oír el cuento.', ok: true, por: 'Están por todos sus lados.' },
    { t: 'Puse un lazo alrededor del regalo, solo en una esquina.', ok: false, por: 'Alrededor es por todos los lados, no en un solo sitio.' },
    { t: 'El perro corre alrededor del árbol sin parar.', ok: true, por: 'Da vueltas por todos sus lados.' },
    { t: 'La mariposa está alrededor de la flor, quieta encima de un pétalo.', ok: false, por: 'Si está quieta encima, no está por todos sus lados.' }
  ],
  ejemplos: [
    { t: 'Una valla alrededor del huerto', ok: true },
    { t: 'Un marco alrededor de la foto', ok: true },
    { t: 'Un cinturón alrededor de la cintura', ok: true },
    { t: 'Un vaso alrededor de la mesa', ok: false },
    { t: 'Una pegatina en el centro de la libreta', ok: false },
    { t: 'Un plato alrededor de la bandeja', ok: false }
  ],
  pregunta: '¿Está bien dicho con «alrededor»?',
  acaba: ['Alrededor de mi casa hay…', 'En el patio, alrededor del árbol, …'],
  habla: 'Mira tu mesa. ¿Qué tienes alrededor? Cuéntaselo a tu compañero.',
  rel: { parecida: ['por todos los lados'], contraria: [], familia: [], mas: ['en torno a'] }
});
