PALABRA({
  id: 'recto', palabra: 'recto', silabas: ['rec', 'to'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 19, orden: 4, bloque: 'como-son', sep: 'recto-torcido',
  def: 'Algo es recto cuando va derecho, sin curvas ni vueltas.',
  otro: null,
  escena: { img: 'recto.webp', texto: 'Hoy en clase toca hacer rayas con la regla. Inés apoya la regla en el papel y la sujeta fuerte. Pasa el lápiz de punta a punta, sin moverla. ¡Qué raya tan recta!' },
  contextos: [
    'En el campo, los troncos de los pinos son muy rectos.',
    'Siéntate recto en la silla, con la espalda derecha.',
    'La carretera es recta: no tiene ni una curva.'
  ],
  gesto: 'Estira un brazo delante y recórrelo con un dedo de la otra mano, del hombro a la mano.',
  sentido: [
    { t: 'Con la regla, la raya me salió recta.', ok: true, por: 'La regla ayuda a ir derecho.' },
    { t: 'El camino era recto: tenía muchísimas curvas.', ok: false, por: 'Si tiene curvas, no es recto.' },
    { t: 'La flecha voló recta hasta la diana.', ok: true, por: 'Fue derecha, sin hacer curvas.' },
    { t: 'La serpiente avanzaba recta, haciendo curvas y curvas.', ok: false, por: 'Con curvas no es recta.' }
  ],
  ejemplos: [
    { t: 'Una regla', ok: true },
    { t: 'El borde de una mesa', ok: true },
    { t: 'Un lápiz nuevo', ok: true },
    { t: 'Un aro', ok: false },
    { t: 'La concha de un caracol', ok: false },
    { t: 'Un camino lleno de curvas', ok: false }
  ],
  acaba: ['En mi clase hay algo recto: …', 'Para hacer una raya recta, yo…'],
  habla: 'Busca en la clase tres cosas rectas y enséñaselas a tu compañero.',
  rel: { parecida: [], contraria: ['torcido', 'curvo'], familia: ['recta', 'rectángulo'], mas: ['derecho'] }
});
