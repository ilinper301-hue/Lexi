PALABRA({
  id: 'mitad', palabra: 'mitad', silabas: ['mi', 'tad'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 17, orden: 2, bloque: 'pensar', sep: 'mitad-doble',
  def: 'La mitad es cada una de las dos partes iguales en que partes algo.',
  otro: null,
  escena: { img: 'mitad.webp', texto: 'Mateo tiene una galleta y su hermana Ana no tiene ninguna. Mateo la parte con cuidado en dos trozos iguales. Le da uno a Ana y se queda el otro. Cada uno tiene la mitad.' },
  contextos: [
    'Mi padre partió la pizza por la mitad.',
    'En clase hemos aprendido que la mitad de 6 es 3.',
    'Ya hemos subido la mitad de la montaña.'
  ],
  gesto: 'Con el canto de una mano, corta por el centro la palma de la otra.',
  sentido: [
    { t: 'De 10 cromos, te doy la mitad: 5.', ok: true, por: '5 y 5 son dos partes iguales.' },
    { t: 'Corté la manzana en un trozo enorme y otro diminuto, y cada uno era la mitad.', ok: false, por: 'Las dos mitades tienen que ser iguales.' },
    { t: 'Me comí la mitad del bocadillo y guardé la otra para luego.', ok: true, por: 'Lo partió en dos partes iguales.' },
    { t: 'Me bebí la mitad del vaso y no quedó nada.', ok: false, por: 'Si bebes la mitad, aún queda la otra mitad.' }
  ],
  ejemplos: [
    { t: '2 caramelos de 4', ok: true },
    { t: '5 cromos de 10', ok: true },
    { t: 'Uno de los dos trozos iguales de una naranja', ok: true },
    { t: '3 caramelos de 4', ok: false },
    { t: 'Un trozo pequeñito de un bocadillo', ok: false },
    { t: 'Una pizza entera', ok: false }
  ],
  pregunta: '¿Es la mitad?',
  acaba: ['Si tengo 8 caramelos y te doy la mitad, te doy… porque…', 'Partiría por la mitad… para…'],
  habla: 'Piensa en algo que se pueda partir por la mitad. Explica a tu compañero cómo lo partirías.',
  rel: { parecida: ['medio'], contraria: [], familia: [], mas: ['doble', 'partir'] }
});
