PALABRA({
  id: 'escaso', palabra: 'escaso', silabas: ['es', 'ca', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 27, orden: 5, bloque: 'como-son', sep: 'abundante-escaso',
  def: 'Algo es escaso cuando hay muy poco, y a veces no llega para todos.',
  otro: null,
  escena: { img: 'escaso.webp', texto: 'Hace muchos días que no llueve en el pueblo de Marco. El río lleva muy poca agua y las plantas se ponen amarillas. Su madre le dice: «Cierra bien el grifo, que el agua es escasa».' },
  contextos: [
    'En casa, la leche era escasa y solo llegó para dos vasos.',
    'En clase, las tijeras eran escasas y tuvimos que compartirlas.',
    'En el desierto, las plantas son escasas.'
  ],
  gesto: 'Rasca con una cuchara imaginaria el fondo de un bote, buscando lo último que queda.',
  sentido: [
    { t: 'En verano, el agua de la fuente es escasa y sale muy poquita.', ok: true, por: 'Hay muy poca.' },
    { t: 'Las hojas del otoño son escasas: el parque está lleno de ellas.', ok: false, por: 'Si el parque está lleno, son abundantes.' },
    { t: 'Los lápices rojos eran escasos y no había para todos.', ok: true, por: 'Había pocos y no llegaban.' },
    { t: 'La comida era escasa: sobraron tres bandejas.', ok: false, por: 'Si sobra, no es escasa.' }
  ],
  ejemplos: [
    { t: 'Dos gotas de zumo en el vaso', ok: true },
    { t: 'Un árbol con solo tres hojas', ok: true },
    { t: 'Pocas sillas para muchos niños', ok: true },
    { t: 'Un saco lleno de patatas', ok: false },
    { t: 'Una caja enorme de lápices', ok: false },
    { t: 'Una playa llena de arena', ok: false }
  ],
  acaba: ['Cuando el agua es escasa, tenemos que…', 'Si las pinturas son escasas en clase, podemos…'],
  habla: 'Pensad entre los dos qué haríais si en clase los lápices fueran escasos.',
  rel: { parecida: ['poco'], contraria: ['abundante'], familia: ['escasez'], mas: ['faltar', 'vacío', 'poquito'] }
});
