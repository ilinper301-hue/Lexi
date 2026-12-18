PALABRA({
  id: 'antes', palabra: 'antes', silabas: ['an', 'tes'],
  tipo: 'enlace', nivel: 2, curso: 1, semana: 19, orden: 1, bloque: 'pensar', sep: 'antes-durante',
  def: 'Decimos «antes» cuando algo va primero y otra cosa viene después.',
  otro: 'También quiere decir «hace tiempo»: «Antes vivía en otra ciudad».',
  escena: { img: 'antes.webp', texto: 'Hoy hay piscina. Lola quiere tirarse al agua corriendo, pero el monitor la para. «¡Espera, la ducha!», le recuerda. Lola se ducha antes de meterse en el agua.' },
  contextos: [
    'En casa me lavo las manos antes de comer.',
    'Antes de salir al recreo recogemos la mesa.',
    'Antes de la tormenta, el cielo se puso muy oscuro.'
  ],
  gesto: 'Pon las dos manos delante y adelanta una, despacio, mientras la otra se queda quieta.',
  sentido: [
    { t: 'Me pongo los calcetines antes que los zapatos.', ok: true, por: 'Los calcetines van cuando los zapatos todavía no están puestos.' },
    { t: 'Me seco con la toalla antes de ducharme.', ok: false, por: 'Primero te duchas y luego te secas.' },
    { t: 'Antes de cruzar la calle, miro a los dos lados.', ok: true, por: 'Se mira cuando todavía no has cruzado.' },
    { t: 'Abrí el regalo antes de que me lo dieran.', ok: false, por: 'No puedes abrir un regalo que aún no tienes.' }
  ],
  ejemplos: [
    { t: 'Lavarte las manos antes de comer', ok: true },
    { t: 'Ponerte el abrigo antes de salir a la calle', ok: true },
    { t: 'Mirar a los dos lados antes de cruzar', ok: true },
    { t: 'Secarte antes de mojarte', ok: false },
    { t: 'Comerte el plátano antes de pelarlo', ok: false },
    { t: 'Apagar la vela antes de encenderla', ok: false }
  ],
  pregunta: '¿Está bien dicho con «antes»?',
  acaba: ['Antes de venir al cole, yo…', 'Antes de dormir, en mi casa…'],
  habla: '¿Qué haces cada mañana antes de salir de casa? Cuéntaselo a tu compañero.',
  rel: { parecida: [], contraria: ['después'], familia: [], mas: ['primero', 'más pronto', 'anterior'] }
});
