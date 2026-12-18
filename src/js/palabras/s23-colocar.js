PALABRA({
  id: 'colocar', palabra: 'colocar', silabas: ['co', 'lo', 'car'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 23, orden: 1, bloque: 'pensar',
  def: 'Colocar es poner una cosa en el sitio que tú quieres, para que se quede allí.',
  otro: null,
  escena: { img: 'colocar.webp', texto: 'Hugo ayuda a su abuela a poner la mesa. Pone el plato, el vaso y la servilleta. Luego deja el tenedor a un lado del plato y la cuchara al otro. ¡Hugo lo ha colocado todo muy bien!' },
  contextos: [
    'En casa coloco mis zapatos debajo de la cama.',
    'En clase, la maestra colocó el mapa en la pared.',
    'En el parque colocamos la toalla a la sombra de un árbol.'
  ],
  gesto: 'Haz como que metes un libro en una estantería y lo empujas con la palma hasta el fondo.',
  sentido: [
    { t: 'Coloqué la foto de mi perro encima de la mesilla.', ok: true, por: 'La puso en un sitio para que se quedara allí.' },
    { t: 'Coloqué el abrigo en la percha, pero se quedó en el suelo.', ok: false, por: 'Si se queda en el suelo, no lo has puesto en la percha.' },
    { t: 'Mi padre colocó el cuadro un poco más arriba.', ok: true, por: 'Lo puso en el sitio que quería.' },
    { t: 'Mi hermano colocó su ropa tirándola por toda la habitación.', ok: false, por: 'Tirar las cosas de cualquier manera no es colocarlas.' }
  ],
  ejemplos: [
    { t: 'Poner una flor en un jarrón', ok: true },
    { t: 'Dejar el cuento en su estante', ok: true },
    { t: 'Poner la estrella en lo alto del árbol', ok: true },
    { t: 'Tirar papeles al suelo', ok: false },
    { t: 'Dejar caer un vaso sin querer', ok: false },
    { t: 'Esconderte debajo de la mesa', ok: false }
  ],
  acaba: ['En mi cuarto coloco mis juguetes…', 'Si colocamos bien las sillas, …'],
  habla: 'Dile a tu compañero dónde colocarías una planta en la clase y por qué.',
  rel: { parecida: ['poner'], contraria: ['quitar'], familia: [], mas: ['ordenar', 'dejar'] }
});
