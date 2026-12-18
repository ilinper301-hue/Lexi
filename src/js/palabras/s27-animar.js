PALABRA({
  id: 'animar', palabra: 'animar', silabas: ['a', 'ni', 'mar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 27, orden: 6, bloque: 'convivir',
  def: 'Animar es decirle cosas a alguien para que tenga ganas de seguir y no se rinda.',
  otro: 'También es hacer que algo tenga más vida: «La música animó la fiesta».',
  escena: { img: 'animar.webp', texto: 'En la carrera del cole, Mateo está muy cansado y quiere pararse. Desde la valla, sus compañeros gritan: «¡Vamos, Mateo, tú puedes!». Mateo corre un poco más y llega a la meta. ¡Sus amigos lo han animado!' },
  contextos: [
    'En casa, mi madre me anima cuando me cuesta leer: «¡Ya casi está!».',
    'En el cole, animamos al equipo de clase en el partido.',
    'En la montaña, mi padre me animaba a subir hasta arriba del todo.'
  ],
  gesto: 'Agita los brazos en alto, como si gritaras «¡vamos!» desde la grada.',
  sentido: [
    { t: 'Mi amiga me animó: «¡Sigue, que te está quedando genial!».', ok: true, por: 'Le dio ganas de seguir.' },
    { t: 'Animé a mi hermano diciéndole: «Déjalo, nunca te va a salir».', ok: false, por: 'Eso quita las ganas: es lo contrario de animar.' },
    { t: 'El público animaba a los corredores con aplausos.', ok: true, por: 'Los aplausos les daban fuerza para seguir.' },
    { t: 'Para animar a mi compañero, me reí cuando se cayó.', ok: false, por: 'Reírse de alguien lo pone peor.' }
  ],
  ejemplos: [
    { t: 'Decir «¡Tú puedes!» a un amigo', ok: true },
    { t: 'Aplaudir a tu equipo', ok: true },
    { t: 'Decirle a tu hermano que le queda poco para acabar', ok: true },
    { t: 'Decir «Déjalo, es muy difícil»', ok: false },
    { t: 'Reírte de quien se equivoca', ok: false },
    { t: 'Decirle a un amigo «¡Qué lento eres!»', ok: false }
  ],
  acaba: ['Cuando alguien quiere rendirse, lo animo diciendo…', 'Me anima mucho que me digan…'],
  habla: 'Pensad entre los dos tres frases para animar a un compañero que no quiere seguir.',
  rel: { parecida: ['apoyar'], contraria: [], familia: ['ánimo', 'desanimar'], mas: ['desanimado', 'consolar', 'aplaudir'] }
});
