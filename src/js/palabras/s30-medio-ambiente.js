PALABRA({
  id: 'medio-ambiente', palabra: 'medio ambiente', silabas: ['me', 'dio', 'am', 'bien', 'te'],
  tipo: 'nombre', nivel: 3, curso: 1, semana: 30, orden: 2, bloque: 'medio', sep: 'planeta-medio-ambiente',
  def: 'El medio ambiente es la naturaleza que nos rodea: aire, agua, tierra, plantas y animales.',
  otro: null,
  escena: { img: 'medio-ambiente.webp', texto: 'La clase de Bruno va de excursión al río. Ven patos, peces, árboles y flores. Bruno encuentra un envoltorio en la hierba y lo guarda en su mochila. «Así cuidamos el medio ambiente», dice la maestra.' },
  contextos: [
    'En casa apagamos las luces que no usamos para cuidar el medio ambiente.',
    'En el cole tenemos un huerto para aprender a cuidar el medio ambiente.',
    'En el monte, el guarda forestal cuida el medio ambiente: los árboles, el agua y los animales.'
  ],
  gesto: 'Pon una mano plana, como la tierra, y haz crecer encima los dedos de la otra, como un bosque.',
  sentido: [
    { t: 'Si tiramos basura al río, hacemos daño al medio ambiente.', ok: true, por: 'El río es parte de todo lo que nos rodea.' },
    { t: 'El medio ambiente es solo el patio de mi casa.', ok: false, por: 'Es todo lo que nos rodea, no un solo sitio.' },
    { t: 'Plantar árboles es bueno para el medio ambiente.', ok: true, por: 'Los árboles limpian el aire y dan casa a los animales.' },
    { t: 'Mi medio ambiente es mi estuche nuevo.', ok: false, por: 'Un estuche es un objeto; el medio ambiente es el aire, el agua, la tierra…' }
  ],
  ejemplos: [
    { t: 'El aire que respiramos', ok: true },
    { t: 'El agua de los ríos y del mar', ok: true },
    { t: 'Los animales y las plantas del bosque', ok: true },
    { t: 'Un juguete de plástico', ok: false },
    { t: 'Un estuche', ok: false },
    { t: 'Un chiste', ok: false }
  ],
  pregunta: '¿Es parte del medio ambiente?',
  acaba: ['Para cuidar el medio ambiente, en mi casa…', 'Si no cuidamos el medio ambiente…'],
  habla: 'Pensad entre los dos tres cosas que podéis hacer en clase para cuidar el medio ambiente.',
  rel: { parecida: ['naturaleza'], contraria: [], familia: ['ambiental'], mas: ['planeta', 'paisaje', 'entorno'] }
});
