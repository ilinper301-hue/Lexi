PALABRA({
  id: 'saborear', palabra: 'saborear', silabas: ['sa', 'bo', 're', 'ar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 15, orden: 2, bloque: 'medio',
  def: 'Saborear es comer o beber despacio, fijándote bien en el sabor que tiene.',
  otro: null,
  escena: { img: 'saborear.webp', texto: 'Lucía tiene un helado de fresa. No se lo come de golpe: lo chupa despacio y cierra los ojos. Nota lo frío, lo dulce y los trocitos de fresa. Lucía lo saborea.' },
  contextos: [
    'El cocinero saborea la sopa antes de servirla.',
    'En el recreo saboreamos una mandarina con calma.',
    'Mi abuelo saborea el café sentado en la terraza.'
  ],
  gesto: 'Cierra los ojos y pásate la lengua por los labios: ¡mmm!',
  sentido: [
    { t: 'Saboreé la tarta despacito: ¡qué rica estaba!', ok: true, por: 'La comió despacio, fijándose en el sabor.' },
    { t: 'Me tragué el zumo de golpe para saborearlo bien.', ok: false, por: 'De golpe no te fijas en el sabor.' },
    { t: 'Cierra los ojos y saborea esta uva: ¿es dulce o ácida?', ok: true, por: 'Así se fija en su sabor.' },
    { t: 'Saboreo la música con los oídos.', ok: false, por: 'Se saborea con la boca, al comer o beber.' }
  ],
  ejemplos: [
    { t: 'Comer una fresa despacio, notando su sabor', ok: true },
    { t: 'Probar la sopa con calma para ver cómo sabe', ok: true },
    { t: 'Dejar que el chocolate se derrita en la boca', ok: true },
    { t: 'Tragarte el bocadillo a toda prisa', ok: false },
    { t: 'Oler una tarta en el escaparate', ok: false },
    { t: 'Mirar una foto de una pizza', ok: false }
  ],
  acaba: ['Lo que más me gusta saborear es… porque sabe a…', 'Para saborear bien una fruta, yo…'],
  habla: 'Piensa en tu comida favorita. Cuéntale a tu compañero a qué sabe.',
  rel: { parecida: [], contraria: [], familia: ['sabor', 'sabroso'], mas: ['degustar', 'paladear'] }
});
