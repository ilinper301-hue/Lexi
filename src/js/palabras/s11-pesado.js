PALABRA({
  id: 'pesado', palabra: 'pesado', silabas: ['pe', 'sa', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 11, orden: 4, bloque: 'como-son', sep: 'pesado-ligero',
  def: 'Algo es pesado cuando cuesta mucho levantarlo o llevarlo de un sitio a otro.',
  otro: 'También se dice de quien molesta y no para: «¡Qué pesado estás con la pelota!».',
  escena: { img: 'pesado.webp', texto: 'Lola ayuda a su padre a sacar la compra del coche. Coge la bolsa de las naranjas y tira con fuerza, pero casi no se mueve. «¡Cuánto pesa!», dice. La bolsa es muy pesada.' },
  contextos: [
    'Con todos los libros, mi mochila está muy pesada.',
    'El elefante es un animal muy pesado.',
    'Entre dos vecinos suben la caja pesada hasta el quinto piso.'
  ],
  gesto: 'Haz como que levantas un saco con las dos manos y casi no puedes.',
  sentido: [
    { t: 'La sandía es tan pesada que la llevo con las dos manos.', ok: true, por: 'Cuesta levantarla.' },
    { t: 'La pluma es tan pesada que no la puedo levantar.', ok: false, por: 'Una pluma se levanta con un soplo.' },
    { t: 'Mi abuelo no puede subir solo el saco de patatas: es muy pesado.', ok: true, por: 'Le cuesta mucho llevarlo.' },
    { t: 'El globo es muy pesado: se ha ido volando hacia el cielo.', ok: false, por: 'Lo que se va volando no es pesado.' }
  ],
  ejemplos: [
    { t: 'Una sandía', ok: true },
    { t: 'Un piano', ok: true },
    { t: 'Una mochila llena de libros', ok: true },
    { t: 'Una pluma', ok: false },
    { t: 'Un globo', ok: false },
    { t: 'Una mochila vacía', ok: false }
  ],
  acaba: ['Sé que algo es pesado porque…', 'Para llevar una caja muy pesada, yo…'],
  habla: 'Di a tu compañero tres cosas pesadas que haya en tu casa.',
  rel: { parecida: [], contraria: ['ligero'], familia: ['peso', 'pesar'] }
});
