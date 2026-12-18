PALABRA({
  id: 'comodo', palabra: 'cómodo', silabas: ['có', 'mo', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 26, orden: 3, bloque: 'como-son', sep: 'comodo-apretado',
  def: 'Algo es cómodo cuando te hace estar a gusto, sin nada que te moleste.',
  otro: null,
  escena: { img: 'comodo.webp', texto: 'Después de la excursión, Álex llega a casa muy cansado. Se quita las botas y se pone sus zapatillas de estar por casa. Se tumba en el sofá con un cojín blandito. «¡Qué cómodo estoy!», dice.' },
  contextos: [
    'En casa, para dormir, me pongo un pijama muy cómodo.',
    'En clase, para hacer gimnasia, venimos con ropa cómoda.',
    'En el autobús de la excursión, los asientos eran muy cómodos.'
  ],
  gesto: 'Échate hacia atrás en la silla, cruza las manos detrás de la cabeza y sonríe.',
  sentido: [
    { t: 'Estas zapatillas son tan cómodas que no me las quiero quitar.', ok: true, por: 'Está a gusto con ellas.' },
    { t: 'Este jersey es muy cómodo porque me pica muchísimo.', ok: false, por: 'Si pica, molesta: es incómodo.' },
    { t: 'En el cojín grande de la biblioteca leo muy cómoda.', ok: true, por: 'Allí está a gusto leyendo.' },
    { t: 'Dormí muy cómodo encima de las piedras del camino.', ok: false, por: 'Las piedras se clavan y molestan.' }
  ],
  ejemplos: [
    { t: 'Un sofá blandito', ok: true },
    { t: 'Un pijama suave', ok: true },
    { t: 'Unas zapatillas de tu talla', ok: true },
    { t: 'Unos zapatos pequeños que te hacen daño', ok: false },
    { t: 'Un jersey que pica', ok: false },
    { t: 'Una silla rota que cojea', ok: false }
  ],
  acaba: ['El sitio más cómodo de mi casa es…', 'Para dormir cómodo necesito…'],
  habla: 'Contad entre los dos cuál es vuestra ropa más cómoda y por qué.',
  rel: { parecida: [], contraria: [], familia: ['incómodo', 'comodidad'], mas: ['a gusto', 'agradable', 'apretado', 'blando'] }
});
