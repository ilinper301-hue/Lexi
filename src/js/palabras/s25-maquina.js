PALABRA({
  id: 'maquina', palabra: 'máquina', silabas: ['má', 'qui', 'na'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 25, orden: 6, bloque: 'medio',
  def: 'Una máquina es un aparato que hace un trabajo por nosotros o nos lo hace más fácil.',
  otro: null,
  escena: { img: 'maquina.webp', texto: 'En casa de Martín se ha roto la lavadora. Toda la familia lava la ropa a mano en la bañera. ¡Qué cansancio! Por fin llega la lavadora nueva y Martín aplaude: «¡Viva la máquina!».' },
  contextos: [
    'En casa, la batidora es una máquina que hace el puré en un momento.',
    'En la calle, una máquina enorme hacía un agujero en el suelo.',
    'En el campo, mi tío recoge el trigo con una máquina.'
  ],
  gesto: 'Mueve los brazos doblados arriba y abajo, a saltitos, como un robot que hace «bip, bip».',
  sentido: [
    { t: 'La aspiradora es una máquina que recoge el polvo.', ok: true, por: 'Hace un trabajo por nosotros.' },
    { t: 'Mi perro es una máquina: me trae la pelota.', ok: false, por: 'Un perro es un ser vivo; las máquinas son aparatos.' },
    { t: 'Con la máquina de coser, mi abuela hace vestidos más deprisa.', ok: true, por: 'La máquina le hace el trabajo más fácil.' },
    { t: 'La almohada es una máquina para dormir.', ok: false, por: 'La almohada no hace ningún trabajo: solo es blandita.' }
  ],
  ejemplos: [
    { t: 'Una lavadora', ok: true },
    { t: 'Una grúa', ok: true },
    { t: 'Una excavadora', ok: true },
    { t: 'Una mesa', ok: false },
    { t: 'Un caballo', ok: false },
    { t: 'Una caja de cartón', ok: false }
  ],
  pregunta: '¿Es una máquina?',
  acaba: ['Me gustaría tener una máquina que…', 'Sin la máquina de… sería más difícil…'],
  habla: 'Contad entre los dos qué máquinas hay en vuestra cocina. ¿Qué trabajo hace cada una?',
  rel: { parecida: ['aparato'], contraria: [], familia: ['maquinaria', 'maquinista'], mas: ['robot', 'herramienta', 'objeto'] }
});
