PALABRA({
  id: 'repartir', palabra: 'repartir', silabas: ['re', 'par', 'tir'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 13, orden: 3, bloque: 'pensar',
  def: 'Repartir es ir dando a cada uno lo que le toca, hasta que todos tengan su parte.',
  otro: null,
  escena: { img: 'repartir.webp', texto: 'Hoy Ainhoa es la encargada de los folios. Va mesa por mesa y deja uno delante de cada compañero. Cuando termina, nadie se ha quedado sin folio. Ainhoa ha repartido los folios.' },
  contextos: [
    'El cartero reparte las cartas por las casas.',
    'Repartimos doce caramelos entre tres niños: cuatro para cada uno.',
    'La abuela reparte la tortilla en trozos iguales.'
  ],
  gesto: 'Haz como que das cartas de una baraja: una para ti, otra para ti y otra para ti.',
  sentido: [
    { t: 'La maestra repartió los cuentos: uno para cada mesa.', ok: true, por: 'Dio a cada mesa su parte.' },
    { t: 'Repartí las galletas entre mis amigos y me las comí todas yo.', ok: false, por: 'Si se las comió él, nadie más tuvo su parte.' },
    { t: 'En casa repartimos las tareas: yo pongo la mesa y mi hermano la quita.', ok: true, por: 'A cada uno le toca la suya.' },
    { t: 'El cartero repartió las cartas guardándolas en su casa.', ok: false, por: 'Repartir es dejar cada carta en la casa de quien la espera.' }
  ],
  ejemplos: [
    { t: 'Dar un folio a cada niño', ok: true },
    { t: 'Dejar una carta en cada buzón', ok: true },
    { t: 'Partir la pizza y dar un trozo a cada uno', ok: true },
    { t: 'Guardarte todos los cromos', ok: false },
    { t: 'Juntar todos los lápices en un bote', ok: false },
    { t: 'Dar todas las galletas a un solo niño', ok: false }
  ],
  acaba: ['Si repartimos diez caramelos entre dos, a cada uno le tocan… porque…', 'Cuando reparto algo, me fijo en que…'],
  habla: 'Tienes seis pegatinas y sois tres. ¿Cómo las repartís? Pensadlo juntos.',
  rel: { parecida: ['dar a cada uno'], contraria: [], familia: ['reparto', 'repartidor'], mas: ['distribuir'] }
});
