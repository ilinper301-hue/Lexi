PALABRA({
  id: 'residuo', palabra: 'residuo', silabas: ['re', 'si', 'duo'],
  tipo: 'nombre', nivel: 3, curso: 1, semana: 30, orden: 4, bloque: 'medio',
  def: 'Un residuo es lo que sobra y tiramos: una lata, una cáscara, un papel usado…',
  otro: null,
  escena: { img: 'residuo.webp', texto: 'Después de merendar, a Pol le sobran una cáscara de plátano, un brik vacío y una servilleta sucia. No sabe dónde tirarlo todo. Su hermana Nuria le enseña tres contenedores de colores. «Cada residuo va en el suyo», le explica.' },
  contextos: [
    'En casa separamos los residuos en tres cubos: envases, papel y comida.',
    'En el comedor del cole, los restos de comida son residuos que van al cubo marrón.',
    'En el parque, cada uno lleva sus residuos a la papelera.'
  ],
  gesto: 'Con dos dedos, coge del suelo algo pequeño, como una cáscara, y suéltalo en un cubo a tu lado.',
  sentido: [
    { t: 'Las cáscaras de la naranja son residuos: van al contenedor marrón.', ok: true, por: 'Es lo que sobra y se tira.' },
    { t: 'Mi libro nuevo es un residuo.', ok: false, por: 'Lo usamos y lo cuidamos: no es algo que sobra y se tira.' },
    { t: 'Después del cumpleaños había muchos residuos: platos de papel, servilletas y vasos.', ok: true, por: 'Son cosas que sobran y se tiran.' },
    { t: 'El agua limpia que me bebo es un residuo.', ok: false, por: 'Nos la bebemos: no sobra ni se tira.' }
  ],
  ejemplos: [
    { t: 'Una lata de refresco vacía', ok: true },
    { t: 'Una piel de plátano', ok: true },
    { t: 'Un periódico viejo', ok: true },
    { t: 'Una manzana entera para el recreo', ok: false },
    { t: 'Un cuaderno nuevo', ok: false },
    { t: 'Tu jersey favorito', ok: false }
  ],
  pregunta: '¿Es un residuo?',
  acaba: ['Cuando acabo el desayuno, mis residuos son…', 'Si dejamos los residuos en el campo…'],
  habla: 'Pensad entre los dos qué residuos hay hoy en la clase y en qué contenedor va cada uno.',
  rel: { parecida: ['basura'], contraria: [], familia: [], mas: ['contenedor', 'reciclar', 'desperdicio'] }
});
