PALABRA({
  id: 'ahorrar', palabra: 'ahorrar', silabas: ['a', 'ho', 'rrar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 30, orden: 6, bloque: 'medio',
  def: 'Ahorrar es gastar solo lo que hace falta, para que no se acabe: agua, luz, papel…',
  otro: 'También es guardar dinero en vez de gastarlo: «Ahorro en mi hucha».',
  escena: { img: 'ahorrar.webp', texto: 'Lucas se lava los dientes con el grifo abierto. El agua cae y cae sin parar. Su padre le enseña a cerrarlo mientras se cepilla. ¡Así Lucas ahorra agua!' },
  contextos: [
    'En casa apagamos la luz al salir de una habitación para ahorrar.',
    'En clase ahorramos papel: dibujamos por las dos caras de la hoja.',
    'En el campo, mi tío recoge el agua de la lluvia en un bidón para ahorrar agua.'
  ],
  gesto: 'Haz como que cierras un grifo, girándolo con los dedos de una mano.',
  sentido: [
    { t: 'Me ducho en vez de bañarme para ahorrar agua.', ok: true, por: 'En la ducha se gasta menos agua.' },
    { t: 'Dejé todas las luces encendidas toda la noche para ahorrar luz.', ok: false, por: 'Así se gasta más luz, no menos.' },
    { t: 'Uso las dos caras de la hoja para ahorrar papel.', ok: true, por: 'Así se gasta solo el papel que hace falta.' },
    { t: 'Para ahorrar agua, dejo el grifo abierto mientras me enjabono.', ok: false, por: 'El agua cae sin que haga falta: se gasta de más.' }
  ],
  ejemplos: [
    { t: 'Apagar la luz al salir', ok: true },
    { t: 'Cerrar el grifo mientras te enjabonas', ok: true },
    { t: 'Usar la hoja por las dos caras', ok: true },
    { t: 'Dejar la tele encendida sin verla', ok: false },
    { t: 'Tirar una hoja después de escribir una sola palabra', ok: false },
    { t: 'Dejar la nevera abierta un buen rato', ok: false }
  ],
  acaba: ['Para ahorrar agua en casa, yo…', 'Si no ahorramos luz…'],
  habla: 'Contad entre los dos cómo se ahorra agua en vuestra casa. ¿Se os ocurre otra forma?',
  rel: { parecida: [], contraria: ['malgastar'], familia: ['ahorro', 'ahorrador'], mas: ['gastar', 'hucha', 'reciclar'] }
});
