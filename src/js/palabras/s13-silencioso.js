PALABRA({
  id: 'silencioso', palabra: 'silencioso', silabas: ['si', 'len', 'cio', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 13, orden: 5, bloque: 'como-son', sep: 'ruidoso-silencioso',
  def: 'Algo o alguien es silencioso cuando no hace ruido o casi no se oye.',
  otro: null,
  escena: { img: 'silencioso.webp', texto: 'Por la noche, Óscar ve entrar al gato en su cuarto. No se oye nada: ni un paso, ni un maullido. De pronto, el gato salta a la cama y se acurruca a su lado. El gato es muy silencioso.' },
  contextos: [
    'La biblioteca es un sitio silencioso para leer.',
    'Los coches eléctricos son silenciosos.',
    'La nieve cae silenciosa sobre el pueblo.'
  ],
  gesto: 'Ponte un dedo sobre los labios.',
  sentido: [
    { t: 'Entré silencioso para no despertar al bebé.', ok: true, por: 'No hizo ruido.' },
    { t: 'El concierto de trompetas fue muy silencioso.', ok: false, por: 'Las trompetas hacen mucho ruido.' },
    { t: 'El búho vuela silencioso por la noche.', ok: true, por: 'Casi no se le oye.' },
    { t: 'Mi hermano estaba silencioso: cantaba a gritos.', ok: false, por: 'Si canta a gritos, hace mucho ruido.' }
  ],
  ejemplos: [
    { t: 'Una mariposa', ok: true },
    { t: 'Una biblioteca', ok: true },
    { t: 'Una pluma cayendo', ok: true },
    { t: 'Una moto', ok: false },
    { t: 'Una tormenta con truenos', ok: false },
    { t: 'Un tambor grande', ok: false }
  ],
  acaba: ['En clase estamos silenciosos cuando…', 'Un animal silencioso es… porque…'],
  habla: '¿Dónde hay que estar silencioso? Pensad tres sitios con tu compañero.',
  rel: { parecida: ['callado'], contraria: ['ruidoso'], familia: ['silencio'], mas: ['sigiloso'] }
});
