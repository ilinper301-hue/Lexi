PALABRA({
  id: 'tachar', palabra: 'tachar', silabas: ['ta', 'char'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 11, orden: 1, bloque: 'pensar', sep: 'tachar-marcar',
  def: 'Tachar es hacer una raya encima de algo porque sobra, está mal o ya está hecho.',
  otro: null,
  escena: { img: 'tachar.webp', texto: 'Hugo hace con dibujos la lista de la compra: leche, pan y plátanos. «¡Uy, plátanos ya tenemos!», dice su madre. Hugo pasa una raya por encima de los plátanos. Los ha tachado.' },
  contextos: [
    'En la ficha, tacha el animal que no vuela.',
    'Mi hermana tacha en el calendario cada día que pasa, hasta que llegue su cumpleaños.',
    'En el cartel de la frutería han tachado el precio viejo y han puesto otro.'
  ],
  gesto: 'Con el dedo, raya fuerte la mesa de lado a lado, como quien tapa algo.',
  sentido: [
    { t: 'Me equivoqué al escribir mi nombre, lo taché y lo escribí otra vez.', ok: true, por: 'La raya enseña que estaba mal.' },
    { t: 'Taché la respuesta buena para que la maestra viera que estaba bien.', ok: false, por: 'Se tacha lo que está mal o sobra, no lo que está bien.' },
    { t: 'En mi lista de tareas, taché «hacer la cama» cuando ya la había hecho.', ok: true, por: 'Ya estaba hecho: sobraba en la lista.' },
    { t: 'Taché el dibujo con un círculo alrededor para que se viera mejor.', ok: false, por: 'Eso es rodear. Tachar es hacer una raya encima.' }
  ],
  ejemplos: [
    { t: 'Una raya sobre la palabra mal escrita', ok: true },
    { t: 'Una raya sobre los días que ya han pasado', ok: true },
    { t: 'Una raya sobre el dibujo que sobra', ok: true },
    { t: 'Un círculo alrededor de la respuesta buena', ok: false },
    { t: 'Una raya debajo del título', ok: false },
    { t: 'Borrar una palabra con la goma', ok: false }
  ],
  acaba: ['En la lista de la compra, tachamos… porque…', 'Si me equivoco al escribir, puedo tacharlo y…'],
  habla: 'Cuando tachas algo en tu cuaderno, ¿por qué lo haces? Cuéntaselo a tu compañero.',
  rel: { parecida: ['hacer una raya encima'], contraria: [], familia: ['tachón'], mas: ['borrar'] }
});
