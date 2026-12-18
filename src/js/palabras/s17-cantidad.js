PALABRA({
  id: 'cantidad', palabra: 'cantidad', silabas: ['can', 'ti', 'dad'],
  tipo: 'nombre', nivel: 2, curso: 1, semana: 17, orden: 1, bloque: 'pensar',
  def: 'La cantidad es cuánto hay de algo: muchos, pocos, tres, un montón…',
  otro: null,
  escena: { img: 'cantidad.webp', texto: 'Lucía y Hugo vuelven del campo con castañas. Las echan sobre la mesa en dos montones. El montón de Hugo es mucho más alto. Hugo ha cogido más cantidad.' },
  contextos: [
    'En la receta pone la cantidad de harina que hay que echar.',
    'En el problema nos preguntan qué cantidad de lápices hay en total.',
    'En otoño cae una gran cantidad de hojas en el parque.'
  ],
  gesto: 'Con el índice, toca la mesa muy deprisa en varios sitios, como si contaras cosas.',
  sentido: [
    { t: 'Para la fiesta hace falta una gran cantidad de sillas.', ok: true, por: 'Hacen falta muchas: dice cuántas.' },
    { t: 'La cantidad de mi pelota es roja.', ok: false, por: 'Rojo es un color, no cuánto hay.' },
    { t: 'En el problema hay que saber qué cantidad de manzanas queda.', ok: true, por: 'Hay que saber cuántas manzanas hay.' },
    { t: 'Ese perro tiene una cantidad muy bonita.', ok: false, por: 'La cantidad dice cuánto hay, no cómo es algo.' }
  ],
  ejemplos: [
    { t: 'Cuántos caramelos hay en la bolsa', ok: true },
    { t: 'Cuánta agua hay en la bañera', ok: true },
    { t: 'Cuántos niños hay en el patio', ok: true },
    { t: 'De qué color es la bolsa', ok: false },
    { t: 'Si el agua está fría o caliente', ok: false },
    { t: 'Cómo se llaman los niños del patio', ok: false }
  ],
  pregunta: '¿Habla de la cantidad?',
  acaba: ['Me gustaría tener una gran cantidad de… porque…', 'Para saber la cantidad de niños de la clase, hay que…'],
  habla: 'Mirad la clase: ¿de qué hay más cantidad, de sillas o de ventanas?',
  rel: { parecida: ['cuánto hay'], contraria: [], familia: [], mas: ['número'] }
});
