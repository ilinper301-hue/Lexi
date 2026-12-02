# TRASPASO · guía técnica de Lexi

Guía para cualquier persona o IA que continúe el proyecto. Escrita a partir del código el 02-12-2026
(último commit de `main`: `893bf11`). Para las decisiones pedagógicas, manda `docs/pedagogia.md`;
para el estado del trabajo, `ESTADO.md`; para las reglas entre apps, `ECOSISTEMA.md`.

## 1. Qué es
- App web (PWA) de **vocabulario para el primer ciclo de Primaria** (1.º y 2.º).
- El docente guía a toda la clase en la pizarra digital; los niños no necesitan leer.
- También hay perfil **Familias** (un niño en casa).
- Forma parte del ecosistema de Iván: Lectori, Barri, Calculi, Fori, Tabula y Charta.

## 2. Stack (no cambiarlo)
- **HTML + CSS + JavaScript puro**, sin frameworks, sin npm, sin bundler.
- Un **script de Python 3** (`tools/build.py`, solo librería estándar) junta todo en `index.html`.
- **Tests con Node** (sin dependencias) y una prueba de humo con Python + Playwright + Chrome.
- Publicación en **GitHub Pages** desde la rama `main`, carpeta raíz.
- **Firebase opcional** (Auth con Google + Firestore), cargado desde el CDN de Google solo si el
  docente entra con su cuenta.

## 3. Cómo se construye
```
python3 tools/build.py        # genera index.html desde src/
python3 -m http.server        # abrir http://localhost:8000
```
Orden en que `build.py` une los archivos:
1. `src/estilos.css` + `src/mascota.css` → dentro de `<style>` de `src/index.template.html`.
2. `src/js/*.js` por orden alfabético (por eso llevan número), luego `src/js/palabras/*.js`,
   y al final `src/js/zz-arranque.js`.

**Nunca se edita `index.html` a mano**: se edita `src/` y se vuelve a generar. Hay que subir
también el `index.html` generado, porque es lo que publica GitHub Pages.

Todos los archivos JS comparten el mismo ámbito global (es un solo `<script>`); no hay `import`.

## 4. Qué hace cada archivo

### Raíz
| Archivo | Qué es |
|---|---|
| `index.html` | La app entera, **generada**. No tocar. |
| `sw.js` | Service worker: funciona sin conexión. Red primero, copia guardada si no hay red. Caché `lexi-pwa-N` (ahora 65). |
| `manifest.webmanifest` | Datos de la PWA instalable (`id` `lexi-app`, `start_url` y `scope` `./`). |
| `icons/` | Iconos de la app (la mascota). `icono.svg` es el original. |
| `fonts/` | Fredoka (zona infantil) e Inter (zona del tutor), servidas en local. |
| `img/palabras/<id>.webp` | Una imagen por palabra (60 de 1.º). Las genera Iván con otra IA. |
| `img/jardines/` | Plantas de «Nuestros jardines» (de momento solo el girasol). |
| `CLAUDE.md` | Instrucciones de trabajo para la IA. |
| `ESTADO.md` | Plan y diario: qué está hecho y qué falta. Es el puente entre chats. |
| `ECOSISTEMA.md` | Contrato común de las 7 apps (idéntico en todos los repos). |

### `src/`
| Archivo | Qué hace |
|---|---|
| `index.template.html` | Esqueleto HTML con los huecos `/*CSS*/` y `/*JS*/`. |
| `estilos.css` | Todos los estilos. **Colores en variables CSS al principio** (tema claro y oscuro). |
| `mascota.css` | Animación de la mascota (flotar, parpadear, saludar). |
| `js/00-util.js` | Utilidades (`$`, `LS` para leer/escribir claves `lexi.`). |
| `js/05-palabras.js` | Lista `PALABRAS` y función `PALABRA({...})` que usa cada ficha. |
| `js/10-tema.js` | Tema claro/oscuro (clave `lexi.th`). |
| `js/12-iconos.js` | Iconos SVG de línea. |
| `js/14-mascota.js` | La mascota (bocadillo coral) en SVG. |
| `js/15-escala.js` | Dibujo de la escala de 4 pasos como planta que crece. |
| `js/20-datos.js` | **Datos guardados**: cargar, sanear, migrar versiones, guardar, copia de seguridad. |
| `js/21-fusion.js` | Fusión de dos dispositivos (funciones puras), usada por la nube. |
| `js/30-escala-logica.js` | **Reglas de la escala y del repaso** (E1-E11, R1-R9), funciones puras. |
| `js/32-eleccion.js` | Qué tarea toca y qué frase sale (T1-T7), funciones puras. |
| `js/34-hoy.js` | Qué entra en cada parte de la sesión «Hoy» (H1-H4), funciones puras. |
| `js/35-jardin.js` | Lógica de «Nuestros jardines». |
| `js/36-muro.js` | Lógica del muro «Nuestras palabras» y «Una al azar». |
| `js/37-explorar.js` | Lógica de «Explorar» (bloques, parecidas, contrarias). |
| `js/38-resumen.js` | Lógica de «Cómo va la clase» (sin notas ni porcentajes). |
| `js/40-inicio.js` | Pantallas de inicio, elegir/crear perfil y casa del perfil. Router `SC` + `go()` + `pintar()`. |
| `js/45-semana.js` | Palabras de la semana y presentación de una palabra nueva. |
| `js/46-hoy.js` | Pantalla de la sesión «Hoy»: Recordamos → Palabra nueva → Jugamos → Cierre. |
| `js/47-*.js` | Pantallas de «La hemos encontrado», Explorar, Jardín y Muro. |
| `js/48-tareas.js` | «Jugamos»: las tareas y la valoración del docente (casi todos · la mitad · pocos). |
| `js/49-hoja.js` | Hoja imprimible para las familias. |
| `js/50-tutor.js` | **Zona del tutor** con PIN: ajustes, copia de seguridad, restaurar, borrar perfiles. |
| `js/51-tarjetas.js` | Tarjetas imprimibles para el muro de la clase. |
| `js/52-cuenta.js` | **Cuenta de Google y sincronización con Firebase**. |
| `js/53-resumen.js` | Pantalla «Cómo va la clase». |
| `js/55-atajos.js` | Pantalla completa y atajos de teclado/mando (modo proyector). |
| `js/palabras/sNN-id.js` | **Una ficha por palabra** (60 de 1.º). Formato: ver `s01-curioso.js`. |
| `js/zz-arranque.js` | Arranca: tema, cargar datos, pintar, service worker, cuenta. |

### `tools/` y `tests/`
| Archivo | Qué hace |
|---|---|
| `tools/build.py` | Genera `index.html`. |
| `tools/validar-docs.js` | Revisa las fichas escritas en `docs/` (`node tools/validar-docs.js docs`). |
| `tools/reglas-ficha.js` | Reglas comunes de una ficha (las usan el validador y los tests). |
| `tests/test_*.js` | Tests de lógica y contenido (`node tests/test_escala.js`, etc.). |
| `tests/humo.py` | Recorre la app en Chrome (claro/oscuro, 390×844, 768×1024, 1024×768). Necesita `pip install playwright` y Chrome en `/usr/bin/google-chrome`. |

### `docs/`
- `pedagogia.md`: **todas las decisiones pedagógicas y reglas numeradas** (E, R, T, H, G, L…).
- `semana-NN.md` (1.º, 30 semanas) y `2-semana-NN.md` (2.º): fichas escritas en texto. Las de
  1.º semanas 1-10 ya están pasadas a `src/js/palabras/`.
- `imagenes.md`: cómo pedir las imágenes a Iván y peticiones hechas.
- `aula.md`, `jardines.md`, `nube.md`, `segundo.md`, `tareas-gesto-relaciona.md`: diseño de cada parte.
- `lista-*.md`, `revision-*.md`: listas de palabras y revisiones.

## 5. Cómo se guardan los datos
- Todo en el `localStorage` del navegador, **una sola clave principal `lexi.v1`** (JSON).
- Versión de datos actual: **5** (`VERSION_DATOS` en `20-datos.js`). Al cargar, una versión
  antigua se **migra** sin perder nada; si está rota, se guarda una copia en `lexi.bk`.
- Estructura resumida:
  ```
  { v: 5, modo, act, ajustes: { pin, nuevas: 1|2, preg }, gmt, del: {idPerfil: marca},
    perfiles: [ { id, n (nombre), t: 'doc' (clase) | 'fam' (niño), av (animal), mt, ses, jar,
                  pal: { idPalabra: { e: 1-4, pres, val: [...], dA, dB, caja, prox, u, ut, m, ... } } } ] }
  ```
  `e` es el paso de la escala: 1 Nueva, 2 La conocemos, 3 La entendemos, 4 La usamos.
  `mt` y `m` son marcas de tiempo para fusionar dispositivos.
- Otras claves (todas con prefijo `lexi.`): `lexi.bk` (copia de seguridad interna), `lexi.th`
  (tema), `lexi.wel`, `lexi.fb` (cuenta conectada), `lexi.sync.uid`, `lexi.sync.t`.
- Las imágenes van en la caché del service worker, **nunca** en `localStorage`.
- **Modo Docente**: todo abierto y **no guarda progreso** (solo ajustes).
- **Copia de seguridad**: zona del tutor → Datos → «Guardar copia de seguridad» descarga
  `lexi-copia-AAAA-MM-DD.json`; «Restaurar copia» la vuelve a cargar.

## 6. Servicios externos
- **GitHub Pages**: `https://ilinper301-hue.github.io/Lexi/` (repo `ilinper301-hue/Lexi`, rama `main`).
- **Firebase** (opcional, solo docente que entra con Google):
  - Proyecto: **`mis-apps-educativas`** (compartido con las otras apps).
  - SDK compat **10.12.2** desde `www.gstatic.com`. Configuración en `src/js/52-cuenta.js` (`FB_CFG`).
  - Auth: inicio con Google (ventana; si no, redirección).
  - Firestore: `lexico/{uid}` = `{ meta, ts, v }` y subcolección `lexico/{uid}/alu/{idPerfil}` =
    `{ d (JSON del perfil), mt, v }`.
  - **Las reglas de seguridad no están en este repo**: están en el repo de Tabula,
    `tabula/firestore.rules` (cada docente solo ve lo suyo). Se publican desde la consola de Firebase.
- Ningún otro servicio. Fuentes e imágenes son locales.

## 7. Reglas importantes para modificar la app
1. **No cambiar el stack** (nada de React, npm, TypeScript…) ni la identidad visual
   (Fredoka/Inter, paleta coral propia, mascota, tema claro y oscuro).
2. Editar en `src/`, ejecutar `python3 tools/build.py` y subir **también** `index.html`.
3. Si cambia algo que deben recibir los móviles instalados, **subir la versión de `sw.js`**
   (`lexi-pwa-65` → `lexi-pwa-66`).
4. Claves de `localStorage` **solo con prefijo `lexi.`**. Nunca escribir ni borrar claves de otras
   apps (`calc.`, `barri.`, `tabula:`…). Nunca aconsejar «borrar datos del sitio».
5. El service worker **solo borra cachés `lexi-pwa-*`**.
6. Si cambia la estructura de datos: subir `VERSION_DATOS` y escribir la **migración**. Nunca se pierde progreso.
7. La app funciona **entera sin Firebase, sin conexión y sin las otras apps** (regla 0 de `ECOSISTEMA.md`).
   Las familias no ven nada del ecosistema.
8. **Datos de menores**: no enviar nada a servicios nuevos.
9. No cambiar el contenido pedagógico (fichas, escala, tareas) sin que Iván lo pida. Sin puntos,
   vidas, rachas ni cronómetro.
10. Botones de la zona infantil de al menos 44 px; todo legible desde el fondo de la clase;
    probar a 390×844, 768×1024 y en horizontal.
11. Las imágenes las genera Iván; nunca se inventan ni se descargan de internet.
12. Antes de subir: pasar los tests (`for t in tests/test_*.js; do node $t; done`) y, si se puede, `tests/humo.py`.

## 8. Añadir una palabra nueva
1. Escribir la ficha en `docs/semana-NN.md` siguiendo `docs/pedagogia.md` y comprobar con
   `node tools/validar-docs.js docs`.
2. Pedir la imagen a Iván (`docs/imagenes.md`), guardarla como `img/palabras/<id>.webp`.
3. Crear `src/js/palabras/sNN-<id>.js` copiando el formato de otra ficha.
4. `python3 tools/build.py`, `node tests/test_contenido.js`, subir versión de `sw.js`.
