PALABRA({
  id: 'atento', palabra: 'atento', silabas: ['a', 'ten', 'to'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 29, orden: 5, bloque: 'pensar',
  def: 'Estás atento cuando miras y escuchas bien, preparado para lo que va a pasar.',
  otro: 'También es alguien que se da cuenta de lo que necesitan los demás: «¡Qué niño tan atento!».',
  escena: { img: 'atento.webp', texto: 'Lola y su padre esperan para cruzar la calle. El semáforo está en rojo y Lola no deja de mirarlo. En cuanto se pone verde, avisa: «¡Ya podemos cruzar!». ¡Qué atenta estaba Lola!' },
  contextos: [
    'En casa, mi gata se queda atenta a la puerta cuando oye llegar a mi padre.',
    'En clase estamos atentos cuando habla un compañero.',
    'En el partido, la portera está atenta a la pelota todo el rato.'
  ],
  gesto: 'Ponte una mano detrás de la oreja y abre mucho los ojos, sin moverte.',
  sentido: [
    { t: 'Estaba atento a la maestra y me enteré de todo lo que dijo.', ok: true, por: 'Escuchaba bien y no se perdió nada.' },
    { t: 'Estaba muy atento al cuento y no me enteré de nada.', ok: false, por: 'Si estás atento, te enteras de lo que pasa.' },
    { t: 'El perro, atento, levantó las orejas al oír un ruido.', ok: true, por: 'Estaba preparado para lo que pudiera pasar.' },
    { t: 'Me distraje mirando por la ventana porque estaba muy atento.', ok: false, por: 'Distraerse es lo contrario de estar atento.' }
  ],
  ejemplos: [
    { t: 'Mirar al semáforo para saber cuándo cruzar', ok: true },
    { t: 'Escuchar sin hablar cuando un compañero explica algo', ok: true },
    { t: 'Esperar la señal de salida de una carrera, mirando a quien la da', ok: true },
    { t: 'Mirar por la ventana mientras la maestra explica', ok: false },
    { t: 'Dormirse viendo una película', ok: false },
    { t: 'Hablar con el de al lado cuando otro cuenta algo', ok: false }
  ],
  acaba: ['En clase sé que estoy atento porque…', 'Si no estoy atento al cruzar la calle…'],
  habla: 'Tu compañero te cuenta qué desayunó hoy. Escúchalo bien y repíteselo después. Luego cambiáis.',
  rel: { parecida: [], contraria: ['despistado'], familia: ['atención'], mas: ['observar', 'fijarse', 'concentrarse', 'distraído'] }
});
