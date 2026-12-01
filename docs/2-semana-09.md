# 2.º · Semana 9 · contenido completo

Seis palabras y la pieza de la semana, escritas con las normas de `docs/pedagogia.md` y de
`docs/segundo.md`. Al programar, cada ficha pasa tal cual a `src/js/palabras/2s09-<id>.js` y la pieza
a `src/js/piezas/2s09-oso.js`.

**Pendiente de la revisión de Iván.**

## Las seis palabras

```js
PALABRA({
  id: 'acordar', palabra: 'acordar', silabas: ['a', 'cor', 'dar'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 9, bloque: 'convivir',
  def: 'Acordar es decidir algo entre varios, después de hablarlo, para que todos estén de acuerdo.',
  otro: 'Acordarse de algo es otra cosa: es recordarlo, como «me acuerdo de tu cumpleaños».',
  escena: { img: 'acordar.webp', texto: 'En el recreo, Leo quiere jugar al fútbol y Carla, a la comba. Discuten un rato y luego se sientan a hablar. Al final deciden: primero comba y después fútbol. Leo y Carla han acordado a qué jugar.' },
  contextos: [
    'En la asamblea acordamos entre todos las normas de la clase.',
    'En casa acordamos que cada uno recoge su plato después de cenar.',
    'Los vecinos acordaron pintar juntos la puerta del portal.'
  ],
  gesto: 'Tiende la mano hacia delante y estréchala con la de alguien imaginario: «trato hecho».',
  sentido: [
    { t: 'Mi hermano y yo acordamos repartir los cromos a medias.', ok: true, por: 'Lo decidieron entre los dos y los dos estaban de acuerdo.' },
    { t: 'Acordamos qué película ver: cada uno eligió una distinta y no hablamos más.', ok: false, por: 'Si cada uno decide por su cuenta, no han acordado nada.' },
    { t: 'El equipo acordó quién sería el portero después de votar.', ok: true, por: 'Lo decidieron entre todos.' },
    { t: 'Acordé con mi gato que no se suba a la mesa.', ok: false, por: 'Con un gato no se puede hablar ni decidir juntos.' }
  ],
  ejemplos: [
    { t: 'Decidir entre todos a qué jugar en el recreo', ok: true },
    { t: 'Ponerte de acuerdo con tu hermana en qué dibujos ver', ok: true },
    { t: 'Elegir en clase, hablándolo, el nombre de la mascota del aula', ok: true },
    { t: 'Elegir tú solo el juego sin preguntar a nadie', ok: false },
    { t: 'Discutir y marcharse sin decidir nada', ok: false },
    { t: 'Recordar dónde dejaste las llaves', ok: false }
  ],
  acaba: ['Mis amigos y yo acordamos que en el recreo…', 'Para acordar algo con mi familia, primero…'],
  habla: 'Imagina que tú y tu compañero tenéis una sola pelota. ¿Qué podéis acordar para jugar los dos? Hablad hasta decidirlo juntos.',
  rel: { parecida: ['decidir entre todos'], contraria: [], familia: ['acuerdo', 'desacuerdo'], mas: ['pactar', 'negociar', 'llegar a un trato'] },
  fam: {
    si: [
      { p: 'acuerdo', t: 'Si todos decimos que sí, es que estamos de ___.' },
      { p: 'desacuerdo', t: 'Yo creo que no es así: estoy en ___ contigo.', pieza: 'des' }
    ],
    no: [
      { p: 'acera', por: 'La acera es por donde andamos en la calle; no tiene que ver con decidir entre todos.' },
      { p: 'acostar', por: 'Acostar es meter a alguien en la cama; no tiene que ver con decidir entre todos.' }
    ]
  }
});

PALABRA({
  id: 'convencer', palabra: 'convencer', silabas: ['con', 'ven', 'cer'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 9, bloque: 'convivir',
  def: 'Convencer es conseguir, con buenas razones, que alguien piense como tú o haga lo que pides.',
  otro: null,
  escena: { img: 'convencer.webp', texto: 'Mateo quiere ir al parque, pero su abuela está cansada. Mateo le dice que hace sol, que irán despacio y que él le llevará el bolso. La abuela sonríe y coge las llaves. Mateo la ha convencido.' },
  contextos: [
    'Lucía convenció a su equipo para jugar con camisetas verdes.',
    'Mi padre me convenció de probar las espinacas: ¡están ricas!',
    'Los anuncios de la calle quieren convencernos de que compremos cosas.'
  ],
  gesto: 'Ve sacando dedos uno a uno, mirando a alguien a los ojos, como quien da razones.',
  sentido: [
    { t: 'Convencí a mi hermano para recoger juntos: le expliqué que así acabaríamos antes.', ok: true, por: 'Le dio una buena razón y su hermano dijo que sí.' },
    { t: 'Mi amigo me convenció, pero yo sigo pensando lo mismo que antes.', ok: false, por: 'Si sigues pensando igual, no te ha convencido.' },
    { t: 'Me convencieron de ponerme el abrigo: me dijeron que hacía mucho frío.', ok: true, por: 'Le dieron una razón y cambió de idea.' },
    { t: 'Convencí a mi amiga de venir al cine, pero no quiso venir.', ok: false, por: 'Si al final no quiso, no la convenció.' }
  ],
  ejemplos: [
    { t: 'Dar razones a tu padre para ir andando al cole, y que diga que sí', ok: true },
    { t: 'Conseguir que tu amigo pruebe un juego nuevo contándole lo divertido que es', ok: true },
    { t: 'Explicar a la clase por qué el mural debería ser azul, y que todos estén de acuerdo', ok: true },
    { t: 'Obligar a tu hermano a jugar quitándole el balón', ok: false },
    { t: 'Dar tus razones y que tu amiga siga sin querer', ok: false },
    { t: 'Escuchar las razones de otro sin decir nada', ok: false }
  ],
  acaba: ['Para convencer a mi familia de ir a la playa, les diría…', 'Una vez me convencieron de… porque…'],
  habla: 'Intenta convencer a tu compañero de que tu fruta favorita es la mejor. Dale tres razones. Después, al revés.',
  rel: { parecida: ['hacer cambiar de idea'], contraria: [], familia: ['convencido'], mas: ['persuadir', 'insistir'] }
});

PALABRA({
  id: 'disculparse', palabra: 'disculparse', silabas: ['dis', 'cul', 'par', 'se'],
  tipo: 'accion', nivel: 2, curso: 2, semana: 9, bloque: 'convivir',
  def: 'Disculparse es decir que sientes lo que has hecho mal y pedir perdón.',
  otro: null,
  escena: { img: 'disculparse.webp', texto: 'Jorge corre por el pasillo y choca con Elsa. A Elsa se le caen las pinturas por el suelo. Jorge se para, la ayuda a recogerlas y le dice: «Perdona, iba muy deprisa». Jorge se ha disculpado.' },
  contextos: [
    'Llegué tarde a clase y me disculpé con la maestra.',
    'El conductor del autobús se disculpó por el frenazo.',
    'Mi abuela se disculpó con la vecina por el ruido de la fiesta.'
  ],
  gesto: 'Haz como que recoges algo del suelo y se lo devuelves a alguien, con cara de «lo siento».',
  sentido: [
    { t: 'Pisé sin querer a mi compañero y me disculpé enseguida.', ok: true, por: 'Dijo que sentía lo que había hecho.' },
    { t: 'Me disculpé con mi amigo porque él me había roto el lápiz.', ok: false, por: 'Se disculpa quien ha hecho algo mal, no a quien se lo hicieron.' },
    { t: 'Rompí la taza y me disculpé con mi madre: «Lo siento mucho».', ok: true, por: 'Pidió perdón por lo que había hecho.' },
    { t: 'Me disculpé con mi hermana riéndome y sacándole la lengua.', ok: false, por: 'Burlarse no es decir que lo sientes.' }
  ],
  ejemplos: [
    { t: 'Decir «lo siento» después de empujar sin querer', ok: true },
    { t: 'Pedir perdón al vecino por dar un balonazo en su ventana', ok: true },
    { t: 'Decirle a tu amiga que sientes haberle gritado', ok: true },
    { t: 'Perdonar a tu hermano cuando te pide perdón', ok: false },
    { t: 'Decir «gracias» cuando te ayudan', ok: false },
    { t: 'Hacer como que no ha pasado nada después de romper algo', ok: false }
  ],
  acaba: ['Si molesto a alguien sin querer, me disculpo diciendo…', 'Cuando alguien se disculpa conmigo, yo…'],
  habla: 'A veces cuesta disculparse. ¿Qué te ayuda a ti a pedir perdón? Cuéntaselo a tu compañero.',
  rel: { parecida: ['pedir perdón'], contraria: [], familia: ['disculpa', 'culpa'], mas: ['perdonar', 'arrepentirse'] },
  fam: {
    si: [
      { p: 'disculpa', t: 'Le escribí a mi amiga una nota de ___: «Siento haberte gritado».' },
      { p: 'culpa', t: 'El vaso se cayó con el viento: no fue ___ de nadie.' }
    ],
    no: [
      { p: 'disco', por: 'Un disco es un círculo plano, como los de música; no tiene que ver con pedir perdón.' },
      { p: 'disfraz', por: 'Un disfraz es la ropa para parecer otra cosa; no tiene que ver con pedir perdón.' }
    ]
  }
});

PALABRA({
  id: 'peligroso', palabra: 'peligroso', silabas: ['pe', 'li', 'gro', 'so'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 9, bloque: 'como-son',
  def: 'Algo es peligroso cuando puede hacerte daño y hay que tener mucho cuidado.',
  otro: null,
  pregunta: '¿Es peligroso?',
  escena: { img: 'peligroso.webp', texto: 'Sergio va con su padre al parque. Su pelota se escapa y rueda hasta la carretera. Sergio quiere correr a por ella, pero su padre lo para: pasan muchos coches. Cruzar por ahí es peligroso.' },
  contextos: [
    'Tocar un enchufe con las manos mojadas es peligroso.',
    'En el patio no se sube nadie a la valla, porque es peligroso.',
    'Algunas setas del bosque son peligrosas: no se cogen.'
  ],
  gesto: 'Dibuja en el aire un triángulo grande con el dedo, como la señal de «¡cuidado!».',
  sentido: [
    { t: 'Jugar con cerillas es peligroso: te puedes quemar.', ok: true, por: 'Puede hacer daño.' },
    { t: 'Es peligroso beber un vaso de agua fresca.', ok: false, por: 'Beber agua no hace daño.' },
    { t: 'Asomarse mucho por una ventana alta es peligroso.', ok: true, por: 'Te puedes caer.' },
    { t: 'Acariciar un peluche es muy peligroso.', ok: false, por: 'Un peluche es blandito: no te hace daño.' }
  ],
  ejemplos: [
    { t: 'Cruzar la calle con el semáforo en rojo', ok: true },
    { t: 'Subirse al borde de un balcón', ok: true },
    { t: 'Tocar la plancha cuando está encendida', ok: true },
    { t: 'Cruzar por el paso de cebra con el semáforo en verde', ok: false },
    { t: 'Ir en el coche con el cinturón puesto', ok: false },
    { t: 'Bañarse en la piscina pequeña con un adulto mirando', ok: false }
  ],
  acaba: ['Es peligroso correr al lado de la piscina porque…', 'Si veo algo peligroso en el patio, …'],
  habla: 'Piensa en algo peligroso de tu casa. Cuéntale a tu compañero qué es y qué hacéis para no haceros daño.',
  rel: { parecida: ['que puede hacer daño'], contraria: ['seguro'], familia: ['peligro'], mas: ['arriesgado'] }
});

PALABRA({
  id: 'seguro', palabra: 'seguro', silabas: ['se', 'gu', 'ro'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 9, bloque: 'como-son',
  def: 'Un sitio o una cosa es seguro cuando no hay peligro de hacerse daño.',
  otro: 'También estás seguro cuando no tienes ninguna duda: «Estoy seguro de que hoy es martes».',
  pregunta: '¿Es seguro?',
  escena: { img: 'seguro.webp', texto: 'Sergio y su padre caminan hasta el paso de cebra. El muñeco del semáforo se pone verde y los coches se paran. Sergio y su padre cruzan de la mano. Cruzar por aquí es seguro.' },
  contextos: [
    'En el coche vamos seguros con el cinturón puesto.',
    'Los pollitos están seguros debajo de las alas de la gallina.',
    'El parque tiene suelo blando para que los columpios sean seguros.'
  ],
  gesto: 'Ponte un casco imaginario en la cabeza y abróchalo debajo de la barbilla.',
  sentido: [
    { t: 'Con el casco puesto, montar en bici es más seguro.', ok: true, por: 'El casco te protege de hacerte daño.' },
    { t: 'Jugar a la pelota en medio de la carretera es seguro.', ok: false, por: 'Pasan coches: es peligroso.' },
    { t: 'En su caseta, el perro está seguro cuando hay tormenta.', ok: true, por: 'Allí no le pasa nada.' },
    { t: 'Bajar la escalera corriendo y a oscuras es seguro.', ok: false, por: 'Te puedes caer: es peligroso.' }
  ],
  ejemplos: [
    { t: 'Cruzar por el paso de cebra con el semáforo en verde', ok: true },
    { t: 'Ir en el coche con el cinturón puesto', ok: true },
    { t: 'Bañarse en la piscina pequeña con un adulto mirando', ok: true },
    { t: 'Cruzar la calle con el semáforo en rojo', ok: false },
    { t: 'Subirse al borde de un balcón', ok: false },
    { t: 'Tocar la plancha cuando está encendida', ok: false }
  ],
  acaba: ['En el coche voy seguro porque…', 'Un sitio seguro para jugar es… porque…'],
  habla: '¿Qué haces tú para ir seguro por la calle o en el coche? Cuéntaselo a tu compañero.',
  rel: { parecida: ['sin peligro'], contraria: ['peligroso'], familia: ['seguridad', 'inseguro', 'asegurar'], mas: ['protegido', 'a salvo'] },
  fam: {
    si: [
      { p: 'seguridad', t: 'Antes de arrancar, ponte el cinturón de ___.' },
      { p: 'inseguro', t: 'Esa escalera se tambalea: es un sitio muy ___.', pieza: 'in' }
    ],
    no: [
      { p: 'segundo', por: 'Un segundo es un ratito muy corto del reloj; no tiene que ver con estar sin peligro.' },
      { p: 'seguir', por: 'Seguir es ir detrás de alguien; no tiene que ver con estar sin peligro.' }
    ]
  }
});

PALABRA({
  id: 'justo', palabra: 'justo', silabas: ['jus', 'to'],
  tipo: 'cualidad', nivel: 2, curso: 2, semana: 9, bloque: 'convivir',
  def: 'Algo es justo cuando trata a todos por igual, sin dar ventaja a nadie.',
  otro: 'También decimos «justo» para algo exacto: «Llegamos justo a las nueve».',
  pregunta: '¿Es justo?',
  escena: { img: 'justo.webp', texto: 'Hay una pizza para cuatro amigos. Nora la corta en cuatro trozos iguales. Cada amigo coge uno y nadie se queda con más. Repartir así es justo.' },
  contextos: [
    'En el partido, el árbitro fue justo: pitó las faltas de los dos equipos.',
    'Es justo que todos esperemos nuestro turno en la fila del tobogán.',
    'En casa es justo que todos ayudemos a poner la mesa.'
  ],
  gesto: 'Dibuja en el aire el signo igual: dos rayas cortas, una encima de otra.',
  sentido: [
    { t: 'El maestro fue justo: escuchó a los dos niños antes de decidir.', ok: true, por: 'Trató a los dos por igual.' },
    { t: 'Fue muy justo: dejó jugar a sus amigos y a los demás, no.', ok: false, por: 'Tratar mejor a tus amigos no es tratar a todos por igual.' },
    { t: 'Es justo que quien llega primero a la fila entre primero.', ok: true, por: 'Nadie se salta a nadie: no hay ventaja para nadie.' },
    { t: 'Es justo que me quede todas las galletas porque me gustan mucho.', ok: false, por: 'Que te gusten no te da derecho a más: los demás se quedan sin nada.' }
  ],
  ejemplos: [
    { t: 'Repartir los cromos a partes iguales', ok: true },
    { t: 'Que todos tengan su turno para hablar en la asamblea', ok: true },
    { t: 'Escuchar a los dos antes de decidir quién tiene razón', ok: true },
    { t: 'Dejar que tu amigo se cuele en la fila', ok: false },
    { t: 'Castigar a toda la clase por lo que hizo uno', ok: false },
    { t: 'Quedarte el trozo más grande de tarta sin preguntar', ok: false }
  ],
  acaba: ['En el recreo sería justo que… porque…', 'No es justo que… porque…'],
  habla: '¿Qué te parece justo en un juego? Inventad juntos una norma justa para jugar al pilla-pilla.',
  rel: { parecida: ['que trata a todos igual'], contraria: [], familia: ['injusto', 'justicia'], mas: ['imparcial', 'exacto'] },
  fam: {
    si: [
      { p: 'injusto', t: 'Que mi hermano se lleve todos los cromos es ___.', pieza: 'in' },
      { p: 'justicia', t: 'Los jueces trabajan para que haya ___.' }
    ],
    no: [
      { p: 'jueves', por: 'El jueves es un día de la semana; no tiene que ver con tratar a todos por igual.' },
      { p: 'juguete', por: 'Un juguete es algo para jugar; no tiene que ver con tratar a todos por igual.' }
    ]
  }
});
```

## La pieza de la semana: `-oso`, `-osa`

Sale cuando `peligroso` ya está presentada (regla P2). Los ejemplos aprobados (peligroso, orgulloso,
nervioso, cuidadoso, miedoso; *curioso* sale porque no se desmonta) más uno que también se desmonta en
«palabra que ya sé + pieza»: ruidoso (`ruidoso`, 1.º, semana 13).

```js
PIEZA({
  id: 'oso', curso: 2, semana: 9, tipo: 'sufijo', forma: '-oso, -osa',
  idea: 'Con -oso o -osa decimos cómo es quien tiene mucho de algo: mucho miedo, miedoso.',
  ancla: ['peligroso'],
  ejemplos: [
    { a: 'peligro', b: 'peligroso', t: 'Un camino con mucho peligro es un camino peligroso.' },
    { a: 'miedo', b: 'miedoso', t: 'Mi gato tiene miedo de todo: es muy miedoso.' },
    { a: 'cuidado', b: 'cuidadosa', t: 'Lo hace todo con cuidado: es una niña cuidadosa.' },
    { a: 'nervios', b: 'nervioso', t: 'Antes de la función tenía nervios: estaba nervioso.' },
    { a: 'orgullo', b: 'orgullosa', t: 'Siento orgullo de mi dibujo: estoy orgullosa.' },
    { a: 'ruido', b: 'ruidosa', t: 'Esta moto hace mucho ruido: es muy ruidosa.' }
  ],
  prueba: [
    { t: 'De «arena» sale «arenoso»: un camino con mucha arena.', ok: true, por: 'Arena y -oso: que tiene mucha arena.' },
    { t: '«Oso» lleva la pieza -oso.', ok: false, por: 'Se escribe igual, pero el oso es un animal: no sale de ninguna palabra.' },
    { t: 'De «cariño» sale «cariñoso».', ok: true, por: 'Cariño y -oso: que da mucho cariño.' },
    { t: '«Hermoso» sale de «hermo».', ok: false, por: 'Acaba en -oso, pero «hermo» no existe: hermoso quiere decir muy bonito.' }
  ],
  habla: 'Piensa en un animal y díselo a tu compañero con una palabra que acabe en -oso o -osa: «El león es…».'
});
```

## Notas para quien programe

- **Orden dentro de la semana:** acordar, convencer, disculparse, peligroso, seguro, justo.
- `acordar` es **ponerse de acuerdo**, no `recordar`. Su `otro` deja claro que «acordarse» es otra
  cosa (recordar), y el no-ejemplo «Recordar dónde dejaste las llaves» los separa. `recordar` (1.º,
  semana 6) pregunta «acordarse» en `relaciona`: no choca con la pregunta de `acordar` («decidir
  entre todos»). «ponerse de acuerdo» no se usa de pregunta porque es de su familia.
- `acordar` y `convencer` se parecen en que hay que hablar. La diferencia: se acuerda **entre todos**;
  se convence **a otro**. «desacuerdo» lleva la pieza `des` (semana 7).
- `convencer` no lleva `fam` (regla F10): «convencido» es la única de su familia que conoce un niño de
  7 años. «vencer» no se pone de familia ni de intrusa: viene de la misma palabra, pero un niño no ve
  la relación. Le quedan `acaba`, `habla` y `relaciona`. Su no-ejemplo importante: «Obligar…»
  (convencer es con razones, no a la fuerza).
- `disculparse` frente a `perdonar` (1.º, semana 28): se disculpa **quien ha hecho algo**; perdona
  **quien estaba enfadado**. El sentido «Me disculpé con mi amigo porque él me había roto el lápiz» y
  el no-ejemplo «Perdonar a tu hermano…» lo trabajan. `perdonar` tiene «pedir perdón» y
  «disculparse» en `rel.mas`, así que la pregunta «pedir perdón» solo la tiene `disculparse`.
  «disculpa» y «culpa» comparten forma y significado (dis + culpa: quitarse la culpa).
- `peligroso` y `seguro` son contrarias y **comparten historia y niño** (Sergio y la carretera): se
  presentan en días distintos y en ese orden (marca `sep` común `peligroso-seguro`). Las dos imágenes
  deben mostrar al mismo niño y al mismo padre. Comparten los seis ejemplos, al revés. Preguntas:
  «¿Es peligroso?» y «¿Es seguro?». Aquí sí se preguntan la una a la otra en `relaciona`: no son de la
  misma familia.
- `peligroso` no lleva `fam` (regla F10): «peligro» es la única de su familia. Es la palabra ancla de
  la pieza y su primer ejemplo, así que la familia «peligro → peligroso» se ve igual el día de la pieza.
- `seguro` tiene `otro` muy frecuente: «estoy seguro» (sin duda). «inseguro» lleva la pieza `in`
  (semana 8). «segundo» y «seguir» son intrusas: no tienen que ver con *seguro*, aunque empiecen igual.
- `justo` es de «Para convivir». Tiene `otro`: «justo a las nueve» (exacto, semana 2). En `apretado`
  (1.º, semana 26) se evitó preguntar «justo» por este segundo significado (punto 94); no choca.
  «injusto» lleva la pieza `in`. Sin contraria en `relaciona`: «injusto» es de su familia (va en
  `rel.familia`). Su no-ejemplo importante: «Castigar a toda la clase por lo que hizo uno».
- `justo` no es `generoso` (semana 3) ni `compartir` (1.º, semana 9): repartir a partes iguales es
  justo; dar de lo tuyo es generoso.
- **`familia`:** la llevan acordar, disculparse, seguro y justo. No la llevan convencer ni peligroso
  (regla F10). **Cuenta de 2.º: 36 de 54.**
- **Gestos cercanos a vigilar:** `acordar` (estrechar la mano) y `perdonar` (1.º, semana 28: tender la
  mano); `convencer` (sacar dedos uno a uno) y `estación` (1.º, semana 10: contar cuatro con los
  dedos); `seguro` (abrocharse un casco) y `proteger` (1.º, semana 5: tejado sobre la cabeza). No
  ponerlos juntos en «¿Qué palabra es?». Para `justo` se evitó la balanza (ya la tiene `comparar`).
- **La pieza y sus palabras:** `peligroso` es la palabra ancla. `cuidadoso`, `nervioso`, `orgulloso`
  y `ruidoso` son de 1.º y `miedoso` es pregunta de `valiente` (1.º, semana 2): salen como texto si la
  clase no hizo 1.º con Lexi (regla P5). En la pieza, unas veces se dice -oso y otras -osa, para que se
  oigan las dos. En `prueba`, los dos «no» acaban en -oso sin llevar la pieza («oso», «hermoso»).
- `avergonzado` (semana 4): «vergonzoso» pasa de estar solo en `rel.familia` a `fam.si`, con
  `pieza: 'oso'`, como decían las notas de la semana 4.
