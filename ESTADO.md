# Plan de ejecución · Lexi

## 1.º en la app

- [x] Las 30 semanas de 1.º están disponibles en «Hoy», «Palabras de la semana», «Explorar» y las hojas del tutor.
- [x] «Palabras de la semana» permite saltar a una semana y preparar sus ilustraciones sin conexión. El selector y las flechas conservan el foco al navegar.
- [x] «Hoy, solo repaso» muestra y trabaja palabras pendientes sin marcar la sesión completa del día. Familias tiene indicaciones para quien acompaña y sus propias etiquetas de valoración. Las imágenes que actúan como pistas tienen una descripción para lectores de pantalla.

Si Iván escribe «Continúa», sigue por el primer paso sin marcar. Antes de cada tarea: una línea con
modelo + esfuerzo + motivo.

## Hecho antes de programar (13-11-2026, Fable)
- [x] Análisis pedagógico y decisiones (`docs/pedagogia.md`)
- [x] Contenido completo de la semana 1: 6 palabras (`docs/semana-01.md`)
- [x] Guía y primera petición de imágenes (`docs/imagenes.md`)
- [x] `CLAUDE.md`, `ECOSISTEMA.md` (copia idéntica) y este plan
- [x] **Contenido completo de las semanas 2 a 10: 54 palabras** (`docs/semana-02.md` … `docs/semana-10.md`),
  escritas con la lista borrador tal cual. Paquete de 1.º completo: 60 palabras.
- [x] Peticiones de imágenes 2 a 10 (`docs/imagenes.md`)
- [x] Comprobador de fichas: `node tools/validar-docs.js docs` (6 por semana, sílabas, definición de
  18 palabras como mucho, 2 sí + 2 no, 3 sí + 3 no, gestos sin repetir, escena que acaba en la palabra)
  Desde el 15-11-2026 revisa también 2.º (`docs/2-semana-NN.md`): `node tests/test_docs.js`

- [x] 04-12-2026: «Palabras de la semana» ya no está fija en la 1: muestra la semana que toca (la de la primera palabra sin presentar) y tiene flechas ‹ › para ver otras semanas. La planta de cada tarjeta sale siempre debajo de la palabra. sw 67.
- [x] 03-12-2026: en «¿Tiene sentido?» y «¿Es o no es?» la primera vez ya no es siempre «sí»: cada palabra empieza por un «sí» o un «no» (regla T8); en Modo Docente, al azar. sw 66.
- [x] 23-11-2026: presentación de palabra a pantalla completa en pizarra y pantallas apaisadas (imagen y textos más grandes; «Saltar esta parte» en la fila de botones). sw 41.

## Decidido con Iván
**Iván aprobó los puntos 1 a 6 el 15-11-2026** (salieron al escribir las semanas 2 a 10):

1. **`distinto` (semana 9) se cambia por `amable`.** Hecho el 15-11-2026: ficha nueva en
   `docs/semana-09.md` (aprobada por Iván), fila nueva en `docs/imagenes.md` y tabla de
   `docs/tareas-gesto-relaciona.md`. «Distinto» queda como palabra parecida de `diferente`.
2. **`delicado` (semana 8) se mantiene**, con el matiz «se estropea y pide suavidad».
3. **Campo opcional `pregunta` en la ficha** para la tarea `ejemplo` (enlaces, nombres con artículo,
   parejas, `necesario` y `necesitar`); si falta, se usa la de siempre. **Pendiente de programar** y
   de escribir las preguntas en las fichas que lo necesitan.
4. **Bloques** `convivir` (proteger, compartir, colaborar, respetar, amable) y `medio` (las seis de la
   semana 10). Solo agrupan; no cambian la sesión.
5. **`ser vivo`** se queda como está (la definición dice «muere»).
6. La semana 5 no tiene palabra de «sentir» y la 10 es entera de Conocimiento del Medio: aceptado.

Salieron al diseñar la Fase 3 (14-11-2026). Están escritas en `docs/pedagogia.md`.
**Iván dijo «sí a todo» el 15-11-2026: los puntos 7 a 12 están aprobados** (incluidas las ideas del 12) tal cual están escritos:

7. **«Pocos» en una tarea de usar** (`acaba`, `habla`): propuesta, que solo baje de paso si la palabra
   estaba en «La usamos». En «La entendemos» se queda (pierde sus días buenos de usar y vuelve mañana
   con una tarea de entender). La regla anterior era «pocos baja un paso» siempre; así, cada fallo al
   usar la palabra la devolvía a «La conocemos» y había que ganar otra vez dos días de entender.
   Regla E8 y test 13.
8. **Cierre sin valoración propia.** La sesión decía «el docente valora con un toque» en el cierre,
   pero cada tarea ya tiene su valoración y lo del día de la presentación no cuenta para la escala.
   Propuesta: el cierre solo dice las palabras nuevas y enseña las que han subido. Regla H5.
9. **Palabras nuevas por sesión:** ajuste del tutor, 1 o 2 (de fábrica 2), y nunca más de 6 por semana
   natural. Aviso: 6 por semana solo se sostienen con sesión diaria; con 3 o 4 sesiones el repaso se
   atrasa semanas (tabla del apartado 10) y conviene 1 por sesión. Regla H3.
10. **Descanso:** una palabra en «La usamos» que supera el repaso de los 30 días deja de salir sola
    (sigue en el muro). Regla R6.
11. **Segundo significado (`otro`):** sale una vez, tras una tarea de «Recordamos», cuando la palabra
    ya está en «La entendemos». Regla H6.
12. Ideas aparte, no incluidas en las reglas: en Familias, botones «Lo sabe · A medias · Todavía no»
    en vez de «casi todos · la mitad · pocos»; que el tutor pueda corregir a mano el paso de una
    palabra; que `ejemplo` enseñe un sí y un no seguidos antes de valorar.

Salieron al diseñar las tareas `gesto` y `relaciona` (14-11-2026). Todo está en
`docs/tareas-gesto-relaciona.md`. **Iván dijo «sí a todo» el 15-11-2026: los puntos 13 a 17 están aprobados** tal cual están escritos:

13. **`relaciona` ya en 1.º.** Estaba prevista para 2.º. Propuesta: usarla desde 1.º, de palabra y
    con gestos; `familia` sí espera a 2.º. Regla L8.
14. **El gesto solo no sube de paso.** Para llegar a «La entendemos», al menos uno de los dos días
    buenos tiene que venir de `sentido`, `ejemplo` o `elige`. Regla G8 y test 65.
15. **Preguntas de `relaciona`** (tabla del apartado 4): se pregunta al revés, de la palabra fácil a
    la nuestra («¿Cómo decimos *rápido* con una palabra nuestra?»). Hacen falta 8 textos nuevos
    (explicar, parecido, sorprendido, áspero, pista, compartir, paciente, paisaje) y pasar 39
    palabras difíciles o de la misma familia a una lista aparte (`rel.mas`) que no se pregunta.
16. **Gestos que se parecen entre semanas** (6 grupos, apartado 5): descubrir-oscuro, rodear-repetir,
    primero-solución, respetar-ser vivo, agotado-tranquilo, observar-pista-paisaje. Propuesta: no
    tocar ahora y cambiarlos en la revisión de la Fase 4.
17. **La clase responde primero con gesto o dedos y después con la voz**, en vez de solo a coro, para
    que el docente pueda ver a todos antes de valorar.

Salieron al diseñar la Fase 5 (14-11-2026). Todo está en `docs/aula.md`.
**Iván dijo «sí a todo» el 15-11-2026: los puntos 18 a 23 están aprobados** tal cual están escritos:

18. **«Ya son 14» en el muro.** Una cuenta de las palabras de la clase, sin metas. ¿Vale, o lo ves
    como puntos? Regla MU3.
19. **El muro no enseña huecos** de las palabras que faltan. Regla MU1.
20. **«Una al azar»** para ratos sueltos, que no guarda ni valora nada. Regla MU5.
21. **«La hemos encontrado» no mueve la escala** y se pregunta al empezar «Hoy» (se puede quitar en
    la zona del tutor). Reglas EN1 y EN5.
22. **Títulos de los grupos de Explorar:** «Para pensar» · «Cómo son las cosas» · «Cómo nos
    sentimos» · «Para convivir» · «El mundo que nos rodea». Regla EX1.
23. **Texto fijo de la hoja para las familias** (regla FA4) y que la hoja no lleve notas ni progreso.

Salieron al diseñar la Fase 6 (15-11-2026). Todo está en `docs/nube.md`. **Iván dijo «sí» el 15-11-2026: los puntos 24 a 28 están aprobados** tal cual están escritos:

24. **Fusión palabra a palabra.** Calculi se queda con el alumno entero más reciente. En Lexi un
    perfil es toda la clase: si se cambia el nombre desde el móvil mientras la pizarra lleva días sin
    sincronizar, se perdería el progreso de esos días. Propuesta: dentro de cada perfil, cada palabra
    se queda con su versión más reciente. Regla FU4.
25. **Primera vez con datos en los dos lados:** pantalla con «Juntar» (recomendado, no borra nada),
    «Usar solo lo de la cuenta» (lo del dispositivo se guarda antes en `lexi.bk`) y «Ahora no».
    Calculi pregunta «bajar o subir» y una de las dos borra. Regla PV3.
26. **Dónde está «Entrar con Google»:** en la zona del tutor y, además, un enlace «Ya uso Lexi en otro
    dispositivo» en el inicio solo cuando no hay ningún perfil. ¿O solo en la zona del tutor? Regla CU2.
27. **Cerrar sesión:** cierra Google en todas las apps de ese dispositivo (ya pasa en Calculi) y
    pregunta si las clases se quedan o se quitan de ese dispositivo (pensado para el ordenador
    compartido del aula). Reglas CU5 y CU6.
28. **Con sesión iniciada, borrar un perfil lo borra en todos los dispositivos, y restaurar una copia
    hace que la copia mande en todos.** Las dos pantallas lo avisan. Reglas BO1 y BO2.

Salieron al diseñar el paquete de 2.º (15-11-2026). Todo está en `docs/segundo.md`.
**Iván dijo «sí» el 15-11-2026: los puntos 29 a 35 están aprobados** tal cual están escritos:

29. **La pieza de la semana no tiene escala ni valoración.** Se presenta una vez (unos 3 minutos, en
    «Hoy», después de «Palabra nueva», cuando sus palabras ancla ya están presentadas) y ese día
    «Jugamos» tiene 1 tarea en vez de 2. Vuelve dentro de las tareas de sus palabras y en Explorar →
    «Familias». Reglas P1-P8.
30. **Tarea `familia` con dos formas que se alternan:** «La intrusa» (dos de la familia y una que se
    ha colado; dedos 1, 2 o 3) y «Saca la palabra» (frase con hueco). Las dos acaban con una frase.
    Solo con el perfil en 2.º. Reglas F1-F10.
31. **Ajustes a los ejemplos de cuatro piezas** para que se puedan desmontar (`docs/segundo.md`,
    apartado 4): `-ción` sin *solución*; `re-` con releer, rehacer, reordenar y recontar (sin revisar
    ni repetir); `-oso` sin *curioso*; `-ero` sin *bombero*. Las 60 palabras no cambian.
32. **Curso del perfil** (1.º o 2.º): se elige al crear el perfil y se cambia en la zona del tutor.
    «Hoy» presenta palabras de ese curso; «Recordamos» repasa todas. Cambiar no borra nada. Reglas C1-C4.
33. **En pantalla se dice «pieza»**, nunca «prefijo» ni «sufijo».
34. **Añadir `fam` a unas 12 palabras de 1.º** que las piezas recuperan (observar, proteger, ordenar…),
    sin tocar ningún texto que ya tengan. Solo se vería con el perfil en 2.º.
35. **Entre 40 y 45 de las 60 palabras de 2.º tendrán `familia`**; los enlaces y las que no tengan
    familia clara se quedan sin ella (les quedan `acaba`, `habla` y `relaciona`).

Salieron al escribir las semanas 1 y 2 de 2.º (15-11-2026). Están aplicados en las fichas.
**Iván dijo «sí» el 15-11-2026: las 12 fichas, las 2 piezas y los puntos 36 a 40 están aprobados** tal cual están escritos:

36. **Dos parejas comparten historia y niño:** `ancho`-`estrecho` (la excursión de Bruno) y
    `preocupado`-`aliviado` (la excursión de Pablo y la lluvia; una en cada semana). Sus imágenes
    deben mostrar a los mismos niños.
37. **`medir`:** la definición nombra la regla y los palmos, y lleva un «también» (`otro`) para el
    peso y el tiempo.
38. **Sin tarea `familia`:** resolver, estrecho, estimar y exacto (no tienen dos palabras de su
    familia que un niño de 7 años haya oído). Les quedan `acaba`, `habla` y `relaciona`.
39. **`preocupado` no tiene contraria** («tranquilo» ya es la de `nervioso`); `aliviado` sí tiene a
    `preocupado` como contraria.
40. **«indicación» y «preocupación»** (semana 1) llevan la pieza `-ción` de la semana 2: hasta que se
    presente esa pieza, `indicar` y `preocupado` no tienen tarea `familia`.

## Decidido con Iván (2.º)
**Iván dijo «sí a todo» el 02-12-2026: los puntos 41 a 53 están aprobados** tal cual están escritos.

Salieron al escribir las semanas 3 y 4 de 2.º (15-11-2026). Están aplicados en las fichas; si Iván
dice que no a alguno, se cambia:

41. **Dos parejas más comparten historia y niño:** `flexible`-`rígido` (las reglas de Lucas) y
    `transparente`-`opaco` (los tesoros de Carla). Sus imágenes deben mostrar a los mismos niños.
42. **Segundos significados (`otro`):** `inventar` (decir algo que no es verdad), `flexible` (una
    persona que sabe cambiar de planes) y `anotar` (meter un gol o una canasta).
43. **Sin tarea `familia`:** rígido, generoso, consultar, transparente y opaco. **Van 15 de 24.** El
    cálculo del punto 35 era de 40 a 45 de 60; a este ritmo saldrán unas 38. No se han forzado
    palabras que un niño de 7 años no haya oído (rigidez, opacidad, transparencia).
44. **Pieza `-or, -ora`:** a inventor, observador y protector se suman pintora, jugador y
    calculadora, para enseñar que vale para personas y para máquinas.
45. **Pieza parecidas:** a investigar-averiguar-descubrir y anotar-apuntar se suman
    consultar-preguntar e indicar-señalar.
46. **`imaginar` (1.º, semana 6)** tiene «inventar» como pregunta de `relaciona`, y ahora «inventar»
    es palabra de 2.º. Propuesta: pasarla a `rel.mas` de `imaginar`. **Iván dijo sí (23-11-2026): hecho** (`imaginar` se queda sin pregunta de `relaciona`).

Salieron al escribir las semanas 5 y 6 de 2.º (15-11-2026). Están aplicados en las fichas; si Iván
dice que no a alguno, se cambia:

47. **Dos parejas más comparten protagonista:** `cercano`-`lejano` (Vega: su colegio y el pueblo de
    sus abuelos) y `húmedo`-`seco` (la toalla de Guille). Sus imágenes deben mostrar a los mismos niños.
48. **Segundos significados (`otro`):** `cercano` (una persona de confianza), `lejano` (tiempos
    lejanos), `organizar` (los datos de un enunciado, en una tabla o lista), `húmedo` y `seco` (el
    clima de un sitio).
49. **Sin tarea `familia`:** mientras, en cambio, por eso (son enlaces, regla F10) y húmedo. **Van 23
    de 36**; a este ritmo saldrán unas 38 de 60 (punto 43).
50. **Pieza enlaces:** sale cuando están presentados los tres enlaces de la semana. Sus seis ejemplos
    (los tres de 1.º y los tres nuevos) cuentan seguidos una misma historia, la comida. En esta
    pieza el campo `b` dice para qué sirve cada enlace.
51. **Pieza `re-`:** a releer, rehacer, reordenar y recontar se suma **reescribir**. La palabra ancla
    es `revisar`, aunque no es ejemplo de la pieza (no se desmonta).
52. **`comprobar` (1.º, semana 7)** tiene «revisar» como pregunta de `relaciona`, y ahora «revisar» es
    palabra de 2.º. Propuesta: pasarla a `rel.mas` de `comprobar` (mismo caso que el punto 46).
    **Iván dijo sí (23-11-2026): hecho** (`comprobar` pregunta solo «asegurarse»). `sw.js` = `lexi-pwa-32`.
53. **Preguntas de `ejemplo` para los tres enlaces** (campo `pregunta`, punto 3): «¿Pueden pasar a la
    vez?» (mientras), «¿Está bien dicho con "en cambio"?» y «¿Está bien dicho con "por eso"?». Y para
    `cercano` y `lejano`: «¿Es cercano (o lejano) para nosotros, aquí?». Están en las notas de la
    semana 5; se escribirán en las fichas cuando se programe el campo.

## Para decidir (Fase 3)
Dudas que salieron al programar los pasos 3.1 y 3.2 (17-11-2026). **Iván dijo «todo perfecto» el 17-11-2026: los puntos 54 a 68 están aprobados** tal cual están escritos:

54. **Dónde viven los tests.** `docs/pedagogia.md` pone los tests 21-31 en `tests/test_repaso.js` y los 1-20 en
    `tests/test_escala.js`; se hizo así (el test 65 de G8 va en `test_escala.js`).
55. **«Pocos» de entender borra también los días de usar** (E8 dice «se borran todos sus días buenos»); el de usar
    solo borra los de usar. El «pocos» del mismo día que una subida no baja (E6) pero sí borra y vuelve mañana.
56. **«Seguir sin valorar» ahora anota que la tarea salió** (solo la cuenta `u` y la última `ut`, regla R7/T7); no mueve
    escala ni repaso. Antes no guardaba nada.
57. **Valorar una palabra sin presentar no hace nada**, ni siquiera apunta el historial (test 2). En la práctica
    no pasa: «Jugamos» solo ofrece palabras presentadas.
58. **G8 se mira en el historial `val` (últimas 30):** un día bueno de entender «viene de significado» si en `val` hay ese
    día un «casi todos» de `sentido`, `ejemplo` o `elige`. Si un día bueno muy antiguo saliera del historial, contaría como de gesto.
59. **Migración:** el paso guardado en v3 nunca baja (se toma el mayor entre el guardado y el que sale de repetir las valoraciones);
    las valoraciones anteriores a la presentación se conservan en el historial pero no cuentan.
60. **Una palabra presentada con fecha de vuelta perdida o rota** vuelve al día siguiente de su presentación, salvo en «La usamos»
    y caja 5, donde `prox` vacío significa «descansa» (R6).

Dudas que salieron al programar el paso 3.2 (17-11-2026). Está hecha la lectura más fiel al texto; si Iván dice que no, se cambia:

61. **Dónde viven los tests 32-39.** `docs/pedagogia.md` los pone en `tests/test_tareas.js`; por encargo van en `tests/test_eleccion.js`.
    Lo que toca a la pantalla de «Jugamos» (7 pruebas de la Fase 2, adaptadas, y 2 nuevas) se queda en `tests/test_tareas.js`.
62. **`elige` y las semanas.** T2 dice «primero de su semana; si faltan, de semanas anteriores». Se hizo así (la semana anterior más cercana primero)
    y, solo como último recurso, de semanas posteriores (el test 36 dice «otras 2 presentadas» sin más). Siempre presentadas.
63. **T6 en el otro grupo.** Si en el grupo que toca no queda nada, primero se olvida T4 (variedad) en ese grupo; al pasar al otro grupo se
    intenta de nuevo con T4 y solo se olvida si no hay más remedio. T3 (nunca la última tarea) no se rompe nunca: si no queda ninguna, no sale tarea.
64. **T1(c) se aplica también tras «pocos».** El texto lo pone después de (a) y (b); en la práctica nunca coincide con (a) (un «pocos» borra los
    días buenos de entender), así que da igual.
65. **`orden` y `sep` en las 60 fichas de `docs/`**, no solo en la semana 1 (el apartado 13 dice «fichas»; así el paso a `src/` no los pierde).
    `sep` tiene un valor común por grupo: `primero-despues-finalmente`, `parecido-diferente`, `suave-aspero` y `problema-solucion`.
    La semana 1 no tiene `sep` (ninguna de sus notas pide «días distintos»). En 2.º no se ha tocado: `orden` es opcional.
66. **Orden de las tarjetas.** «Palabras de la semana» y «Jugamos» desempatan ya por `orden` (observar, comparar, ordenar, enorme, frágil, curioso)
    y no por orden alfabético de archivo. Es lo único visible que cambia, y es lo que pide el apartado 13.
67. **Modo Docente en «Jugamos».** Como no guarda nada, trata cada palabra como si estuviera en «La usamos» (alterna entender y usar) y recuerda
    solo en memoria lo ya enseñado, para que «Otra vez» cambie de tarea y de frase y se vean las cinco tareas. Al recargar la página empieza de cero.
68. **Qué palabras entran en «Jugamos».** No se ha tocado (las de la semana con menos valoraciones): el orden de H4 (pendientes, etc.) es del paso 3.3.

## Fase 0 · Identidad · Sonnet, esfuerzo medio
- [x] Subir al repositorio los documentos de la carpeta `repo/` del proyecto de Claude (13-11-2026).
  `ECOSISTEMA.md` se copió del repo `tabula`. **Desde ahora manda el repo**, no la copia del proyecto.
- [x] Mascota y paleta elegidas por Iván (14-11-2026): bocadillo coral (imagen suya, sin piernas) y corales #ED7468 / #F2B4A9. Piezas en `img/mascota/` (cuerpo, brazo, css, demo.html); iconos en `icons/` (fondo #FFF1EC). Falta enlazarlos en manifest y en la pantalla de inicio (Fase 1).
- [x] **Cambio de color y mascota (16-11-2026, Sonnet):** mascota verde con brazos (imagen de Iván) y paleta verde: #4CAF66 hoja, #2E7D4F profundo, #A7D9A7 claro, #FF6B6B coral solo para la lengua y la flor, #1A1E29 azul marino; fondo crema #FBF9F1 (oscuro #111A14). Variables en `src/estilos.css`; capas en `img/mascota/`; iconos nuevos; `sw.js` = `lexi-pwa-6` (brazo de la mascota separado sin arrastrar cuerpo). Sustituye a los corales del 14-11.
- [x] **Mascota dibujada a mano en vectores, con formas limpias (17-11-2026, Opus):** círculos y curvas de pocos puntos, con las proporciones de la imagen de Iván (no calcada: el calco salía irregular), como Calculi, la mascota es un SVG (`src/js/14-mascota.js`, función `mascota(tam, quieta)`; animación en `src/mascota.css`), nítida a cualquier tamaño. Brazos como piezas aparte que nacen dentro del cuerpo (no se rompen al saludar). Colores en `--m1…--mlengua` de `src/estilos.css`. Se borró `img/mascota/` (capas PNG). Icono con el estilo común de Barri, Lectori y Calculi: fondo azul marino #12224D, mascota lisa y grande sin brazos, ojos y boca azul marino, punto coral #F47C6E arriba a la derecha. Fuente: `icons/icono.svg` (los PNG se generan desde él). `sw.js` = `lexi-pwa-11`.
- [x] **Diseño final elegido por Iván (17-11-2026, Opus):** mascota nueva (cuerpo con sombra abajo, ojos verde oscuro) y colores de su imagen: fondo #FDFBF2, texto #113C2C, secundario #3C6E55, botón principal #1D5637 con letra blanca, botón secundario #E1F1D7; cuerpo de la mascota #5FA757–#73B762, lengua #E8776A. Oscuro: fondo #0F1E16, botón #8FCB80. Sustituye a la paleta del 16-11. `sw.js` = `lexi-pwa-7`.
- [x] **Mascota nueva de Iván (28-11-2026, Opus):** bocadillo coral con dos aletas (su SVG `lexi-mascota-2`), pasado tal cual a `src/js/14-mascota.js`; saluda con la aleta izquierda, flota y parpadea. Colores en `--m0 #FF6961`, `--m3 #E6534C`, `--mojo #252942`, `--mlengua #E95149` (`src/estilos.css`); se quitaron `--m1`, `--m2`, `--mbr` y `--mboca`. Iconos regenerados desde `icons/icono.svg` (fondo azul marino y punto coral de siempre). La paleta verde de la app no cambia. `sw.js` = `lexi-pwa-57`.
- [x] **Diseño nuevo de la casa, como el ejemplo de Iván (29-11-2026, Sonnet):** paleta coral en toda la app (fondo #FCF6F5, coral #FA7A6E con letra oscura #25262E, iconos #C8382F sobre rosa #FDE2DE; oscuro #1B1517). En horizontal (pizarra, tableta) dos columnas: mascota grande, saludo y «Hoy» a la izquierda; a la derecha dos tarjetas anchas con subtítulo, «Nuestros jardines» y «Explorar» y «Cambiar de clase» discontinuo; debajo la planta de 4 pasos y «Zona del tutor» más discreta. En vertical, una columna. Avatar coral con las iniciales de la clase («1A»). Se dejaron fuera la estrella con puntos y los altavoces del ejemplo (reglas: sin puntos y sin voz) y las piernas de la mascota. Los jardines y las plantas siguen en verde. Icono de la app, en azul marino. `sw.js` = `lexi-pwa-58`. Tests actualizados (`tests/humo.py`).
- [x] **Dibujos nuevos de los 4 niveles (29-11-2026, Sonnet):** semilla, brote, planta con hojas y planta con flor, de Iván (`lexi-niveles-svg.zip`), con suelo marrón y degradados. Están en `src/js/15-escala.js` (`escalaSVG`); los 3 degradados se declaran una sola vez en `src/index.template.html` (`lx-leaf`, `lx-soil`, `lx-petal`). Se ven en la casa, las palabras de la semana, el muro, el cierre de «Hoy» y los jardines que aún no tienen imagen. `sw.js` = `lexi-pwa-59`.
- [x] **La casa cabe entera en pantalla en horizontal (29-11-2026, Sonnet):** la planta de los 4 pasos y «Zona del tutor» pasan a la columna derecha (en vertical siguen al final, igual que antes) y, con poca altura, se compactan tarjetas y mascota. Comprobado sin scroll a 1175×735, 1024×768, 1280×720, 1366×1024 y 1536×1024. En móvil vertical (390×844) todavía hay que bajar un poco para ver «Zona del tutor». `sw.js` = `lexi-pwa-60`.
- [x] **Zona del tutor rediseñada con el modelo de Iván, y planta de los pasos más pequeña (29-11-2026, Opus):** fondo gris azulado propio (`--tz-*` en `src/estilos.css`, claro y oscuro), cabecera con «← Inicio», aspa, avatar grande y título; secciones con etiqueta en mayúsculas y grupos de filas con separadores (Clases, Niños y niñas, Aula + atajos | Sesión «Hoy» con botones segmentados, Cuenta, Datos), dos columnas desde 900 px. Ficha de cada perfil igual: «← Zona del tutor», «Zona del tutor · Cambiar de clase», nombre con «Guardar» en la fila, animal, «Cómo va», borrar. Sin pestañas: todo a la vista. En la casa, la planta de los 4 pasos baja a 46 px en una tarjeta fina. Icono `x` nuevo. `sw.js` = `lexi-pwa-61`. Tests de humo ajustados (`.tz-volver`, `.tz-cab`, botón «Guardar»).
- [x] **La escala de 4 pasos pasa a ser una planta (16-11-2026):** semilla, brote, planta con hojas, planta con flor (`escalaSVG` en `src/js/15-escala.js`). Sustituye al bocadillo que crecía y se llenaba (14-11-2026, opciones 1+2).
- [x] (antes) Dibujo de la escala de 4 pasos (14-11-2026): bocadillo de Lexi que crece y se llena (opciones 1+2). Componente `escalaSVG(paso)` y `escalaFila()` en `src/js/15-escala.js`; de momento se ve en el inicio como vista previa

## Fase 1 · Esqueleto · Sonnet, esfuerzo medio
- [x] Base de Calculi copiada y adaptada (14-11-2026): `tools/build.py`, `sw.js` (`lexi-pwa-1`), manifest (`lexi-app`), `fonts/`, `src/` con paleta, tema y arranque
- [x] Tema claro y oscuro con la paleta coral; mascota animada en el inicio; iconos enlazados (14-11-2026)
- [x] Perfiles Familias y Docente (14-11-2026): clase (Docente) o niño con animal de los 30 de Calculi (Familias). Se crean y se eligen; **renombrar y borrar irán en la zona del tutor (con PIN)**. `src/js/20-datos.js` y `src/js/40-inicio.js`
- [x] Guardado en `lexi.v1` con migración versionada (14-11-2026): sanea al leer, copia en `lexi.bk` si el JSON está roto, no pisa datos de una versión más nueva. `node tests/test_datos.js` (11 pruebas)
- [x] Zona del tutor con PIN, Modo Docente, copia de seguridad en JSON (14-11-2026). PIN de 4 cifras (5 min de gracia, en `lexi.v1` ajustes); el candado de arriba abre la zona. Dentro: renombrar, cambiar animal y borrar perfiles (con confirmación), Modo Docente (degradado común, no guarda), guardar/restaurar copia (`lexi-copia-AAAA-MM-DD.json`; antes de restaurar lo anterior se guarda en `lexi.bk`), cambiar PIN. Si se olvida el PIN: restaurar una copia (trae su PIN); nunca «borrar datos del sitio». `src/js/50-tutor.js`, `12-iconos.js`. Tests: `node tests/test_datos.js` (20) y `tests/humo.py` (recorrido completo)
- [x] Tests con Node y prueba de humo (perfil, PIN, zona del tutor; claro y oscuro; 390×844, 768×1024 y horizontal) (14-11-2026)
- [x] GitHub Pages activado por Iván (14-11-2026); pendiente que Iván confirme que se ve en el móvil: https://ilinper301-hue.github.io/Lexi/

## Fase 2 · Prototipo: semana 1 · Sonnet, esfuerzo medio
- [x] Semana 1 pasada a `src/js/palabras/s01-<id>.js` (14-11-2026), sin cambiar ni una palabra. `src/js/05-palabras.js` define `PALABRA`, `PALABRAS` y `palabraPorId`; `tools/build.py` incluye la carpeta. Reglas de las fichas en `tools/reglas-ficha.js` (las usan `tools/validar-docs.js` y el test). Test: `node tests/test_contenido.js` (40 comprobaciones: reglas, imagen que existe y pesa <90 KB, y que la ficha es idéntica a `docs/semana-01.md`). Las semanas 2 a 10 se pasan cuando Iván las revise: basta copiar cada bloque a `s02-<id>.js`… y el test las valida solo
- [x] Imágenes de la petición 1 subidas a `img/palabras/` (14-11-2026): observar, comparar, ordenar, enorme, fragil, curioso (webp 1200×900, <90 KB). `fragil` está recortada a 4:3 y pierde los pies
- [x] Presentación de la palabra nueva en pantalla grande (14-11-2026): desde la casa del perfil, «Palabras de la semana 1» (6 tarjetas con imagen y su paso de la escala) → 9 pasos con «Siguiente»: escena, la decimos, palmadas (sílabas), explicación, gesto y 3 contextos, y final. Al llegar al final la palabra pasa a «La conocemos» (no baja nunca; en Modo Docente no guarda). `src/js/45-semana.js`. Datos a **v2**: `perfil.pal = {id: {e, pres}}` con migración desde v1 (`lexi.v1`); tests en `tests/test_datos.js` (26) y `tests/humo.py`. El segundo significado (`otro`) NO sale aquí: irá en una sesión de otro día. Pendiente: que Iván la pruebe en clase
- [x] Tareas `sentido`, `ejemplo`, `elige`, `acaba` y `habla` (14-11-2026): botón «Jugamos» en las palabras de la semana (solo sale si hay palabras presentadas; en Modo Docente, todas). Monta 2 tareas con las palabras con menos valoraciones, y cada una con una tarea distinta de su última y de la otra. `sentido`/`ejemplo`/`elige` tienen «Ver la respuesta»; `acaba`/`habla` no. `ejemplo` pregunta siempre «¿Es un ejemplo de «palabra»?» (sirve para todos los tipos; el campo `pregunta` opcional sigue pendiente, punto 3 de «Para decidir»). `elige` enseña la imagen y 3 palabras numeradas. `src/js/48-tareas.js`. Tests: `node tests/test_tareas.js` (7) y `tests/humo.py`
- [x] Valoración del docente: casi todos · la mitad · pocos (14-11-2026). Opcional («Seguir sin valorar» no guarda). Datos a **v3**: `perfil.pal[id].val = [{d, t, v}]` (últimas 30), con migración desde v2. De momento solo se apunta: **no sube el paso de la escala** (Fase 3). `sw.js` → `lexi-pwa-4`
- [x] Sin voz del navegador (decisión de Iván, 14-11-2026): la app solo muestra texto y el docente lo lee y lo explica
- [ ] Iván lo prueba en clase; apuntar aquí lo que haya que cambiar

## Tareas `gesto` y `relaciona` · Sonnet, esfuerzo medio
- [x] **Diseño** (14-11-2026, Fable, esfuerzo alto; sin programar nada): `docs/tareas-gesto-relaciona.md`
  (pantallas, reglas G1-G9 y L1-L10, tabla de preguntas de las 60 palabras, tests 58-75). La tabla se
  comprobó contra las 60 fichas: no se pierde ninguna palabra relacionada.
- [x] Iván aprueba los puntos 13 a 17 (15-11-2026)
- [x] G.1 Fichas (15-11-2026): campo opcional `rel.mas` en las 60 fichas de `docs/semana-NN.md` y en
  `src/js/palabras/` (39 palabras movidas, 8 textos nuevos, ninguna relacionada perdida; el orden de
  `parecida` y `contraria` es el de la tabla). Comprobador (`tools/reglas-ficha.js`): el gesto no
  nombra la palabra, nada de `parecida`/`contraria` empieza como la palabra, `rel.mas` bien formado;
  `validar-docs.js` avisa de preguntas repetidas (solo «lo contrario de resistente»: frágil y
  delicado, regla L7). Test 75 en `tests/test_contenido.js` (47 comprobaciones). Normas añadidas a
  `docs/pedagogia.md` (apartados 6 y 7). Nada cambia en pantalla todavía. **Para la revisión de la
  Fase 4:** «al final» es pregunta de `finalmente` y casi dice la respuesta; valorar si pasa a `rel.mas`
- [x] G.2 Tarea `gesto` con sus dos formas (tests 58-64 y 66) (17-11-2026, Sonnet): entra en «Jugamos» como tarea de entender. Forma 1 «Haz el gesto» (las veces pares: palabra, «Todos a la vez: una, dos y tres»; la respuesta enseña imagen, gesto y «¿Por qué es ese su gesto?») y forma 2 «¿Qué palabra es?» (las impares, si hay 2 palabras presentadas de su semana o de la anterior; sin palabra ni imagen hasta «Ver la respuesta»; nunca con gestos parecidos, lista en `GESTOS_PARECIDOS`). `formaGesto` en `src/js/32-eleccion.js`, pantalla en `48-tareas.js`, `nota-g` en `estilos.css`. Ajustados los tests 35 y 39 y los de `test_tareas.js` porque `gesto` ya entra en la rotación de entender. `sw.js` = `lexi-pwa-14`.
  Tests: `node tests/test_eleccion.js` (58-63 y 66) y `node tests/test_tareas.js` (64). **Para probar:** Jugamos con palabras presentadas; la forma 2 sale a la segunda vez que toca el gesto de una palabra
- [x] G.3 Tarea `relaciona` (tests 67-74) (17-11-2026, Sonnet): entra en «Jugamos» y en «Hoy» como tarea de usar (rotación acaba → habla → relaciona). Pregunta «Se parece a…» / «Lo contrario de…» con «Una pista» (imagen) y «Ver la respuesta» (frase, imagen y «¿Quién dice una frase con…?»; «También vale» si otra palabra presentada tiene la misma pregunta). Preguntas de `rel.parecida` y `rel.contraria` alternadas; una palabra del paquete solo vale si ya está presentada (`PAQUETE_1` en `src/js/32-eleccion.js`, comparado con `docs/` por test); `rel.mas` nunca se pregunta. Sin datos nuevos. `sw.js` = `lexi-pwa-16`.
  Tests: `node tests/test_eleccion.js` (67-74 y PAQUETE_1) y `node tests/test_tareas.js` (71 en pantalla). Ajustados los tests 35, 39 por la nueva rotación. **Para probar:** presenta `observar`, `ordenar`, `enorme` o `frágil` y juega varios días; `relaciona` sale cuando la palabra está en «La entendemos» o «La usamos». Con solo la semana 1 en la app, «diminuto», «delicado» y «resistente» aún no están presentadas, así que de `frágil` solo sale «duro"

- [x] G.4 Regla G8 dentro del paso 3.1 de la Fase 3 (test 65) (17-11-2026, Sonnet): el gesto solo no sube de paso; se mira en el historial `val` (sin datos nuevos). `valorarPalabra` en `src/js/30-escala-logica.js`; test 65 en `tests/test_escala.js`

## Fase 3 · Repaso y escala · Sonnet, esfuerzo alto
- [x] **Diseño** (14-11-2026, Fable, esfuerzo alto; sin programar nada): reglas exactas en
  `docs/pedagogia.md`: apartado 4 (escala, E1-E11), 5 (repaso R1-R9, tarea y frase T1-T7), 10 (botón
  «Hoy», H1-H10), 11 (casos de ejemplo), 12 (57 tests que deben pasar) y 13 (datos v4 y notas). Las
  reglas se comprobaron con una simulación antes de escribirlas (tabla del apartado 10).
- [x] Iván aprueba los puntos 7 a 12 (15-11-2026)
- [x] 3.1 Datos v4 con migración desde v3, fecha local y funciones de escala y cajas (reglas E y R).
  Tests 1-31 y 54-57. Sin pantallas nuevas: las valoraciones de «Jugamos» ya mueven la escala
  (17-11-2026, Sonnet): `src/js/30-escala-logica.js` (funciones puras: `presentarRegistro`, `valorarPalabra`,
  `tareaHecha`, `estaPendiente`, `pendientes`); `20-datos.js` pasa a **v4** (migración que repite las `val`
  guardadas en orden, saneado de cada campo, `perfil.ses` y `ajustes.nuevas`); `hoy()` ya es la fecha local
  (`00-util.js`); «Jugamos» llama a `valorarTarea` y, si no se valora, a `tareaSinValorar`. `sw.js` = `lexi-pwa-12`.
  Tests: `node tests/test_escala.js` (1-20 y 65), `node tests/test_repaso.js` (21-31), `node tests/test_datos.js` (54-57 y los de siempre)
- [x] 3.2 Elección de tarea y de frase (reglas T), campos `orden` y `sep` en las fichas, `elige` solo
  con palabras presentadas. Tests 32-39 (17-11-2026, Sonnet): funciones puras `elegirTarea`, `grupoQueToca`, `fraseDe` y
  `distractoresElige` en `src/js/32-eleccion.js`; «Jugamos» (`48-tareas.js`) las usa y las palabras de la semana salen en el orden de
  `docs/semana-NN.md`; `orden` en las 60 fichas de `docs/` y en `src/js/palabras/`, `sep` en las 9 palabras de las semanas 3, 4, 5 y 8
  (comprobador en `tools/reglas-ficha.js`). Sin datos nuevos: no hay migración. `sw.js` = `lexi-pwa-13`.
  Tests: `node tests/test_eleccion.js` (32-39), `node tests/test_tareas.js`, `node tests/test_contenido.js` y `python3 tests/humo.py`
- [x] 3.3 Botón «Hoy» (reglas H1-H4, H7-H10) con el ajuste «Palabras nuevas por sesión» en la zona del
  tutor. Tests 40-49 y 51-53, y prueba de humo (17-11-2026, Sonnet): el botón «Hoy» (o «Hoy · hecha») está en la casa del perfil y en Modo Docente.
  Orden fijo Recordamos → Palabra nueva → Jugamos → Cierre; cada parte se monta al entrar y tiene «Saltar esta parte». Qué entra en cada parte (funciones puras
  `cupoNuevas`, `nuevasPorPresentar`, `recordamosHoy`, `jugamosHoy`, `colaTareas`) en `src/js/34-hoy.js`; el recorrido en `src/js/46-hoy.js`; las tareas y la
  presentación reutilizan sus pantallas (`48-tareas.js`, `45-semana.js`). `montarJuego` (botón «Jugamos» de la semana) usa ahora `colaTareas`. Modo Docente: muestra de 2 + 1 + 2 y no guarda.
  Zona del tutor: «Palabras nuevas por sesión» (1 o 2) → `ajustes.nuevas`. Al terminar se apunta `perfil.ses`. Con la semana de ejemplo de `docs/pedagogia.md` sale día a día lo mismo que dice la tabla.
  Cierre = **primera versión**: solo las palabras nuevas de hoy con su gesto (falta lo de enseñar las que han subido de paso, paso 3.4). `sw.js` = `lexi-pwa-15`.
  Tests: `node tests/test_hoy.js` (40-49, 52 y 53; usa las 60 fichas de `docs/`) y `tests/humo.py` (sesión completa con valoración, en Docente, Familias y Modo Docente). **Para probar:** en una clase, pulsa «Hoy»; el primer día salen 2 palabras nuevas. Hasta que se pasen las semanas 2 a 10 a `src/js/palabras/` solo existen las 6 de la semana 1; con ellas la sesión se queda corta
- [x] 3.4 Cierre y segundo significado (H5, H6). Test 50 (17-11-2026, Sonnet): el cierre enseña las palabras nuevas de hoy con su gesto y, debajo, «Hoy han crecido» con la planta de las que han subido de paso (se compara con el paso al empezar la sesión, `HOY.e0`); las que bajan no salen, y si no hay nada que decir el cierre no sale. «También quiere decir…» sale una sola vez, tras la tarea, solo en «Recordamos» y con la palabra en «La entendemos» o «La usamos» (`ov` de datos v4, sin migración nueva). Funciones puras `muestraOtro`, `conOtroVisto`, `subieronHoy` en `src/js/34-hoy.js`; `otroVisto` en `20-datos.js`; pantalla en `48-tareas.js`, cierre en `46-hoy.js`. `sw.js` = `lexi-pwa-17`. Tests: `node tests/test_hoy.js` (50 y 50b) y `tests/humo.py`. **Para probar:** en «Hoy», cuando una palabra con segundo significado (de la semana 1: observar, comparar, ordenar, enorme, frágil, curioso) llegue a «La entendemos» y vuelva en «Recordamos», tras la tarea sale «También quiere decir…»; al final de una sesión en la que alguna suba de paso, el cierre la enseña
- [x] 3.5 Muro de palabras de la clase con el paso de cada una: hecho en el paso 5.4 (17-11-2026)

## Fase 4 · Contenido de 1.º y 2.º · Fable u Opus, esfuerzo alto
- [x] Escribir las semanas 2 a 10 (54 palabras) y sus peticiones de imágenes (13-11-2026, Fable)
- [x] Iván revisa las semanas 2 a 10 y contesta a los puntos 1 a 6 (15-11-2026): único cambio,
  `distinto` → `amable`. El comprobador pasa (60 palabras, sin errores)
- [x] Revisión independiente de las 54 fichas (17-11-2026, Sonnet, esfuerzo medio): propuesta en
  `docs/revision-fichas.md` (5 fallos de redacción, 11 palabras difíciles, 5 frases a simplificar,
  5 grupos nuevos de gestos que se confunden). **Iván dijo «sí a todo» el 18-11-2026 y se aplicó entero**
  en `docs/semana-02` a `10` y en las peticiones 2, 3, 4, 6 y 10 de `docs/imagenes.md` (29 cambios; comprobador y
  `test_contenido` sin fallos). Salvo dos retoques: `elegir` → «Solo quedaba un yogur y elegí cuál quería» (la
  propuesta no era un uso de la palabra) y gesto de `ser vivo` → mano en la barriga (el de abrir brazos era el de `enorme`)
- [x] Campo `pregunta` (punto 3) (18-11-2026, Opus): 14 fichas en `docs/semana-NN.md` — primero «¿Va primero?»,
  después «¿Está bien dicho con «después»?», finalmente «¿Es lo último?», parecido/diferente «¿Son parecidos?» /
  «¿Son diferentes?», necesario «¿Es necesario?», necesitar «¿Lo necesita de verdad?» y los 7 nombres «¿Es un/una…?»
  (las que proponían las notas de cada semana). `ejemplo` la usa y su respuesta dice «Sí» / «No»
  (`48-tareas.js`); comprobador en `tools/reglas-ficha.js`; tests en `test_docs.js` y `test_tareas.js`. `sw.js` =
  `lexi-pwa-19`. Se verá en pantalla cuando las semanas 2 a 10 pasen a `src/js/palabras/` (la semana 1 no la necesita)
- [x] Semana 4 en la app (23-11-2026, Sonnet): 6 imágenes del zip de Iván (ya en 4:3, sin recortar) a `img/palabras/` y las 6 fichas copiadas tal cual de `docs/semana-04.md` a `src/js/palabras/s04-<id>.js`. `sw.js` = `lexi-pwa-27`. Tests y prueba de humo pasan. La semana 3 sigue sin imágenes
- [x] Semana 3 en la app (23-11-2026, Sonnet): 6 imágenes del zip de Iván (1200×900, webp <90 KB) a `img/palabras/` y las 6 fichas copiadas tal cual de `docs/semana-03.md` a `src/js/palabras/s03-<id>.js`. `sw.js` = `lexi-pwa-28`. Tests y prueba de humo pasan.
- [x] Semana 6 en la app (23-11-2026, Sonnet): 6 imágenes del zip de Iván (1600×1200, sin recortar) y las 6 fichas copiadas de `docs/semana-06.md` a `src/js/palabras/s06-<id>.js`. `sw.js` = `lexi-pwa-30`. Tests y prueba de humo pasan
- [x] Semana 5 en la app (23-11-2026, Sonnet): 6 imágenes corregidas de Iván (1448×1086 reducidas a 1200×900, <90 KB) a `img/palabras/` y las 6 fichas copiadas tal cual de `docs/semana-05.md` a `src/js/palabras/s05-<id>.js`. `sw.js` = `lexi-pwa-1`. Tests y prueba de humo pasan.
- [x] Semana 2, imágenes cambiadas (23-11-2026, Sonnet): Iván mandó un zip nuevo y **los nombres de los archivos no coincidían con el dibujo**; se colocó por lo que se ve: `senalar`, `describir` y `valiente` (misma), `diminuto` (venía como `completar.png`) y `veloz` (venía como `diminuto.png`). **`completar` se queda con la imagen antigua** (el zip no traía el puzle; estilo distinto al resto, a repetir cuando Iván pueda). `veloz.png` del zip era una niña mirando una mariquita (`observar`, semana 1): no se usó. `sw.js` = `lexi-pwa-31`
- [x] Semana 7 en la app (23-11-2026, Opus): 6 imágenes del zip de Iván (1448×1086 reducidas a 1200×900, webp <90 KB; nombres correctos) y las 6 fichas copiadas tal cual de `docs/semana-07.md` a `src/js/palabras/s07-<id>.js`. `sw.js` = `lexi-pwa-36`. Tests y prueba de humo pasan. Diferencias con la escena, a repetir si Iván quiere: `necesario` (el dibujo ya está pintado y el vaso vacío, sin la hermana; la escena dice que no sale ningún color), `sencillo` (no sale el hermano pequeño), `repetir` (bocadillos de pensamiento con un paisaje en vez de bocadillos de habla)
- [x] Semana 8 en la app (23-11-2026, Sonnet): 6 imágenes del zip de Iván (1448×1086 a 1200×900, webp <90 KB; nombres correctos, `problema` y `solucion` con la misma niña y el mismo árbol) y las 6 fichas copiadas tal cual de `docs/semana-08.md` a `src/js/palabras/s08-<id>.js`. `sw.js` = `lexi-pwa-37`. Tests y prueba de humo pasan
- [x] Semana 9 en la app (23-11-2026, Sonnet): 6 imágenes de Iván (1448×1086 a 1200×900, webp <90 KB; llegaron sin nombre y se colocaron por lo que se ve; la de `respetar` trae una flecha blanca dibujada sobre el niño que se pone el último) y las 6 fichas copiadas tal cual de `docs/semana-09.md` a `src/js/palabras/s09-<id>.js`. `sw.js` = `lexi-pwa-38`. Tests y prueba de humo pasan
- [x] `necesario` (semana 7) sustituida por la nueva de Iván (23-11-2026): papel en blanco, pincel y la hermana con el vaso de agua; ya encaja con la escena
- [x] Semana 10 en la app (23-11-2026, Sonnet): 6 imágenes del zip de Iván (1448×1086 a 1200×900, webp <90 KB; nombres correctos) y las 6 fichas copiadas tal cual de `docs/semana-10.md` a `src/js/palabras/s10-<id>.js`. `sw.js` = `lexi-pwa-41`. Tests y prueba de humo pasan. **Las 60 palabras de 1.º ya están en la app.**
- [x] Imágenes de la semana 1 sustituidas por las nuevas de Iván (23-11-2026, Sonnet): 6 webp 1200×900 <90 KB (reducidas desde 1448×1086, mismo 4:3). `sw.js` = `lexi-pwa-30`.
- [x] Semana 2 en la app (22-11-2026, Sonnet): imágenes de la petición 2 subidas a `img/palabras/` (webp 1200×900, <90 KB) y las 6 fichas
  copiadas tal cual de `docs/semana-02.md` a `src/js/palabras/s02-<id>.js`. Recortadas a 4:3: `senalar` pierde los pies, `completar` y
  `diminuto` algo de pelo. `veloz` sale con un perro de pelo corto, no un galgo. Iván mandó `describir` dos veces; se usó la del conserje
  con credencial (la otra tenía restos raros en la mochila). Con `diminuto` en la app, en Modo Docente `enorme` ya pregunta «lo contrario
  de» (test 69): se ajustó el test 71. `sw.js` = `lexi-pwa-26`. Todos los tests y la prueba de humo pasan. Pendiente: que Iván pruebe la semana 2 en clase
- [x] **1.º pasa a 30 semanas** (una por avance del jardín, `docs/jardines.md`): lista de las semanas 11 a 30
  (120 palabras) en `docs/lista-1-semanas-11-30.md` (23-11-2026, Opus). Iván delegó el criterio: lista aprobada.
  No choca con ninguna palabra de 1.º ni de 2.º. Semanas 15, 20, 25 y 30 enteras de Medio
- [ ] Fichas de las semanas 11 a 30 de dos en dos (11-12, 13-14…), con el comprobador en cada tanda, y sus
  peticiones de imágenes (Fable u Opus, esfuerzo alto; chat nuevo cada 4 o 6 semanas). Notas para
  escribirlas al final de la lista. Después: revisión por Sonnet y tabla del apartado 8 de `docs/pedagogia.md`
  - [x] Semanas 11 y 12 (23-11-2026, Opus): `docs/semana-11.md` y `docs/semana-12.md`, peticiones S11 y S12
    en `docs/imagenes.md`. El comprobador pasa (72 palabras de 1.º). `PAQUETE_1` (`src/js/32-eleccion.js`) ya
    lleva las 12 nuevas: por eso, hasta que estén en la app, `señalar` pierde su pregunta de `relaciona`
    («marcar») y `unir` solo pregunta «juntar». Tests ajustados a 72 palabras (`test_docs`, `test_explorar`,
    `test_hoja`). `sw.js` = `lexi-pwa-43`. **Para Iván (puntos 69 a 71, si dice que no se cambia):**
    69) segundos significados que no estaban en la lista: `pesado` (alguien que molesta) y `entre` (entre
    todos); 70) `sep` nuevos: `tachar-marcar` y `pesado-ligero` (días distintos); 71) sin contraria
    `emocionado` y `tímido`, y sin parecida `pesado` y `caluroso` (las que sirven son de su familia).
    **Iván dijo sí a los puntos 69 a 71 (23-11-2026).**
  - [x] Semanas 13 y 14 (23-11-2026, Opus): `docs/semana-13.md` y `docs/semana-14.md`, peticiones S13 y S14.
    Comprobador: 84 palabras de 1.º, sin errores. `PAQUETE_1` con las 12 nuevas (la pregunta «repartir» de
    `compartir` espera a que se presente). Tests que contaban palabras ahora las sacan de `docs/`
    (`test_docs`, `test_hoja`, `test_explorar`); `test_hoy` usa solo las semanas 1 a 10 (su simulación es
    de ese paquete). `sw.js` = `lexi-pwa-45`. Mismos criterios que en 69-71: `sep` en las parejas de
    contrarias (faltar-sobrar, ruidoso-silencioso, gracioso-serio), segundos significados de `faltar` (no
    ir a clase) y `serio` (un problema serio). Al pasar `repartir` a la app, añadir `clasificar-repartir`
    a `GESTOS_PARECIDOS`
  - [x] Semanas 15 y 16 (23-11-2026, Opus): `docs/semana-15.md` (Medio: respirar, saborear, articulación,
    higiene, descansar, saludable) y `docs/semana-16.md` (adivinar, decidir, agradable, desagradable,
    furioso, norma), peticiones S15 y S16. Comprobador: 96 palabras de 1.º, sin errores. `PAQUETE_1` con las
    12 nuevas. `sw.js` = `lexi-pwa-46`. **Para Iván (puntos 72 y 73; si dice que no, se cambia):**
    72) `agradable` y `desagradable` son de la misma familia, así que no se preguntan una a otra en
    `relaciona` (cada una en `rel.mas` de la otra; preguntan «que da gusto» y «molesto»); 73) `furioso` no
    lleva `tranquilo` de contraria porque ya es la pregunta de `nervioso`. Gestos a vigilar (notas de cada
    semana): respirar/ser vivo, saborear/alimento, desagradable/ruidoso
  - [x] Semanas 17 y 18 (24-11-2026, Opus): `docs/semana-17.md` (cantidad, mitad, doble, lleno, vacío,
    equipo) y `docs/semana-18.md` (intentar, equivocarse, complicado, útil, frustrado, esforzarse),
    peticiones S17 y S18. Comprobador: 108 palabras de 1.º, sin errores. `PAQUETE_1` con las 12 nuevas
    (`sencillo` pierde la pregunta «complicado» hasta presentarla). `sw.js` = `lexi-pwa-47`. Tests y
    prueba de humo pasan. **Para Iván (puntos 74 a 78; si dice que no, se cambia):** 74) `lleno` lleva
    segundo significado («¡Estoy lleno!» de comer); 75) `útil` no pregunta «necesario» (no significan lo
    mismo): pregunta «que sirve»; 76) `sep` nuevos: `mitad-doble`, `lleno-vacio` e `intentar-esforzarse`;
    77) `mitad` y `doble` no se preguntan una a otra, y `frustrado` no tiene pregunta de `relaciona`;
    78) `esforzarse` en el bloque «Para convivir» (o «Cómo nos sentimos»)
  - [x] Semanas 19 y 20 (24-11-2026, Opus): `docs/semana-19.md` (antes, durante, continuar, recto, torcido,
    aburrido) y `docs/semana-20.md` (Medio: doméstico, salvaje, nacer, semilla, raíz, refugio), peticiones
    S19 y S20. Comprobador: 120 palabras de 1.º, sin errores. `PAQUETE_1` con las 12 nuevas (`después` pierde
    la pregunta «antes» hasta presentarla). `doméstico` y `salvaje` llevan `pregunta` (añadidas a `CON_PREG` de
    `test_docs`). `sw.js` = `lexi-pwa-48`. **Para Iván (puntos 79 a 82; si dice que no, se cambia):**
    79) segundos significados nuevos: `antes` («hace tiempo») y `aburrido` («una película aburrida»);
    80) `sep` nuevos: `antes-durante`, `recto-torcido` y `domestico-salvaje`; 81) `aburrido` no lleva
    `curioso` de contraria (no lo es): pregunta «entretenido»; `durante` sin preguntas de `relaciona`
    (`mientras` es de 2.º); 82) `nacer` lleva `morir` de contraria (la del libro de Medio); si no, a `rel.mas`
  - [x] Semanas 21 y 22 (24-11-2026, Opus): `docs/semana-21.md` (opinar, proponer, importante, valioso,
    celoso, incluir) y `docs/semana-22.md` (fijarse, detalle, idea, extraño, único, confundido), peticiones
    S21 y S22. Comprobador: 132 palabras de 1.º, sin errores. `PAQUETE_1` con las 12 nuevas (`observar`
    pierde la pregunta «fijarse» hasta presentarla). `detalle` e `idea` llevan `pregunta`. `sw.js` =
    `lexi-pwa-49`. Tests y prueba de humo pasan. **Para Iván (puntos 83 a 86; si dice que no, se cambia):**
    83) `sep` nuevos: `opinar-proponer`, `importante-valioso` y `extrano-unico`; 84) sin preguntas de
    `relaciona`: `celoso`, `detalle` e `idea` (les quedan `acaba` y `habla`); `valioso` solo pregunta «como
    un tesoro»; 85) `único` pregunta «lo contrario de repetido» y `extraño` «lo contrario de normal»;
    86) `celoso` con la escena del hermanito recién nacido (el docente puede escoger otro contexto si
    hace falta en su clase)
  - [x] Semanas 23 y 24 (24-11-2026, Opus): `docs/semana-23.md` (colocar, serie, entero, estropeado,
    desanimado, consolar) y `docs/semana-24.md` (construir, mezclar, decorar, profundo, puntiagudo,
    acompañar), peticiones S23 y S24. Comprobador: 144 palabras de 1.º, sin errores. `PAQUETE_1` con las
    12 nuevas (`ordenar` pierde sus preguntas «colocar» y «mezclar» hasta presentarlas). `serie` lleva
    `pregunta`. `sw.js` = `lexi-pwa-50`. Tests y prueba de humo pasan. `desanimado` y `consolar` son la
    misma historia (Pablo y Nora): las imágenes, con los mismos niños. **Para Iván (puntos 87 a 90; si
    dice que no, se cambia):** 87) segundo significado nuevo de `serie` (la de la tele); 88) `sep` nuevo:
    `entero-estropeado`; 89) sin preguntas de `relaciona`: `serie` y `consolar`; sin contraria
    `profundo`, `puntiagudo` y `desanimado` (las que sirven son de su familia o no valen siempre);
    90) propuesta aparte, que toca la semana 1: pasar `colocar` de `rel.parecida` a `rel.mas` en
    `ordenar`, porque ahora enseñamos que no son lo mismo
  - [x] Semanas 25 y 26 (24-11-2026, Opus): `docs/semana-25.md` (Medio: objeto, material, natural,
    artificial, impermeable, máquina) y `docs/semana-26.md` (imitar, crear, cómodo, apretado, solo,
    educado), peticiones S25 y S26. Comprobador: 156 palabras de 1.º, sin errores. `PAQUETE_1` con las
    12 nuevas (`amable` pierde la pregunta «educado» hasta presentarla). Los tres nombres y `natural`,
    `artificial` e `impermeable` llevan `pregunta` (las tres cualidades, añadidas a `CON_PREG` de
    `test_docs`). `sw.js` = `lexi-pwa-51`. Tests y prueba de humo pasan. **Para Iván (puntos 91 a 94;
    si dice que no, se cambia):** 91) `sep` nuevos: `objeto-material`, `natural-artificial`,
    `imitar-crear` y `comodo-apretado`; 92) segundo significado nuevo de `impermeable` (el abrigo para
    la lluvia); 93) `crear` no lleva `imaginar` de parecida, como decía la lista (no significan lo
    mismo: va a `rel.mas`); pregunta «lo contrario de copiar», igual que `inventar` de 2.º («También
    vale»); 94) sin preguntas de `relaciona`: `material` y `cómodo`; `apretado` no pregunta «justo»
    (es de 2.º con otro significado). Propuesta aparte, que toca la semana 9: pasar `educado` de
    `rel.parecida` a `rel.mas` en `amable`, porque ahora enseñamos que no son lo mismo
  - [x] Semanas 27 y 28 (24-11-2026, Opus): `docs/semana-27.md` (practicar, mejorar, concentrarse,
    abundante, escaso, animar) y `docs/semana-28.md` (respuesta, resultado, maduro, fresco, perdonar,
    cariñoso), peticiones S27 y S28. Comprobador: 168 palabras de 1.º, sin errores. `PAQUETE_1` con las
    12 nuevas (`solución` pierde la pregunta «respuesta» y `amable` la de «cariñoso» hasta presentarlas).
    `respuesta` y `resultado` llevan `pregunta`. `sw.js` = `lexi-pwa-52`. Tests y prueba de humo pasan.
    **Para Iván (puntos 95 a 98; si dice que no, se cambia):** 95) `sep` nuevos: `practicar-mejorar`,
    `abundante-escaso` y `respuesta-resultado`; 96) segundo significado nuevo de `mejorar` (ponerse bien
    de salud); 97) `resultado` sin preguntas de `relaciona`; `concentrarse` solo pregunta «lo contrario
    de distraerse» («prestar atención» es la de `fijarse`); `maduro` pregunta «lo contrario de verde»;
    98) propuesta aparte, junto con la del punto 94: dejar a `amable` solo con «lo contrario de
    antipático» y pasar `cariñoso` y `educado` a su `rel.mas`, porque ahora enseñamos que no son lo mismo
  - [x] Semanas 29 y 30 (24-11-2026, Opus): `docs/semana-29.md` (plan, además, soleado, nublado, atento,
    confiar) y `docs/semana-30.md` (Medio: planeta, medio ambiente, contaminar, residuo, reciclar, ahorrar),
    peticiones S29 y S30. Comprobador: **180 palabras de 1.º, sin errores: el paquete de 1.º está escrito
    entero.** `PAQUETE_1` con las 12 nuevas (`cuidadoso` pierde la pregunta «atento» hasta presentarla).
    `plan`, `además`, `planeta`, `medio ambiente` y `residuo` llevan `pregunta`. Tabla del apartado 8 de
    `docs/pedagogia.md` puesta al día (30 semanas). `sw.js` = `lexi-pwa-53`. Tests y prueba de humo pasan.
    **Para Iván (puntos 99 a 102; si dice que no, se cambia):** 99) `atento` va en el bloque «Para pensar»
    (con observar, fijarse y concentrarse), no en convivir, y lleva segundo significado nuevo (alguien
    atento con los demás); 100) segundo significado nuevo de `ahorrar` (la hucha); `sep` nuevos:
    `soleado-nublado` y `planeta-medio-ambiente`; 101) sin preguntas de `relaciona`: `reciclar`;
    `contaminar` sin contraria (solo «ensuciar»); `ahorrar` pregunta «lo contrario de malgastar»;
    102) `medio ambiente` y `residuo` de nivel 3, como `articulación`
  - [x] Revisión independiente de las semanas 11 a 30 (24-11-2026, Sonnet, esfuerzo medio): propuesta en
    `docs/revision-fichas-11-30.md` (9 fallos A, 20 mejoras B, 3 puntos de gestos y 8 detalles C; puntos
    R1 a R40). **Solo propone: no se ha cambiado ninguna ficha de las semanas 11 a 30.** Incluye los puntos
    72 a 102, que están cumplidos. **Iván dijo «sí a todo» el 24-11-2026 a los puntos 72 a 102**, y de
    ellos los dos que tocaban fichas viejas se aplicaron ya: 90 (`colocar` pasa a `rel.mas` en `ordenar`) y
    98 (`cariñoso` y `educado` pasan a `rel.mas` en `amable`), en las fichas, en `src/js/palabras/`, en
    `docs/tareas-gesto-relaciona.md` y en `tests/test_contenido.js` (la prueba de «`rel.mas` repetido»
    usaba `colocar`). Todos los tests y la prueba de humo pasan. `sw.js` = `lexi-pwa-55`
  - [x] **Iván dijo «sí a todo» a R1 a R40 (24-11-2026) y se aplicaron** (Sonnet, esfuerzo medio) en
    `docs/semana-11.md` … `semana-30.md`: 52 retoques de texto y 8 gestos (R30 y R31). R32: parejas nuevas en
    `GESTOS_PARECIDOS` (`src/js/32-eleccion.js`). Sin cambio, porque eran avisos: R33 (nombres repetidos: el
    docente puede cambiarlos), R34, R36 y los avisos de R39 y R40 (colores de contenedores, 2.º significado de
    `estropeado`, no-ejemplos que pueden señalar a una familia). Comprobador, todos los tests y la prueba de
    humo pasan. `sw.js` = `lexi-pwa-56`
  - [ ] Pasar las semanas 11 y 12 a `src/js/palabras/` cuando lleguen sus imágenes (Sonnet)
- [x] Paquete de 2.º: lista aprobada por Iván (15-11-2026) con 6 cambios, en `docs/lista-2-borrador.md`
- [x] Paquete de 2.º, **diseño** (15-11-2026, Fable, esfuerzo alto; sin programar nada):
  `docs/segundo.md` (pieza de la semana, reglas P1-P8; tarea `familia`, F1-F10; curso del perfil,
  C1-C4; datos; tests 118-140)
- [x] Iván aprueba los puntos 29 a 35 (15-11-2026)
**Se retoma el 02-12-2026 (decisión de Iván).** Estaba apartado hasta el curso 2027-28. Iván aprueba
los puntos 41 a 53 y decide que **2.º tenga 30 semanas, como 1.º** (una por avance de su jardín): las
10 de la lista aprobada y 20 más (120 palabras y 20 piezas nuevas).
- [ ] 2.1 Contenido: `docs/2-semana-NN.md`, de dos en dos semanas, cada una con sus 6 fichas, su pieza
  y su petición de imágenes · Fable u Opus, esfuerzo alto
  - [x] Semanas 1 y 2 (15-11-2026, Fable): `docs/2-semana-01.md` (pieza `contrarias`) y
    `docs/2-semana-02.md` (pieza `cion`); peticiones de imágenes 11 y 12 en `docs/imagenes.md`.
    Llevan `fam` 8 de las 12 (sin ella: resolver, estrecho, estimar, exacto). **Aprobadas por Iván
    el 15-11-2026** (puntos 36 a 40). Faltan sus imágenes (peticiones 11 y 12)
  - [x] Comprobador ampliado (15-11-2026): `tools/validar-docs.js` lee también `docs/2-semana-NN.md`
    (curso, una pieza por semana, `fam`, piezas, ids únicos entre cursos). Reglas en
    `tools/reglas-ficha.js` (`revisaFam`, `revisaPieza`, `idsRepetidos`). Tests 135-137 en
    `node tests/test_docs.js` (27 comprobaciones). Normas de 2.º añadidas a `docs/pedagogia.md` (apartado 7)
  - [x] Semanas 3 y 4 (15-11-2026, Fable): `docs/2-semana-03.md` (pieza `or`) y `docs/2-semana-04.md`
    (pieza `parecidas`); peticiones de imágenes 13 y 14. Llevan `fam` 7 de las 12 (sin ella: rígido,
    generoso, consultar, transparente, opaco). El comprobador pasa: 84 palabras y 4 piezas.
    **Pendiente de la revisión de Iván** (ver «Para decidir», puntos 41 a 46)
  - [x] Semanas 5 y 6 (15-11-2026, Fable): `docs/2-semana-05.md` (pieza `enlaces`) y `docs/2-semana-06.md`
    (pieza `re`); peticiones de imágenes 15 y 16. Llevan `fam` 8 de las 12 (sin ella: mientras, en
    cambio, por eso, húmedo). El comprobador pasa: 96 palabras y 6 piezas.
    **Pendiente de la revisión de Iván** (ver «Para decidir», puntos 47 a 53)
  - [x] Semanas 7 y 8 (02-12-2026, Opus): `docs/2-semana-07.md` (pieza `des`) y `docs/2-semana-08.md`
    (pieza `in`); peticiones de imágenes 17 y 18. Llevan `fam` 9 de las 12 (sin ella: causa,
    consecuencia, ejemplo). El comprobador pasa: 228 palabras y 8 piezas. De paso, lo que dejaban
    preparado las notas de la semana 5: «desagradecido» entra en `fam` de `agradecido` (pieza `des`) y
    las 5 preguntas del punto 53 ya están en las fichas. `test_docs` y `test_contenido` pasan.
    **Puntos 103 a 107, aprobados por Iván («sí a todo», 02-12-2026):** 103) la pieza `des-` suma desatar,
    descolocar y desagradable a deshacer, desordenar y desunir; 104) la pieza `in-, im-` suma incómodo
    e inútil (de `cómodo` y `útil`, 1.º); 105) parejas con la misma historia: `posible`-`imposible`
    (Lola y los saltos), `causa`-`consecuencia` (Bruno y la ventana) y `visible`-`invisible` (Nerea);
    106) los ejemplos de `causa` y `consecuencia` son parejas con flecha («Pisar un charco → los
    calcetines mojados»); 107) `ejemplo` no lleva tarea `familia` ni pregunta de `relaciona`, y
    `rehacer` comparte con `repetir` la pregunta «volver a hacer» («También vale»)
  - [x] Semanas 9 y 10 (02-12-2026, Opus): `docs/2-semana-09.md` (pieza `oso`) y `docs/2-semana-10.md`
    (pieza `ero`); peticiones de imágenes 19 y 20. Llevan `fam` 5 de las 12 (sin ella: convencer,
    peligroso, herramienta, oficio, sólido, líquido, localidad). El comprobador pasa: 240 palabras y 10
    piezas; **las 60 fichas de la lista de 2.º están escritas** (37 con `fam`). De paso, como decían las
    notas de la semana 4: «vergonzoso» entra en `fam` de `avergonzado` (pieza `oso`). Todos los tests pasan.
    **Puntos 108 a 113, aprobados por Iván («sí a todo», 02-12-2026):** 108) la pieza `-oso` suma ruidoso (1.º)
    a los cinco aprobados, y la `-ero, -era` suma cartero; 109) parejas con la misma historia:
    `peligroso`-`seguro` (Sergio y la pelota en la carretera) y `sólido`-`líquido` (Vera y el cubito que
    se derrite); 110) `sólido` y `líquido` **no** se preguntan como contrarias en `relaciona` (también
    está el gas); `peligroso` y `seguro`, sí; 111) segundos significados: `acordar` («acordarse» =
    recordar), `seguro` («estoy seguro»), `justo` («justo a las nueve») y `sólido` («una casa sólida»);
    112) bloques: acordar, convencer, disculparse y justo en «Para convivir»; la semana 10 entera en
    «El mundo que nos rodea», como la 10 de 1.º; 113) `herramienta` se queda sin `fam` y sin pregunta
    de `relaciona` (le quedan `acaba` y `habla`)
  - [ ] **Lista de las semanas 11 a 30 de 2.º** (120 palabras y 20 piezas) en `docs/lista-2-semanas-11-30.md`,
    con los criterios de la lista de 1.º (`docs/lista-1-semanas-11-30.md`): sin repetir ninguna de las 180
    de 1.º ni de las 60 de 2.º, y cada pieza con ejemplos que se desmonten (P6). Plan corto y esperar el sí
    de Iván · Opus o Fable, esfuerzo alto
    - [x] **Borrador escrito** (02-12-2026, Opus): tabla, las 20 piezas con ancla y ejemplos, notas.
      Comprobado con un script: ninguna repite palabra, `fam` ni ejemplo de pieza.
    - [x] **Iván dijo «sí a todo» (02-12-2026)**: lista aprobada y puntos 114 a 120 (tipos de pieza nuevos
      `compuesta` y `significados`, dichos, `-ero` otra vez, gentilicios, temas de Medio, pistas de `rel`).
      Se queda `vivíparo`.
  - [ ] Fichas de las semanas 11 a 30 de 2.º, de dos en dos, y una revisión independiente por Sonnet al final
    - [x] Semanas 11 y 12 (02-12-2026, Opus): `docs/2-semana-11.md` (pieza `ito`) y `docs/2-semana-12.md`
      (pieza `mente`); peticiones de imágenes 21 y 22. Llevan `fam` 7 de las 12 (sin ella: anterior,
      posterior, trazar, repasar, harto). Comprobador: 252 palabras y 12 piezas, sin errores. Parejas con
      la misma historia: `anterior`-`posterior` (la fila del comedor) y `agil`-`torpe` (el circuito).
      Punto 119 aplicado: «agrupar» pasa a `rel.mas` de `clasificar` (también en `src/`, `sw.js` =
      `lexi-pwa-62`), «repasar» a `rel.mas` de `revisar`; punto 120: «anterior» sale de la familia de
      `antes`. `torpe` se dice con «está» (un momento, no cómo es alguien). Todos los tests y la prueba
      de humo pasan
    - [x] Semanas 13 y 14 (02-12-2026, Opus): `docs/2-semana-13.md` (pieza `a-en`) y `docs/2-semana-14.md`
      (pieza `ista`); peticiones de imágenes 23 y 24. Llevan `fam` 4 de las 12 (olvidar, dulce, artista,
      flojo). Comprobador: 264 palabras y 14 piezas, sin errores; todos los tests pasan. Punto 119:
      `recordar` no cambia (`olvidar` y `recordar` se preguntan la una a la otra) y en `practicar` (1.º,
      semana 27) «ensayar» pasa a `rel.mas`. Solo `docs/`: nada cambia en la app.
      **Para Iván (puntos 121 a 125; si dice que no, se cambia):** 121) en la pieza `a-, en-` se quita
      «amargo → amargar» (no se desmonta: amargo ya empieza por a) y entra «corto → acortar»; la ancla
      es solo `dulce`; 122) segundos significados nuevos: `descomponer` (la fruta que se pudre) y `dulce`
      (una persona dulce); 123) parejas con la misma historia: `dulce`-`amargo` (Sara y su abuela, el
      bizcocho) y `tenso`-`flojo` (Jorge y su padre, la tienda de campaña); 124) sin preguntas de
      `relaciona`: `memorizar` y `artista`; `flojo` pregunta también «lo contrario de apretado»;
      125) `presumido`, `tenso` y `flojo` se dicen con «está» (un momento, no cómo es alguien)
    - [x] Semanas 15 y 16 (02-12-2026, Opus): `docs/2-semana-15.md` (Medio: los animales; pieza
      `contrarias-animales`) y `docs/2-semana-16.md` (pieza `on`); peticiones de imágenes 25 y 26. Llevan
      `fam` 5 de las 12 (vertebrado, invertebrado, carnívoro, exagerar, fino). Comprobador: 276 palabras y
      16 piezas, sin errores; todos los tests pasan. Solo `docs/`.
      **Para Iván (puntos 126 a 129; si dice que no, se cambia):** 126) cuatro parejas con la misma
      historia: `vertebrado`-`invertebrado` (Leo en el museo y el caracol), `ovíparo`-`vivíparo` (Paula en
      la granja), `herbívoro`-`carnívoro` (Ana y su abuelo en el zoo) y `grueso`-`fino` (Iris y su abuelo
      en el desayuno); 127) `vertebrado` e `invertebrado` no se preguntan la una a la otra (misma familia,
      como `visible`-`invisible`); `herbívoro` y `carnívoro` sí, aunque existan los omnívoros (son como
      frío y caliente con «templado»; «omnívoro» sale en la pieza); 128) segundo significado de `fino`
      (persona educada); `travieso` se dice con «está» y su sentido separa la travesura de hacer daño;
      129) en la pieza `-ón, -azo, -aza` la idea dice «muy grande o muy fuerte», por «golazo»
    - [x] Semanas 17 y 18 (02-12-2026, Opus): `docs/2-semana-17.md` (pieza `compuestas`, tipo nuevo
      `compuesta`) y `docs/2-semana-18.md` (pieza `parecidas-dos`); peticiones de imágenes 27 y 28. Llevan
      `fam` 2 de las 12 (localizar, rugoso). Comprobador: 288 palabras y 18 piezas, sin errores; todos los
      tests y la prueba de humo pasan. El comprobador acepta los tipos `compuesta` y `significados` (punto
      114) y `docs/segundo.md` los lista. Punto 119: «acertar» pasa a `rel.mas` de `adivinar` (1.º, semana
      16, solo `docs/`) y «liso» a `rel.mas` de `suave` (1.º, semana 4, también en `src/`; `sw.js` =
      `lexi-pwa-63`); `localizar` pregunta «encontrar dónde está» para no chocar con `descubrir`.
      **Para Iván (puntos 130 a 134; si dice que no, se cambia):** 130) parejas con la misma historia:
      `horizontal`-`vertical` (Óscar y su madre en la playa: la toalla y la sombrilla) y `liso`-`rugoso`
      (Elena y su abuelo en el río: la piedra y la corteza); 131) segundos significados: `satisfecho`
      (haber comido bastante) y `liso` (el pelo liso); 132) `satisfecho` pregunta «lo contrario de
      decepcionado»; `rugoso` comparte «lo contrario de liso» con `áspero` («También vale»);
      133) `instrucción` sin pregunta de `relaciona` («orden» se confunde con `ordenar`); 134) la familia
      de `rugoso` es «arruga, arrugado» (rugoso = con arrugas), con «rugir» y «rueda» de intrusas
    - [x] Semanas 19 y 20 (02-12-2026, Opus): `docs/2-semana-19.md` (pieza `mal-bien`) y `docs/2-semana-20.md`
      (Medio: las plantas y el campo; pieza `al`); peticiones de imágenes 29 y 30. Llevan `fam` 3 de las 12
      (malgastar, fruto, olivo). Comprobador: 300 palabras y 20 piezas, sin errores; `test_docs` y
      `test_contenido` pasan. Solo `docs/`: nada cambia en la app. Punto 119: «malgastar», «caro», «egoísta»
      y «tallo» ya eran contrarias de verdad o estaban en `rel.mas`: no cambia ninguna ficha hecha.
      **Para Iván (puntos 135 a 139; si dice que no, se cambia):** 135) parejas con la misma historia:
      `caro`-`barato` (Nora y su madre buscan un patinete: juguetería y mercadillo) y `olivo`-`cosecha`
      (Rocío y su abuelo: el olivo y la recogida de la aceituna; no son contrarias, pero van seguidas);
      136) en la pieza `mal-, bien-`, «bienvenido» sale de «venido» para que se desmonte; 137) `tallo`
      cuenta el tronco como un tallo duro (lo dice un ejemplo, para comentarlo); 138) `egoísta` se dice
      con «ha sido» (lo que hizo), no «es»; 139) segundo significado de `cosecha` (lo que se recoge) y
      sin preguntas de `relaciona`: `cifra`, `docena` (su parecida sería «doce», de su familia), `tallo`,
      `fruto` y `olivo`
    - [x] Semanas 21 y 22 (02-12-2026, Opus): `docs/2-semana-21.md` (pieza `significados`, tipo nuevo) y
      `docs/2-semana-22.md` (pieza `ero-guardar`, `-ero, -era` otra vez); peticiones de imágenes 31 y 32.
      Llevan `fam` 2 de las 12 (par, despistado). Comprobador: 312 palabras y 22 piezas, sin errores;
      todos los tests y la prueba de humo pasan. Puntos 119 y 120 aplicados (abajo). `sw.js` = `lexi-pwa-64`.
      **Para Iván (puntos 140 a 145; si dice que no, se cambia):** 140) parejas con la misma historia:
      `par`-`impar` (Educación Física con el mismo maestro: ocho niños y siete) y `hueco`-`macizo` (Lola y
      su abuelo en el bosque: el tronco viejo y el recién cortado); 141) `par` e `impar` no se preguntan la
      una a la otra (misma familia, como el punto 127) y se quedan sin pregunta de `relaciona`;
      142) primeros significados: `tabla` es la tabla de datos de los enunciados y `derecho`, los derechos
      de los niños; segundos (`otro`): `operación` (la del médico), `tabla` (de madera), `par` (un par de
      calcetines), `derecho` (recto) y `hueco` (un sitio libre); 143) punto 119: «derecho» pasa a `rel.mas`
      de `recto` y `torcido` (1.º, semana 19, solo `docs/`), y `recto` se queda sin «Se parece a…»; punto
      120: «despistado» sale de la familia de `pista` (también en `src/`); 144) pieza `significados`: en
      `a` la palabra y en `b` sus dos significados separados por « · »; la clase hace un 1 y un 2 con la
      mano; anclas: operación, tabla y derecho; 145) pieza `-ero, -era`: se suma «llavero», y en `prueba`
      «panadero» es un «no» para recordar la otra idea de la pieza (semana 10); `despistado` se dice con
      «está»
    - [x] Semanas 23 y 24 (02-12-2026, Opus): `docs/2-semana-23.md` (pieza `enlaces-cuento`) y
      `docs/2-semana-24.md` (pieza `eza-ura`); peticiones de imágenes 33 y 34. Llevan `fam` 4 de las 12
      (tarde, comprender, ilustrar, duro). Comprobador: 324 palabras y 24 piezas, sin errores; todos los
      tests y la prueba de humo pasan. Punto 119 aplicado (abajo, 151); `sw.js` = `lexi-pwa-65`.
      **Para Iván (puntos 146 a 153; si dice que no, se cambia):** 146) parejas con la misma historia:
      `temprano`-`tarde` (Lucas y su padre: la puerta del cole aún cerrada y la clase ya empezada) y
      `tierno`-`duro` (Daniel y su abuela: la barra de pan recién hecha y al día siguiente); 147) `tierno`
      lleva de primer significado «blandito, fácil de cortar o morder» (por eso es pareja de `duro`) y de
      segundo, el bebé o el gatito tiernos; la lista lo tenía al revés. «ternura», en la pieza, sale del
      segundo y la frase lo explica; 148) segundos significados: `tarde` (la tarde) y `duro` («un trabajo
      duro»; la lista decía «un examen duro»); 149) preguntas de `relaciona`: `al principio`, «al comienzo»
      (no «para empezar», que es de `primero`) y «lo contrario de al final»; `por fin`, «al fin»; `aunque`,
      «a pesar de que»; `tierno`, «fácil de morder» («blandito» es de `suave`); `duro`, «lo contrario de
      blando» y de `tierno`; `dato` sin pregunta; 150) `intrigado` y `arrepentido` se dicen con «está»;
      sin `fam`: los tres enlaces, `temprano`, `intrigado`, `dato`, `tierno` y `arrepentido`; 151) punto
      119: «duro» pasa a `rel.mas` de `frágil` (el cristal es duro y frágil) y de `resistente`, y «por fin»
      a `rel.mas` de `finalmente`, también en `src/` (tests 35 y 68 ajustados: `frágil` se queda sin
      pregunta de `relaciona` hasta presentar `delicado` o `resistente`); «tierno» pasa a `rel.mas` de
      `cariñoso` (1.º, semana 28, solo `docs/`), que se queda sin pregunta de `relaciona` (si prefieres,
      «mimoso» puede ser su parecida); 152) «anchura», «torpeza» y «dulzura» (fichas hechas) no llevan
      `pieza: 'eza-ura'`: tienen solo 2 palabras de familia y se quedarían sin tarea `familia` hasta la
      semana 24; 153) gestos a vigilar: `al principio` (abrir un libro) con `finalmente` y `consultar`;
      `aunque` con `esforzarse`; `temprano` con `aburrido`; `comprender` (encajar un puzle) con `unir`;
      `ilustrar` con `artista`
    - [ ] Semanas 25 y 26 (Medio: la localidad y sus servicios, pieza `-ería`; pieza `-ble`) · Opus o
      Fable, esfuerzo alto
- [ ] 2.2 `curso` y `pie` en los datos, dentro del paso 3.1 (tests 118-120) · Sonnet, esfuerzo alto
- [ ] 2.3 Pieza: `PIEZA`, presentación, su sitio en «Hoy» y séptima tarjeta (tests 121-127), después
  del paso 3.3 · Sonnet, esfuerzo medio
- [ ] 2.4 Tarea `familia` (tests 128-133), después de los pasos 3.2 y G.3 · Sonnet, esfuerzo medio
- [ ] 2.5 Elegir curso, hoja de familias y Explorar → «Familias» (tests 138-140) · Sonnet, esfuerzo medio

## Fase 5 · Aula · Sonnet, esfuerzo medio
- [x] **Diseño** (14-11-2026, Fable, esfuerzo medio; sin programar nada): `docs/aula.md` (reglas MU,
  EN, EX, TA, FA, RE y AT; datos; tests 76-93)
- [x] Iván aprueba los puntos 18 a 23 (15-11-2026)
- [x] 5.1 Tarjetas para imprimir, grandes y pequeñas (tests 90 y 93) (18-11-2026, Sonnet): zona del tutor → «Imprimir tarjetas» (bajo «Aula»). Eliges la semana (o «Todas las presentadas», que sale si la clase activa ya presentó alguna) y el tamaño. **Grandes:** una por hoja, A4 apaisado, con imagen, la palabra muy grande y la explicación pequeña. **Pequeñas:** 6 por hoja (A4 vertical) para recortar, solo imagen y palabra. Papel blanco, borde discontinuo para recortar, se entienden en blanco y negro; sin datos de la clase ni paso de la escala. Todo sale de las fichas: nada nuevo en los datos. `src/js/51-tarjetas.js`, estilos al final de `src/estilos.css`. `sw.js` = `lexi-pwa-22`. Tests: `node tests/test_tarjetas.js` (90) y `tests/humo.py` (93, la parte de tarjetas y hoja; falta lo de Explorar y «encontrada»). **Para probar:** zona del tutor → «Imprimir tarjetas» → «Grandes» y «Pequeñas» → «Imprimir o guardar en PDF»; mira que las grandes salen apaisadas y que las pequeñas caben seis por hoja
- [x] 5.2 Hoja para las familias «Nuestras palabras de la semana» (test 89) (18-11-2026, Sonnet): en la zona del tutor, «Hoja para las familias» (bajo «Aula»). Eliges la semana (solo salen las que están en la app) y «Sin imágenes» si quieres gastar menos tinta; «Imprimir o guardar en PDF» abre el diálogo del navegador. La hoja es un A4 con las 6 palabras en el orden de la ficha (imagen pequeña, palabra, explicación, «Su gesto» y «Empieza tú la frase y que la acabe» con la primera frase de `acaba`), el texto fijo de arriba y «Tres ideas» (punto 23). No lleva notas, progreso, nombres ni otras apps. Al imprimir solo sale la hoja, en blanco y negro. Todo sale de las fichas: nada nuevo en los datos. `src/js/49-hoja.js`, estilos al final de `src/estilos.css`. `sw.js` = `lexi-pwa-21`. Tests: `node tests/test_hoja.js` (89) y `tests/humo.py`. **Para probar:** zona del tutor → «Hoja para las familias» → «Imprimir o guardar en PDF»; mira que cabe en una sola hoja
- [x] 5.3 Pantalla completa y atajos de teclado o mando (test 92) (18-11-2026, Sonnet): botón de pantalla completa en la barra de arriba de la sesión («Hoy», presentación, «Jugamos», cierre), del muro (ficha y «Una al azar») y de Palabras de la semana, también en Modo Docente; no sale donde el navegador no la permite (iPhone) y deja `PANT_COMPLETA` lista para añadir Explorar. Atajos: derecha, espacio, Intro o AvPág = siguiente o «Ver la respuesta»; izquierda o RePág = atrás; 1, 2, 3 = casi todos, la mitad, pocos; 0 = seguir sin valorar. En valorar, «siguiente» no hace nada (AT3). No funcionan escribiendo ni con Ctrl/Alt/Meta. Una línea los explica en la zona del tutor. Un solo listener en `src/js/55-atajos.js` (decisión pura `atajoAccion`); iconos en `12-iconos.js`, botón en `barra()` de `40-inicio.js`, línea en `50-tutor.js`. `sw.js` = `lexi-pwa-20`. Tests: `node tests/test_atajos.js` (test 92) y `tests/humo.py`. **Para probar:** en el ordenador o la tableta, abre «Hoy» y pasa con la flecha derecha; cuando pida valorar, AvPág no avanza y la tecla 1 valora «casi todos»; prueba el botón de pantalla completa (en iPhone no sale)
- [x] 5.4 Muro «Nuestras palabras» con «Una al azar» y ficha de consulta (tests 76-80) (17-11-2026, Sonnet): botón en la casa del perfil, en Modo Docente y en el cierre de «Hoy». Muestra solo las palabras presentadas, por semanas (la más reciente arriba) y con su planta; arriba «Ya son N» (en Familias, «Mis palabras»); vacío: mascota y «Aquí irán nuestras palabras». Tocar una palabra abre su ficha de consulta (imagen, explicación, gesto, 3 contextos y el segundo significado si ya se enseñó). «Una al azar» saca una palabra distinta de la anterior con «Haz su gesto» / «¿Qué quiere decir?» / «Una frase con ella», rotando, con botón «Ver». No guarda nada. Falta la chispa de «encontrada» (MU7), que llega con el paso 5.5. Funciones puras en `src/js/36-muro.js`, pantallas en `47-muro.js`. `sw.js` = `lexi-pwa-18`. Tests: `node tests/test_muro.js` y `tests/humo.py`. **Para probar:** pulsa «Nuestras palabras» en la casa de la clase tras presentar alguna palabra
- [x] 5.5 «La hemos encontrado» (tests 81-85) (18-11-2026, Sonnet): en el muro, botón «La hemos encontrado» (junto a «Una al azar») y otro en la ficha de consulta; también la primera pantalla de «Hoy» («¿Alguien ha encontrado alguna de nuestras palabras?» con «Sí» y «Hoy no»; se salta si no hay palabras presentadas). Dos toques: la palabra (con su imagen) y cómo (oreja «La hemos oído», ojo «La hemos visto escrita», boca «La hemos dicho»); debajo, en letra pequeña, «¿Dónde? ¿Quién la dijo? ¿Qué quería decir?». Sale «¡Apuntada!» con «Deshacer» durante 6 segundos. No mueve la escala ni el repaso y no apunta nombres. Se ve como chispa con el total en la tarjeta del muro y como «La hemos encontrado 3 veces: 2 oída · 1 dicha» en la ficha. En Modo Docente funciona pero no guarda. Zona del tutor → «Sesión “Hoy”»: Sí/No para la pregunta de «Hoy» (`ajustes.preg`, de fábrica Sí). Datos: `enc {o,v,d,ult}` por palabra (solo si se ha apuntado alguna vez) y `ajustes.preg`, sin subir de versión (como `ov`: lo que falta vale cero). Funciones puras en `src/js/30-escala-logica.js` (`conEncontrada`, `encDe`, `encTotal`, `encTexto`) y `34-hoy.js` (`hoyPreguntaEnc`); guardado en `20-datos.js` (`apuntarEncontrada`, `deshacerEncontrada`, `fijarPreg`); pantallas en `src/js/47-encontrada.js`; «Hoy» tiene una parte nueva `preg` al principio (`46-hoy.js`). `sw.js` = `lexi-pwa-23`. Tests: `node tests/test_encontrada.js` (81-85) y `tests/humo.py` (apuntar, deshacer, chispa, ficha y la pregunta de «Hoy»). **Para probar:** en la casa de la clase, «Nuestras palabras» → «La hemos encontrado» → una palabra → «La hemos oído»; mira la chispa en su tarjeta; luego pulsa «Hoy» y mira que la primera pantalla es la pregunta. Falta el resumen de la clase (5.6), que sumará estas cuentas
- [x] 5.6 Resumen «Cómo va la clase» (test 91) (18-11-2026, Sonnet): zona del tutor → un perfil → «Cómo va la clase» (en un niño, «Cómo va»). Dice la fecha y el nombre, cuántas palabras hay en «La conocemos», «La entendemos» y «La usamos» y cuáles, «Para repasar» (las pendientes más atrasadas y las que cuestan: última valoración «pocos», o dos de las tres últimas sin «casi todos»; hasta 8) y «Las más encontradas» (hasta 5, con su cuenta). Sin notas ni porcentajes; «Imprimir o guardar en PDF» (sale solo el resumen). Solo lee: no cambia datos. Funciones puras en `src/js/38-resumen.js`, pantalla en `53-resumen.js`. Test: `node tests/test_explorar.js` (91 y «cuestan», «más encontradas») y `tests/humo.py`
- [x] 5.7 Explorar: por grupos, parejas y dos al azar (tests 86-88) (18-11-2026, Sonnet): botón «Explorar» en la casa del perfil y en Modo Docente; no guarda nada. «Por grupos» (desde 6 palabras presentadas) con los títulos del punto 22; «Parejas» (desde la primera: contrarias y parecidas de `rel`, sin `rel.mas`; con las 60 palabras salen 11) con las dos imágenes en grande y su pregunta; «Dos al azar» (desde 2 semanas empezadas) con «¿Quién dice una frase con las dos?» y «Otras dos». La ficha abierta desde los grupos vuelve a los grupos. Pantalla completa también en Explorar. Funciones puras en `src/js/37-explorar.js`, pantallas en `47-explorar.js`. Test: `node tests/test_explorar.js` (86-88 y EX4) y `tests/humo.py` (con una palabra de la semana 2 puesta a mano, porque en la app solo está la semana 1). **Arreglo de paso:** en Modo Docente el muro y la ficha no tenían flecha de atrás. `sw.js` = `lexi-pwa-24`. **Para probar:** en una clase con 6 palabras presentadas, «Explorar» → «Por grupos»; y en la zona del tutor, tu clase → «Cómo va la clase»

## Fase 6 · Nube y ecosistema · Fable u Opus, esfuerzo alto
- [x] **Diseño** (15-11-2026, Fable, esfuerzo alto; sin programar nada): `docs/nube.md` (reglas CU, SI,
  FU, PV, BO y VE; datos; reglas de Firestore propuestas; tests 94-117). Leído antes el patrón de
  Calculi (`52-cuenta.js`) y `tabula/firestore.rules`.
- [x] Iván aprueba los puntos 24 a 28 (15-11-2026)
- [x] 6.1 Marcas (`gmt`, `del`, `mt`, `m`), migración y funciones de fusión, sin red ni pantallas
  (tests 96-105, 113 y 116) (18-11-2026, Sonnet): **datos a v5**. `20-datos.js`: marcas en milisegundos y siempre mayores que cualquier marca ya vista (reloj atrasado, FU5: `siguienteMarca`), `tocar(perfil, id)` como único sitio que marca (la llaman crear, renombrar, cambiar animal, presentar, valorar, «sin valorar», segundo significado, «La hemos encontrado» y su «Deshacer», y terminar «Hoy»; presentar una palabra ya presentada no marca), `EST.gmt` solo cambia cuando cambia un ajuste (nuevas, preg o PIN), `EST.del` apunta los borrados (los 200 más recientes). Lo que no tenía marca vale 0 y no se pierde nada; `m` solo se guarda si es mayor que 0. Las marcas viajan en `lexi.v1` y en la copia de seguridad. `21-fusion.js` (funciones puras): `fusionarRegistro` (palabra entera del lado con `m` más alta; empate: más valoraciones; después, la del dispositivo; `enc` con la cuenta mayor de cada tipo), `fusionarPerfil` (nombre y animal del `mt` más reciente, `ses` el día más reciente, creación la más antigua), `fusionarTodo(local, remoto)` (ajustes por `gmt`, borrados que no resucitan y sí sobreviven si se cambió después, perfil solo en un lado se copia, documento roto se salta; devuelve `estado`, `subir`, `borrarNube`, `metaSube` y `cambiaLocal`) y `aDocsNube`. Todo lo que llega de la nube pasa por `limpiar` (VE2). **Aviso:** al subir a v5, un móvil con la app vieja (v4) que lea datos guardados por la nueva dirá «datos de una versión más nueva» hasta que actualice; es lo previsto para que no estropee las marcas. `sw.js` = `lexi-pwa-25`. Tests: `node tests/test_fusion.js` (96-105, 113, 116 y 4 más, con dos dispositivos y una nube simulada) y los de siempre ajustados a v5 (`test_datos.js`, `test_encontrada.js`). **Para probar:** nada que se vea; si abres Lexi como siempre, todo debe estar igual (clases, palabras, PIN)
- [x] 6.2 Bloque de Lexi en `tabula/firestore.rules` (15-11-2026, Fable): el de `docs/nube.md` tal cual,
  delante del de Tabula; prueba de estructura en `tabula/tests/reglas.test.mjs`. **No se pudo probar en el
  simulador** (está en la consola de Firebase y aquí no hay emulador): revisadas a mano.
- [x] 6.2b **Iván publicó las reglas** en Firebase (15-11-2026) y **las probó** en la «Zona de pruebas
  de reglas» con los 5 casos de `docs/nube.md`, apartado 10 (confirmado por Iván el 23-11-2026). Ya se
  puede empezar el paso 6.3
- [x] 6.3 `src/js/52-cuenta.js`, tarjeta «Cuenta» y sincronización (tests 94, 95, 109, 112, 114, 115 y 117) (23-11-2026, Sonnet): con acceso a Calculi ya en el chat, se copió de `52-cuenta.js` de Calculi la configuración de Firebase (proyecto `mis-apps-educativas`, SDK compat 10.12.2, colección `lexico`) y el patrón de inicio con Google (ventana y, si el navegador no deja, redirección). **Firebase no se carga** hasta tocar «Entrar con Google» o si `lexi.fb` vale `1` (regla 0: sin cuenta y sin conexión todo va igual; `tests/humo.py` comprueba que no sale ninguna petición fuera de la propia dirección). Sesión anónima de otra app = sin entrar (CU7). Claves nuevas, todas `lexi.`: `lexi.fb`, `lexi.sync.uid` (no se borra al cerrar sesión, PV4) y `lexi.sync.t`. Sincroniza al abrir, 15 s después de cada guardado (`alGuardar()`, enganchado en `guardar()`), **al momento al terminar «Hoy»** (`terminarSesionHoy`), al ocultar la app, al volver la conexión y con «Sincronizar ahora»; en Modo Docente solo viajan los ajustes. Usa la fusión palabra a palabra del 6.1 (`fusionarTodo`): lo que llega se calcula y se aplica sin esperas entre medias, así que **lo valorado mientras se lee la nube no se pierde**; si se guarda durante una sincronización, se lanza otra al acabar. Nunca cambia los datos ni repinta en mitad de una presentación, tarea o sesión (SI7; mira cada 20 s hasta que acabe). VE1: si en la nube o en el dispositivo hay una versión más nueva, no sube ni baja nada y la tarjeta dice «Actualiza Lexi…». Los documentos pasan por las reglas publicadas (campos, tipos y tamaños) también en los tests. **Tarjeta «Cuenta»** en la zona del tutor (antes de «Datos»): entrar con Google; con sesión, nombre, correo, última sincronización, «Sincronizar ahora» y «Cerrar sesión» (con el aviso de CU5 distinto en Docente y Familias). **Enlace «Ya uso Lexi en otro dispositivo»** en el inicio solo si no hay ningún perfil (CU2, punto 26: si prefieres solo en la zona del tutor, se quita). **De momento, con datos en los dos lados y otra cuenta (PV3), NO se sincroniza nada** y la tarjeta lo explica: la pantalla «Juntar» es el paso 6.4. Cerrar sesión deja las clases en el dispositivo (CU6 es el 6.4). `sw.js` = `lexi-pwa-33`; de paso se arregló el borrado de cachés viejas del service worker (`startsWith("lexi-pwa-")`; antes solo borraba las que empezaban por `lexi-pwa-1`). Tests: `node tests/test_cuenta.js` (16, con dos dispositivos y un Firestore de mentira que revisa las reglas) y `tests/humo.py`. **Para probar:** zona del tutor → «Cuenta» → «Entrar con Google». Con una nube vacía (tu cuenta aún no tiene `lexico`), tus clases suben solas; en un segundo dispositivo sin clases, «Ya uso Lexi en otro dispositivo» baja las clases con su PIN. Si el segundo dispositivo ya tiene clases creadas, saldrá el aviso de «no se sincroniza todavía» (es lo previsto hasta el 6.4)
- [x] 6.4 Primera vez, cerrar sesión, borrar y restaurar con cuenta (tests 106-108, 110 y 111) (23-11-2026, Sonnet): **Primera vez (PV3):** cuando la cuenta y el dispositivo ya tienen datos, la sincronización se para y sale la pantalla «Juntar tus datos» (`SC.primera` en `52-cuenta.js`) con lo que hay en cada lado (nombre, clase o niño, palabras) y tres botones: **Juntar** (quedan los perfiles de los dos lados; mismo id = se fusionan; mismo nombre = el del dispositivo pasa a «nombre (2)»), **Usar solo lo de la cuenta** (lo del dispositivo se guarda antes en `lexi.bk` y no deja marcas de borrado; no sale si la cuenta está vacía) y **Ahora no** (cierra sesión y no cambia nada). Si juntando se pasara de 40 perfiles, no deja juntar. Sale sola si se acaba de entrar desde la zona del tutor; si no, la tarjeta «Cuenta» lo avisa con «Elegir qué hacer». **Cerrar sesión (CU6):** antes de cerrar sincroniza y pregunta «Dejar las clases en este dispositivo» o «Quitarlas de aquí»; la segunda solo sale si esa sincronización fue bien y no se ha cambiado nada después; deja el dispositivo vacío sin marcas de borrado y sin copia escondida (pensado para el ordenador compartido). **Borrar (BO1):** la confirmación avisa «Se borrará también de tu cuenta y de tus otros dispositivos» si hay sesión. **Restaurar copia (BO2):** con sesión, la pantalla avisa y la copia manda en todas partes (perfiles y palabras marcados como nuevos, los perfiles que no están en la copia se apuntan como borrados). **Cambio pequeño en los datos para que BO2 funcione de verdad:** campo opcional `rst` en el perfil (solo existe si se restauró con cuenta; sin él todo vale como antes, sin subir de versión): sin él, una palabra que solo estaba en la nube (p. ej. `comparar`) habría vuelto tras restaurar. Con `rst`, el lado restaurado manda entero y del otro solo sobreviven las palabras tocadas después. `sw.js` = `lexi-pwa-34`. Tests: `node tests/test_cuenta.js` (23, incluye 106, 107, 108, 110, 111 y 111b) y los demás sin cambios; `tests/humo.py` pasa. **Para probar con dos dispositivos: es el paso 6.5**
- [ ] 6.5 Iván lo prueba con dos dispositivos (lista en `docs/nube.md`, apartado 13)
- [ ] 6.6 Añadir Lexi a `ECOSISTEMA.md` (copia de `tabula`) y copiarlo a los siete repos;
  `docs/firebase.md` · Haiku, esfuerzo bajo

## Más adelante
- [ ] **Duración del paquete de 1.º (pendiente de decidir tras probarlo en clase).** Las 10 semanas
  (60 palabras) son solo el primer paquete, más o menos un trimestre; el curso tiene unas 35. Opciones
  (23-11-2026): 1) tres paquetes de 10 semanas, uno por trimestre, 180 palabras (recomendada);
  2) 10 semanas de palabras nuevas y el resto del curso de repaso, muro y Explorar; 3) 4 palabras por
  semana a lo largo de todo el curso.
- [x] **«Nuestros jardines» (colección de plantas, como las piedras de Calculi)** — programado el 23-11-2026
  (Sonnet, esfuerzo medio), diseño aprobado por Iván en `docs/jardines.md`. Casa → tarjeta «Nuestros
  jardines»: 10 plantas del huerto de 1.º con 3 fases (30 avances, uno por semana completa en «La usamos»),
  macetas con «?» para las que faltan, y aviso grande en el cierre de «Hoy». Datos: campo opcional `jar` en el
  perfil (sin subir versión), unido en la fusión de la nube y sin tocar las reglas de Firebase. `35-jardin.js`,
  `47-jardin.js`, `tests/test_jardin.js` (8) y prueba de humo; todos los tests pasan. `sw.js` = `lexi-pwa-42`.
  De paso: el botón «Nuestras palabras» del cierre ya no se corta en móvil. **Rediseño (23-11-2026, a petición de Iván):** la pantalla es ahora una escena de jardín (cielo, colinas, césped y las 10 macetas en filas; en noche en tema oscuro); las imágenes del girasol se pasaron a transparentes y recortadas. `sw.js` = `lexi-pwa-44`. **Para probar:** casa → «Nuestros
  jardines» (en Modo Docente se ve todo completo). Para ver crecer una planta hace falta una semana entera en
  «La usamos» (mínimo 7 días tras presentarla).
- [ ] **Jardín: faltan las imágenes de 9 plantas** (tomatera, fresa, lechuga, zanahoria, pimiento, judía,
  calabaza, maíz, naranjo; petición J1 en `docs/imagenes.md`). Mientras, se dibuja la planta de la escala sin maceta. Al
  subir cada una, quitarle el fondo, recortarla igual que el girasol y añadirla a `IMG_JARDIN`. Y los jardines de 2.º a 6.º, cuando existan sus paquetes.
- [ ] Modo autónomo y dominio por alumno
- [ ] «Traer mi clase de Tabula» y resumen en `lexi.tabula` (formato v2)

## 23-11-2026 · Casa del perfil con el estilo del ecosistema
- [x] La pantalla de la clase (o del niño) sigue el esquema de Calculi y Lectori: cabecera con logo + «Lexi»,
  avatar (cambia de clase) y botón de tema con sol/luna; saludo con la mascota («¡Hola, 1.º A!»); tarjeta
  grande «Hoy»; tarjetas con icono (semana, Nuestras palabras); pareja Explorar · Cambiar de clase; la planta
  de 4 pasos en una tarjeta; «Zona del tutor» con borde discontinuo abajo. Modo Docente: «¡Modo Docente!» y
  botón «Salir» con el degradado. Código: `SC.casa` y `cabeceraCasa` (40-inicio.js), bloque final de
  estilos.css, iconos nuevos en 12-iconos.js. sw.js → lexi-pwa-35.

## 02-12-2026 · Traspaso fuera de Claude
- [x] `TRASPASO.md` (guía técnica: arquitectura, archivos, datos, Firebase y reglas) y `CONTINUAR_FUERA.md`
  (cómo seguir con otra IA, editar en GitHub, probar en el ordenador y hacer copia de seguridad). Sin
  ramas pendientes de fusionar. El siguiente paso sigue siendo el primero sin marcar de arriba.
