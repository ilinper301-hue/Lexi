PALABRA({
  id: 'resultado', palabra: 'resultado', silabas: ['re', 'sul', 'ta', 'do'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 28, orden: 2, bloque: 'pensar', sep: 'respuesta-resultado',
  def: 'El resultado es lo que sale al final: de una suma, de un partido, de una receta…',
  otro: null,
  escena: { img: 'resultado.webp', texto: 'Ainhoa y su padre hacen un bizcocho. Mezclan harina, huevos y azúcar, y lo meten en el horno. Al rato, la casa huele de maravilla. Abren el horno: ¡qué resultado tan rico!' },
  contextos: [
    'En casa vimos el partido por la tele y el resultado fue un empate.',
    'En clase, el resultado de dos más tres es cinco.',
    'En el huerto del cole, el resultado de cuidar las plantas fueron unos tomates enormes.'
  ],
  gesto: 'Haz como que abres la puerta de un horno, te asomas y miras qué ha salido.',
  sentido: [
    { t: 'El resultado de la carrera fue que Lucas llegó el primero.', ok: true, por: 'Es lo que salió al final.' },
    { t: 'Escribí el resultado de la suma antes de saber qué números eran.', ok: false, por: 'El resultado sale después de hacer la suma.' },
    { t: 'Regué la planta cada día y el resultado fue una flor preciosa.', ok: true, por: 'La flor es lo que salió al final de cuidarla.' },
    { t: 'El resultado del bizcocho son los huevos y la harina.', ok: false, por: 'Eso es lo que se usa para hacerlo; el resultado es el bizcocho.' }
  ],
  ejemplos: [
    { t: '«Diez», al final de una suma', ok: true },
    { t: '«Tres a uno», al acabar el partido', ok: true },
    { t: 'Un dibujo terminado, después de pintar toda la tarde', ok: true },
    { t: 'Los números que vas a sumar', ok: false },
    { t: 'El principio de un partido', ok: false },
    { t: 'La harina, antes de hacer el bizcocho', ok: false }
  ],
  pregunta: '¿Es un resultado?',
  acaba: ['Si mezclo pintura azul y amarilla, el resultado es…', 'Si practico cada día, el resultado será…'],
  habla: 'Contad entre los dos algo que hicisteis con mucho trabajo. ¿Qué resultado tuvo?',
  rel: { parecida: [], contraria: [], familia: ['resultar'], mas: ['solución', 'respuesta', 'final', 'consecuencia'] }
});
