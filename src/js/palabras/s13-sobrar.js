PALABRA({
  id: 'sobrar', palabra: 'sobrar', silabas: ['so', 'brar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 13, orden: 2, bloque: 'pensar', sep: 'faltar-sobrar',
  def: 'Sobra algo cuando hay más de lo que hace falta y queda algo sin usar.',
  otro: null,
  escena: { img: 'sobrar.webp', texto: 'Diego reparte las magdalenas de su cumpleaños en clase. Da una a cada compañero y otra a la maestra. Al final, en la caja todavía quedan tres. Han sobrado tres magdalenas.' },
  contextos: [
    'En el autobús sobraban asientos, así que nos sentamos todos.',
    'Con la tela que sobró, mi abuela hizo un cojín.',
    'En la ficha, tacha el dibujo que sobra.'
  ],
  gesto: 'Junta las manos como un cuenco y haz como que algo se cae por los lados.',
  sentido: [
    { t: 'Hice muchos macarrones y sobró un plato para mañana.', ok: true, por: 'Había más de lo que se comieron.' },
    { t: 'Éramos cinco y había tres bocadillos: sobraron dos.', ok: false, por: 'Hay menos bocadillos que niños: faltan, no sobran.' },
    { t: 'Pinté todo el dibujo y me sobró pintura en el vaso.', ok: true, por: 'Quedó pintura sin usar.' },
    { t: 'Me comí toda la tarta y sobró la mitad.', ok: false, por: 'Si se la comió toda, no queda nada.' }
  ],
  ejemplos: [
    { t: 'Cinco niños y ocho galletas', ok: true },
    { t: 'Tres sillas y dos niños', ok: true },
    { t: 'Una caja con galletas cuando todos ya han comido', ok: true },
    { t: 'Cuatro niños y cuatro galletas', ok: false },
    { t: 'Cuatro niños y tres galletas', ok: false },
    { t: 'Un plato vacío después de comer', ok: false }
  ],
  pregunta: '¿Sobra algo?',
  acaba: ['Si somos seis y hay diez lápices, sobran… porque…', 'Con la comida que sobra en casa, nosotros…'],
  habla: 'Cuando sobra comida en casa, ¿qué hacéis con ella? Cuéntaselo a tu compañero.',
  rel: { parecida: ['quedar de más'], contraria: ['faltar'], familia: ['sobra', 'sobrante'] }
});
