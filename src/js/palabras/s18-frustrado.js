PALABRA({
  id: 'frustrado', palabra: 'frustrado', silabas: ['frus', 'tra', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 18, orden: 5, bloque: 'sentir',
  def: 'Te sientes frustrado cuando algo no te sale como querías y te da rabia.',
  otro: null,
  escena: { img: 'frustrado.webp', texto: 'Carla quiere hacer una pulsera de cuentas. Se le sale el hilo una vez, y otra, y otra. Carla deja la pulsera sobre la mesa y aprieta los labios. Carla está frustrada.' },
  contextos: [
    'Mi hermano estaba frustrado porque la cometa no quería volar.',
    'Si estás frustrado con un ejercicio, puedes pedir ayuda.',
    'Al principio me sentía frustrado con la bici, pero luego aprendí.'
  ],
  gesto: 'Agárrate la cabeza con las dos manos, con cara de «¡no me sale!».',
  sentido: [
    { t: 'Estaba frustrada porque el castillo de arena se caía siempre.', ok: true, por: 'No le salía como quería.' },
    { t: 'Me salió el dibujo perfecto y me sentí frustrado.', ok: false, por: 'Si sale como querías, no te frustras.' },
    { t: 'Me sentí frustrado al ver que no podía abrir el bote.', ok: true, por: 'Lo intentaba y no salía.' },
    { t: 'Estoy frustrado porque mañana es mi cumpleaños.', ok: false, por: 'Eso alegra: no es algo que salga mal.' }
  ],
  ejemplos: [
    { t: 'Que la torre se te caiga cada vez', ok: true },
    { t: 'Que no te salga la voltereta después de probar mucho', ok: true },
    { t: 'Que el papel se rompa al recortar tu dibujo', ok: true },
    { t: 'Que la torre se quede de pie', ok: false },
    { t: 'Enfadarte porque alguien te quita el sitio', ok: false },
    { t: 'Estar contento porque te ha salido la voltereta', ok: false }
  ],
  acaba: ['Me siento frustrado cuando…', 'Cuando estoy frustrado, me ayuda…'],
  habla: '¿Qué le dirías a un amigo que está frustrado porque no le sale algo?',
  rel: { parecida: [], contraria: [], familia: ['frustración'], mas: ['rabia', 'desanimado'] }
});
