PALABRA({
  id: 'confundido', palabra: 'confundido', silabas: ['con', 'fun', 'di', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 22, orden: 6, bloque: 'sentir',
  def: 'Estás confundido cuando no entiendes bien lo que pasa y no sabes qué hacer.',
  otro: null,
  escena: { img: 'confundido.webp', texto: 'En el comedor, Andrés oye: «¡Los de primero, a la fila!». Y enseguida: «¡No, no, los de primero, sentados!». Andrés se levanta y se vuelve a sentar. Andrés está confundido.' },
  contextos: [
    'En casa me quedé confundido cuando mi primo me explicó un juego con muchas normas a la vez.',
    'En clase, si estás confundido, puedes preguntar otra vez.',
    'En el bosque estábamos confundidos: todos los caminos parecían iguales.'
  ],
  gesto: 'Encoge los hombros, abre las manos con las palmas hacia arriba y arruga la frente.',
  sentido: [
    { t: 'Estaba confundida: había dos niñas con mi nombre y no sabía a cuál llamaban.', ok: true, por: 'No entendía bien qué pasaba.' },
    { t: 'Estaba confundido porque lo entendí todo a la primera.', ok: false, por: 'Si lo entiendes todo, no estás confundido.' },
    { t: 'Cuando cambiaron la clase de sitio, me quedé confundido en el pasillo.', ok: true, por: 'No sabía adónde ir.' },
    { t: 'Me quedé confundido con la boca abierta porque me regalaron un perro.', ok: false, por: 'Eso es estar sorprendido: entiendes lo que pasa, pero no lo esperabas.' }
  ],
  ejemplos: [
    { t: 'No saber qué fila es la tuya', ok: true },
    { t: 'Que te digan dos cosas distintas a la vez', ok: true },
    { t: 'No entender las normas de un juego nuevo', ok: true },
    { t: 'Saber muy bien lo que hay que hacer', ok: false },
    { t: 'Abrir la boca porque te dan una sorpresa', ok: false },
    { t: 'Entender un cuento a la primera', ok: false }
  ],
  acaba: ['Me siento confundido cuando…', 'Si estoy confundido en clase, puedo…'],
  habla: 'Cuenta a tu compañero una vez que estuviste confundido. ¿Qué te ayudó?',
  rel: { parecida: ['liado'], contraria: [], familia: ['confundir', 'confusión'], mas: ['despistado', 'perdido', 'sorprendido'] }
});
