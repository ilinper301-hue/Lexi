PALABRA({
  id: 'profundo', palabra: 'profundo', silabas: ['pro', 'fun', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 24, orden: 4, bloque: 'como-son',
  def: 'Algo es profundo cuando su fondo está muy abajo, lejos de la parte de arriba.',
  otro: null,
  escena: { img: 'profundo.webp', texto: 'Marina y su abuela miran por la reja de un pozo antiguo. Marina tira una piedrecita y espera, espera… ¡plof! Ha tardado mucho en llegar al agua. «¡Qué pozo tan profundo!», dice Marina.' },
  contextos: [
    'En casa tenemos una olla tan profunda que mi brazo no llega al fondo.',
    'En clase vimos un vídeo del mar profundo, donde viven peces que brillan.',
    'En la piscina, los pequeños no nadan en la parte profunda.'
  ],
  gesto: 'Pon las manos en el borde de la mesa, asómate hacia abajo y di bajito «¡hola-a-a!», como en un pozo.',
  sentido: [
    { t: 'El río es tan profundo que no se ve el fondo.', ok: true, por: 'El fondo está muy abajo.' },
    { t: 'El charco era muy profundo: casi no me mojé los pies.', ok: false, por: 'Si casi no te mojas, el charco tiene muy poca agua.' },
    { t: 'Mi abuelo cavó un hoyo profundo para plantar el árbol.', ok: true, por: 'Llegaba muy abajo.' },
    { t: 'El plato llano es más profundo que el bol de la sopa.', ok: false, por: 'El bol es más profundo: le cabe más sopa.' }
  ],
  ejemplos: [
    { t: 'Un pozo con el agua muy abajo', ok: true },
    { t: 'El mar lejos de la playa', ok: true },
    { t: 'Una cueva que baja y baja', ok: true },
    { t: 'Un charco pequeño', ok: false },
    { t: 'Un plato llano', ok: false },
    { t: 'Una montaña muy alta', ok: false }
  ],
  acaba: ['Lo más profundo que he visto es…', 'Si una piscina es profunda, hay que…'],
  habla: 'Pensad entre los dos tres sitios profundos. ¿Qué habrá en el fondo?',
  rel: { parecida: ['hondo'], contraria: [], familia: ['profundidad'], mas: ['alto', 'fondo', 'llano'] }
});
