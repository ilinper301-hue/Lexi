PALABRA({
  id: 'fijarse', palabra: 'fijarse', silabas: ['fi', 'jar', 'se'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 22, orden: 1, bloque: 'pensar',
  def: 'Fijarse es prestar atención a algo, mirando o escuchando bien, para darte cuenta de cómo es.',
  otro: null,
  escena: { img: 'fijarse.webp', texto: 'Leo y su padre buscan su coche en un aparcamiento lleno. Hay muchos coches rojos. Leo mira despacio y ve uno con una pegatina de una ballena. ¡Es el suyo! Leo se ha fijado muy bien.' },
  contextos: [
    'En casa me fijo en la cara de mi madre para saber si está cansada.',
    'En clase, fíjate bien en la letra antes de copiarla.',
    'En el campo me fijé en un pájaro que tenía la cola azul.'
  ],
  gesto: 'Con el dedo índice, tira un poco hacia abajo de la piel de debajo del ojo: «¡ojo!».',
  sentido: [
    { t: 'Me fijé en que mi amiga llevaba un lazo nuevo.', ok: true, por: 'Lo miró bien y se dio cuenta.' },
    { t: 'Me fijé muy bien en el dibujo mientras miraba hacia otro lado.', ok: false, por: 'Si miras hacia otro lado, no te fijas en el dibujo.' },
    { t: 'Si te fijas, en cada página del cuento hay un ratón escondido.', ok: true, por: 'Mirando con atención se descubre el ratón.' },
    { t: 'Como no me fijé, vi enseguida que faltaba una pieza.', ok: false, por: 'Si no te fijas, no te das cuenta.' }
  ],
  ejemplos: [
    { t: 'Mirar bien dos dibujos para encontrar las diferencias', ok: true },
    { t: 'Escuchar con atención para saber qué pájaro canta', ok: true },
    { t: 'Darte cuenta de que tu amigo se ha cortado el pelo', ok: true },
    { t: 'Mirar por la ventana pensando en otra cosa', ok: false },
    { t: 'Escribir sin mirar lo que escribes', ok: false },
    { t: 'Pasar al lado de un amigo sin verlo', ok: false }
  ],
  acaba: ['Al venir al colegio me he fijado en…', 'Si me fijo bien en la cara de un amigo, puedo saber…'],
  habla: 'Mira a tu compañero un ratito y cierra los ojos. ¿En qué te has fijado?',
  rel: { parecida: ['prestar atención'], contraria: [], familia: [], mas: ['observar', 'darse cuenta', 'despistarse'] }
});
