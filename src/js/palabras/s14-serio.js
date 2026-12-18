PALABRA({
  id: 'serio', palabra: 'serio', silabas: ['se', 'rio'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 14, orden: 5, bloque: 'como-son', sep: 'gracioso-serio',
  def: 'Alguien está serio cuando no sonríe ni bromea, porque piensa en algo importante o está atento.',
  otro: 'También se dice de algo que preocupa mucho: «un problema serio».',
  escena: { img: 'serio.webp', texto: 'Rubén juega al ajedrez con su abuela. No habla ni se ríe: mira las fichas con mucha atención. Su abuela le hace una broma, pero él ni sonríe. Rubén está muy serio.' },
  contextos: [
    'Papá se puso serio y me dijo que no se cruza sin mirar.',
    'El guardia de la puerta del museo tiene cara seria.',
    'Cuando la maestra explica algo importante, se pone seria.'
  ],
  gesto: 'Pon la cara quieta, sin sonreír, y cruza los brazos.',
  sentido: [
    { t: 'El árbitro, muy serio, sacó la tarjeta amarilla.', ok: true, por: 'No bromeaba: era algo importante.' },
    { t: 'Estaba tan serio que no paraba de reír a carcajadas.', ok: false, por: 'Quien está serio no se ríe.' },
    { t: 'Mi hermana se pone seria cuando hace los deberes.', ok: true, por: 'Está atenta y no bromea.' },
    { t: 'El payaso estaba serio: hacía muecas y nos tiraba confeti.', ok: false, por: 'Hacer muecas y bromas es lo contrario de estar serio.' }
  ],
  ejemplos: [
    { t: 'Un jugador de ajedrez pensando', ok: true },
    { t: 'Una cara sin sonrisa, mirando con mucha atención', ok: true },
    { t: 'Un guardia en la puerta de un museo', ok: true },
    { t: 'Un payaso haciendo muecas', ok: false },
    { t: 'Un niño riéndose de un chiste', ok: false },
    { t: 'Unos amigos haciendo bromas', ok: false }
  ],
  acaba: ['Me pongo serio cuando…', 'Sé que mi madre está seria porque…'],
  habla: 'Pon cara seria y luego cara graciosa. Tu compañero dice cuál es cuál.',
  rel: { parecida: ['sin sonreír'], contraria: ['gracioso'], familia: ['seriedad'] }
});
