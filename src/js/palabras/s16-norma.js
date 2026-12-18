PALABRA({
  id: 'norma', palabra: 'norma', silabas: ['nor', 'ma'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 16, orden: 6, bloque: 'convivir',
  def: 'Una norma es lo que todos debemos cumplir en un sitio para estar bien juntos.',
  otro: null,
  escena: { img: 'norma.webp', texto: 'En la clase de Sara, todos hablan a la vez y nadie se entiende. La maestra propone que quien quiera hablar levante la mano. Todos están de acuerdo y lo escriben en un cartel. Es una norma de la clase.' },
  contextos: [
    'En la piscina hay una norma: ducharse antes de entrar.',
    'En casa tenemos una norma: la tableta, después de los deberes.',
    'Cruzar por el paso de cebra es una norma para ir seguros.'
  ],
  gesto: 'Pon la mano abierta delante, como un guardia que dice «¡alto!».',
  sentido: [
    { t: 'En la biblioteca hay una norma: hablar bajito.', ok: true, por: 'Todos deben cumplirla allí.' },
    { t: 'Mi norma favorita es el helado de fresa.', ok: false, por: 'Un helado es un gusto, no algo que haya que cumplir.' },
    { t: 'Una norma del recreo es no tirar piedras.', ok: true, por: 'Es para que nadie se haga daño.' },
    { t: 'La norma dice que cada uno hace lo que quiere.', ok: false, por: 'Una norma la cumplen todos igual.' }
  ],
  ejemplos: [
    { t: 'Levantar la mano para hablar en clase', ok: true },
    { t: 'Ponerse el cinturón en el coche', ok: true },
    { t: 'Recoger los juguetes al acabar', ok: true },
    { t: 'Que te guste el color azul', ok: false },
    { t: 'Soñar con dragones', ok: false },
    { t: 'Jugar a lo que más te gusta', ok: false }
  ],
  pregunta: '¿Es una norma?',
  acaba: ['Una norma de mi clase es… y sirve para…', 'Si nadie cumpliera la norma de…, pasaría que…'],
  habla: 'Inventa con tu compañero una norma nueva para el recreo. ¿Para qué sirve?',
  rel: { parecida: ['regla'], contraria: [], familia: [], mas: ['ley'] }
});
