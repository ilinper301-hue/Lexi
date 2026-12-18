PALABRA({
  id: 'aburrido', palabra: 'aburrido', silabas: ['a', 'bu', 'rri', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 19, orden: 6, bloque: 'sentir',
  def: 'Estás aburrido cuando no tienes nada que te guste hacer y el tiempo pasa muy despacio.',
  otro: 'También se dice de algo que no tiene gracia: «una película aburrida».',
  escena: { img: 'aburrido.webp', texto: 'Es domingo y llueve sin parar. Alba ya ha mirado por la ventana mil veces. Da vueltas por el salón y suspira. Alba está aburrida.' },
  contextos: [
    'Mi hermano estaba aburrido en la sala de espera del médico.',
    'Cuando estoy aburrido en el recreo, busco a alguien para jugar.',
    'El perro está aburrido y mordisquea una zapatilla.'
  ],
  gesto: 'Deja caer la cabeza hacia atrás y resopla mirando al techo.',
  sentido: [
    { t: 'Me aburrí en la cola del súper porque no había nada que hacer.', ok: true, por: 'No tenía nada que hacer y el rato se hacía largo.' },
    { t: 'Estaba aburrido porque me lo estaba pasando genial.', ok: false, por: 'Si te lo pasas genial, no te aburres.' },
    { t: 'Estaba tan aburrida que no paraba de mirar el reloj.', ok: true, por: 'El tiempo se le hacía muy largo.' },
    { t: 'Estaba aburridísimo jugando a mi juego favorito.', ok: false, por: 'Lo que más te gusta no aburre.' }
  ],
  ejemplos: [
    { t: 'Esperar en una sala sin nada que hacer', ok: true },
    { t: 'Un domingo de lluvia sin saber a qué jugar', ok: true },
    { t: 'Un viaje muy largo mirando por la ventanilla', ok: true },
    { t: 'Jugar a tu juego favorito', ok: false },
    { t: 'Abrir regalos', ok: false },
    { t: 'Estar cansado después de correr', ok: false }
  ],
  acaba: ['Me aburro cuando…', 'Cuando estoy aburrido, se me ocurre…'],
  habla: 'Cuenta a tu compañero qué haces cuando estás aburrido. ¿Te ha dado alguna buena idea?',
  rel: { parecida: [], contraria: ['entretenido'], familia: ['aburrirse', 'aburrimiento'], mas: ['curioso', 'emocionado', 'cansado'] }
});
