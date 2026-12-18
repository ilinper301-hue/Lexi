PALABRA({
  id: 'intentar', palabra: 'intentar', silabas: ['in', 'ten', 'tar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 18, orden: 1, bloque: 'pensar', sep: 'intentar-esforzarse',
  def: 'Intentar es probar a hacer algo, aunque no sepas si te va a salir.',
  otro: null,
  escena: { img: 'intentar.webp', texto: 'Nico quiere silbar como su abuelo. Junta los labios y sopla, pero solo sale aire. Sopla otra vez, y otra, y otra. Nico lo está intentando.' },
  contextos: [
    'Mi hermana intenta atarse los cordones ella sola.',
    'En clase intento escribir mi nombre sin mirar el modelo.',
    'El gato intentó subir al árbol, pero resbaló.'
  ],
  gesto: 'Haz como que tiras una pelota a una canasta, con las dos manos.',
  sentido: [
    { t: 'Intenté abrir el bote yo solo, pero estaba muy duro.', ok: true, por: 'Probó a abrirlo, aunque no pudo.' },
    { t: 'No lo intenté ni una vez, pero lo probé muchas veces.', ok: false, por: 'Si lo probaste, sí lo intentaste.' },
    { t: 'Mi perro intentó coger la pelota, pero se le escapó.', ok: true, por: 'Probó a cogerla, aunque no lo consiguió.' },
    { t: 'Intenté tener siete años.', ok: false, por: 'Los años se cumplen solos: no se intentan.' }
  ],
  ejemplos: [
    { t: 'Probar a hacer el pino', ok: true },
    { t: 'Tratar de abrir un bote muy duro', ok: true },
    { t: 'Probar a silbar por primera vez', ok: true },
    { t: 'Mirar cómo otro hace el pino', ok: false },
    { t: 'Dejar el bote sin tocarlo', ok: false },
    { t: 'Decir «no sé» sin probar', ok: false }
  ],
  acaba: ['Una cosa que he intentado muchas veces es…', 'Si no me sale a la primera, lo intento otra vez porque…'],
  habla: 'Cuenta a tu compañero algo que intentaste y no te salió. ¿Qué hiciste después?',
  rel: { parecida: ['probar'], contraria: [], familia: ['intento'], mas: ['tratar de', 'rendirse'] }
});
