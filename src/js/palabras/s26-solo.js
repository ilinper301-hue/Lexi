PALABRA({
  id: 'solo', palabra: 'solo', silabas: ['so', 'lo'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 26, orden: 5, bloque: 'sentir',
  def: 'Estás solo cuando no hay nadie contigo; a veces apetece y a veces te pone triste.',
  otro: 'También quiere decir «nada más»: «Solo me queda una galleta».',
  escena: { img: 'solo.webp', texto: 'En el recreo, Teo se sienta en un banco. Sus amigos juegan lejos y no lo han visto. Lina se le acerca: «¿Juegas con nosotros?». Teo sonríe: ya no está solo.' },
  contextos: [
    'En casa, a veces me gusta estar solo en mi cuarto, leyendo tranquilo.',
    'En clase, hoy he hecho la ficha yo solo, sin ayuda.',
    'En el parque, un perrito estaba solo y buscaba a su dueño.'
  ],
  gesto: 'Cruza los brazos y mira a los lados, sin nadie cerca.',
  sentido: [
    { t: 'Mi abuelo vive solo desde que mi tía se fue a otra ciudad.', ok: true, por: 'Nadie vive con él.' },
    { t: 'Estaba solo en el cumpleaños, con todos mis amigos.', ok: false, por: 'Si están todos sus amigos, no está solo.' },
    { t: 'A veces me gusta jugar solo con mis bloques.', ok: true, por: 'Juega sin nadie, porque le apetece.' },
    { t: 'Me sentí solo en el sofá, abrazado a mi madre.', ok: false, por: 'Si su madre lo abraza, está con ella.' }
  ],
  ejemplos: [
    { t: 'Un niño que juega sin nadie en un rincón', ok: true },
    { t: 'Leer en tu cuarto sin nadie', ok: true },
    { t: 'Un pájaro que vuela lejos de su bandada', ok: true },
    { t: 'Jugar al corro con toda la clase', ok: false },
    { t: 'Comer con tu familia', ok: false },
    { t: 'Ir al parque con un amigo', ok: false }
  ],
  acaba: ['Me gusta estar solo cuando…', 'Si veo a un compañero que se siente solo en el recreo, yo…'],
  habla: 'Contad entre los dos un momento en que os gusta estar solos y otro en que no.',
  rel: { parecida: ['sin nadie'], contraria: ['acompañado'], familia: ['soledad', 'solitario'], mas: ['único', 'acompañar', 'incluir'] }
});
