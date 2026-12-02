# 2.º · Semana 21 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s21-<id>.js` y la pieza
a `src/js/piezas/2s21-significados.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`).

## Las seis palabras

```js
PALABRA({
  id: 'multiplicar', palabra: 'multiplicar', silabas: ['mul', 'ti', 'pli', 'car'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 21, bloque: 'pensar',
  def: 'Multiplicar es sumar varias veces el mismo número, de una forma más rápida.',
  otro: null,
  escena: { img: 'multiplicar.webp', texto: 'Pablo pone tres platos en la mesa. En cada plato coloca dos galletas. Su hermana no las cuenta una a una: «Tres veces dos, seis». Ha sabido cuántas hay al multiplicar.' },
  contextos: [
    'En clase aprendemos a multiplicar con las tablas.',
    'Si cada coche tiene cuatro ruedas, multiplico para saber cuántas tienen tres coches.',
    'En el huerto, el abuelo multiplica: cuatro filas de cinco lechugas son veinte lechugas.'
  ],
  gesto: 'Pon dos dedos sobre la mesa y hazlos saltar tres veces seguidas: «dos, cuatro, seis».',
  sentido: [
    { t: 'Para saber cuántas ruedas tienen dos bicis, multiplico dos por dos.', ok: true, por: 'Dos ruedas, dos veces: cuatro.' },
    { t: 'Multiplico para saber cuántas galletas me quedan si me como una.', ok: false, por: 'Si te comes una, la quitas: eso es restar.' },
    { t: 'Tengo tres bolsas con cinco canicas: multiplico tres por cinco y sé cuántas hay.', ok: true, por: 'Es el mismo número, cinco, tres veces.' },
    { t: 'Multiplicar es repartir los caramelos entre los amigos.', ok: false, por: 'Repartir es dar a cada uno una parte; multiplicar es juntar varias veces lo mismo.' }
  ],
  ejemplos: [
    { t: 'Contar las patas de tres perros de cuatro en cuatro', ok: true },
    { t: '2 + 2 + 2 + 2', ok: true },
    { t: 'Saber cuántos huevos hay en dos cajas de seis', ok: true },
    { t: '4 + 1', ok: false },
    { t: 'Quitar dos caramelos de diez', ok: false },
    { t: 'Repartir diez cromos entre dos amigos', ok: false }
  ],
  acaba: ['Para saber cuántas patas tienen dos perros, multiplico…', 'Multiplicar es más rápido que sumar cuando…'],
  habla: 'Buscad en la clase grupos iguales, como las patas de las sillas. ¿Cuántas hay en total? ¡Multiplicad!',
  rel: { parecida: ['sumar muchas veces'], contraria: [], familia: ['multiplicación'], mas: ['dividir', 'doble', 'tabla', 'sumar'] }
});

PALABRA({
  id: 'operacion', palabra: 'operación', silabas: ['o', 'pe', 'ra', 'ción'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 21, bloque: 'pensar',
  def: 'Una operación es una cuenta, como sumar, restar o multiplicar, para encontrar un resultado.',
  otro: 'Una operación es también lo que hacen los médicos en el hospital para curar algo por dentro.',
  pregunta: '¿Es una operación?',
  escena: { img: 'operacion.webp', texto: 'En la pizarra hay tres puntos, un signo más y cuatro puntos. La maestra pregunta qué hay que hacer. Sofía dice: «Hay que sumar: son siete». Sofía ha resuelto la operación.' },
  contextos: [
    'En la ficha de mates había cinco operaciones de sumar.',
    'Con la calculadora, mi madre hace operaciones muy largas.',
    'En la tienda, la cajera hace una operación para saber cuánto pagamos.'
  ],
  gesto: 'Con un dedo, dibuja en el aire un signo de sumar y, después, el de igual.',
  sentido: [
    { t: 'Seis menos dos es una operación de restar.', ok: true, por: 'Es una cuenta: a seis le quitamos dos.' },
    { t: 'El número nueve es una operación.', ok: false, por: 'Es solo un número; una operación es una cuenta con números.' },
    { t: 'Para saber cuántos somos en total, hacemos una operación de sumar.', ok: true, por: 'Sumar es una operación.' },
    { t: 'Escribir los números del 1 al 10 en orden es hacer una operación.', ok: false, por: 'Solo los escribes en fila; no haces ninguna cuenta.' }
  ],
  ejemplos: [
    { t: '5 + 3', ok: true },
    { t: '9 - 4', ok: true },
    { t: '2 × 3', ok: true },
    { t: 'El número 8', ok: false },
    { t: 'Una fila de números: 1, 2, 3, 4', ok: false },
    { t: 'Un signo + solo', ok: false }
  ],
  acaba: ['Una operación que me sale muy bien es…', 'Para saber cuántos lápices hay en dos estuches, hago una operación de…'],
  habla: 'Inventad una operación para vuestro compañero. Que la resuelva y que diga si es de sumar, de restar o de multiplicar.',
  rel: { parecida: ['cuenta'], contraria: [], familia: ['operar'], mas: ['resultado', 'calcular', 'suma', 'resta'] }
});

PALABRA({
  id: 'tabla', palabra: 'tabla', silabas: ['ta', 'bla'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 21, bloque: 'pensar',
  def: 'Una tabla es un cuadro con filas y columnas donde colocamos datos para verlos con orden.',
  otro: 'Una tabla es también un trozo de madera plano, como el de una estantería.',
  pregunta: '¿Es una tabla?',
  escena: { img: 'tabla.webp', texto: 'La clase quiere saber qué fruta gusta más. En la pizarra, el maestro dibuja una fila para el plátano, otra para la fresa y otra para la naranja. Cada niño pone una cruz en la fila de su fruta. Ahora todos ven los datos en la tabla.' },
  contextos: [
    'En casa tenemos una tabla con las tareas de cada uno.',
    'Completa la tabla con el tiempo que hace cada día de la semana.',
    'En el polideportivo hay una tabla con los horarios de natación.'
  ],
  gesto: 'Dibuja en el aire una cuadrícula: rayas de arriba abajo y luego de lado a lado.',
  sentido: [
    { t: 'En la tabla del tiempo, cada día pintamos un sol o una nube.', ok: true, por: 'La tabla ordena los datos de cada día.' },
    { t: 'Hice una tabla: escribí un cuento seguido, sin filas ni columnas.', ok: false, por: 'Un texto seguido no es una tabla: le faltan las filas y las columnas.' },
    { t: 'Me sé la tabla del 2: dos por uno, dos; dos por dos, cuatro…', ok: true, por: 'La tabla de multiplicar pone en orden los resultados.' },
    { t: 'Pinté un paisaje con árboles y lo llamé tabla.', ok: false, por: 'Un dibujo libre no es una tabla: en la tabla, los datos van en filas y columnas.' }
  ],
  ejemplos: [
    { t: 'El horario de clase, con los días y las horas', ok: true },
    { t: 'La tabla del 3', ok: true },
    { t: 'Un cuadro con los cumpleaños de cada mes', ok: true },
    { t: 'Un cuento', ok: false },
    { t: 'Una lista de la compra', ok: false },
    { t: 'El dibujo de un árbol', ok: false }
  ],
  acaba: ['En una tabla podemos apuntar…', 'Hacemos una tabla en vez de escribirlo todo seguido porque…'],
  habla: '¿Qué tabla podríais hacer en la clase? Pensad qué pondríais en las filas y qué en las columnas.',
  rel: { parecida: ['cuadro'], contraria: [], familia: ['tablero'], mas: ['fila', 'columna', 'gráfico', 'dato'] }
});

PALABRA({
  id: 'par', palabra: 'par', silabas: ['par'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 21, bloque: 'como-son',
  def: 'Un número es par cuando sus cosas se pueden poner de dos en dos sin que sobre ninguna.',
  otro: 'Un par son también dos cosas iguales que van juntas, como un par de calcetines.',
  pregunta: '¿Es un número par?',
  escena: { img: 'par.webp', texto: 'En Educación Física hay ocho niños. El maestro dice: «¡Por parejas!». Se dan la mano de dos en dos y no sobra nadie. Ocho es un número par.' },
  contextos: [
    'Si tengo seis caramelos, los reparto con mi hermano y no sobra ninguno: seis es par.',
    'En mi calle, las casas con número par están en la acera de enfrente.',
    'Cuatro, seis y diez son números pares.'
  ],
  gesto: 'Levanta los mismos dedos en las dos manos y junta las manos, dedo con dedo.',
  sentido: [
    { t: 'El 4 es par: cuatro niños se ponen en dos parejas.', ok: true, por: 'De dos en dos, no sobra nadie.' },
    { t: 'El 5 es par: cinco caramelos se reparten entre dos sin que sobre ninguno.', ok: false, por: 'Con cinco, siempre sobra uno: cinco es impar.' },
    { t: 'Tengo diez dedos: es un número par.', ok: true, por: 'Diez se puede poner de dos en dos.' },
    { t: 'El 3 es par porque es pequeño.', ok: false, por: 'Ser par no depende de ser grande o pequeño: con tres, sobra uno.' }
  ],
  ejemplos: [
    { t: 'El 2', ok: true },
    { t: 'El 6', ok: true },
    { t: 'El 10', ok: true },
    { t: 'El 3', ok: false },
    { t: 'El 7', ok: false },
    { t: 'El 9', ok: false }
  ],
  acaba: ['Sé que el 8 es par porque…', 'Si en clase somos un número par, para jugar por parejas…'],
  habla: 'Contad cuántos sois en vuestra mesa. ¿Es un número par? Comprobadlo haciendo parejas.',
  rel: { parecida: [], contraria: [], familia: ['pareja', 'emparejar'], mas: ['impar', 'doble', 'número'] },
  fam: {
    si: [
      { p: 'pareja', t: 'Para bailar, cada uno busca su ___.' },
      { p: 'emparejar', t: 'Después de tender la ropa, hay que ___ cada calcetín con el suyo.' }
    ],
    no: [
      { p: 'parque', por: 'Un parque es un sitio para jugar; no tiene que ver con ir de dos en dos.' }
    ]
  }
});

PALABRA({
  id: 'impar', palabra: 'impar', silabas: ['im', 'par'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 21, bloque: 'como-son',
  def: 'Un número es impar cuando, al poner sus cosas de dos en dos, sobra una.',
  otro: null,
  pregunta: '¿Es un número impar?',
  escena: { img: 'impar.webp', texto: 'Al día siguiente, en Educación Física, hay siete niños. El maestro dice otra vez: «¡Por parejas!». Se dan la mano de dos en dos, pero Mario se queda solo. Siete es un número impar.' },
  contextos: [
    'Si reparto siete cromos con mi amiga, sobra uno: siete es impar.',
    'En mi calle, las casas con número impar están en mi acera.',
    'Uno, tres y cinco son números impares.'
  ],
  gesto: 'Levanta tres dedos y aparta uno de los otros dos, moviéndolo solo.',
  sentido: [
    { t: 'El 7 es impar: al hacer parejas, siempre queda uno solo.', ok: true, por: 'De dos en dos, sobra uno.' },
    { t: 'El 6 es impar: al repartirlo entre dos, sobra uno.', ok: false, por: 'Seis se reparte en tres y tres; no sobra nada: es par.' },
    { t: 'Somos nueve, un número impar: por parejas, uno se queda sin compañero.', ok: true, por: 'Nueve, de dos en dos, deja uno solo.' },
    { t: 'El 10 es impar porque es un número muy grande.', ok: false, por: 'Ser grande no importa: diez se reparte en cinco y cinco, es par.' }
  ],
  ejemplos: [
    { t: 'El 3', ok: true },
    { t: 'El 7', ok: true },
    { t: 'El 9', ok: true },
    { t: 'El 2', ok: false },
    { t: 'El 6', ok: false },
    { t: 'El 10', ok: false }
  ],
  acaba: ['Sé que el 5 es impar porque…', 'Si somos un número impar y el juego es por parejas, podemos…'],
  habla: '¿Qué podemos hacer si somos un número impar y el juego es por parejas? Buscad una solución justa.',
  rel: { parecida: [], contraria: [], familia: ['par'], mas: ['desparejado', 'sobrar'] }
});

PALABRA({
  id: 'derecho', palabra: 'derecho', silabas: ['de', 're', 'cho'],
  tipo: 'nombre', nivel: 2, curso: 2, semana: 21, bloque: 'convivir',
  def: 'Un derecho es algo que todos los niños y niñas deben tener, como aprender, jugar o estar sanos.',
  otro: 'Derecho es también lo que va recto, sin torcerse: «Siéntate derecho».',
  pregunta: '¿Es un derecho de los niños?',
  escena: { img: 'derecho.webp', texto: 'En la asamblea, la maestra enseña un cartel con niños de todo el mundo. Dice que todos deben poder ir al cole, jugar y comer cada día. Noa levanta la mano: «¡Y que nos cuiden si estamos malos!». Ir al cole, jugar y que nos cuiden son derechos de todos los niños.' },
  contextos: [
    'Todos los niños tienen derecho a jugar.',
    'En el hospital, los niños tienen derecho a seguir aprendiendo.',
    'Tener un nombre es un derecho desde que naces.'
  ],
  gesto: 'Con la palma hacia arriba, recorre despacio con la mano a toda la clase, de un lado a otro.',
  sentido: [
    { t: 'Ir al colegio es un derecho de todos los niños.', ok: true, por: 'Todos los niños deben poder aprender.' },
    { t: 'Tener la consola más nueva es un derecho.', ok: false, por: 'Es algo que se desea, pero no algo que todos los niños necesiten.' },
    { t: 'Un niño enfermo tiene derecho a que lo cuiden.', ok: true, por: 'Estar sano y cuidado es un derecho.' },
    { t: 'Comer chuches todos los días es un derecho de los niños.', ok: false, por: 'Comer bien sí lo es; las chuches son un capricho.' }
  ],
  ejemplos: [
    { t: 'Ir al colegio', ok: true },
    { t: 'Jugar y descansar', ok: true },
    { t: 'Que te cuiden si estás enfermo', ok: true },
    { t: 'Tener un móvil', ok: false },
    { t: 'Comer chuches cada día', ok: false },
    { t: 'Irte a dormir a la hora que quieras', ok: false }
  ],
  acaba: ['Un derecho que tenemos todos los niños es…', 'Jugar es un derecho de los niños porque…'],
  habla: '¿Qué diferencia hay entre un derecho y un capricho? Decid un ejemplo de cada uno a vuestro compañero.',
  rel: { parecida: [], contraria: [], familia: [], mas: ['deber', 'responsable', 'respetar', 'justo'] }
});
```

## La pieza de la semana: una palabra, dos significados

**Tipo nuevo** (`significados`, punto 114). Sale cuando `operación`, `tabla` y `derecho` ya están
presentadas (regla P2): las tres tienen un segundo significado (`otro`). Cada ejemplo se dibuja con la
palabra en grande y, debajo, sus dos significados uno al lado del otro. En `a` va la palabra y en `b`
los dos significados separados por « · ».

```js
PIEZA({
  id: 'significados', curso: 2, semana: 21, tipo: 'significados', forma: 'Una palabra, dos significados',
  idea: 'Hay palabras que quieren decir dos cosas distintas: una tabla de madera y una tabla de datos.',
  ancla: ['operacion', 'tabla', 'derecho'],
  ejemplos: [
    { a: 'banco', b: 'para sentarse · para guardar el dinero', t: 'Me senté en el banco de la plaza, enfrente del banco donde guardamos el dinero.' },
    { a: 'hoja', b: 'del árbol · de papel', t: 'En otoño se cae la hoja del árbol; en clase escribo en una hoja de papel.' },
    { a: 'operación', b: 'una cuenta · lo que hace el médico', t: 'Hago una operación de sumar; al abuelo le hicieron una operación en la rodilla.' },
    { a: 'tabla', b: 'de datos · de madera', t: 'Apuntamos el tiempo en una tabla; el carpintero corta una tabla de madera.' },
    { a: 'sierra', b: 'la herramienta · las montañas', t: 'Con la sierra se corta la madera; en la sierra de Granada hay nieve.' },
    { a: 'ratón', b: 'el animal · el del ordenador', t: 'El ratón se comió el queso; con el ratón del ordenador abro el juego.' }
  ],
  prueba: [
    { t: '«Derecho» es lo que todos los niños deben tener y también lo que va recto.', ok: true, por: 'Es la misma palabra con dos significados.' },
    { t: '«Grande» y «enorme» son una palabra con dos significados.', ok: false, por: 'Son dos palabras distintas que quieren decir casi lo mismo: son parecidas.' },
    { t: '«Cola» es la del perro y también la fila para entrar al cine.', ok: true, por: 'La misma palabra quiere decir dos cosas distintas.' },
    { t: '«Lápiz» quiere decir dos cosas distintas.', ok: false, por: 'Un lápiz es siempre lo mismo: el que usamos para escribir y dibujar.' }
  ],
  habla: 'Buscad con vuestro compañero otra palabra con dos significados y decid una frase que use los dos.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** multiplicar, operación, tabla, par, impar, derecho.
- `multiplicar` es la palabra de los enunciados de 2.º («multiplica», «¿cuántas hay en total?»). La
  idea que se enseña es **sumar el mismo número varias veces**; por eso «4 + 1» es el no-ejemplo
  importante (es sumar, pero no lo mismo varias veces) y «repartir» (1.º) el otro. Su contraria,
  «dividir», va en `rel.mas`: aún no se ha visto. Sin `fam` (regla F10: «multiplicación» es la única).
- `operación` es un nombre (`pregunta`: «¿Es una operación?»). La escena pone la suma con puntos, no con
  cifras, para que la imagen no lleve números. «El número 8» y «Un signo + solo» son los no-ejemplos
  cercanos: un número suelto o un signo suelto no son una operación. **Segundo significado (`otro`)**:
  la operación del médico. Sin `fam` («operar» suena al hospital: despista).
- `tabla`: el primer significado es la **tabla de datos** de los enunciados («Completa la tabla»); la
  tabla de multiplicar cuenta como tabla, y así lo dicen un sentido y un ejemplo. «Una lista de la
  compra» es el no-ejemplo para comentar: tiene datos, pero no filas **y** columnas. **Segundo
  significado (`otro`)**: la tabla de madera, que ya salía en fichas de 2.º (`rígido`, `estrecho`).
  Sin `fam` (regla F10).
- `par` e `impar` **comparten historia** (Educación Física con el mismo maestro: ocho niños y siete
  niños): se presentan en días distintos y en ese orden (marca `sep` común `par-impar`). Las dos
  imágenes, con el mismo gimnasio y el mismo maestro. Comparten los seis ejemplos, al revés. Llevan
  `pregunta` («¿Es un número par?» / «¿Es un número impar?»). La definición dice «de dos en dos»,
  que ya conocen por `emparejar` (semana 12).
- `par` e `impar` **no se preguntan la una a la otra** en `relaciona` (misma familia, como
  `visible`-`invisible` y `vertebrado`-`invertebrado`, punto 127): `par` y `impar` se quedan sin
  pregunta de `relaciona` (les quedan `acaba`, `habla` y, a `par`, `familia`). `impar` recuerda la
  pieza `in-, im-` de la semana 8.
- `par`: **segundo significado (`otro`)**, un par de calcetines. `fam`: «pareja» y «emparejar» (semana
  12, que ya tiene «pareja» en su familia); la intrusa, «parque».
- `derecho` (bloque `convivir`): el primer significado es **los derechos de los niños**; el segundo
  (`otro`), lo que va recto. Los no-ejemplos son caprichos (un móvil, chuches cada día) para separar
  lo que todos los niños necesitan de lo que nos gustaría tener; el `habla` lo pregunta. Sin pregunta
  de `relaciona` («deber» aún no lo conocen) y sin `fam` («derecha» no comparte significado).
- **Punto 119:** «derecho» era la pregunta `parecida` de `recto` y una `contraria` de `torcido` (1.º,
  semana 19). Ahora `derecho` es palabra de 2.º con otro significado principal, así que pasa a
  `rel.mas` en las dos (mismo caso que los puntos 46 y 52). `recto` se queda sin parecida y `torcido`
  pregunta solo «lo contrario de recto». Solo `docs/`: la semana 19 de 1.º aún no está en la app.
- **`familia`:** solo la lleva par. **Cuenta de 2.º: 59 de 126.**
- **Gestos cercanos a vigilar:** `operación` (signos en el aire), `cifra` (semana 19) y `numerar`
  (semana 11), que escriben números en el aire; `par` (dedos juntos de dos manos) y `parecido` (1.º,
  dos índices juntos); `impar` (tres dedos, uno apartado) y `resumir` (semana 18, dos dedos
  levantados). No ponerlos juntos en «¿Qué palabra es?».
- **La pieza (tipo nuevo `significados`):** la pantalla es la de siempre; en el paso 2, la palabra en
  grande y sus dos significados debajo, separados; la clase **hace con las manos un 1 y un 2** al leer
  cada significado. «Sierra» lleva la sierra de Granada (Sierra Nevada); el docente puede decir una
  sierra cercana. En `prueba`, los «no» son dos palabras parecidas («grande» y «enorme»: `enorme` es de
  1.º) y una palabra con un solo significado, para separar esta pieza de las de parecidas.
- **Imágenes:** sin números ni letras; en `operación`, puntos y signos dibujados; en `tabla`, dibujos de
  frutas y cruces.
