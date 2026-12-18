PALABRA({
  id: 'higiene', palabra: 'higiene', silabas: ['hi', 'gie', 'ne'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 15, orden: 4, bloque: 'medio',
  def: 'La higiene es mantener limpio el cuerpo: lavarse las manos, ducharse y cepillarse los dientes.',
  otro: null,
  escena: { img: 'higiene.webp', texto: 'Nico llega del parque con las manos llenas de tierra. Antes de merendar, se las lava con agua y jabón. Por la noche se ducha y se cepilla los dientes. Nico cuida su higiene.' },
  contextos: [
    'En el comedor del cole, la higiene empieza por lavarse las manos.',
    'La dentista dice que la higiene de los dientes es muy importante.',
    'Los gatos cuidan su higiene lamiéndose el pelo.'
  ],
  gesto: 'Frótate las manos como si tuvieras jabón entre los dedos.',
  sentido: [
    { t: 'Cepillarme los dientes después de comer es parte de mi higiene.', ok: true, por: 'Así mantiene limpia la boca.' },
    { t: 'Para cuidar mi higiene, no me lavo nunca las manos.', ok: false, por: 'Sin lavarse, el cuerpo no está limpio.' },
    { t: 'Ducharse después de jugar al fútbol es higiene.', ok: true, por: 'Quita el sudor y la suciedad del cuerpo.' },
    { t: 'La higiene es ponerse ropa de muchos colores.', ok: false, por: 'Los colores no tienen que ver con estar limpio.' }
  ],
  ejemplos: [
    { t: 'Lavarse las manos con jabón', ok: true },
    { t: 'Cepillarse los dientes', ok: true },
    { t: 'Ducharse', ok: true },
    { t: 'Comer una manzana', ok: false },
    { t: 'Saltar a la comba', ok: false },
    { t: 'Ponerse el abrigo', ok: false }
  ],
  pregunta: '¿Es higiene?',
  acaba: ['Antes de comer me lavo las manos porque…', 'Para mi higiene, cada noche yo…'],
  habla: 'Cuenta a tu compañero qué haces por la mañana para tu higiene.',
  rel: { parecida: ['limpieza'], contraria: ['suciedad'], familia: ['higiénico'] }
});
