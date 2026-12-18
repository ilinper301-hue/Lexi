PALABRA({
  id: 'detalle', palabra: 'detalle', silabas: ['de', 'ta', 'lle'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 22, orden: 2, bloque: 'pensar',
  def: 'Un detalle es una parte pequeña de algo, que solo ves si miras con mucha atención.',
  otro: null,
  escena: { img: 'detalle.webp', texto: 'Daniela pinta una mariquita para el mural de la clase. Al terminar, le añade puntos negros en la espalda y dos antenas finitas. Su maestra le dice: «¡Qué bonita! No se te ha escapado ni un detalle».' },
  contextos: [
    'En el dibujo del cuento hay muchos detalles: ¡hasta una hormiga!',
    'Mi casa de muñecas tiene detalles muy pequeños, como tazas diminutas.',
    'En el parque vi un detalle precioso: una gota de agua en una flor.'
  ],
  gesto: 'Recorre despacio, con la punta de un dedo, las rayitas de la palma de la otra mano.',
  sentido: [
    { t: 'En la foto, mi abuelo encontró un detalle: un gato en la ventana.', ok: true, por: 'Era algo pequeño que había que mirar bien.' },
    { t: 'El detalle más pequeño del elefante es su cuerpo.', ok: false, por: 'El cuerpo es lo más grande, no un detalle.' },
    { t: 'El vestido tiene detalles bordados en las mangas.', ok: true, por: 'Son partes pequeñas del vestido.' },
    { t: 'Vi el detalle desde muy lejos, casi sin mirar.', ok: false, por: 'Un detalle solo se ve mirando con atención.' }
  ],
  ejemplos: [
    { t: 'Las pestañas en el dibujo de una cara', ok: true },
    { t: 'Un botón pequeño en el abrigo de un muñeco', ok: true },
    { t: 'Una mariquita escondida en una hoja del dibujo', ok: true },
    { t: 'Todo el tejado de una casa', ok: false },
    { t: 'El dibujo entero', ok: false },
    { t: 'El tronco de un árbol enorme', ok: false }
  ],
  pregunta: '¿Es un detalle?',
  acaba: ['En mi dibujo voy a poner un detalle: …', 'En esta imagen hay un detalle que casi nadie ve: …'],
  habla: 'Busca un detalle pequeño de la clase y descríbeselo a tu compañero sin señalarlo. ¿Lo encuentra?',
  rel: { parecida: [], contraria: [], familia: ['detallado'], mas: ['parte', 'adorno'] }
});
