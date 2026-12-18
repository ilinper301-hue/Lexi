PALABRA({
  id: 'imitar', palabra: 'imitar', silabas: ['i', 'mi', 'tar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 26, orden: 1, bloque: 'pensar', sep: 'imitar-crear',
  def: 'Imitar es hacer o decir algo igual que otro, para parecerte a él.',
  otro: null,
  escena: { img: 'imitar.webp', texto: 'En el patio, Vera juega a los animales. Mueve los brazos como alas y dice: «¡Cua, cua!». Todos se ríen y la siguen. ¡Vera está imitando a un pato!' },
  contextos: [
    'En casa, mi hermano pequeño me imita: si salto, él salta.',
    'En clase imitamos los sonidos de los animales de la granja.',
    'En el zoo, el loro imitaba la voz del cuidador.'
  ],
  gesto: 'Mira a alguien imaginario de enfrente y mueve una mano igual que él, como en un espejo.',
  sentido: [
    { t: 'Mi hermana imita a la maestra: se pone unas gafas y dice «¡silencio!».', ok: true, por: 'Hace y dice lo mismo que ella.' },
    { t: 'Imité a mi amigo haciendo todo lo contrario que él.', ok: false, por: 'Imitar es hacer lo mismo, no lo contrario.' },
    { t: 'Jugamos a imitar animales y yo hice de gato: «¡Miau!».', ok: true, por: 'Hizo lo mismo que hace un gato.' },
    { t: 'Me inventé un baile que no hace nadie y dije que estaba imitando.', ok: false, por: 'Si es nuevo y no se parece a nadie, no imitas: creas.' }
  ],
  ejemplos: [
    { t: 'Andar como un pingüino', ok: true },
    { t: 'Hablar con la voz de tu abuelo', ok: true },
    { t: 'Copiar los pasos de baile de la maestra', ok: true },
    { t: 'Inventarte un baile nuevo', ok: false },
    { t: 'Hacer lo contrario que tu amigo', ok: false },
    { t: 'Escribir tu nombre', ok: false }
  ],
  acaba: ['Sé imitar muy bien a…; hago así:…', 'Los niños pequeños imitan a los mayores, por eso…'],
  habla: 'Imita a un animal sin hacer ruido. Tu compañero adivina cuál es, y luego cambiáis.',
  rel: { parecida: ['copiar'], contraria: [], familia: ['imitación', 'imitador'], mas: ['crear', 'repetir', 'parecido'] }
});
