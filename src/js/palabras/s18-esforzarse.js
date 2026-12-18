PALABRA({
  id: 'esforzarse', palabra: 'esforzarse', silabas: ['es', 'for', 'zar', 'se'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 18, orden: 6, bloque: 'convivir', sep: 'intentar-esforzarse',
  def: 'Te esfuerzas cuando pones muchas ganas y trabajo en algo, aunque te cueste.',
  otro: null,
  escena: { img: 'esforzarse.webp', texto: 'Daniel quiere leer él solo el cuento de piratas. Va despacio, sílaba a sílaba, y a veces se atasca. No se rinde y sigue hasta la última página. Daniel se ha esforzado mucho.' },
  contextos: [
    'Mi madre se esfuerza mucho para arreglar la bici.',
    'En educación física me esforcé para correr la vuelta entera.',
    'Las hormigas se esfuerzan para llevar las migas al hormiguero.'
  ],
  gesto: 'Aprieta los dientes y empuja hacia delante, con las dos manos, algo que pesa mucho.',
  sentido: [
    { t: 'Me esforcé mucho para aprender a nadar sin manguitos.', ok: true, por: 'Puso muchas ganas aunque le costaba.' },
    { t: 'Me esforcé muchísimo en no hacer nada en todo el día.', ok: false, por: 'Esforzarse es trabajar y poner ganas, no quedarse quieto.' },
    { t: 'Aunque estaba cansada, se esforzó y terminó el dibujo.', ok: true, por: 'Siguió poniendo ganas aunque le costaba.' },
    { t: 'Me esforcé para comerme la tarta que tanto me gusta.', ok: false, por: 'Lo que te encanta y es fácil no cuesta.' }
  ],
  ejemplos: [
    { t: 'Practicar una canción muchos días hasta que sale', ok: true },
    { t: 'Empujar con todas tus fuerzas una caja pesada', ok: true },
    { t: 'Seguir leyendo aunque te cueste', ok: true },
    { t: 'Probar una vez y dejarlo enseguida', ok: false },
    { t: 'Encender la tele', ok: false },
    { t: 'Copiar la respuesta de otro', ok: false }
  ],
  acaba: ['Me he esforzado mucho para aprender a…', 'Cuando algo me cuesta, me esfuerzo y…'],
  habla: 'Cuenta a tu compañero algo que conseguiste porque te esforzaste.',
  rel: { parecida: ['dar lo mejor de ti'], contraria: [], familia: ['esfuerzo'], mas: ['intentar', 'rendirse'] }
});
