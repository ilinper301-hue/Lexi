PALABRA({
  id: 'celoso', palabra: 'celoso', silabas: ['ce', 'lo', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 21, orden: 5, bloque: 'sentir',
  def: 'Te sientes celoso cuando te da miedo que alguien te quite el cariño de quien quieres.',
  otro: null,
  escena: { img: 'celoso.webp', texto: 'Ha nacido Alba, la hermanita de Marcos. Todos la cogen en brazos y le hacen mimos. Marcos se sienta detrás del sofá con los brazos cruzados. Marcos está un poco celoso.' },
  contextos: [
    'Mi perro se pone celoso cuando acaricio al gato.',
    'En el recreo me sentí celosa cuando mi mejor amiga jugó con otra niña.',
    'Es normal estar celoso de un hermano pequeño al principio.'
  ],
  gesto: 'Tira dos veces de una manga imaginaria, a tu lado, como diciendo «¡mírame a mí!».',
  sentido: [
    { t: 'Me puse celosa cuando mi abuela solo hacía caso a mi primo.', ok: true, por: 'Le daba miedo perder el cariño de la abuela.' },
    { t: 'Me puse celoso porque Juan tenía una bici nueva y yo no.', ok: false, por: 'Querer lo que tiene otro no es tener celos.' },
    { t: 'El gato está celoso del perrito nuevo de casa.', ok: true, por: 'Tiene miedo de que le quiten los mimos.' },
    { t: 'Estoy celoso porque todos me hacen mucho caso.', ok: false, por: 'Si te hacen caso, no tienes miedo de perderlo.' }
  ],
  ejemplos: [
    { t: 'Enfadarte cuando tu madre abraza a tu hermano pequeño', ok: true },
    { t: 'Querer que tu amigo juegue solo contigo, y no con otros', ok: true },
    { t: 'Un perro que ladra cuando acarician a otro perro', ok: true },
    { t: 'Querer el balón nuevo de tu primo', ok: false },
    { t: 'Estar contento porque tu hermano te abraza', ok: false },
    { t: 'Tener miedo de una tormenta', ok: false }
  ],
  acaba: ['A veces me pongo celoso cuando…', 'Si estoy celoso, me ayuda…'],
  habla: '¿Qué podemos hacer si un amigo está celoso porque jugamos con otros?',
  rel: { parecida: [], contraria: [], familia: ['celos'], mas: ['envidioso'] }
});
