PALABRA({
  id: 'mejorar', palabra: 'mejorar', silabas: ['me', 'jo', 'rar'],
  tipo: 'accion', nivel: 2, curso: 1, semana: 27, orden: 2, bloque: 'pensar', sep: 'practicar-mejorar',
  def: 'Mejoras cuando algo te sale mejor que antes, aunque todavía no te salga perfecto.',
  otro: 'También se dice cuando alguien estaba malo y se pone bien: «El abuelo ya ha mejorado».',
  escena: { img: 'mejorar.webp', texto: 'En septiembre, Adrián escribía su nombre con letras torcidas y gigantes. Hoy lo escribe más pequeño y casi recto. Su maestra pone las dos fichas juntas y sonríe. ¡Adrián ha mejorado mucho!' },
  contextos: [
    'En casa, mi hermana ha mejorado con la bici: ya no se cae.',
    'En clase, la letra de todos ha mejorado desde el principio del curso.',
    'En la piscina, mi primo mejora un poco cada semana: ya nada sin manguitos.'
  ],
  gesto: 'Pon una mano plana abajo y la otra un poco más arriba, como dos escalones.',
  sentido: [
    { t: 'Antes leía muy despacio y ahora leo más rápido: he mejorado.', ok: true, por: 'Ahora le sale mejor que antes.' },
    { t: 'Mi dibujo ha mejorado: ahora me sale peor que antes.', ok: false, por: 'Si sale peor, no ha mejorado: ha empeorado.' },
    { t: 'El equipo ha mejorado y ya mete más goles.', ok: true, por: 'Juega mejor que antes.' },
    { t: 'Mejoré en natación sin meterme nunca en el agua.', ok: false, por: 'Para mejorar hay que hacerlo y practicar.' }
  ],
  ejemplos: [
    { t: 'Atarte los zapatos más deprisa que el año pasado', ok: true },
    { t: 'Leer cuentos más largos que antes', ok: true },
    { t: 'Nadar sin manguitos, cuando antes los llevabas', ok: true },
    { t: 'Hacer un dibujo peor que el de ayer', ok: false },
    { t: 'Hacerlo igual de mal que siempre', ok: false },
    { t: 'Comerte un bocadillo', ok: false }
  ],
  acaba: ['Este curso he mejorado en…', 'Para mejorar en…, tengo que…'],
  habla: 'Dile a tu compañero algo en lo que ha mejorado este curso. Luego él te lo dice a ti.',
  rel: { parecida: ['avanzar'], contraria: ['empeorar'], familia: ['mejor', 'mejora'], mas: ['practicar', 'progresar', 'curarse'] }
});
