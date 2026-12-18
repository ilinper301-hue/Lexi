PALABRA({
  id: 'semilla', palabra: 'semilla', silabas: ['se', 'mi', 'lla'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 20, orden: 4, bloque: 'medio',
  def: 'Una semilla es la parte pequeña de una planta de la que nace una planta nueva.',
  otro: null,
  escena: { img: 'semilla.webp', texto: 'Carmen se come una sandía en el patio de su abuela. Escupe una pepita negra en una maceta. Pasan unos días y asoma una hojita verde. ¡Aquella pepita era una semilla!' },
  contextos: [
    'En casa, mi padre guarda las semillas del melón para plantarlas.',
    'En clase plantamos semillas de judía en un vaso con algodón.',
    'Los pájaros del campo comen semillas.'
  ],
  gesto: 'Con dos dedos, mete algo muy pequeño en la tierra y tápalo con la otra mano.',
  sentido: [
    { t: 'Planté una semilla y salió una planta.', ok: true, por: 'De la semilla nace una planta nueva.' },
    { t: 'Planté una piedra porque es una semilla.', ok: false, por: 'De una piedra no nace nada.' },
    { t: 'Las pipas de girasol sin tostar son semillas.', ok: true, por: 'Si las plantas, sale un girasol.' },
    { t: 'De una semilla de manzano salió un perro.', ok: false, por: 'De una semilla nace una planta, no un animal.' }
  ],
  ejemplos: [
    { t: 'Una pipa de girasol sin tostar', ok: true },
    { t: 'Una pepita de sandía', ok: true },
    { t: 'Una bellota', ok: true },
    { t: 'Una piedrecita', ok: false },
    { t: 'Una hoja', ok: false },
    { t: 'Una canica', ok: false }
  ],
  pregunta: '¿Es una semilla?',
  acaba: ['Si planto una semilla, para que crezca necesita…', 'He visto semillas dentro de…'],
  habla: 'Cuenta a tu compañero dónde has visto semillas. ¿Has plantado alguna?',
  rel: { parecida: ['pepita'], contraria: [], familia: ['sembrar', 'semillero'], mas: ['pipa', 'grano'] }
});
