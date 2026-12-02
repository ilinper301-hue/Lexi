# Continuar Lexi fuera de Claude

## 1. Qué contiene este ZIP
| Carpeta o archivo | Qué es |
|---|---|
| `CONTINUAR_FUERA.md` | Este archivo. Empieza por aquí. |
| `Lexi/` | El repositorio completo, **con todo el historial de git** (137 commits). Dentro: el código, `TRASPASO.md` (guía técnica), `ESTADO.md` (plan y diario), `CLAUDE.md` (instrucciones de trabajo), `ECOSISTEMA.md` y `docs/`. |
| `Lexi-historial.bundle` | Copia de seguridad del historial en un solo archivo. Se restaura con `git clone Lexi-historial.bundle Lexi`. |
| `pendiente/` | Lo que falta por subir o programar. Lee `pendiente/LEEME.md`. |

## 2. Datos clave
- **Repositorio:** https://github.com/ilinper301-hue/Lexi (rama única: `main`).
- **Dónde se publica:** GitHub Pages → https://ilinper301-hue.github.io/Lexi/
  Lo que se sube a `main` es lo que ven los usuarios en un minuto o dos.
- **Servicios:**
  - GitHub Pages (alojamiento).
  - Firebase, **opcional**, proyecto **`mis-apps-educativas`** (compartido con Calculi, Tabula…):
    inicio con Google y base de datos Firestore, colección `lexico`. Las reglas de seguridad están en
    el repo de Tabula, archivo `firestore.rules`.
  - Nada más. Sin Firebase y sin conexión la app funciona entera.
- **Tecnología:** HTML, CSS y JavaScript puro; un script de Python junta todo en `index.html`.

## 3. Trabajo pendiente y cómo fusionarlo
- **No hay ramas sin fusionar**: todo está ya en `main`.
- Solo falta subir **`TRASPASO.md`** (la guía técnica creada para este ZIP). Lo más fácil: en GitHub,
  «Add file» → «Upload files» → arrastra `Lexi/TRASPASO.md` → «Commit changes».
- La lista de lo que queda por programar está en `pendiente/LEEME.md` y, con todo detalle, en
  `Lexi/ESTADO.md` (el primer paso sin marcar `[ ]` es por donde se sigue).

## 4. Mensaje para pegar en otra IA
Copia todo lo que hay dentro del recuadro y pégalo al empezar. Después, sube o pega `TRASPASO.md`,
`CLAUDE.md` y `ESTADO.md`.

```
Hola. Vas a ayudarme a continuar mi app «Lexi».

QUÉ ES
Lexi es una app web (PWA) de vocabulario para 1.º y 2.º de Primaria. El docente guía a toda la clase
en la pizarra digital; también tiene perfil de Familias. Forma parte de un ecosistema de apps mías
(Lectori, Barri, Calculi, Tabula…) publicadas en el mismo dominio.
- Repositorio: https://github.com/ilinper301-hue/Lexi (rama main)
- Publicada en: https://ilinper301-hue.github.io/Lexi/ (GitHub Pages; lo que subo a main es lo que se ve)
- Firebase opcional: proyecto «mis-apps-educativas», SDK compat 10.12.2, colección «lexico».
Te adjunto TRASPASO.md (guía técnica), CLAUDE.md (reglas de trabajo) y ESTADO.md (qué está hecho y
qué falta). Léelos antes de proponer nada.

SOBRE MÍ
Soy maestro, NO soy programador. Por eso:
- Explícame todo en español sencillo, paso a paso, de uno en uno, y espera a que te diga «hecho».
- Cuando cambies un archivo, dame SIEMPRE el archivo COMPLETO, listo para copiar y pegar entero,
  con su ruta exacta (por ejemplo src/js/48-tareas.js). Nada de «cambia la línea 40» ni fragmentos.
- Dime al final qué tengo que probar en la app para comprobar que funciona.
- Si un cambio es grande, primero explícame el plan en pocas líneas y espera mi sí.

LO QUE NO SE PUEDE CAMBIAR
- El stack: HTML, CSS y JavaScript puro, sin frameworks (nada de React, Vue, npm, TypeScript,
  Tailwind…). tools/build.py junta src/ en index.html. No edites index.html a mano.
- La identidad visual: fuentes Fredoka (niños) e Inter (tutor) servidas desde fonts/, la paleta
  coral propia con los colores en variables CSS en src/estilos.css, la mascota, el tema claro y
  oscuro, botones de 44 px como mínimo y textos que se lean desde el fondo de la clase.
- El contenido pedagógico (fichas, escala de 4 pasos, tareas, 6 palabras por semana, sin puntos,
  vidas ni rachas) salvo que yo lo pida.
- Las claves de localStorage solo con prefijo «lexi.»; nunca tocar las de otras apps ni aconsejar
  «borrar datos del sitio». Si cambia la estructura de datos, migración sin perder progreso.
- Si cambias algo que deben recibir los móviles instalados, sube la versión de sw.js (lexi-pwa-N).
- La app debe funcionar entera sin internet, sin cuenta de Google y sin las otras apps.
- Son datos de menores: no añadas ningún servicio externo nuevo.

CÓMO SUBO LOS CAMBIOS
Edito directamente en la web de GitHub (lápiz ✏️ → pego el archivo completo → «Commit changes»).
Como index.html se genera con tools/build.py y yo no puedo ejecutarlo en el móvil, cuando cambies
algo de src/ dime cómo actualizar también index.html (o dame el cambio equivalente en index.html).

Empecemos por: [escribe aquí lo que quieres hacer, por ejemplo «el primer paso sin marcar de ESTADO.md»].
```

## 5. Cómo editar directamente en GitHub
1. Entra en https://github.com/ilinper301-hue/Lexi con tu cuenta.
2. Abre el archivo (por ejemplo `src/estilos.css`) y toca el **lápiz ✏️** («Edit this file»).
3. Borra todo, pega el archivo completo que te dé la IA y toca **«Commit changes…»**. Escribe un
   mensaje corto en español («Cambio el color del botón Hoy») y confirma en `main`.
4. Para añadir archivos (imágenes, por ejemplo): en la carpeta, **«Add file» → «Upload files»**.
5. En 1-2 minutos el cambio aparece en https://ilinper301-hue.github.io/Lexi/ (si no, recarga o
   cierra y abre la app instalada).

**Ojo con `index.html`:** la web publica `index.html`, que se genera a partir de `src/`. Si solo
cambias `src/` en GitHub, la app no cambia hasta regenerar `index.html` en un ordenador (abajo) y
subirlo. Desde el móvil, pide a la IA que te dé también el cambio en `index.html`.

## 6. Cómo probar la app en el ordenador
Necesitas **Python 3** (python.org) y **Git** (git-scm.com). Node.js (nodejs.org) solo para los tests.
1. Descomprime el ZIP y abre una terminal en la carpeta `Lexi/`.
2. Genera la app: `python3 tools/build.py` (en Windows: `py tools/build.py`).
3. Arranca un servidor: `python3 -m http.server 8000`
4. Abre en el navegador **http://localhost:8000** (no abras el archivo con doble clic: así el
   service worker no funciona).
5. Prueba en claro y oscuro, y con el tamaño de móvil (F12 → icono de móvil → 390×844 y 768×1024).
6. Tests: `node tests/test_escala.js` (y los demás `tests/test_*.js`). Todos deben decir que están bien.
7. Subir lo cambiado: `git add -A`, `git commit -m "mensaje"`, `git push origin main`.

Para traer los últimos cambios de GitHub antes de empezar: `git pull`.

## 7. Copia de seguridad de los datos de la app
Sí, Lexi tiene esa opción. Los datos (clases, niños, progreso y PIN) viven en el navegador de cada
dispositivo, así que conviene hacerla de vez en cuando:
1. En la app: **Zona del tutor** (con tu PIN) → apartado **Datos** → **«Guardar copia de seguridad»**.
   Se descarga un archivo `lexi-copia-AAAA-MM-DD.json`. Guárdalo en Drive o en el ordenador.
2. Para recuperarla: Zona del tutor → Datos → **«Restaurar copia»** y elige el archivo.
   Sustituye los datos actuales (antes guarda lo que hubiera por si acaso). Si olvidas el PIN, en la
   pantalla del PIN también aparece «Restaurar copia».
3. Si has entrado con Google (tarjeta «Cuenta» en la zona del tutor), tus clases además se guardan
   en Firebase y se sincronizan entre dispositivos.

Nunca uses «borrar datos del sitio» del navegador: borraría también Calculi, Lectori, Barri, etc.
