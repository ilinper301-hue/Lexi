PALABRA({
  id: 'agradable', palabra: 'agradable', silabas: ['a', 'gra', 'da', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 16, orden: 3, bloque: 'como-son', sep: 'agradable-desagradable',
  def: 'Algo es agradable cuando te gusta y te hace sentir bien.',
  otro: null,
  escena: { img: 'agradable.webp', texto: 'Nora vuelve del parque con las manos heladas. Su abuelo le prepara un baño calentito con espuma. Nora se mete despacio y cierra los ojos. ¡Qué agradable!' },
  contextos: [
    'Hoy hace un día muy agradable para ir al campo.',
    'En la biblioteca del cole hay un rincón agradable con cojines.',
    'Me gusta el olor agradable del pan recién hecho.'
  ],
  gesto: 'Cierra los ojos y levanta la cara, como si te diera un sol calentito.',
  sentido: [
    { t: 'Una brisa fresca en verano es muy agradable.', ok: true, por: 'Sienta bien y gusta.' },
    { t: 'El pinchazo de la vacuna fue muy agradable.', ok: false, por: 'Un pinchazo duele: no gusta.' },
    { t: 'La música suave de la clase es agradable.', ok: true, por: 'Gusta escucharla.' },
    { t: 'Me pillé el dedo con la puerta y me pareció muy agradable.', ok: false, por: 'Pillarse el dedo hace daño.' }
  ],
  ejemplos: [
    { t: 'Una manta suave en invierno', ok: true },
    { t: 'El olor de las galletas en el horno', ok: true },
    { t: 'Un abrazo de un amigo', ok: true },
    { t: 'Un olor a basura', ok: false },
    { t: 'Una piedrecita dentro del zapato', ok: false },
    { t: 'Una puerta que chirría', ok: false }
  ],
  acaba: ['Para mí, lo más agradable del día es…', 'Un olor agradable es… porque…'],
  habla: 'Di algo agradable de tu casa. Tu compañero dice algo agradable del cole.',
  rel: { parecida: ['que da gusto'], contraria: [], familia: ['agradar'], mas: ['desagradable'] }
});
