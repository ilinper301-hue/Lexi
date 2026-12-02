# 2.º · Semana 15 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s15-<id>.js` y la pieza
a `src/js/piezas/2s15-contrarias-animales.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`). Semana entera de Conocimiento
del Medio: los animales.

## Las seis palabras

```js
PALABRA({
  id: 'vertebrado', palabra: 'vertebrado', silabas: ['ver', 'te', 'bra', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es vertebrado cuando tiene huesos por dentro y una columna en la espalda.',
  otro: null,
  pregunta: '¿Es un animal vertebrado?',
  escena: { img: 'vertebrado.webp', texto: 'La clase de Leo visita el museo de ciencias. Allí ven el esqueleto de un caballo, con todos sus huesos. Por la espalda le baja una fila de huesecitos: la columna. El caballo es vertebrado.' },
  contextos: [
    'Los peces, las aves y los perros son animales vertebrados.',
    'Nosotros también somos vertebrados: tenemos columna.',
    'En Ciencias hicimos un mural con animales vertebrados.'
  ],
  gesto: 'Lleva una mano a tu espalda y tócate los huesos, de arriba abajo.',
  sentido: [
    { t: 'La paloma es vertebrada: tiene huesos por dentro.', ok: true, por: 'Tiene huesos y columna.' },
    { t: 'La lombriz es vertebrada porque es muy larga.', ok: false, por: 'La lombriz no tiene huesos: es invertebrada.' },
    { t: 'El delfín es un animal vertebrado.', ok: true, por: 'Tiene esqueleto de huesos y columna.' },
    { t: 'Los vertebrados no tienen ningún hueso.', ok: false, por: 'Es justo al revés: tienen huesos.' }
  ],
  ejemplos: [
    { t: 'Un perro', ok: true },
    { t: 'Una paloma', ok: true },
    { t: 'Un pez', ok: true },
    { t: 'Una hormiga', ok: false },
    { t: 'Un pulpo', ok: false },
    { t: 'Una lombriz', ok: false }
  ],
  acaba: ['Sé que un animal es vertebrado si…', 'Mi animal vertebrado preferido es… porque…'],
  habla: 'Decid por turnos animales vertebrados, sin repetir ninguno. ¿Cuántos se os ocurren entre los dos?',
  rel: { parecida: ['con huesos'], contraria: [], familia: ['vertebral', 'invertebrado', 'vértebra'], mas: ['esqueleto', 'columna', 'mamífero'] },
  fam: {
    si: [
      { p: 'vertebral', t: 'Los huesos de la espalda forman la columna ___.' },
      { p: 'invertebrado', t: 'La lombriz no tiene huesos: es un animal ___.', pieza: 'in' }
    ],
    no: [
      { p: 'verde', por: 'Verde es un color; no tiene que ver con tener huesos.' },
      { p: 'verano', por: 'El verano es una estación del año; no tiene que ver con tener huesos.' }
    ]
  }
});

PALABRA({
  id: 'invertebrado', palabra: 'invertebrado', silabas: ['in', 'ver', 'te', 'bra', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es invertebrado cuando no tiene huesos por dentro, como el caracol o la hormiga.',
  otro: null,
  pregunta: '¿Es un animal invertebrado?',
  escena: { img: 'invertebrado.webp', texto: 'Al volver del museo, Leo encuentra un caracol en el jardín del cole. Lo toca con cuidado: es blandito y no tiene huesos por dentro. Solo tiene su concha por fuera. El caracol es invertebrado.' },
  contextos: [
    'Las mariposas y las arañas son animales invertebrados.',
    'En la playa vimos una medusa, que es invertebrada.',
    'Debajo de la piedra había muchos invertebrados: hormigas y cochinillas.'
  ],
  gesto: 'Mueve un brazo blandito, ondulándolo despacio, como un pulpo sin huesos.',
  sentido: [
    { t: 'El pulpo es invertebrado: se mete por agujeros pequeñitos.', ok: true, por: 'No tiene huesos y su cuerpo es blando.' },
    { t: 'El caballo es invertebrado: tiene una columna muy larga.', ok: false, por: 'Si tiene columna, es vertebrado.' },
    { t: 'La hormiga es un animal invertebrado.', ok: true, por: 'No tiene huesos por dentro.' },
    { t: 'Los invertebrados tienen esqueleto de huesos.', ok: false, por: 'Es justo al revés: no tienen huesos.' }
  ],
  ejemplos: [
    { t: 'Una hormiga', ok: true },
    { t: 'Un pulpo', ok: true },
    { t: 'Una lombriz', ok: true },
    { t: 'Un perro', ok: false },
    { t: 'Una paloma', ok: false },
    { t: 'Un pez', ok: false }
  ],
  acaba: ['Un animal invertebrado que he visto es…', 'Los caracoles son invertebrados porque…'],
  habla: 'Pensad dónde podéis encontrar animales invertebrados cerca del cole y cuáles serían.',
  rel: { parecida: ['sin huesos'], contraria: [], familia: ['vertebrado', 'vertebral'], mas: ['blando', 'insecto', 'concha'] },
  fam: {
    si: [
      { p: 'vertebrado', t: 'El perro tiene huesos: es un animal ___.' },
      { p: 'vertebral', t: 'El caracol no tiene columna ___.' }
    ],
    no: [
      { p: 'invierno', por: 'El invierno es una estación del año; no tiene que ver con tener huesos.' },
      { p: 'invitar', por: 'Invitar es decir a alguien que venga; no tiene que ver con tener huesos.' }
    ]
  }
});

PALABRA({
  id: 'oviparo', palabra: 'ovíparo', silabas: ['o', 'ví', 'pa', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es ovíparo cuando sus crías nacen de huevos, como las gallinas o las tortugas.',
  otro: null,
  pregunta: '¿Es un animal ovíparo?',
  escena: { img: 'oviparo.webp', texto: 'En la granja escuela, Paula ve a una gallina en su nido. La gallina se levanta y debajo hay huevos. De uno sale un pollito, picando la cáscara. La gallina es ovípara.' },
  contextos: [
    'Las tortugas son ovíparas: ponen sus huevos en la arena.',
    'Casi todos los pájaros son ovíparos.',
    'Los cocodrilos son ovíparos, aunque viven en el agua.'
  ],
  gesto: 'Haz un nido con las dos manos y deja dentro, con cuidado, un huevo imaginario.',
  sentido: [
    { t: 'El pato es ovíparo: nace de un huevo.', ok: true, por: 'Sus crías salen de huevos.' },
    { t: 'El perro es ovíparo: sus cachorros salen de huevos.', ok: false, por: 'Los cachorros nacen de la tripa de su madre.' },
    { t: 'La serpiente es ovípara.', ok: true, por: 'Pone huevos y de ellos salen sus crías.' },
    { t: 'Los animales ovíparos nacen de la tripa de su madre.', ok: false, por: 'Esos son los vivíparos: los ovíparos nacen de huevos.' }
  ],
  ejemplos: [
    { t: 'Una gallina', ok: true },
    { t: 'Una tortuga', ok: true },
    { t: 'Un cocodrilo', ok: true },
    { t: 'Una vaca', ok: false },
    { t: 'Un gato', ok: false },
    { t: 'Un delfín', ok: false }
  ],
  acaba: ['Sé que un animal es ovíparo porque…', 'Un animal ovíparo que me gustaría ver nacer es…'],
  habla: 'Pensad juntos: ¿qué animales ovíparos conocéis que vivan en el agua? ¿Y en el aire?',
  rel: { parecida: ['que nace de un huevo'], contraria: ['vivíparo'], familia: [], mas: ['huevo', 'nido', 'nacer'] }
});

PALABRA({
  id: 'viviparo', palabra: 'vivíparo', silabas: ['vi', 'ví', 'pa', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es vivíparo cuando su cría crece en la tripa de su madre y nace de ella.',
  otro: null,
  pregunta: '¿Es un animal vivíparo?',
  escena: { img: 'viviparo.webp', texto: 'En la misma granja, Paula ve a una vaca con la tripa muy grande. Por la tarde nace su ternero, que enseguida se pone de pie. Busca la leche de su madre. La vaca es vivípara.' },
  contextos: [
    'Los perros, los gatos y las personas somos vivíparos.',
    'La ballena es vivípara y da leche a su cría.',
    'Mi coneja es vivípara: ha tenido seis conejitos.'
  ],
  gesto: 'Acuna en los brazos a una cría recién nacida y mécela despacio.',
  sentido: [
    { t: 'El caballo es vivíparo: el potro nace de la tripa de su madre.', ok: true, por: 'El potro crece dentro de su madre.' },
    { t: 'La gallina es vivípara: pone huevos.', ok: false, por: 'Si pone huevos, es ovípara.' },
    { t: 'El delfín es vivíparo, aunque vive en el mar.', ok: true, por: 'Su cría crece dentro de su madre.' },
    { t: 'Los vivíparos salen de un huevo con cáscara.', ok: false, por: 'Esos son los ovíparos.' }
  ],
  ejemplos: [
    { t: 'Una vaca', ok: true },
    { t: 'Un gato', ok: true },
    { t: 'Un delfín', ok: true },
    { t: 'Una gallina', ok: false },
    { t: 'Una tortuga', ok: false },
    { t: 'Un cocodrilo', ok: false }
  ],
  acaba: ['Las personas somos vivíparas porque…', 'Cuando nace la cría de un animal vivíparo, …'],
  habla: '¿Habéis visto alguna vez una cría recién nacida de un perro, un gato u otro animal? Contaos cómo era.',
  rel: { parecida: ['que nace de su madre'], contraria: ['ovíparo'], familia: [], mas: ['mamífero', 'cría', 'nacer'] }
});

PALABRA({
  id: 'herbivoro', palabra: 'herbívoro', silabas: ['her', 'bí', 'vo', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es herbívoro cuando solo come plantas: hierba, hojas, frutos o semillas.',
  otro: null,
  pregunta: '¿Es un animal herbívoro?',
  escena: { img: 'herbivoro.webp', texto: 'Ana va al zoo con su abuelo. En el cercado de las jirafas, una estira el cuello y arranca hojas de un árbol. Las mastica muy despacio. La jirafa es herbívora.' },
  contextos: [
    'Las vacas son herbívoras: se pasan el día comiendo hierba.',
    'Mi conejo es herbívoro: le encantan las zanahorias.',
    'Los elefantes son herbívoros y comen muchísimo.'
  ],
  gesto: 'Arranca hierba imaginaria del suelo y mastícala despacio, moviendo la boca de lado.',
  sentido: [
    { t: 'El caballo es herbívoro: come hierba y paja.', ok: true, por: 'Solo come plantas.' },
    { t: 'El tiburón es herbívoro: se come a los peces.', ok: false, por: 'Comer peces es comer carne.' },
    { t: 'La oveja es herbívora.', ok: true, por: 'Come hierba y otras plantas.' },
    { t: 'Los herbívoros cazan a otros animales.', ok: false, por: 'Los herbívoros solo comen plantas.' }
  ],
  ejemplos: [
    { t: 'Una vaca', ok: true },
    { t: 'Un conejo', ok: true },
    { t: 'Una jirafa', ok: true },
    { t: 'Un lobo', ok: false },
    { t: 'Un tiburón', ok: false },
    { t: 'Un águila', ok: false }
  ],
  acaba: ['Si yo fuera herbívoro, comería…', 'Sé que un animal es herbívoro porque…'],
  habla: 'Haced una lista de lo que puede comer un animal herbívoro en el campo y en una casa.',
  rel: { parecida: ['que come plantas'], contraria: ['carnívoro'], familia: [], mas: ['hierba', 'omnívoro', 'vegetariano'] }
});

PALABRA({
  id: 'carnivoro', palabra: 'carnívoro', silabas: ['car', 'ní', 'vo', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 15, bloque: 'medio',
  def: 'Un animal es carnívoro cuando come carne de otros animales, como el lobo o el león.',
  otro: null,
  pregunta: '¿Es un animal carnívoro?',
  escena: { img: 'carnivoro.webp', texto: 'En el mismo zoo, Ana y su abuelo llegan a la zona de los leones. A la hora de comer, el cuidador les lleva un cubo con carne. El león se acerca enseguida. El león es carnívoro.' },
  contextos: [
    'El lobo es carnívoro: come carne de otros animales.',
    'Las arañas también son carnívoras: atrapan moscas en su tela.',
    'Mi gato es carnívoro: su pienso está hecho de carne y pescado.'
  ],
  gesto: 'Enseña los dientes y cierra la mano de golpe, como una boca que muerde.',
  sentido: [
    { t: 'El tigre es carnívoro.', ok: true, por: 'Come carne de otros animales.' },
    { t: 'La vaca es carnívora: come hierba todo el día.', ok: false, por: 'Si come hierba, es herbívora.' },
    { t: 'El tiburón es carnívoro: come peces.', ok: true, por: 'Los peces son animales: come carne.' },
    { t: 'Los carnívoros solo comen frutas y hojas.', ok: false, por: 'Eso comen los herbívoros.' }
  ],
  ejemplos: [
    { t: 'Un lobo', ok: true },
    { t: 'Un tiburón', ok: true },
    { t: 'Un águila', ok: true },
    { t: 'Una vaca', ok: false },
    { t: 'Un conejo', ok: false },
    { t: 'Una jirafa', ok: false }
  ],
  acaba: ['Un animal carnívoro que conozco es…', 'Los dientes de un animal carnívoro son… porque…'],
  habla: 'Pensad en los dientes de un perro y en los de una vaca. ¿En qué se parecen y en qué no? ¿Por qué será?',
  rel: { parecida: [], contraria: ['herbívoro'], familia: ['carne', 'carnicero', 'carnicería'], mas: ['que come carne', 'omnívoro', 'cazador'] },
  fam: {
    si: [
      { p: 'carne', t: 'Hoy, para comer, hay ___ con patatas.' },
      { p: 'carnicero', t: 'El ___ nos cortó los filetes en su tienda.', pieza: 'ero' }
    ],
    no: [
      { p: 'cartón', por: 'El cartón es para hacer cajas; no tiene que ver con comer carne.' },
      { p: 'caracol', por: 'Un caracol es un animal con concha; no tiene que ver con comer carne.' }
    ]
  }
});
```

## La pieza de la semana: contrarias de los animales

Sale cuando las seis palabras de la semana ya están presentadas (regla P2). Junta las tres parejas de
la semana con una de 1.º (`doméstico`-`salvaje`, semana 20).

```js
PIEZA({
  id: 'contrarias-animales', curso: 2, semana: 15, tipo: 'contrarias', forma: 'Contrarias de los animales',
  idea: 'Para clasificar animales usamos parejas de contrarias: con huesos o sin huesos, de huevo o de su madre.',
  ancla: ['vertebrado', 'invertebrado', 'oviparo', 'viviparo', 'herbivoro', 'carnivoro'],
  ejemplos: [
    { a: 'vertebrado', b: 'invertebrado', t: 'El perro es vertebrado; la hormiga, invertebrada.' },
    { a: 'ovíparo', b: 'vivíparo', t: 'La gallina es ovípara; la vaca, vivípara.' },
    { a: 'herbívoro', b: 'carnívoro', t: 'La cebra es herbívora; el león, carnívoro. El oso, que come de todo, es omnívoro.' },
    { a: 'doméstico', b: 'salvaje', t: 'El gato de casa es doméstico; el tigre, salvaje.' }
  ],
  prueba: [
    { t: '«Doméstico» y «salvaje» son contrarias.', ok: true, por: 'Uno vive con las personas y el otro, libre: justo al revés.' },
    { t: '«Carnívoro» y «ovíparo» son contrarias.', ok: false, por: 'Un animal puede ser las dos cosas: el cocodrilo come carne y pone huevos.' },
    { t: '«Herbívoro» y «carnívoro» son contrarias.', ok: true, por: 'Uno come plantas y el otro, carne: justo al revés.' },
    { t: '«Vivíparo» y «vertebrado» son contrarias.', ok: false, por: 'El perro es las dos cosas a la vez: nace de su madre y tiene huesos.' }
  ],
  habla: 'Di un animal. Tu compañero dice si es vertebrado o invertebrado, y si es ovíparo o vivíparo. Después, al revés.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** vertebrado, invertebrado, ovíparo, vivíparo, herbívoro, carnívoro.
- Los `id` son `oviparo`, `viviparo`, `herbivoro` y `carnivoro` (sin tilde).
- **Semana de Medio**, como la 10 y la 20 de 1.º. Las seis llevan `pregunta` «¿Es un animal…?», como
  `doméstico` y `salvaje` (1.º, semana 20): así vale para «Una vaca» y para «Un gato».
- **Tres parejas de contrarias que comparten historia y niño:** `vertebrado`-`invertebrado` (Leo, el
  museo y el caracol del jardín), `ovíparo`-`vivíparo` (Paula en la granja escuela) y
  `herbívoro`-`carnívoro` (Ana y su abuelo en el zoo). Se presentan en días distintos y en ese orden
  (marcas `sep` comunes `vertebrado-invertebrado`, `oviparo-viviparo` y `herbivoro-carnivoro`). Cada
  pareja comparte sus seis ejemplos, al revés.
- **`vertebrado` e `invertebrado` no se preguntan la una a la otra en `relaciona`:** son de la misma
  familia (in- + vertebrado), como `visible` e `invisible` (semana 8). Preguntan «con huesos» y «sin
  huesos», y cada una va en la `fam` de la otra («invertebrado» con la pieza `in`). **`ovíparo` y
  `vivíparo`, y `herbívoro` y `carnívoro`, sí se preguntan la una a la otra.**
- `herbívoro` y `carnívoro` son contrarias **con un punto en medio**, como frío y caliente con
  «templado»: los omnívoros, que comen de todo. Por eso, al contrario que `sólido` y `líquido` (punto
  110), sí se preguntan como contrarias. «omnívoro» no es palabra de la lista: sale en el ejemplo de la
  pieza y en `rel.mas` (punto 118).
- `vivíparo`: «mamífero» va en `rel.mas` (punto 118). La definición habla de la cría y la tripa de la
  madre; la escena enseña al ternero ya nacido, de pie y buscando la leche, no el parto.
- `carnívoro`: «que come carne» va en `rel.mas` porque lleva «carne», de su familia, y casi dice la
  respuesta (como `memorizar`, semana 13). «carnicero» lleva la pieza `ero` (semana 10). «carnaval» no
  se usa de intrusa: suena a carne y despistaría.
- **Imágenes (lista aprobada):** un animal por imagen (el caballo en `vertebrado` es un esqueleto de
  museo), sin sangre ni caza: en `carnívoro`, el cuidador lleva el cubo y el león se acerca.
- **`familia`:** la llevan vertebrado, invertebrado y carnívoro. No la llevan ovíparo, vivíparo ni
  herbívoro (regla F10: «huevo» e «hierba» no se ven dentro de la palabra). **Cuenta de 2.º: 51 de 90.**
- **Gestos cercanos a vigilar:** `ovíparo` (nido con un huevo) y `nacer` (1.º, semana 20: manos como un
  huevo que se abre); `carnívoro` (dientes y mano que muerde) y `salvaje` (1.º, garras y boca abierta);
  `invertebrado` (brazo que ondula) y `líquido` (semana 10: mano que ondula hacia abajo); `herbívoro`
  (masticar hierba) y `alimento` (1.º, semana 10). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza:** sus anclas son las seis palabras, así que sale el día después de presentar `carnívoro`.
  En `prueba`, los dos «no» juntan palabras de parejas distintas, que un animal puede ser a la vez
  (como «ancho» y «alto» en la pieza de la semana 1).
