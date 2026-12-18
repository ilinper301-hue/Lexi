PALABRA({
  id: 'construir', palabra: 'construir', silabas: ['cons', 'truir'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 24, orden: 1, bloque: 'pensar',
  def: 'Construir es hacer algo juntando piezas o materiales, como una casa, un puente o una torre.',
  otro: null,
  escena: { img: 'construir.webp', texto: 'En la playa, Inés y su abuelo llenan cubos de arena mojada. Ponen uno al lado de otro y, encima, otro más. Después hacen una torre con una bandera de papel. ¡Han construido un castillo!' },
  contextos: [
    'En casa construí un garaje para mis coches con cajas de cartón.',
    'En clase construimos una torre muy alta con bloques.',
    'En el campo, los pájaros construyen su nido con ramitas.'
  ],
  gesto: 'Pon un puño encima del otro, y otro encima, y otro, cada vez más alto.',
  sentido: [
    { t: 'Los obreros están construyendo un puente sobre el río.', ok: true, por: 'Lo hacen juntando materiales.' },
    { t: 'Construí un dibujo solo con un lápiz.', ok: false, por: 'Un dibujo se hace o se pinta: no se construye con piezas.' },
    { t: 'Con piezas de madera, Ana construyó un barco.', ok: true, por: 'Juntó piezas para hacerlo.' },
    { t: 'Para construir la casa de bloques, la tiré al suelo.', ok: false, por: 'Tirarla es lo contrario: así se rompe.' }
  ],
  ejemplos: [
    { t: 'Hacer una cabaña con palos y mantas', ok: true },
    { t: 'Levantar un muro de ladrillos', ok: true },
    { t: 'Montar un robot con piezas', ok: true },
    { t: 'Romper una torre de bloques', ok: false },
    { t: 'Cantar una canción', ok: false },
    { t: 'Pintar un sol en un papel', ok: false }
  ],
  acaba: ['Si pudiera construir algo enorme, construiría…', 'Para construir una casa hace falta…'],
  habla: 'Pensad entre los dos algo que construiríais con cajas de cartón. ¿Cómo lo haríais?',
  rel: { parecida: ['montar'], contraria: ['destruir'], familia: ['construcción'], mas: ['crear', 'hacer', 'levantar'] }
});
