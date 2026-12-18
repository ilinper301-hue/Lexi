PALABRA({
  id: 'maduro', palabra: 'maduro', silabas: ['ma', 'du', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 28, orden: 3, bloque: 'como-son',
  def: 'Una fruta está madura cuando ya está lista para comer: blanda, dulce y de su color.',
  otro: null,
  escena: { img: 'maduro.webp', texto: 'Marta tiene una tomatera en el balcón. Al principio, los tomates eran pequeños, verdes y duros. Ahora están rojos y blanditos. Su abuela coge uno: «Ya podemos comerlo, está maduro».' },
  contextos: [
    'En casa, mi madre aprieta un poco el melón para ver si está maduro.',
    'En clase vimos la foto de un plátano verde y la de otro maduro.',
    'En el campo, las moras maduras están negras y las otras, rojas.'
  ],
  gesto: 'Aprieta un poco con el pulgar una fruta imaginaria y asiente: está blandita.',
  sentido: [
    { t: 'El plátano está maduro: amarillo y dulce.', ok: true, por: 'Ya está listo para comer.' },
    { t: 'La pera está madura: verde y durísima.', ok: false, por: 'Si está verde y dura, todavía no está madura.' },
    { t: 'Cogimos las cerezas maduras, las de color rojo oscuro.', ok: true, por: 'Esas ya están listas.' },
    { t: 'Este tomate está tan maduro que todavía no se puede comer.', ok: false, por: 'Si está maduro, ya se puede comer.' }
  ],
  ejemplos: [
    { t: 'Una fresa roja y dulce', ok: true },
    { t: 'Un plátano amarillo', ok: true },
    { t: 'Un melocotón blandito que huele muy bien', ok: true },
    { t: 'Un tomate pequeño y verde', ok: false },
    { t: 'Una pera dura como una piedra', ok: false },
    { t: 'Una mora roja y ácida', ok: false }
  ],
  acaba: ['Sé que una fruta está madura cuando…', 'Si me como una fruta que no está madura…'],
  habla: 'Pensad entre los dos una fruta. ¿Cómo es cuando está madura y cuando no?',
  rel: { parecida: [], contraria: ['verde'], familia: ['madurar'], mas: ['listo para comer', 'pasado', 'fresco'] }
});
