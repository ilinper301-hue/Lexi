PALABRA({
  id: 'estropeado', palabra: 'estropeado', silabas: ['es', 'tro', 'pe', 'a', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 23, orden: 4, bloque: 'como-son', sep: 'entero-estropeado',
  def: 'Algo está estropeado cuando se ha dañado y ya no funciona o no está bien.',
  otro: null,
  escena: { img: 'estropeado.webp', texto: 'Lucas sube a su bici para ir al parque. Pedalea y pedalea, pero la bici no se mueve: la cadena se ha soltado. Su abuelo la mira y dice: «Vamos a arreglarla». La bici de Lucas está estropeada.' },
  contextos: [
    'En casa, la lavadora está estropeada y no lava.',
    'En clase, el sacapuntas está estropeado: no saca punta.',
    'En el parque, el columpio estaba estropeado y no se podía usar.'
  ],
  gesto: 'Pulsa varias veces un botón imaginario, espera y niega con la cabeza: no pasa nada.',
  sentido: [
    { t: 'La linterna está estropeada: ya no da luz.', ok: true, por: 'Se ha dañado y no funciona.' },
    { t: 'Mi reloj está estropeado porque da muy bien la hora.', ok: false, por: 'Si da bien la hora, funciona.' },
    { t: 'El grifo se estropeó y ahora gotea todo el rato.', ok: true, por: 'Ya no funciona bien.' },
    { t: 'El juguete está estropeado: lo acabo de sacar de la caja y va perfecto.', ok: false, por: 'Si va perfecto, no está estropeado.' }
  ],
  ejemplos: [
    { t: 'Una tele que no se enciende', ok: true },
    { t: 'Un paraguas que ya no se abre', ok: true },
    { t: 'Una cremallera que ya no cierra', ok: true },
    { t: 'Un coche de juguete que corre muy bien', ok: false },
    { t: 'Una linterna que da mucha luz', ok: false },
    { t: 'Un vaso nuevo, recién sacado de la caja', ok: false }
  ],
  acaba: ['Una vez se me estropeó… y…', 'Cuando algo está estropeado, podemos…'],
  habla: 'Cuéntale a tu compañero algo que se estropeó en tu casa. ¿Lo arreglasteis?',
  rel: { parecida: ['que no funciona'], contraria: [], familia: ['estropear'], mas: ['roto', 'averiado', 'arreglar', 'entero'] }
});
