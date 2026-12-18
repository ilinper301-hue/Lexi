PALABRA({
  id: 'valioso', palabra: 'valioso', silabas: ['va', 'lio', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 21, orden: 4, bloque: 'como-son', sep: 'importante-valioso',
  def: 'Algo es valioso cuando lo cuidamos como un tesoro, porque cuesta mucho dinero o lo queremos mucho.',
  otro: null,
  escena: { img: 'valioso.webp', texto: 'Sara guarda en una cajita una concha que encontró con su abuela. No es de oro y no cuesta dinero. Pero cada vez que la mira, Sara se acuerda de aquel día. Para Sara, la concha es muy valiosa.' },
  contextos: [
    'En el museo hay cuadros antiguos muy valiosos.',
    'La foto de cuando nací es valiosa para mi familia.',
    'En el cuento, el pirata enterró un cofre con monedas valiosas.'
  ],
  gesto: 'Aprieta contra el pecho, con las dos manos, algo imaginario, como un tesoro.',
  sentido: [
    { t: 'El collar de la abuela es valioso: era de su madre.', ok: true, por: 'Lo quieren mucho por quién era.' },
    { t: 'Tiré a la basura mi juguete más valioso porque no me importaba nada.', ok: false, por: 'Lo valioso se cuida: no se tira.' },
    { t: 'Las monedas de oro del cofre eran muy valiosas.', ok: true, por: 'Costaban mucho dinero.' },
    { t: 'Un papel arrugado que nadie quiere es muy valioso.', ok: false, por: 'Si nadie lo quiere y no cuesta nada, no es valioso.' }
  ],
  ejemplos: [
    { t: 'Un anillo de oro', ok: true },
    { t: 'El primer dibujo que te regaló tu hermano', ok: true },
    { t: 'Un cuadro muy antiguo de un museo', ok: true },
    { t: 'Un pañuelo de papel usado', ok: false },
    { t: 'Una piedra cualquiera del camino', ok: false },
    { t: 'Acordarte de llevar gorra a la excursión', ok: false }
  ],
  acaba: ['Una cosa valiosa para mí es… porque…', 'Las cosas valiosas hay que… porque…'],
  habla: 'Cuenta a tu compañero qué cosa tuya es valiosa para ti, aunque no cueste dinero.',
  rel: { parecida: ['como un tesoro'], contraria: [], familia: ['valor', 'valer'], mas: ['precioso', 'caro', 'importante'] }
});
