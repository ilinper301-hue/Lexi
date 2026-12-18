PALABRA({
  id: 'entero', palabra: 'entero', silabas: ['en', 'te', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 23, orden: 3, bloque: 'como-son', sep: 'entero-estropeado',
  def: 'Algo está entero cuando tiene todas sus partes y no está roto ni partido.',
  otro: null,
  escena: { img: 'entero.webp', texto: 'Daniel y su madre recogen conchas en la playa. Casi todas están rotas o les falta un trozo. De pronto, Daniel encuentra una grande, sin ni una grieta. ¡Está entera!' },
  contextos: [
    'En casa compramos una sandía entera y mi padre la partió.',
    'En clase, el puzle está entero: no falta ninguna pieza.',
    'En el campo encontramos una hoja seca entera, sin ningún agujero.'
  ],
  gesto: 'Pon las manos como si sostuvieras una pelota grande y gírala despacio, mirándola por todos lados.',
  sentido: [
    { t: 'El jarrón se cayó, pero no se rompió: sigue entero.', ok: true, por: 'No se ha roto: tiene todas sus partes.' },
    { t: 'La galleta está entera, aunque le falta un mordisco.', ok: false, por: 'Si le falta un trozo, ya no está entera.' },
    { t: 'Al abrir la caja, todas las galletas estaban enteras.', ok: true, por: 'Ninguna estaba rota.' },
    { t: 'El cristal está entero: tiene una raja de lado a lado.', ok: false, por: 'Si tiene una raja, está roto.' }
  ],
  ejemplos: [
    { t: 'Una tarta que nadie ha empezado', ok: true },
    { t: 'Un plato sin grietas ni trozos rotos', ok: true },
    { t: 'Un huevo sin cascar', ok: true },
    { t: 'Un plato partido en dos', ok: false },
    { t: 'Una galleta mordida', ok: false },
    { t: 'Una muñeca a la que se le ha caído un brazo', ok: false }
  ],
  acaba: ['Una cosa que tengo entera desde hace mucho es…', 'Para que el vaso siga entero, tengo que…'],
  habla: 'Busca en la clase algo que esté entero y cuéntale a tu compañero cómo lo cuidamos.',
  rel: { parecida: ['sin romper'], contraria: ['roto'], familia: [], mas: ['completo', 'partido', 'estropeado'] }
});
