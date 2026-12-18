PALABRA({
  id: 'carinoso', palabra: 'cariñoso', silabas: ['ca', 'ri', 'ño', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 28, orden: 6, bloque: 'convivir',
  def: 'Alguien es cariñoso cuando demuestra que quiere a los demás con abrazos, mimos y palabras bonitas.',
  otro: null,
  escena: { img: 'carinoso.webp', texto: 'Cuando la abuela de Valeria llega a casa, Valeria corre a abrazarla. Le da un beso en cada mejilla y le dice: «¡Te he echado de menos!». La abuela se ríe: «¡Qué cariñosa eres!».' },
  contextos: [
    'En casa, mi gata es muy cariñosa: se acurruca en mis piernas.',
    'En el cole, Mario es cariñoso con los pequeños de infantil.',
    'En el parque, una niña era muy cariñosa con su hermanito: le daba besos sin parar.'
  ],
  gesto: 'Lanza un beso con la mano a alguien imaginario.',
  sentido: [
    { t: 'Mi perro es cariñoso: me lame la mano y se acurruca conmigo.', ok: true, por: 'Demuestra que lo quiere.' },
    { t: 'Mi tío es muy cariñoso: nunca me da un abrazo ni me dice nada bonito.', ok: false, por: 'Sin abrazos ni palabras bonitas, no demuestra cariño.' },
    { t: 'Mi hermana es cariñosa: cuando me despierto, me da un beso.', ok: true, por: 'El beso demuestra que lo quiere.' },
    { t: 'El niño cariñoso empujó a su hermano y le quitó el juguete.', ok: false, por: 'Empujar y quitar cosas no es demostrar cariño.' }
  ],
  ejemplos: [
    { t: 'Dar un abrazo a tu madre al llegar a casa', ok: true },
    { t: 'Acariciar con mimo a tu gato', ok: true },
    { t: 'Decirle a tu abuelo «te quiero»', ok: true },
    { t: 'Dar las gracias al conductor del autobús', ok: false },
    { t: 'Empujar a tu hermano para quitarle el juguete', ok: false },
    { t: 'Gritar a tu hermano', ok: false }
  ],
  acaba: ['Soy cariñoso con… cuando…', 'Para demostrar que quiero a alguien, yo…'],
  habla: 'Contad entre los dos quién es la persona más cariñosa que conocéis. ¿Qué hace?',
  rel: { parecida: [], contraria: [], familia: ['cariño'], mas: ['amable', 'educado', 'mimoso', 'tierno'] }
});
