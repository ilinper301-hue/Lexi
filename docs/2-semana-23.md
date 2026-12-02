# 2.º · Semana 23 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s23-<id>.js` y la pieza
a `src/js/piezas/2s23-enlaces-cuento.js`.

Lista aprobada por Iván el 02-12-2026 (`docs/lista-2-semanas-11-30.md`). Esta semana trae tres
palabras de tipo `enlace` (al principio, por fin, aunque), como la semana 5: valen sus notas.

## Las seis palabras

```js
PALABRA({
  id: 'al-principio', palabra: 'al principio', silabas: ['al', 'prin', 'ci', 'pio'],
  tipo: 'enlace', nivel: 2, curso: 2, semana: 23, bloque: 'pensar',
  def: 'Decimos «al principio» para contar cómo era algo cuando empezó, antes de cambiar.',
  otro: null,
  pregunta: '¿Está bien dicho con «al principio»?',
  escena: { img: 'al-principio.webp', texto: 'El primer día de natación, Hugo no quería meterse en la piscina. Se agarraba fuerte al borde y lloraba. Hoy, en cambio, salta él solo y bucea. Al principio le daba miedo el agua; ahora le encanta.' },
  contextos: [
    'Al principio el cuento era aburrido, pero luego se puso muy emocionante.',
    'En el huerto, al principio la tomatera era una semilla; ahora ya da tomates.',
    'Al principio mi hermano pequeño solo gateaba; ya corre por toda la casa.'
  ],
  gesto: 'Junta las dos manos y sepáralas despacio, como si abrieras un libro por la primera página.',
  sentido: [
    { t: 'Al principio no sabía montar en bici; después de mucho practicar, ya voy sin ruedines.', ok: true, por: 'Cuenta cómo era al empezar y cómo cambió.' },
    { t: 'Al principio del cuento, colorín colorado, el cuento se acabó.', ok: false, por: '«Colorín colorado» se dice al final del cuento, no al empezar.' },
    { t: 'Al principio el agua del mar estaba fría, pero luego ya no la notábamos.', ok: true, por: 'Cuenta cómo estaba al meterse y cómo cambió después.' },
    { t: 'Al principio llegué a la meta y luego salí de la línea de salida.', ok: false, por: 'Está al revés: al empezar se sale; la meta es lo último.' }
  ],
  ejemplos: [
    { t: 'Al principio la nieve era blanca; luego se ensució.', ok: true },
    { t: 'Al principio éramos tres en el equipo; ahora somos ocho.', ok: true },
    { t: 'Al principio el gatito tenía miedo; ahora duerme en el sofá.', ok: true },
    { t: 'Al principio terminé los deberes; luego los empecé.', ok: false },
    { t: 'Al principio el árbol era enorme; luego plantamos la semilla.', ok: false },
    { t: 'Al principio del partido, el árbitro pitó el final.', ok: false }
  ],
  acaba: ['Al principio, en el cole, yo…', 'Al principio no me gustaba… y ahora…'],
  habla: 'Cuenta a tu compañero algo que al principio te costaba y ahora te sale bien. Empieza con «Al principio…».',
  rel: { parecida: ['al comienzo'], contraria: ['al final'], familia: [], mas: ['primero', 'para empezar', 'ahora'] }
});

PALABRA({
  id: 'por-fin', palabra: 'por fin', silabas: ['por', 'fin'],
  tipo: 'enlace', nivel: 2, curso: 2, semana: 23, bloque: 'pensar',
  def: 'Decimos «por fin» cuando llega algo que hemos esperado mucho tiempo.',
  otro: null,
  pregunta: '¿Diríamos «¡por fin!»?',
  escena: { img: 'por-fin.webp', texto: 'Carla lleva toda la semana esperando la excursión a la granja. Cada noche pregunta a su madre: «¿Cuánto falta?». Esta mañana sube al autobús con su mochila. «¡Por fin!», grita contenta.' },
  contextos: [
    'Después de tres días de lluvia, por fin salió el sol.',
    'Mi abuela volvió de su viaje y por fin pudimos abrazarla.',
    'Tras muchos intentos, por fin metí la pelota en la canasta del patio.'
  ],
  gesto: 'Tamborilea con los dedos en la mesa, como quien espera, y de pronto levanta los dos brazos, contento.',
  sentido: [
    { t: 'Llevaba un mes esperando mi cumpleaños y por fin ha llegado.', ok: true, por: 'Lo esperaba desde hacía mucho.' },
    { t: 'Por fin se rompió mi juguete favorito: ¡qué alegría!', ok: false, por: 'Nadie espera que se rompa su juguete favorito; «por fin» es para lo que deseamos.' },
    { t: 'Después de toda la tarde buscándolo, por fin encontré mi estuche.', ok: true, por: 'Tardó mucho y lo deseaba.' },
    { t: 'Por fin empieza la clase: llevamos esperando un segundo.', ok: false, por: 'Un segundo no es esperar mucho tiempo.' }
  ],
  ejemplos: [
    { t: 'Llegan las vacaciones después de todo el curso', ok: true },
    { t: 'Viene el autobús tras una espera larguísima', ok: true },
    { t: 'Te quitan la escayola del brazo después de un mes', ok: true },
    { t: 'Sale agua del grifo nada más abrirlo', ok: false },
    { t: 'Se pincha la rueda de tu bici', ok: false },
    { t: 'Se acaba el recreo cuando mejor lo estabas pasando', ok: false }
  ],
  acaba: ['Estaba deseando que llegaran las vacaciones y, por fin, …', 'Por fin he aprendido a… después de…'],
  habla: 'Cuenta a tu compañero algo que esperaste mucho tiempo. ¿Qué dijiste cuando por fin llegó?',
  rel: { parecida: ['al fin'], contraria: [], familia: [], mas: ['finalmente', 'por último', 'menos mal'] }
});

PALABRA({
  id: 'aunque', palabra: 'aunque', silabas: ['aun', 'que'],
  tipo: 'enlace', nivel: 2, curso: 2, semana: 23, bloque: 'pensar',
  def: 'Decimos «aunque» cuando algo pasa igual, con algo en contra: «Salgo al patio aunque llueve».',
  otro: null,
  pregunta: '¿Está bien dicho con «aunque»?',
  escena: { img: 'aunque.webp', texto: 'Hoy hay partido en el patio. A Rubén le duele el pie y no puede correr. No quiere perdérselo: se sienta en el banco y anima a su equipo. Rubén va al partido aunque no puede jugar.' },
  contextos: [
    'Aunque hacía frío, fuimos a la playa a ver las olas.',
    'Me comí la verdura aunque no me gusta mucho.',
    'Aunque la ficha era difícil, Lucía la terminó a tiempo.'
  ],
  gesto: 'Empuja una mano hacia delante mientras la otra intenta frenarla, y deja que gane la que empuja.',
  sentido: [
    { t: 'Aunque estaba cansada, mi madre me leyó un cuento.', ok: true, por: 'Estar cansada lo ponía difícil, y lo hizo igual.' },
    { t: 'Aunque tenía mucha hambre, me comí el bocadillo.', ok: false, por: 'Tener hambre no está en contra: es el motivo. Aquí va «como» o «por eso».' },
    { t: 'El perro salió a pasear aunque llovía a cántaros.', ok: true, por: 'La lluvia estaba en contra y salió igual.' },
    { t: 'Aunque estaba dormido, le conté un cuento a mi hermano.', ok: false, por: 'Dormido no se puede contar un cuento: eso no pasa igual.' }
  ],
  ejemplos: [
    { t: 'Aunque llovía, jugamos en el porche.', ok: true },
    { t: 'Fui al cole aunque tenía un poco de tos.', ok: true },
    { t: 'Aunque la cuesta era larga, subí en bici hasta arriba.', ok: true },
    { t: 'Aunque tenía sed, bebí agua.', ok: false },
    { t: 'Aunque hacía frío, me puse el abrigo.', ok: false },
    { t: 'Me reí aunque el chiste era muy gracioso.', ok: false }
  ],
  acaba: ['Aunque estaba lloviendo, nosotros…', 'Ayudé a mi amigo aunque…'],
  habla: 'Cuenta a tu compañero algo que hiciste aunque te costaba mucho. Usa «aunque».',
  rel: { parecida: ['a pesar de que'], contraria: [], familia: [], mas: ['pero', 'sin embargo', 'por eso'] }
});

PALABRA({
  id: 'temprano', palabra: 'temprano', silabas: ['tem', 'pra', 'no'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 23, bloque: 'como-son',
  def: 'Algo pasa temprano cuando pasa pronto: al empezar el día o antes de la hora.',
  otro: null,
  pregunta: '¿Es temprano?',
  escena: { img: 'temprano.webp', texto: 'Lucas se despierta cuando todavía es de noche. Desayuna, se viste y sale con su padre. Llegan al cole y la puerta aún está cerrada. ¡Han llegado muy temprano!' },
  contextos: [
    'Los panaderos se levantan muy temprano para hacer el pan.',
    'En verano vamos temprano a la playa, cuando aún no hace calor.',
    'Hoy me acuesto temprano porque mañana hay excursión.'
  ],
  gesto: 'Estírate con los brazos hacia arriba y bosteza, como al despertarte de madrugada.',
  sentido: [
    { t: 'Me levanté temprano y vi salir el sol.', ok: true, por: 'El sol sale al empezar el día.' },
    { t: 'Llegamos temprano al cumpleaños y ya se habían comido la tarta.', ok: false, por: 'Si ya no queda tarta, llegaron tarde.' },
    { t: 'El tren salía a las diez y llegamos a la estación a las nueve.', ok: true, por: 'Llegaron una hora antes: llegaron temprano.' },
    { t: 'Me acosté temprano: a las doce de la noche, después de la película.', ok: false, por: 'A las doce de la noche es muy tarde para acostarse.' }
  ],
  ejemplos: [
    { t: 'Llegar al cole antes de que abran la puerta', ok: true },
    { t: 'Desayunar cuando aún no ha salido el sol', ok: true },
    { t: 'Estar en la estación una hora antes de que salga el tren', ok: true },
    { t: 'Llegar al cumpleaños cuando ya se han ido todos', ok: false },
    { t: 'Acostarse a medianoche', ok: false },
    { t: 'Entrar en clase cuando ya han empezado', ok: false }
  ],
  acaba: ['Me gusta levantarme temprano porque…', 'Si llego temprano al cole, puedo…'],
  habla: '¿Quién se levanta más temprano en tu casa? ¿Por qué? Cuéntaselo a tu compañero.',
  rel: { parecida: ['pronto'], contraria: ['tarde'], familia: [], mas: ['madrugar', 'a tiempo', 'antes de la hora'] }
});

PALABRA({
  id: 'tarde', palabra: 'tarde', silabas: ['tar', 'de'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 23, bloque: 'como-son',
  def: 'Algo pasa tarde cuando pasa después de la hora o cuando el día ya se acaba.',
  otro: 'La tarde es también la parte del día que va desde la comida hasta la noche.',
  pregunta: '¿Es tarde?',
  escena: { img: 'tarde.webp', texto: 'Otro día, Lucas no oye el despertador. Desayuna corriendo y sale con su padre a toda prisa. Cuando llega, sus compañeros ya están leyendo en clase. Lucas ha llegado tarde.' },
  contextos: [
    'Llegamos tarde al cine y la película ya había empezado.',
    'Los búhos se despiertan cuando ya es tarde y está oscuro.',
    'Si me acuesto muy tarde, por la mañana tengo mucho sueño.'
  ],
  gesto: 'Mueve los brazos deprisa, como si corrieras sentado, y mira hacia la puerta con cara de apuro.',
  sentido: [
    { t: 'Llegué tarde a la parada y el autobús ya se había ido.', ok: true, por: 'Llegó después de la hora.' },
    { t: 'Llegamos tarde al cine y aún no habían abierto la puerta.', ok: false, por: 'Si aún no han abierto, llegaron temprano.' },
    { t: 'Ya es tarde: ha salido la luna y hay que irse a dormir.', ok: true, por: 'El día ya se acaba.' },
    { t: 'Es tarde: acaba de sonar el despertador y está amaneciendo.', ok: false, por: 'Al amanecer el día empieza: es temprano.' }
  ],
  ejemplos: [
    { t: 'Llegar al cumpleaños cuando ya se han ido todos', ok: true },
    { t: 'Acostarse a medianoche', ok: true },
    { t: 'Entrar en clase cuando ya han empezado', ok: true },
    { t: 'Llegar al cole antes de que abran la puerta', ok: false },
    { t: 'Desayunar cuando aún no ha salido el sol', ok: false },
    { t: 'Estar en la estación una hora antes de que salga el tren', ok: false }
  ],
  acaba: ['Cuando llego tarde a un sitio, yo…', 'No me gusta acostarme tarde porque…'],
  habla: '¿Qué podemos hacer para no llegar tarde al cole? Pensad dos ideas con vuestro compañero.',
  rel: { parecida: ['con retraso'], contraria: ['temprano'], familia: ['tardar', 'tardón'], mas: ['retraso', 'después'] },
  fam: {
    si: [
      { p: 'tardar', t: 'No te entretengas, que vas a ___ mucho en llegar.' },
      { p: 'tardón', t: 'Mi hermano es un ___: siempre es el último en salir de casa.' }
    ],
    no: [
      { p: 'tarta', por: 'Una tarta es un pastel; no tiene que ver con la hora.' },
      { p: 'tarjeta', por: 'Una tarjeta es un cartón pequeño, como la de felicitar; no tiene que ver con la hora.' }
    ]
  }
});

PALABRA({
  id: 'intrigado', palabra: 'intrigado', silabas: ['in', 'tri', 'ga', 'do'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 23, bloque: 'sentir',
  def: 'Alguien está intrigado cuando quiere saber algo que está escondido o que no entiende.',
  otro: null,
  pregunta: '¿Te dejaría intrigado?',
  escena: { img: 'intrigado.webp', texto: 'Al volver del recreo, Inés ve una caja cerrada en la mesa de la maestra. La caja hace ruiditos y se mueve un poco. Nadie dice qué hay dentro. Inés está intrigada.' },
  contextos: [
    'En casa, el paquete con mi nombre me tuvo intrigado todo el día.',
    'El final del capítulo nos dejó intrigados: ¿qué pasará mañana?',
    'En el bosque, unas huellas raras nos tenían intrigados.'
  ],
  gesto: 'Junta las yemas de los dedos de las dos manos, entorna los ojos y mira a un lado y a otro, como un detective.',
  sentido: [
    { t: 'Oí un ruido raro en el desván y me quedé intrigada: ¿qué sería?', ok: true, por: 'Quiere saber qué hizo ese ruido.' },
    { t: 'Ya sabía lo que había en el regalo, así que estaba muy intrigado.', ok: false, por: 'Si ya lo sabes, no queda ningún misterio.' },
    { t: 'La maestra dijo que mañana habría una sorpresa, y toda la clase se quedó intrigada.', ok: true, por: 'Quieren saber cuál será la sorpresa.' },
    { t: 'Estaba intrigado porque me dolía la tripa.', ok: false, por: 'Eso es estar malito, no querer saber algo escondido.' }
  ],
  ejemplos: [
    { t: 'Una caja que se mueve sola', ok: true },
    { t: 'Un cuento que se corta en lo más emocionante', ok: true },
    { t: 'Unas huellas raras en la arena', ok: true },
    { t: 'Un vaso de agua en la mesa', ok: false },
    { t: 'Un cuento que te sabes de memoria', ok: false },
    { t: 'Tu cama de todos los días', ok: false }
  ],
  acaba: ['Me quedo intrigado cuando…', 'Si algo me tiene intrigado, yo…'],
  habla: 'Pensad algo que os tenga intrigados: un ruido, una caja, un misterio… ¿Qué creéis que es?',
  rel: { parecida: ['con ganas de saber'], contraria: [], familia: ['intriga'], mas: ['curioso', 'misterio', 'sorprendido'] }
});
```

## La pieza de la semana: enlaces para contar

Sale cuando `al-principio`, `por-fin` y `aunque` ya están presentadas (regla P2). Es la segunda pieza de
enlaces (la primera, en la semana 5): ahora sirven para **contar un cuento**. Junta los tres enlaces de
esta semana con `de repente` (1.º, semana 14) y «luego». Los cinco ejemplos cuentan, seguidos, una
misma historia: la gatita Mora.

```js
PIEZA({
  id: 'enlaces-cuento', curso: 2, semana: 23, tipo: 'enlaces', forma: 'Enlaces para contar',
  idea: 'Para contar un cuento usamos enlaces: dicen cuándo pasa cada cosa y unen las frases.',
  ancla: ['al-principio', 'por-fin', 'aunque'],
  ejemplos: [
    { a: 'al principio', b: 'cómo empieza', t: 'Al principio, la gatita Mora vivía sola en un tejado.' },
    { a: 'luego', b: 'lo que va detrás', t: 'Luego bajó al parque a buscar amigos.' },
    { a: 'de repente', b: 'algo que nadie espera', t: 'De repente, empezó a llover con fuerza.' },
    { a: 'aunque', b: 'algo en contra', t: 'Aunque estaba empapada, siguió buscando.' },
    { a: 'por fin', b: 'lo que tanto esperaba', t: 'Por fin, un niño se la llevó a su casa y le dio leche calentita.' }
  ],
  prueba: [
    { t: 'Al principio no sabía nadar; por fin, este verano, he aprendido.', ok: true, por: 'Primero cuenta cómo era y luego lo que llegó después de mucho esperar.' },
    { t: 'Por fin abrí los ojos: me acababa de acostar.', ok: false, por: '«Por fin» es para algo que se ha esperado mucho, no para algo de un momento.' },
    { t: 'Salimos al patio aunque hacía viento.', ok: true, por: 'El viento estaba en contra y salimos igual.' },
    { t: 'Aunque tenía sueño, me fui a dormir.', ok: false, por: 'El sueño no está en contra: es el motivo. Aquí va «como» o «por eso».' }
  ],
  habla: 'Contad por parejas un cuento corto con «al principio», «de repente» y «por fin».'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** al principio, por fin, aunque, temprano, tarde, intrigado.
- `al principio` y `por fin` son dos palabras cada una: `id` con guion (`al-principio`, `por-fin`), como
  `en-cambio`. Palmadas: al-prin-ci-pio, por-fin.
- **Enlaces:** valen las notas de la semana 5. Preguntas del campo `pregunta`: «¿Está bien dicho con
  "al principio"?», «¿Diríamos "¡por fin!"?» (los ejemplos de `por fin` son situaciones) y «¿Está bien
  dicho con "aunque"?». Sin `fam` (regla F10): les quedan `acaba`, `habla` y `relaciona`.
- `al principio` frente a `primero` (1.º): `primero` ordena pasos; `al principio` cuenta cómo era algo
  **antes de cambiar** (casi siempre sigue «luego» o «ahora»). Por eso su parecida es «al comienzo» y no
  «para empezar», que ya es la pregunta de `primero`. Su contraria es «al final» («Una pregunta, una
  respuesta»: `finalmente` pregunta «al final» como parecida, no como contraria). Su gesto (abrir un
  libro) es el de `finalmente` (1.º, cerrar un libro) **al revés**, y se parece al de `consultar`
  (semana 4): no ponerlos juntos en «¿Qué palabra es?».
- `por fin` frente a `finalmente` (1.º): `finalmente` dice qué va lo último; `por fin`, que llega algo
  **que esperábamos mucho**. Los «no» son cosas que llegan enseguida o que nadie quiere.
- `aunque`: los «no» son de dos clases: frases con el **motivo** en vez de algo en contra («Aunque tenía
  sed, bebí agua»: ahí va «como» o «por eso») y cosas que no pueden pasar a la vez. Recuerda `por eso`
  (semana 5), que está en `rel.mas`. Su gesto (una mano frena a la otra) se parece al de `esforzarse`
  (1.º, semana 18): no ponerlos juntos.
- `temprano` y `tarde` son contrarias y **comparten historia y niño** (Lucas y su padre, de camino al
  cole: el día que llegan con la puerta cerrada y el día que la clase ya ha empezado). Se presentan en
  días distintos y en ese orden (marca `sep` común `temprano-tarde`). Las dos imágenes, con Lucas, su
  padre y la misma puerta del cole. Comparten los seis ejemplos, al revés, y se preguntan la una a la
  otra en `relaciona`. Llevan `pregunta` («¿Es temprano?», «¿Es tarde?») porque sus ejemplos son
  situaciones.
- `temprano`: sin `fam` (regla F10: «tempranero» no lo usa un niño de 7 años). Su gesto (estirarse y
  bostezar) se parece al de `aburrido` (1.º, mirar al techo y resoplar): no ponerlos juntos.
- `tarde`: **segundo significado (`otro`)**, la tarde, que ya salía en `mediodía` (semana 17). `fam`:
  «tardar» y «tardón»; las intrusas, «tarta» y «tarjeta».
- `intrigado` (bloque `sentir`): se dice con «está» (un momento, no cómo es alguien). Frente a
  `curioso` (1.º, semana 1): el curioso es así, le gusta saber de todo; el intrigado quiere saber **una
  cosa concreta** que está escondida ahora. `curioso` va en `rel.mas`. Lleva `pregunta` («¿Te dejaría
  intrigado?») porque sus ejemplos son cosas. Sin `fam` (regla F10: «intriga» se queda en la familia,
  pero no hay una segunda que un niño de 7 años use).
- **`familia`:** solo la lleva tarde. **Cuenta de 2.º: 61 de 138.**
- **Punto 119** (pistas de fichas hechas): «por fin» pasa a `rel.mas` de `finalmente` (1.º, semana 5;
  también en `src/`), porque ahora es palabra propia y no significa lo mismo.
- **La pieza:** tipo `enlaces`, como la de la semana 5: en el campo `b` de cada ejemplo va para qué
  sirve el enlace. `de repente` es de 1.º (regla P5) y «luego» no es palabra del paquete: salen como
  texto. En `prueba`, los dos «no» usan mal un enlace de esta semana.
- **Imágenes:** sin texto ni números ni relojes con hora; en `tarde`, nada de cara de castigo.
