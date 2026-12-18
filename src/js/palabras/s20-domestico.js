PALABRA({
  id: 'domestico', palabra: 'doméstico', silabas: ['do', 'més', 'ti', 'co'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 20, orden: 1, bloque: 'medio', sep: 'domestico-salvaje',
  def: 'Un animal doméstico vive con las personas, que lo cuidan y le dan de comer.',
  otro: null,
  escena: { img: 'domestico.webp', texto: 'En la granja de sus tíos, Iker echa maíz a las gallinas. Después acaricia al perro y le pone agua al gato. Su tía da de comer a la vaca. Todos son animales domésticos.' },
  contextos: [
    'En casa tenemos un animal doméstico: un pez rojo.',
    'En la granja hay muchos animales domésticos: ovejas, cerdos y conejos.',
    'Por la calle vi a un señor paseando a su perro, un animal doméstico.'
  ],
  gesto: 'Acaricia con la mano el lomo de un perro imaginario sentado a tu lado.',
  sentido: [
    { t: 'El perro es un animal doméstico.', ok: true, por: 'Vive con las personas y ellas lo cuidan.' },
    { t: 'El león es un animal doméstico que vive en mi casa.', ok: false, por: 'El león vive libre en la sabana.' },
    { t: 'Las gallinas de la granja son animales domésticos.', ok: true, por: 'El granjero las cuida y les da de comer.' },
    { t: 'Los animales domésticos viven solos en la selva, sin nadie.', ok: false, por: 'Los domésticos viven con las personas.' }
  ],
  ejemplos: [
    { t: 'Un gato', ok: true },
    { t: 'Una oveja', ok: true },
    { t: 'Un hámster', ok: true },
    { t: 'Un lobo', ok: false },
    { t: 'Un tiburón', ok: false },
    { t: 'Una jirafa', ok: false }
  ],
  pregunta: '¿Es un animal doméstico?',
  acaba: ['Un animal doméstico que me gusta es… porque…', 'Para cuidar a un animal doméstico hay que…'],
  habla: '¿Conoces algún animal doméstico? Cuéntale a tu compañero cómo lo cuidan.',
  rel: { parecida: [], contraria: ['salvaje'], familia: ['domesticar'], mas: ['mascota', 'de compañía'] }
});
