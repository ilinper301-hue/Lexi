PALABRA({
  id: 'ademas', palabra: 'además', silabas: ['a', 'de', 'más'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 29, orden: 2, bloque: 'pensar',
  def: 'Decimos «además» cuando añadimos una cosa más a lo que ya hemos dicho.',
  otro: null,
  escena: { img: 'ademas.webp', texto: 'Nora enseña a la clase su mochila nueva. «Es azul y tiene muchos bolsillos», dice. Luego tira de una cremallera y saca una linterna pequeñita. Su mochila es bonita y, además, ¡tiene linterna!' },
  contextos: [
    'En casa, mi abuela hace unas croquetas muy ricas y, además, muy grandes.',
    'En clase hoy hemos pintado y, además, hemos aprendido una canción.',
    'En el parque hay columpios y, además, un tobogán muy largo.'
  ],
  gesto: 'Haz como que echas una cosa en una cesta y, enseguida, echas otra más.',
  sentido: [
    { t: 'Hace frío y, además, está lloviendo: cogeré el paraguas y el abrigo.', ok: true, por: 'Al frío se le suma otra cosa más: la lluvia.' },
    { t: 'Mi gato es muy tranquilo y, además, no se está quieto ni un momento.', ok: false, por: 'No suma nada: dice lo contrario de lo que acaba de decir.' },
    { t: 'Lucía sabe nadar y, además, sabe bucear.', ok: true, por: 'Añade otra cosa más que sabe hacer.' },
    { t: 'La sopa está fría y, además, quema muchísimo.', ok: false, por: 'Si está fría, no puede quemar: no se suma, se contradice.' }
  ],
  ejemplos: [
    { t: 'El helado está rico y, además, es de mi sabor favorito', ok: true },
    { t: 'Me he lavado las manos y, además, la cara', ok: true },
    { t: 'Mi perro es grande y, además, muy juguetón', ok: true },
    { t: 'Es de día y, además, es de noche', ok: false },
    { t: 'Estoy despierto y, además, profundamente dormido', ok: false },
    { t: 'El vaso está lleno y, además, vacío', ok: false }
  ],
  pregunta: '¿Está bien dicho con «además»?',
  acaba: ['Mi mejor amigo es simpático y, además, …', 'En el recreo juego al pilla-pilla y, además, …'],
  habla: 'Dile a tu compañero una cosa que te gusta de tu casa y, además, otra más. Luego cambiáis.',
  rel: { parecida: ['también'], contraria: [], familia: [], mas: ['encima', 'en cambio', 'por eso'] }
});
