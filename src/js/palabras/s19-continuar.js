PALABRA({
  id: 'continuar', palabra: 'continuar', silabas: ['con', 'ti', 'nuar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 19, orden: 3, bloque: 'pensar',
  def: 'Continuar es seguir haciendo algo que ya habías empezado.',
  otro: null,
  escena: { img: 'continuar.webp', texto: 'Por la noche, papá le lee a Vera un cuento de dragones. Vera se duerme a la mitad. A la noche siguiente, papá abre el libro por la página doblada. Papá continúa el cuento.' },
  contextos: [
    'Mañana continuamos la ficha que no hemos terminado.',
    'Paramos a beber agua y después continuamos el paseo.',
    'La lluvia continuó toda la tarde en el campo.'
  ],
  gesto: 'Haz rodar las dos manos una sobre la otra, hacia delante, sin parar.',
  sentido: [
    { t: 'Paré a atarme el cordón y luego continué corriendo.', ok: true, por: 'Siguió corriendo después de parar.' },
    { t: 'Continué un puzle que nunca había empezado.', ok: false, por: 'Solo se continúa lo que ya has empezado.' },
    { t: 'El partido se paró por la lluvia y continuó cuando salió el sol.', ok: true, por: 'Siguió por donde se había quedado.' },
    { t: 'Terminé el cuento y luego lo continué por la última página.', ok: false, por: 'Si ya lo has terminado, no queda nada que seguir.' }
  ],
  ejemplos: [
    { t: 'Seguir el dibujo que empezaste ayer', ok: true },
    { t: 'Volver a caminar después de descansar', ok: true },
    { t: 'Seguir leyendo por la página doblada', ok: true },
    { t: 'Empezar un dibujo nuevo', ok: false },
    { t: 'Dejar el puzle a medias para siempre', ok: false },
    { t: 'Leer el mismo cuento otra vez desde el principio', ok: false }
  ],
  acaba: ['Mañana quiero continuar… porque…', 'Si me canso en mitad de una carrera, descanso y…'],
  habla: 'Cuenta a tu compañero algo que dejaste a medias y continuaste otro día.',
  rel: { parecida: ['seguir'], contraria: ['parar'], familia: ['continuación'], mas: ['repetir', 'terminar'] }
});
