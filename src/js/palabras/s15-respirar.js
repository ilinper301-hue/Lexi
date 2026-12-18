PALABRA({
  id: 'respirar', palabra: 'respirar', silabas: ['res', 'pi', 'rar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 15, orden: 1, bloque: 'medio',
  def: 'Respirar es meter aire en el cuerpo por la nariz o la boca y después soltarlo.',
  otro: null,
  escena: { img: 'respirar.webp', texto: 'Hugo sube corriendo la cuesta del parque. Arriba se para: el pecho le sube y le baja muy deprisa. Coge aire por la nariz y lo suelta despacio por la boca. Poco a poco, Hugo respira más tranquilo.' },
  contextos: [
    'Antes de soplar las velas, respiro hondo.',
    'Los peces respiran debajo del agua.',
    'Cuando estoy nervioso, respiro despacio y me calmo.'
  ],
  gesto: 'Pon un dedo debajo de la nariz y nota el aire que entra y sale.',
  sentido: [
    { t: 'Al bucear en la piscina, salgo arriba a respirar.', ok: true, por: 'Necesita coger aire.' },
    { t: 'Respiro con las orejas cuando escucho música.', ok: false, por: 'El aire entra por la nariz o la boca, no por las orejas.' },
    { t: 'Mientras duermo, sigo respirando.', ok: true, por: 'Respiramos siempre, también dormidos.' },
    { t: 'Hoy no he respirado nada en todo el día.', ok: false, por: 'No se puede estar sin respirar: lo hacemos todo el rato.' }
  ],
  ejemplos: [
    { t: 'Coger aire para inflar un globo', ok: true },
    { t: 'Oler una flor', ok: true },
    { t: 'Soplar las velas de la tarta', ok: true },
    { t: 'Beber un vaso de agua', ok: false },
    { t: 'Parpadear', ok: false },
    { t: 'Tragar un trozo de pan', ok: false }
  ],
  acaba: ['Respiro por la nariz y el aire…', 'Cuando corro mucho, respiro… porque…'],
  habla: 'Respira despacio con tu compañero: cogéis aire, contáis hasta tres y lo soltáis. ¿Qué notáis?',
  rel: { parecida: ['coger aire'], contraria: [], familia: ['respiración'], mas: ['aliento', 'inspirar', 'espirar'] }
});
