PALABRA({
  id: 'lleno', palabra: 'lleno', silabas: ['lle', 'no'],
  tipo: 'cualidad', nivel: 2, curso: 1, semana: 17, orden: 4, bloque: 'como-son', sep: 'lleno-vacio',
  def: 'Algo está lleno cuando ya no cabe nada más dentro.',
  otro: 'También se dice cuando has comido tanto que no te cabe nada más: «¡Estoy lleno!».',
  escena: { img: 'lleno.webp', texto: 'Pablo echa agua en la regadera para regar las plantas. El agua sube y sube. De pronto, se sale por arriba y le moja los pies. ¡La regadera está llena!' },
  contextos: [
    'El cesto de la ropa sucia está lleno.',
    'En la excursión, el autobús iba lleno de niños.',
    'Después de tanta lluvia, el pantano está lleno.'
  ],
  gesto: 'Hincha los mofletes todo lo que puedas, como un globo.',
  sentido: [
    { t: 'No puedo meter más libros en la mochila: está llena.', ok: true, por: 'Ya no cabe nada más.' },
    { t: 'El vaso está lleno: no tiene ni una gota.', ok: false, por: 'Sin ni una gota, está vacío.' },
    { t: 'El cine estaba lleno y no había ni un asiento libre.', ok: true, por: 'No cabía nadie más.' },
    { t: 'La caja está llena: dentro solo hay un lápiz.', ok: false, por: 'Con un solo lápiz aún cabe mucho más.' }
  ],
  ejemplos: [
    { t: 'Un vaso de agua hasta arriba', ok: true },
    { t: 'Un autobús sin sitio para sentarse', ok: true },
    { t: 'Una mochila en la que no cabe nada más', ok: true },
    { t: 'Una caja sin nada dentro', ok: false },
    { t: 'Una piscina sin agua', ok: false },
    { t: 'Un vaso de agua por la mitad', ok: false }
  ],
  acaba: ['Sé que el vaso está lleno porque…', 'Cuando la papelera está llena, hay que…'],
  habla: 'Di a tu compañero algo de tu casa que suele estar lleno. ¿De qué está lleno?',
  rel: { parecida: ['hasta arriba'], contraria: ['vacío'], familia: ['llenar'], mas: ['repleto'] }
});
