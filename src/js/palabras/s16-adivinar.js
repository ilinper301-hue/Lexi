PALABRA({
  id: 'adivinar', palabra: 'adivinar', silabas: ['a', 'di', 'vi', 'nar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 16, orden: 1, bloque: 'pensar',
  def: 'Adivinar es acertar algo que no sabías, pensando en las pistas o por suerte.',
  otro: null,
  escena: { img: 'adivinar.webp', texto: 'Marta tapa los ojos a su hermano Teo y le pone algo en la mano. Es redondo, frío y huele a fruta. Teo lo piensa un poco y grita: «¡Es una naranja!». ¡Lo ha adivinado!' },
  contextos: [
    'En el cumpleaños jugamos a adivinar qué había en la caja.',
    'La maestra nos lee adivinanzas y las adivinamos entre todos.',
    'Mira esas nubes tan negras: ¿adivinas qué va a pasar?'
  ],
  gesto: 'Ponte dos dedos en la sien y cierra los ojos, como un mago que piensa.',
  sentido: [
    { t: 'Adiviné qué animal era porque decías «guau».', ok: true, por: 'Acertó gracias a una pista.' },
    { t: 'Adiviné la respuesta porque la tenía escrita en la hoja.', ok: false, por: 'Si ya lo sabes, no lo adivinas.' },
    { t: 'Mi tío adivinó mi edad sin que se la dijera.', ok: true, por: 'La acertó sin saberla.' },
    { t: 'Adiviné cuántos lápices había contándolos uno a uno.', ok: false, por: 'Contando lo sabes seguro: eso no es adivinar.' }
  ],
  ejemplos: [
    { t: 'Acertar qué hay en un regalo antes de abrirlo', ok: true },
    { t: 'Resolver una adivinanza', ok: true },
    { t: 'Acertar quién te ha tapado los ojos', ok: true },
    { t: 'Leer la respuesta en el libro', ok: false },
    { t: 'Contar los caramelos uno a uno', ok: false },
    { t: 'Preguntar la hora y que te la digan', ok: false }
  ],
  acaba: ['Adiviné que mi regalo era… porque…', 'Si me tapan los ojos, sé quién es porque…'],
  habla: 'Piensa en un animal y da una pista. ¿Lo adivina tu compañero?',
  rel: { parecida: [], contraria: [], familia: ['adivinanza'], mas: ['suponer', 'acertar'] }
});
