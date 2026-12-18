PALABRA({
  id: 'de-repente', palabra: 'de repente', silabas: ['de', 're', 'pen', 'te'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 14, orden: 3, bloque: 'pensar',
  def: 'Decimos «de repente» cuando algo pasa muy rápido y sin que nadie lo espere.',
  otro: null,
  escena: { img: 'de-repente.webp', texto: 'Carmen merienda tranquila en el parque con su tía. Todo está en calma. Un perro pasa corriendo, ¡zas!, y se lleva su bocadillo. Todo ha pasado de repente.' },
  contextos: [
    'De repente se fue la luz y la casa se quedó a oscuras.',
    'Estábamos en el patio y, de repente, empezó a llover.',
    'Un conejo salió de repente de detrás de un arbusto.'
  ],
  gesto: 'Cierra los puños y ábrelos de golpe, una sola vez.',
  sentido: [
    { t: 'Íbamos en bici y, de repente, se pinchó la rueda.', ok: true, por: 'Pasó rápido y nadie lo esperaba.' },
    { t: 'Cada mañana, de repente, me lavo los dientes despacito.', ok: false, por: 'Lo que haces cada día, despacio, no pasa de repente.' },
    { t: 'El globo explotó de repente: ¡pum!', ok: true, por: 'Fue rapidísimo y sin avisar.' },
    { t: 'La planta creció de repente durante muchos meses.', ok: false, por: 'Crecer durante meses es ir poco a poco.' }
  ],
  ejemplos: [
    { t: 'Un trueno en mitad de la noche', ok: true },
    { t: 'Un globo que explota', ok: true },
    { t: 'Un gato que salta de un arbusto', ok: true },
    { t: 'Una planta que crece', ok: false },
    { t: 'El sol que se esconde poco a poco', ok: false },
    { t: 'Un caracol que cruza el camino', ok: false }
  ],
  pregunta: '¿Pasa de repente?',
  acaba: ['Estaba leyendo tranquilo y, de repente, …', 'En mi cuento, de repente, …'],
  habla: 'Inventa con tu compañero una historia corta que tenga «de repente».',
  rel: { parecida: ['de pronto'], contraria: ['poco a poco'], familia: [], mas: ['repentino'] }
});
