PALABRA({
  id: 'personaje', palabra: 'personaje', silabas: ['per', 'so', 'na', 'je'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 14, orden: 1, bloque: 'pensar',
  def: 'Un personaje es cada persona, animal o cosa que hace algo en un cuento o una película.',
  otro: null,
  escena: { img: 'personaje.webp', texto: 'Lara lee un cuento con su padre. Salen una tortuga que quiere volar, un pájaro que la ayuda y una nube gruñona. «¿Quién te gusta más?», pregunta su padre. «¡La nube gruñona!», dice Lara. Es su personaje favorito.' },
  contextos: [
    'En carnaval me disfracé de un personaje de cuento.',
    'Mi personaje favorito de los dibujos es un perro que habla.',
    'Dibuja al personaje del cuento que más te ha gustado.'
  ],
  gesto: 'Mete la mano en un títere imaginario y hazlo hablar abriendo y cerrando los dedos.',
  sentido: [
    { t: 'El lobo es el personaje que más miedo da del cuento.', ok: true, por: 'Es un animal que hace cosas en el cuento.' },
    { t: 'La portada es el personaje más bonito del cuento.', ok: false, por: 'La portada no hace nada en la historia.' },
    { t: 'En esta película, el personaje principal es una niña pirata.', ok: true, por: 'Es quien hace las cosas en la película.' },
    { t: 'Mi abuelo escribió el cuento, así que él es un personaje.', ok: false, por: 'Quien lo escribe no sale en la historia.' }
  ],
  ejemplos: [
    { t: 'Una princesa de un cuento', ok: true },
    { t: 'Un dragón de una película', ok: true },
    { t: 'Un conejo que habla en un cuento', ok: true },
    { t: 'La portada del libro', ok: false },
    { t: 'El título del cuento', ok: false },
    { t: 'La persona que escribió el cuento', ok: false }
  ],
  pregunta: '¿Es un personaje?',
  acaba: ['Mi personaje favorito de un cuento es… porque…', 'Si inventara un cuento, mi personaje sería…'],
  habla: 'Piensa en un cuento que te guste. ¿Qué personajes salen? Cuéntaselo a tu compañero.',
  rel: { parecida: [], contraria: [], familia: [], mas: ['protagonista'] }
});
