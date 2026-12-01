# 2.º · Semana 7 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s07-<id>.js` y la pieza
a `src/js/piezas/2s07-des.js`.

**Pendiente de la revisión de Iván.**

## Las seis palabras

```js
PALABRA({
  id: 'deshacer', palabra: 'deshacer', silabas: ['des', 'ha', 'cer'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 7, bloque: 'pensar',
  def: 'Deshacer es quitar lo que estaba hecho, para que todo vuelva a estar como antes.',
  otro: null,
  escena: { img: 'deshacer.webp', texto: 'Hugo se ha hecho un nudo muy apretado en los cordones. No puede quitarse las zapatillas. Tira despacio de una punta y luego de la otra, hasta que el nudo se suelta. Hugo ha deshecho el nudo.' },
  contextos: [
    'Al volver del viaje, deshacemos las maletas y guardamos la ropa.',
    'Después de la fila, la maestra dice: «Ya podéis deshacerla».',
    'Las olas deshicieron el castillo de arena que hicimos en la playa.'
  ],
  gesto: 'Haz como que quitas uno a uno los bloques de una torre, de arriba abajo, hasta dejar la mesa vacía.',
  sentido: [
    { t: 'Me equivoqué al tejer la bufanda y deshice esa vuelta para tejerla bien.', ok: true, por: 'Quitó lo que había tejido para volver a empezar.' },
    { t: 'Deshice la cama: la estiré y puse la almohada en su sitio.', ok: false, por: 'Estirar la cama y colocar la almohada es hacerla, no deshacerla.' },
    { t: 'Mi hermana deshizo la trenza y se le quedó el pelo suelto.', ok: true, por: 'Quitó la trenza y el pelo volvió a estar como antes.' },
    { t: 'Deshice el puzle poniendo la última pieza.', ok: false, por: 'Al poner la última pieza, el puzle se termina de hacer.' }
  ],
  ejemplos: [
    { t: 'Quitar una a una las piezas de una torre de bloques', ok: true },
    { t: 'Soltar el lazo de un regalo', ok: true },
    { t: 'Sacar la ropa de la maleta al llegar a casa', ok: true },
    { t: 'Montar una torre de bloques', ok: false },
    { t: 'Hacer un lazo en el paquete', ok: false },
    { t: 'Meter la ropa en la maleta antes del viaje', ok: false }
  ],
  acaba: ['Tuve que deshacer la figura de plastilina porque…', 'Cuando llegamos de vacaciones, lo primero que deshacemos es…'],
  habla: '¿Qué has tenido que deshacer alguna vez? Cuéntale a tu compañero qué era y por qué lo deshiciste.',
  rel: { parecida: ['desmontar'], contraria: [], familia: ['hacer', 'deshecha', 'rehacer'], mas: ['soltar', 'desatar'] },
  fam: {
    si: [
      { p: 'hacer', t: 'Esta tarde vamos a ___ una torre muy alta con los bloques.' },
      { p: 'deshecha', t: 'Mi cama sigue ___ porque me he levantado tarde.' }
    ],
    no: [
      { p: 'desierto', por: 'Un desierto es un sitio con mucha arena y sin agua; no tiene que ver con quitar lo hecho.' },
      { p: 'deseo', por: 'Un deseo es algo que quieres que pase; no tiene que ver con quitar lo hecho.' }
    ]
  }
});

PALABRA({
  id: 'rehacer', palabra: 'rehacer', silabas: ['re', 'ha', 'cer'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 7, bloque: 'pensar',
  def: 'Rehacer es volver a hacer algo que no salió bien o que se ha estropeado.',
  otro: null,
  escena: { img: 'rehacer.webp', texto: 'Alma construye una cabaña de palos en el parque. Llega una ráfaga de viento y la tira al suelo. Alma no se enfada: recoge los palos y empieza otra vez, ahora más fuerte. Alma rehace su cabaña.' },
  contextos: [
    'La maestra me pidió rehacer la letra «g», que me había salido torcida.',
    'Los pájaros rehacen el nido que se cayó con la tormenta.',
    'Después de las obras, rehicieron la acera de mi calle.'
  ],
  gesto: 'Dibuja un círculo en el aire con el dedo y, sin parar, dibújalo otra vez encima.',
  sentido: [
    { t: 'El bizcocho se quemó y lo rehicimos con más cuidado.', ok: true, por: 'Lo volvieron a hacer porque no salió bien.' },
    { t: 'Rehice el dibujo por primera vez.', ok: false, por: 'Rehacer es hacerlo otra vez; la primera vez solo se hace.' },
    { t: 'Se me borró la cuenta con la goma y la rehíce enterita.', ok: true, por: 'Volvió a hacer la cuenta que se había borrado.' },
    { t: 'Mi puzle salió perfecto y por eso lo rehíce.', ok: false, por: 'Si salió perfecto, no hace falta volver a hacerlo.' }
  ],
  ejemplos: [
    { t: 'Volver a montar la torre que se ha caído', ok: true },
    { t: 'Hacer otra vez la cama porque quedó arrugada', ok: true },
    { t: 'Escribir de nuevo una frase con la letra más clara', ok: true },
    { t: 'Hacer un dibujo nuevo por primera vez', ok: false },
    { t: 'Tirar la torre de bloques', ok: false },
    { t: 'Mirar la ficha para ver si está bien', ok: false }
  ],
  acaba: ['Tuve que rehacer la ficha porque…', 'Si se cae mi castillo de arena, para rehacerlo…'],
  habla: '¿Alguna vez has tenido que rehacer algo? Cuéntale a tu compañero qué te pasó y cómo te quedó la segunda vez.',
  rel: { parecida: ['volver a hacer'], contraria: [], familia: ['hacer', 'deshacer'], mas: ['repetir', 'reconstruir', 'arreglar'] },
  fam: {
    si: [
      { p: 'hacer', t: 'Mañana vamos a ___ galletas con la abuela.' },
      { p: 'deshacer', t: 'Al volver del viaje, hay que ___ las maletas.', pieza: 'des' }
    ],
    no: [
      { p: 'regalo', por: 'Un regalo es algo que te dan; no tiene que ver con volver a hacer.' },
      { p: 'remo', por: 'Un remo es el palo para mover una barca; no tiene que ver con volver a hacer.' }
    ]
  }
});

PALABRA({
  id: 'corregir', palabra: 'corregir', silabas: ['co', 'rre', 'gir'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 7, bloque: 'pensar',
  def: 'Corregir es cambiar lo que está mal para que quede bien.',
  otro: 'La maestra también corrige cuando mira los trabajos y marca lo que está bien y lo que está mal.',
  escena: { img: 'corregir.webp', texto: 'Darío hace una suma en la pizarra y escribe que cuatro y tres son ocho. Cuenta con los dedos, despacio, y se da cuenta del fallo. Borra el ocho y escribe un siete. Darío ha corregido la suma.' },
  contextos: [
    'El entrenador me corrige la postura para que chute mejor.',
    'Si digo «andé», mi abuelo me corrige: «se dice anduve».',
    'El dentista me pone un aparato para corregir los dientes torcidos.'
  ],
  gesto: 'Haz como que borras con el pulgar algo pequeño en la mesa y luego escribe encima con el dedo.',
  sentido: [
    { t: 'Vi que me faltaba una tilde y la corregí.', ok: true, por: 'Puso lo que faltaba para que quedara bien.' },
    { t: 'Corregí el problema: cambié la respuesta buena por una mala.', ok: false, por: 'Corregir es dejarlo bien, no estropearlo.' },
    { t: 'Me abroché mal el abrigo, con un botón de más, y lo corregí.', ok: true, por: 'Cambió los botones de sitio para que quedara bien.' },
    { t: 'Corregí la frase sin cambiar nada de lo que estaba mal.', ok: false, por: 'Si no cambias lo que está mal, no lo corriges.' }
  ],
  ejemplos: [
    { t: 'Borrar un número mal puesto y escribir el bueno', ok: true },
    { t: 'Poner la mayúscula que faltaba al principio de una frase', ok: true },
    { t: 'Enderezar un cuadro que está torcido', ok: true },
    { t: 'Leer la ficha para ver si tiene fallos', ok: false },
    { t: 'Dejar el fallo como estaba', ok: false },
    { t: 'Arrugar la hoja y tirarla a la papelera', ok: false }
  ],
  acaba: ['Vi que había escrito mal mi nombre, así que…', 'Cuando un compañero se equivoca, le puedo corregir diciendo…'],
  habla: 'Di a tu compañero una frase con un fallo a propósito, como «los perro ladra». Tu compañero la corrige. Después, al revés.',
  rel: { parecida: ['arreglar un fallo'], contraria: [], familia: ['corrector', 'correcto', 'corrección'], mas: ['rectificar', 'revisar', 'incorrecto'] },
  fam: {
    si: [
      { p: 'corrector', t: 'Escribo con boli y, si me equivoco, uso el ___.', pieza: 'or' },
      { p: 'correcto', t: 'Has contestado bien: el resultado es ___.' }
    ],
    no: [
      { p: 'correr', por: 'Correr es ir muy deprisa; no tiene que ver con dejar algo bien.' },
      { p: 'correa', por: 'Una correa es la cinta para pasear al perro; no tiene que ver con dejar algo bien.' }
    ]
  }
});

PALABRA({
  id: 'posible', palabra: 'posible', silabas: ['po', 'si', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 7, bloque: 'como-son',
  def: 'Algo es posible cuando puede pasar o se puede hacer.',
  otro: null,
  pregunta: '¿Es posible?',
  escena: { img: 'posible.webp', texto: 'Lola ve un charco pequeño en la acera. «¿Podré saltarlo?», piensa. Coge carrerilla y lo salta sin mojarse. Saltar ese charco es posible.' },
  contextos: [
    'Si practico las tablas, es posible que me salgan todas bien.',
    'Con estas nubes, es posible que llueva esta tarde.',
    'Es posible ir andando al parque: está a dos calles.'
  ],
  gesto: 'Junta las manos y ábrelas despacio hacia arriba, como una puerta que se abre: «sí, se puede».',
  sentido: [
    { t: 'Es posible llenar el cubo con la manguera.', ok: true, por: 'Se puede hacer: la manguera echa agua.' },
    { t: 'Es posible meter un elefante en mi mochila.', ok: false, por: 'No cabe de ninguna manera: no se puede hacer.' },
    { t: 'Si salimos ya, es posible llegar a tiempo al cine.', ok: true, por: 'Puede pasar, porque aún hay tiempo.' },
    { t: 'Es posible tocar la luna estirando mucho el brazo.', ok: false, por: 'La luna está lejísimos: no se puede tocar.' }
  ],
  ejemplos: [
    { t: 'Saltar un charco pequeño', ok: true },
    { t: 'Leer un cuento en una tarde', ok: true },
    { t: 'Que llueva en otoño', ok: true },
    { t: 'Saltar por encima de una casa', ok: false },
    { t: 'Que un perro hable como nosotros', ok: false },
    { t: 'Respirar debajo del agua sin ningún aparato', ok: false }
  ],
  acaba: ['Si practico mucho, es posible que…', 'Es posible que este fin de semana…'],
  habla: 'Dile a tu compañero algo que hoy no sabes hacer, pero que es posible que aprendas este curso.',
  rel: { parecida: ['que se puede'], contraria: [], familia: ['imposible', 'posibilidad'], mas: ['probable', 'quizá'] },
  fam: {
    si: [
      { p: 'imposible', t: 'Tocar el sol con la mano es ___.', pieza: 'in' },
      { p: 'posibilidad', t: 'Hay una ___ de que mañana nieve en la sierra.' }
    ],
    no: [
      { p: 'postre', por: 'El postre es lo que comemos al final; no tiene que ver con lo que se puede hacer.' },
      { p: 'poste', por: 'Un poste es un palo largo clavado en el suelo; no tiene que ver con lo que se puede hacer.' }
    ]
  }
});

PALABRA({
  id: 'imposible', palabra: 'imposible', silabas: ['im', 'po', 'si', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 7, bloque: 'como-son',
  def: 'Algo es imposible cuando no puede pasar ni se puede hacer de ninguna manera.',
  otro: null,
  pregunta: '¿Es imposible?',
  escena: { img: 'imposible.webp', texto: 'Lola llega a la orilla del río. Es tan ancho que el otro lado se ve pequeñito. «Este no lo salta nadie», dice riendo. Saltar el río es imposible.' },
  contextos: [
    'Con tanto ruido es imposible oír al maestro.',
    'Es imposible que un gato ponga huevos.',
    'Había tanto tráfico que fue imposible llegar a las ocho.'
  ],
  gesto: 'Mueve el dedo índice de lado a lado, despacio y con cara seria: «no, no y no».',
  sentido: [
    { t: 'Es imposible meter un balón de baloncesto en un vaso.', ok: true, por: 'El balón es mucho más grande que el vaso.' },
    { t: 'Es imposible abrir la puerta: no está cerrada con llave.', ok: false, por: 'Si no está cerrada con llave, se puede abrir.' },
    { t: 'Es imposible nadar en una piscina vacía.', ok: true, por: 'Sin agua no se puede nadar.' },
    { t: 'Me resultó imposible hacer la suma de dos más dos.', ok: false, por: 'Dos más dos es muy fácil: se puede hacer.' }
  ],
  ejemplos: [
    { t: 'Saltar por encima de una casa', ok: true },
    { t: 'Que un perro hable como nosotros', ok: true },
    { t: 'Respirar debajo del agua sin ningún aparato', ok: true },
    { t: 'Saltar un charco pequeño', ok: false },
    { t: 'Leer un cuento en una tarde', ok: false },
    { t: 'Que llueva en otoño', ok: false }
  ],
  acaba: ['Para un pez es imposible… porque…', 'Ayer intenté… pero fue imposible porque…'],
  habla: 'Inventa con tu compañero tres cosas imposibles, cuanto más divertidas, mejor. Después decid por qué no pueden pasar.',
  rel: { parecida: ['que no se puede'], contraria: [], familia: ['posible', 'posibilidad'], mas: ['improbable', 'inalcanzable'] },
  fam: {
    si: [
      { p: 'posible', t: 'Si nos damos prisa, es ___ llegar a tiempo.' },
      { p: 'posibilidad', t: 'No hay ninguna ___ de que salga el sol a medianoche.' }
    ],
    no: [
      { p: 'importante', por: 'Algo importante es algo que cuenta mucho; no tiene que ver con lo que no se puede hacer.' },
      { p: 'imán', por: 'Un imán atrae los clips y los trozos de hierro; no tiene que ver con lo que no se puede hacer.' }
    ]
  }
});

PALABRA({
  id: 'responsable', palabra: 'responsable', silabas: ['res', 'pon', 'sa', 'ble'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 7, bloque: 'convivir',
  def: 'Una persona es responsable cuando hace lo que le toca y cuida lo que le han encargado.',
  otro: 'También es responsable quien ha hecho algo: «¿Quién es el responsable de este desorden?».',
  escena: { img: 'responsable.webp', texto: 'Esta semana, Marco cuida los peces de la clase. Cada mañana, sin que nadie se lo recuerde, les echa la comida. El viernes mira que el agua esté limpia. Marco es muy responsable.' },
  contextos: [
    'Mi hermana es responsable: prepara la mochila la noche antes.',
    'Como delegado, Pablo es el responsable de apagar las luces al salir.',
    'Los dueños responsables recogen lo que hace su perro en la calle.'
  ],
  gesto: 'Levanta la mano bien alta, como quien dice: «¡De esto me encargo yo!».',
  sentido: [
    { t: 'Cuando me toca regar las plantas, me acuerdo yo solo: soy responsable.', ok: true, por: 'Hace lo que le toca sin que se lo digan.' },
    { t: 'Soy muy responsable: siempre me olvido de dar de comer al gato.', ok: false, por: 'Si siempre se olvida, no cuida lo que le han encargado.' },
    { t: 'Mi amiga me prestó su libro y yo, responsable, se lo devolví sin una mancha.', ok: true, por: 'Cuidó lo que le habían dejado.' },
    { t: 'Fui muy responsable con el material: dejé las tijeras tiradas por el suelo.', ok: false, por: 'Quien deja el material tirado no lo cuida.' }
  ],
  ejemplos: [
    { t: 'Hacer los deberes sin que te lo tengan que repetir', ok: true },
    { t: 'Cuidar la planta de la clase la semana que te toca', ok: true },
    { t: 'Devolver a tiempo el libro de la biblioteca', ok: true },
    { t: 'Dejar tu tarea para que la haga otro', ok: false },
    { t: 'Perder el libro de la biblioteca y no decir nada', ok: false },
    { t: 'Prometer sacar al perro y quedarte jugando', ok: false }
  ],
  acaba: ['En casa soy responsable de…', 'Una persona responsable, cuando le encargan algo, …'],
  habla: '¿De qué eres responsable tú en casa o en clase? Cuéntaselo a tu compañero y dile cómo lo haces.',
  rel: { parecida: ['que cumple'], contraria: ['descuidado'], familia: ['responsabilidad', 'irresponsable'], mas: ['formal', 'cumplidor'] },
  fam: {
    si: [
      { p: 'responsabilidad', t: 'Cuidar del hámster es una gran ___.' },
      { p: 'irresponsable', t: 'Dejar la puerta abierta con el perro suelto fue muy ___.' }
    ],
    no: [
      { p: 'respirar', por: 'Respirar es meter y sacar aire; no tiene que ver con hacer lo que te toca.' },
      { p: 'resbalar', por: 'Resbalar es irse los pies por el suelo; no tiene que ver con hacer lo que te toca.' }
    ]
  }
});
```

## La pieza de la semana: `des-`

Sale cuando `deshacer` ya está presentada (regla P2). Los ejemplos de la lista aprobada (deshacer,
desordenar, desunir) más tres que también se desmontan en «pieza + palabra que ya sé»: desatar,
descolocar (`colocar`, 1.º, semana 23) y desagradable (`agradable`, 1.º, semana 16).

```js
PIEZA({
  id: 'des', curso: 2, semana: 7, tipo: 'prefijo', forma: 'des-',
  idea: 'Con des- delante, decimos lo contrario: deshacer es lo contrario de hacer.',
  ancla: ['deshacer'],
  ejemplos: [
    { a: 'hacer', b: 'deshacer', t: 'Hago un nudo y luego lo deshago.' },
    { a: 'ordenar', b: 'desordenar', t: 'Ordené los juguetes, pero mi hermano los desordenó.' },
    { a: 'unir', b: 'desunir', t: 'Unimos los vagones del tren y, al acabar, los desunimos.' },
    { a: 'atar', b: 'desatar', t: 'Até el globo a la silla y ahora lo desato para llevármelo.' },
    { a: 'colocar', b: 'descolocar', t: 'El viento descolocó las sillas que habíamos colocado.' },
    { a: 'agradable', b: 'desagradable', t: 'El olor de las flores es agradable; el de la basura, desagradable.' }
  ],
  prueba: [
    { t: '«Destapar» el bote es lo contrario de taparlo.', ok: true, por: 'Des- y tapar: quitar la tapa.' },
    { t: '«Desierto» lleva la pieza des-.', ok: false, por: 'Empieza igual, pero no es «des + ierto»: «ierto» no existe.' },
    { t: '«Desenchufar» la tele es lo contrario de enchufarla.', ok: true, por: 'Des- y enchufar: quitar el enchufe.' },
    { t: '«Despertar» es lo contrario de «pertar».', ok: false, por: 'Empieza por des-, pero «pertar» no existe: despertar es dejar de dormir.' }
  ],
  habla: 'Di a tu compañero algo que hayas tenido que desatar, desordenar o deshacer, y por qué.'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** deshacer, rehacer, corregir, posible, imposible, responsable.
- `deshacer` y `rehacer` comparten raíz (`hacer`) y son casi contrarias, pero por la norma del
  apartado 7 de `docs/pedagogia.md` no se preguntan la una a la otra en `relaciona`: están en
  `rel.familia`. Conviene presentarlas en días distintos y en ese orden (marca `sep` común
  `deshacer-rehacer`). Sus no-ejemplos se cruzan a propósito: «Tirar la torre de bloques» es deshacer,
  no rehacer.
- `rehacer` comparte con `repetir` (1.º, semana 7) la pregunta de `relaciona` «volver a hacer»:
  significan casi lo mismo y la app dirá «También vale» (regla L7). La diferencia: se rehace lo que
  salió mal o se estropeó. «repetir» está en `rel.mas` porque es palabra del paquete.
- `rehacer` adelanta la pieza `re-` de la semana 6: es «re + hacer». En la tarea `familia` de
  `rehacer`, «deshacer» espera a la pieza `des-` (regla F2).
- `corregir` no es `revisar` (semana 6): se revisa para **buscar** fallos; se corrige para
  **arreglarlos**. El no-ejemplo «Leer la ficha para ver si tiene fallos» los separa. Tampoco es
  `cambiar` (1.º, semana 7): se cambia cualquier cosa; se corrige lo que está mal. Tiene `otro`: la
  maestra corrige los cuadernos.
- `corregir` se conjuga con «i» y con «j»: «corrijo», «corrige». La escena acaba en «ha corregido».
  «corrector» lleva la pieza `or` (semana 3), como «revisor». «corrección» está en `rel.familia` pero
  no en `fam`: no es «corregir + ción».
- `posible` e `imposible` son contrarias y **comparten historia y niña** (Lola y los saltos): se
  presentan en días distintos y en ese orden (marca `sep` común `posible-imposible`). Las dos
  imágenes deben mostrar a la misma niña. Comparten los seis ejemplos, al revés.
- **Preguntas de `ejemplo`** (campo `pregunta`): «¿Es posible?» y «¿Es imposible?». Los ejemplos son
  situaciones, y «¿Es un ejemplo de «posible»?» no se lee bien.
- Como son de la misma familia, `posible` e `imposible` no se preguntan la una a la otra en
  `relaciona` (mismo caso que `agradable`-`desagradable` de 1.º). `imposible` adelanta la pieza
  `in-, im-` de la semana 8: en `familia`, «imposible» espera a esa pieza.
- `posible` tiene un uso muy frecuente que conviene dejar oír: «es posible que llueva» (= quizá).
  Por eso dos contextos lo llevan. «probable» y «quizá» están en `rel.mas`.
- `responsable` es de «Para convivir». Tiene `otro`: el responsable de algo es quien lo ha hecho o
  quien se encarga. Su contraria es «descuidado», que lleva la pieza de esta semana; «irresponsable»
  lleva `ir-`, que no se enseña, por eso no lleva `pieza` en `fam`.
- «responder» no se usa como intrusa de `responsable`: viene de la misma palabra latina y no sería
  justo. Se usan «respirar» y «resbalar».
- **`familia`:** la llevan las seis palabras.
- **Gestos cercanos a vigilar:** `deshacer` (quitar bloques de una torre) y `construir` (1.º,
  semana 24); `corregir` (borrar con el pulgar) y `tachar` (1.º, semana 11). No ponerlos juntos en «¿Qué
  palabra es?». Se evitó a propósito el gesto del nudo (ya lo tienen `resolver`, 2.º, semana 1, y
  `complicado`, 1.º, semana 18).
- **La pieza y sus palabras:** `deshacer` es la palabra ancla y el primer ejemplo. `desordenar`,
  `desunir`, `descolocar` y `desagradable` son de familia de palabras de 1.º (regla P5); si la clase
  no hizo 1.º con Lexi, se ven como texto. En `prueba`, los dos «no» empiezan por des- sin llevar la
  pieza («desierto», «despertar»).
- `agradecido` (semana 5): «desagradecido» pasa de `rel.mas` a `rel.familia` y a `fam.si` con
  `pieza: 'des'`, como decían las notas de la semana 5.
