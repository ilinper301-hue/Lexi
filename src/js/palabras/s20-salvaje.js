PALABRA({
  id: 'salvaje', palabra: 'salvaje', silabas: ['sal', 'va', 'je'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 20, orden: 2, bloque: 'medio', sep: 'domestico-salvaje',
  def: 'Un animal es salvaje cuando vive libre en la naturaleza y busca su comida él solo.',
  otro: null,
  escena: { img: 'salvaje.webp', texto: 'Rocío está de excursión en la sierra con su familia. Entre los árboles ve un ciervo que come hierba. Nadie le da de comer ni lo cuida. El ciervo es un animal salvaje.' },
  contextos: [
    'En casa vimos un documental de leones, que son animales salvajes.',
    'En el bosque viven animales salvajes, como el zorro y el jabalí.',
    'En clase dibujamos los animales salvajes de la selva.'
  ],
  gesto: 'Pon las manos como garras junto a la cara y abre la boca sin hacer ruido.',
  sentido: [
    { t: 'El lobo es un animal salvaje.', ok: true, por: 'Vive libre y busca su comida.' },
    { t: 'Mi perro es salvaje: duerme en su cesta y yo le doy el pienso.', ok: false, por: 'Si lo cuidas y le das de comer, es doméstico.' },
    { t: 'Los delfines son animales salvajes que viven en el mar.', ok: true, por: 'Viven libres y nadie les da de comer.' },
    { t: 'El oso salvaje vive en mi piso y come lo que le pongo.', ok: false, por: 'Un animal salvaje no vive con las personas.' }
  ],
  ejemplos: [
    { t: 'Un zorro', ok: true },
    { t: 'Un águila', ok: true },
    { t: 'Un cocodrilo', ok: true },
    { t: 'Un perro', ok: false },
    { t: 'Una vaca', ok: false },
    { t: 'Un periquito que vive en una jaula en casa', ok: false }
  ],
  pregunta: '¿Es un animal salvaje?',
  acaba: ['Un animal salvaje que me gustaría ver es… porque…', 'Los animales salvajes consiguen su comida…'],
  habla: 'Si fueras un animal salvaje, ¿cuál serías y dónde vivirías? Cuéntaselo a tu compañero.',
  rel: { parecida: ['que vive libre'], contraria: ['doméstico'], familia: [], mas: ['fiero'] }
});
