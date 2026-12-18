PALABRA({
  id: 'abundante', palabra: 'abundante', silabas: ['a', 'bun', 'dan', 'te'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 27, orden: 4, bloque: 'como-son', sep: 'abundante-escaso',
  def: 'Algo es abundante cuando hay muchísimo, tanto que llega para todos y sobra.',
  otro: null,
  escena: { img: 'abundante.webp', texto: 'En otoño, Irene va al campo con su abuelo a coger castañas. Hay castañas por todas partes: en el suelo, entre las hojas, junto al camino. Llenan dos cestas y todavía quedan muchas. ¡Este año las castañas son abundantes!' },
  contextos: [
    'En casa, la comida del cumpleaños fue tan abundante que sobró para el día siguiente.',
    'En el huerto del cole, este año la cosecha de tomates ha sido abundante.',
    'En el río, después de las lluvias, el agua es abundante.'
  ],
  gesto: 'Señala a un lado, al otro, arriba y abajo, como diciendo «¡hay por todas partes!».',
  sentido: [
    { t: 'En el bosque hay setas abundantes después de la lluvia.', ok: true, por: 'Hay muchísimas.' },
    { t: 'El agua es abundante: solo queda una gota en la botella.', ok: false, por: 'Una gota es muy poco: eso es escaso.' },
    { t: 'En la fiesta había fruta abundante y todos repitieron.', ok: true, por: 'Había tanta que llegó para todos y más.' },
    { t: 'La merienda fue abundante: no llegó para todos.', ok: false, por: 'Si no llega para todos, no había mucha.' }
  ],
  ejemplos: [
    { t: 'Un árbol cargado de naranjas', ok: true },
    { t: 'Un montón enorme de hojas en otoño', ok: true },
    { t: 'Una playa con miles de conchas', ok: true },
    { t: 'Tres galletas para toda la clase', ok: false },
    { t: 'Un vaso casi vacío', ok: false },
    { t: 'Una sola fresa en la mata', ok: false }
  ],
  acaba: ['En mi casa hay abundante…', 'Cuando la comida es abundante, podemos…'],
  habla: 'Pensad entre los dos un sitio donde hay algo abundante. ¿Qué hay allí a montones?',
  rel: { parecida: ['a montones'], contraria: ['escaso'], familia: ['abundancia'], mas: ['mucho', 'lleno', 'sobrar'] }
});
