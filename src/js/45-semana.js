/* ===== Palabras de la semana y presentación de una palabra nueva (la guía el docente; la app solo muestra texto) =====
   Orden de docs/pedagogia.md: escena · la decimos · palmadas · explicación · gesto · 3 contextos · fin. */
let SEMANA_VER = 0; /* la semana que se está viendo en «Palabras de la semana» (0 = la que toca) */
const ultimaSemana = () => Math.max(...PALABRAS.map(p => p.semana));
/** La semana que toca: la de la primera palabra sin presentar, en el orden del paquete; si ya están todas, la última. */
function semanaEnCurso(pr) {
  if (!pr) return 1;
  const sig = ordenPaquete(PALABRAS).find(id => !presentadaEn(pr.pal, id));
  return sig ? fichaDe(PALABRAS, sig).semana : ultimaSemana();
}
const semanaHoy = () => semanaEnCurso(MODO_DOCENTE ? null : perfilAct());
const semanaVista = () => SEMANA_VER || semanaHoy();
function verSemana(n, control) {
  SEMANA_VER = Math.min(ultimaSemana(), Math.max(1, Number(n)));
  pintar();
  const destino = $(control);
  (destino && !destino.disabled ? destino : $('#selector-semana')).focus();
  window.scrollTo(0, 0);
}
function abrirSemana() { SEMANA_VER = 0; go('semana'); }
let PRES = { id: '', i: 0 };
const PRES_PASOS = 9;
/** Las palabras de una semana, en el orden de docs/semana-NN.md (campo `orden`). */
const palabrasSemana = n => PALABRAS.filter(p => p.semana === n).sort((x, y) => lugarPaquete(x) - lugarPaquete(y));
const imgPal = p => 'img/palabras/' + p.escena.img;
const opcionesSemana = (semanas, seleccionada) => semanas.map(n =>
  `<option value="${n}"${n === seleccionada ? ' selected' : ''}>Semana ${n}</option>`).join('');
const CACHE_ILUSTRACIONES = 'lexi-pwa-ilustraciones';

async function prepararSemanaSinRed(n) {
  const boton = $('#preparar-semana'), aviso = $('#estado-semana');
  if (!boton || boton.getAttribute('aria-disabled') === 'true') return;
  boton.setAttribute('aria-disabled', 'true');
  aviso.textContent = 'Guardando las ilustraciones…';
  try {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller || !window.caches) {
      aviso.textContent = 'Abre Lexi con conexión para activar el uso sin red y vuelve a intentarlo.';
      return;
    }
    const cache = await caches.open(CACHE_ILUSTRACIONES);
    await Promise.all(palabrasSemana(n).map(async p => {
      const url = imgPal(p);
      if (await cache.match(url)) return;
      const respuesta = await fetch(url);
      if (!respuesta.ok || !/^image\//i.test(respuesta.headers.get('Content-Type') || '')) throw new Error(url);
      await cache.put(url, respuesta);
    }));
    aviso.textContent = `Semana ${n} lista sin conexión. Se han guardado sus seis ilustraciones.`;
  } catch {
    aviso.textContent = 'No se han podido guardar todas las ilustraciones. Vuelve a intentarlo con conexión.';
  } finally {
    boton.removeAttribute('aria-disabled');
  }
}

SC.semana = function () {
  const pr = MODO_DOCENTE ? null : perfilAct(), n = semanaVista(), lista = palabrasSemana(n);
  setTimeout(() => lista.forEach(p => { const im = new Image(); im.src = imgPal(p); }), 0); /* el service worker las guarda para usarlas sin conexión */
  const opciones = opcionesSemana(semanasConFicha(), n);
  return `<main class="pantalla infantil ancha"><div class="sem-nav"><button id="sem-anterior" class="btn sec" onclick="verSemana(${n - 1}, '#sem-anterior')" aria-label="Semana anterior"${n <= 1 ? ' disabled' : ''}>‹</button><h1 class="h-pant">Semana ${n}</h1><button id="sem-siguiente" class="btn sec" onclick="verSemana(${n + 1}, '#sem-siguiente')" aria-label="Semana siguiente"${n >= ultimaSemana() ? ' disabled' : ''}>›</button></div>
  <div class="sem-herramientas"><select id="selector-semana" class="campo" aria-label="Ir a otra semana" onchange="verSemana(this.value, '#selector-semana')">${opciones}</select>
  <button id="preparar-semana" class="btn sec" onclick="prepararSemanaSinRed(${n})">Preparar sin conexión</button></div>
  <p id="estado-semana" class="mu estado-semana" role="status"></p>
  ${lista.some(x => MODO_DOCENTE || estadoPal(pr, x.id).e >= 2) ? '<button class="btn grande" onclick="empezarJuego()">Jugamos</button>' : '<p class="mu">Presenta alguna palabra para poder jugar con ella.</p>'}
  <p class="mu">Toca una palabra para presentarla a la clase.</p>
  <div class="palabras">${lista.map(p => `<button class="pal" onclick="abrirPalabra('${p.id}')"><img src="${esc(imgPal(p))}" alt="" loading="lazy">
  <span class="pal-pie"><span class="pal-n">${esc(p.palabra)}</span>${escalaSVG(estadoPal(pr, p.id).e)}</span></button>`).join('')}</div></main>`;
};

SC.pres = function () {
  const p = palabraPorId(PRES.id); if (!p) return SC.semana();
  const i = PRES.i, ult = i === PRES_PASOS - 1;
  let rot, cuerpo;
  if (i === 0) { rot = 'Escena'; cuerpo = `<div class="escena"><img class="esc-img" src="${esc(imgPal(p))}" alt=""><p class="gr">${esc(p.escena.texto)}</p></div>`; }
  else if (i === 1) { rot = 'La decimos todos'; cuerpo = `<p class="palabra-g">${esc(p.palabra)}</p><p class="mu gr-p">Todos juntos</p>`; }
  else if (i === 2) {
    rot = 'Con palmadas';
    cuerpo = `<p class="silabas">${p.silabas.map(s => `<span class="sil">${esc(s)}</span>`).join('<i class="pt" aria-hidden="true">·</i>')}</p><p class="mu gr-p">${p.silabas.length} ${p.silabas.length === 1 ? 'palmada' : 'palmadas'}</p>`;
  }
  else if (i === 3) { rot = 'Qué quiere decir'; cuerpo = `<p class="pal-ch">${esc(p.palabra)}</p><p class="gr">${esc(p.def)}</p>`; }
  else if (i === 4) { rot = 'Gesto'; cuerpo = `<p class="pal-ch">${esc(p.palabra)}</p><p class="gr">${esc(p.gesto)}</p>`; }
  else if (i <= 7) { rot = `Más ejemplos · ${i - 4} de 3`; cuerpo = `<p class="pal-ch">${esc(p.palabra)}</p><p class="gr">${esc(p.contextos[i - 5])}</p>`; }
  else { rot = 'Ya la conocemos'; cuerpo = `<p class="palabra-g">${esc(p.palabra)}</p><div class="fin-esc">${escalaSVG(2)}<span>${PASOS[1]}</span></div>`; }
  const pts = Array.from({ length: PRES_PASOS }, (_, k) => `<i class="${k === i ? 'on' : k < i ? 'hecho' : ''}"></i>`).join('');
  return `<main class="pantalla infantil ancha pres"><p class="rotulo">${rot}</p>
  <div class="cuerpo">${cuerpo}</div><div class="pts" aria-hidden="true">${pts}</div>
  <div class="nav">${i > 0 ? '<button class="btn sec" onclick="presMover(-1)">← Antes</button>' : '<span></span>'}
  ${ult ? (HOY ? '<button class="btn" onclick="hoyNuevaSiguiente()">Seguir →</button>' : '<button class="btn" onclick="atras()">Terminar</button>') : '<button class="btn" onclick="presMover(1)">Siguiente →</button>'}
  ${HOY ? '<button class="btn sec saltar" onclick="hoyAvanzar()">Saltar esta parte</button>' : ''}</div></main>`;
};
function abrirPalabra(id) { PRES = { id, i: 0 }; go('pres'); }
function presMover(d) {
  PRES.i = Math.max(0, Math.min(PRES_PASOS - 1, PRES.i + d));
  if (PRES.i === PRES_PASOS - 1) presentarPalabra(PRES.id); /* al llegar al final se da por presentada (en Modo Docente no se guarda) */
  pintar(); window.scrollTo(0, 0);
}
