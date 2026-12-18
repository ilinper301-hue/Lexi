PALABRA({
  id: 'ruidoso', palabra: 'ruidoso', silabas: ['rui', 'do', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 13, orden: 4, bloque: 'como-son', sep: 'ruidoso-silencioso',
  def: 'Algo o alguien es ruidoso cuando hace tanto ruido que cuesta oír lo demás.',
  otro: null,
  escena: { img: 'ruidoso.webp', texto: 'Al lado de la casa de Noa están arreglando la calle. Una máquina golpea el suelo sin parar: ¡pum, pum, pum! Noa se tapa los oídos y no oye ni la tele. La máquina es muy ruidosa.' },
  contextos: [
    'El comedor es muy ruidoso a la hora de comer.',
    'Las cotorras del parque son pájaros ruidosos.',
    'Mi vecino tiene una moto vieja muy ruidosa.'
  ],
  gesto: 'Tápate los oídos con las dos manos y arruga la cara.',
  sentido: [
    { t: 'La fiesta era tan ruidosa que tenía que gritar para hablar.', ok: true, por: 'Había tanto ruido que no se oían.' },
    { t: 'La biblioteca es ruidosa: allí se lee sin hablar.', ok: false, por: 'Donde no se habla, casi no hay ruido.' },
    { t: 'Mi perro es muy ruidoso: ladra a todo el que pasa.', ok: true, por: 'Hace mucho ruido.' },
    { t: 'El gato era tan ruidoso que nadie lo oyó.', ok: false, por: 'Si nadie lo oyó, no hizo ruido.' }
  ],
  ejemplos: [
    { t: 'Una moto', ok: true },
    { t: 'Una tormenta con truenos', ok: true },
    { t: 'Un tambor grande', ok: true },
    { t: 'Una mariposa', ok: false },
    { t: 'Una biblioteca', ok: false },
    { t: 'Una pluma cayendo', ok: false }
  ],
  acaba: ['El sitio más ruidoso del cole es… porque…', 'Cuando la clase está ruidosa, nosotros…'],
  habla: '¿Cuál es la cosa más ruidosa que has oído? ¿Dónde estabas?',
  rel: { parecida: [], contraria: ['silencioso'], familia: ['ruido'], mas: ['escandaloso'] }
});
