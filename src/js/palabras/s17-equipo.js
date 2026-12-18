PALABRA({
  id: 'equipo', palabra: 'equipo', silabas: ['e', 'qui', 'po'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 17, orden: 6, bloque: 'convivir',
  def: 'Un equipo es un grupo de personas que juegan o trabajan juntas para lo mismo.',
  otro: null,
  escena: { img: 'equipo.webp', texto: 'En el recreo, la clase de Vera hace una carrera de relevos. Vera corre y le da el pañuelo a Óscar. Óscar corre y se lo da a Leire. Juntos llegan a la meta. ¡Son un buen equipo!' },
  contextos: [
    'Mi hermana juega en un equipo de baloncesto.',
    'En clase hacemos el mural en equipos de cuatro.',
    'En casa somos un equipo: todos ponemos la mesa.'
  ],
  gesto: 'Pasa un brazo por los hombros de un compañero imaginario, a tu lado.',
  sentido: [
    { t: 'Los bomberos trabajan en equipo para apagar el fuego.', ok: true, por: 'Son un grupo que trabaja junto.' },
    { t: 'Juego en un equipo yo solo, sin nadie más.', ok: false, por: 'Un equipo es un grupo: no puede ser uno solo.' },
    { t: 'Nuestro equipo ganó porque nos pasábamos la pelota.', ok: true, por: 'Jugaban juntos para lo mismo.' },
    { t: 'En mi equipo, cada uno juega para ganar él solo.', ok: false, por: 'En un equipo se juega juntos, para lo mismo.' }
  ],
  ejemplos: [
    { t: 'Cinco niñas que juegan juntas al baloncesto', ok: true },
    { t: 'Los bomberos que apagan juntos un fuego', ok: true },
    { t: 'Una mesa de la clase que hace un mural entre todos', ok: true },
    { t: 'Un niño que juega solo con el balón', ok: false },
    { t: 'Gente que espera el autobús, cada uno a lo suyo', ok: false },
    { t: 'Dos niños que se pelean por la pelota', ok: false }
  ],
  pregunta: '¿Es un equipo?',
  acaba: ['En un buen equipo, todos…', 'Me gusta trabajar en equipo porque…'],
  habla: 'Pensad juntos un nombre para vuestro equipo de mesa. ¿Por qué ese?',
  rel: { parecida: ['grupo'], contraria: [], familia: ['equipación'], mas: ['compañeros'] }
});
