PALABRA({
  id: 'unico', palabra: 'único', silabas: ['ú', 'ni', 'co'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 22, orden: 5, bloque: 'como-son', sep: 'extrano-unico',
  def: 'Algo es único cuando no hay otro igual en ningún sitio.',
  otro: null,
  escena: { img: 'unico.webp', texto: 'El abuelo de Lola hace figuras de madera. Hoy le ha hecho un búho con un ojo abierto y otro cerrado, solo para ella. No hay otro búho igual en el mundo. ¡Es único!' },
  contextos: [
    'En casa, la taza que pintó mi hermano es única.',
    'En clase, el dibujo de cada uno es único.',
    'En la naturaleza, cada copo de nieve es único: no hay dos iguales.'
  ],
  gesto: 'Levanta un solo dedo y gíralo despacio, enseñándolo a todos.',
  sentido: [
    { t: 'Este dibujo es único: lo hice yo y no hay otro.', ok: true, por: 'No hay otro igual.' },
    { t: 'Mi mochila es única: en la tienda había cien iguales.', ok: false, por: 'Si hay muchas iguales, no es única.' },
    { t: 'Cada persona es única, aunque se parezca a otra.', ok: true, por: 'No hay dos personas iguales del todo.' },
    { t: 'Tengo un cromo único: lo tengo cinco veces repetido.', ok: false, por: 'Si lo tienes repetido, no es único.' }
  ],
  ejemplos: [
    { t: 'Una carta que tu abuela te ha escrito solo a ti', ok: true },
    { t: 'Las huellas de tus dedos', ok: true },
    { t: 'Un jarrón que alguien hizo a mano', ok: true },
    { t: 'Una botella de agua igual que las demás de la tienda', ok: false },
    { t: 'Un lápiz de una caja de lápices iguales', ok: false },
    { t: 'Un ruido raro en la cocina', ok: false }
  ],
  acaba: ['Una cosa única que tengo es… porque…', 'Cada niño de la clase es único porque…'],
  habla: 'Di a tu compañero algo que te hace único. ¿Y a él, qué le hace único?',
  rel: { parecida: ['sin otro igual'], contraria: ['repetido'], familia: ['únicamente'], mas: ['especial', 'solo', 'extraño'] }
});
