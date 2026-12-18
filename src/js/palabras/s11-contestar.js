PALABRA({
  id: 'contestar', palabra: 'contestar', silabas: ['con', 'tes', 'tar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 11, orden: 3, bloque: 'pensar',
  def: 'Contestar es decir o escribir algo cuando alguien te pregunta o te llama.',
  otro: null,
  escena: { img: 'contestar.webp', texto: 'La maestra pregunta: «¿Quién sabe cuántas patas tiene una araña?». Sara levanta la mano y dice: «¡Ocho!». La maestra sonríe. Sara ha contestado.' },
  contextos: [
    'Mi abuela me escribe una carta y yo le contesto con un dibujo.',
    'Contesta a las preguntas del cuento con una frase.',
    'Llamé a la puerta del vecino, pero nadie contestó.'
  ],
  gesto: 'Pon una mano junto a la boca, como un altavoz, y mira a quien te ha hablado.',
  sentido: [
    { t: 'Me preguntaron mi nombre y contesté: «Me llamo Ana».', ok: true, por: 'Dijo algo cuando le preguntaron.' },
    { t: 'La maestra contestó: «¿Cuántos años tienes?».', ok: false, por: 'Eso es una pregunta, no una respuesta.' },
    { t: 'En la ficha, contesté todas las preguntas.', ok: true, por: 'Escribió algo en cada pregunta.' },
    { t: 'Me llamaron por mi nombre y contesté quedándome callado.', ok: false, por: 'Si se queda callado, no contesta.' }
  ],
  ejemplos: [
    { t: 'Decir «sí» cuando te preguntan si quieres agua', ok: true },
    { t: 'Decir «¡voy!» cuando te llaman', ok: true },
    { t: 'Escribir tu nombre donde la ficha lo pregunta', ok: true },
    { t: 'Hacerle una pregunta a la maestra', ok: false },
    { t: 'Quedarte callado cuando te preguntan', ok: false },
    { t: 'Llamar a la puerta', ok: false }
  ],
  acaba: ['Si me preguntan cuántos años tengo, contesto…', 'Cuando la maestra pregunta algo, para contestar yo…'],
  habla: 'Hazle una pregunta a tu compañero. Él la contesta y luego cambiáis.',
  rel: { parecida: ['responder'], contraria: ['preguntar'], familia: ['contestación'] }
});
