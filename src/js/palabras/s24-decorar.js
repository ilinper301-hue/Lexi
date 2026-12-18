PALABRA({
  id: 'decorar', palabra: 'decorar', silabas: ['de', 'co', 'rar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 24, orden: 3, bloque: 'pensar',
  def: 'Decorar es poner adornos en un sitio o en una cosa para que quede más bonito.',
  otro: null,
  escena: { img: 'decorar.webp', texto: 'Mañana es el cumpleaños de Carla. Su hermano y su padre cuelgan globos en el salón y ponen guirnaldas de colores. Cuando Carla se despierta, abre mucho los ojos. ¡Han decorado el salón para ella!' },
  contextos: [
    'En casa decoramos la tarta con fresas y nata.',
    'En clase decoramos la puerta con flores de papel.',
    'En el pueblo, en fiestas, decoran las calles con farolillos.'
  ],
  gesto: 'Haz como que cuelgas adornos en un árbol imaginario: uno aquí, otro allá y otro arriba.',
  sentido: [
    { t: 'Decoré mi cuaderno con pegatinas de estrellas.', ok: true, por: 'Le puso adornos para que quedara bonito.' },
    { t: 'Decoramos la clase quitando todos los dibujos de las paredes.', ok: false, por: 'Quitar los adornos es lo contrario de decorar.' },
    { t: 'Para la fiesta, decoramos el patio con banderitas.', ok: true, por: 'Las banderitas lo hacen más bonito.' },
    { t: 'Decoré el árbol, pero no le puse nada.', ok: false, por: 'Para decorar hay que poner adornos.' }
  ],
  ejemplos: [
    { t: 'Poner un lazo en un regalo', ok: true },
    { t: 'Pegar estrellas en la pared del cuarto', ok: true },
    { t: 'Pintar flores en una maceta', ok: true },
    { t: 'Barrer el suelo', ok: false },
    { t: 'Atarte los zapatos', ok: false },
    { t: 'Quitar los adornos del árbol', ok: false }
  ],
  acaba: ['Para mi cumpleaños me gustaría decorar… con…', 'Si decoramos la clase, yo pondría…'],
  habla: 'Dile a tu compañero cómo decorarías tu cuarto si pudieras.',
  rel: { parecida: ['adornar'], contraria: [], familia: ['decoración'], mas: ['adorno', 'pintar', 'detalle'] }
});
