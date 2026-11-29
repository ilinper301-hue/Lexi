/* ===== Zona del tutor (sobria, letra Inter), protegida con PIN de 4 cifras ===== */
const TZ = { fase: '', pin: '', pin1: '', hasta: 0, destino: 'tz', sub: '', borrar: '', imp: null, origen: 'pin' };

function abrirTutor(destino = 'tz') {
  TZ.destino = destino; TZ.pin = ''; TZ.sub = ''; TZ.borrar = ''; TZ.imp = null;
  if (Date.now() < TZ.hasta && EST.ajustes.pin) return irDestino();
  TZ.fase = EST.ajustes.pin ? 'pedir' : 'crear'; go('pin');
}
function irDestino() { if (TZ.destino === 'docente') entrarDocente(); else go('tz'); }
function entrarDocente() { MODO_DOCENTE = true; go('casa'); }

const botonArchivo = (txt, icono = 'upload') => `<label class="fila-t arch">${ico(icono, 22)}<span class="tx2"><b>${txt}</b></span><input type="file" id="fi" accept="application/json,.json" onchange="leerArchivo(this)"></label>`;
SC.pin = function () {
  const T = { crear: ['Crea un PIN de 4 cifras', 'Se pedirá para entrar en la zona del tutor y en el Modo Docente. Tras escribirlo, no se vuelve a pedir durante 5 minutos.'],
    repetir: ['Repite el PIN', 'Escríbelo otra vez para confirmarlo.'], nuevo: ['Nuevo PIN', 'Escribe el PIN nuevo de 4 cifras.'], pedir: ['Zona del tutor', 'Escribe el PIN de 4 cifras.'] }[TZ.fase];
  const k = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button onclick="pinTecla('${n}')">${n}</button>`).join('');
  return `<main class="pantalla tutor"><div class="tarjeta pinw"><span class="lk">${ico('lock', 26)}</span><h2>${T[0]}</h2><p class="mu">${T[1]}</p>
  <div class="pd" id="pd" role="img" aria-label="${TZ.pin.length} de 4 cifras">${[0, 1, 2, 3].map(i => `<i class="${i < TZ.pin.length ? 'f' : ''}"></i>`).join('')}</div>
  <div class="pk">${k}<span></span><button onclick="pinTecla('0')">0</button><button onclick="pinTecla('b')" aria-label="Borrar">${ico('backspace', 22)}</button></div>
  ${TZ.fase === 'pedir' ? `<p class="mu pq">¿Lo has olvidado? No hace falta borrar nada: restaura una copia de seguridad, que trae su PIN.</p>${botonArchivo('Restaurar copia')}` : ''}</div></main>`;
};
function pinTecla(t) {
  if (t === 'b') TZ.pin = TZ.pin.slice(0, -1); else if (TZ.pin.length < 4) TZ.pin += t;
  pintar(); if (TZ.pin.length < 4) return;
  setTimeout(() => {
    if (TZ.fase === 'crear' || TZ.fase === 'nuevo') { TZ.pin1 = TZ.pin; TZ.pin = ''; TZ.fase = 'repetir'; pintar(); }
    else if (TZ.fase === 'repetir') {
      if (TZ.pin === TZ.pin1) { fijarPin(TZ.pin); TZ.hasta = Date.now() + 3e5; toast('PIN guardado'); irDestino(); }
      else { TZ.pin = ''; TZ.fase = EST.ajustes.pin ? 'nuevo' : 'crear'; mal(); }
    } else { if (TZ.pin === EST.ajustes.pin) { TZ.hasta = Date.now() + 3e5; irDestino(); } else { TZ.pin = ''; mal(); } }
  }, 180);
  function mal() { pintar(); const d = $('#pd'); if (d) d.classList.add('mal'); }
}

const fila = (icono, t, sub, fn) => `<button class="fila-t" onclick="${fn}">${ico(icono, 22)}<span class="tx2"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span>${ico('chev', 18)}</button>`;
/* Diseño de la zona del tutor (29-11-2026, modelo de Iván): cabecera con avatar, secciones con etiqueta en
   mayúsculas, grupos de filas con separadores, control a la derecha y nota debajo; dos columnas en pantalla ancha. */
const seccion = (et, cuerpo, nota = '') => `<section class="tz-sec"><h2 class="tz-et">${et}</h2><div class="grupo">${cuerpo}</div>${nota ? `<p class="tz-nota">${nota}</p>` : ''}</section>`;
const ajuste = (icono, t, sub, ctl) => `<div class="fila-t fija">${ico(icono, 22)}<span class="tx2"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span>${ctl}</div>`;
const seg = (ops, act, fn) => `<div class="seg" role="group">${ops.map(([v, txt]) => `<button class="${v === act ? 'on' : ''}" onclick="${fn}(${JSON.stringify(v)})" aria-pressed="${v === act}">${txt}</button>`).join('')}</div>`;
function salirTZ() { TZ.sub = ''; TZ.borrar = ''; go(perfilAct() ? 'casa' : 'inicio'); }
const cabTZ = (av, titulo, sub, ficha = false) => `<div class="tz-top"><button class="tz-volver" onclick="${ficha ? 'atras()' : 'salirTZ()'}">← ${ficha ? 'Zona del tutor' : 'Inicio'}</button><button class="rnd" onclick="salirTZ()" aria-label="Salir de la zona del tutor">${ico('x', 22)}</button></div>
  <div class="tz-cab">${av}<div><h1 class="h-t">${titulo}</h1><p class="mu">${sub}</p></div></div>`;
SC.tz = function () {
  if (TZ.sub.startsWith('p:')) { const p = EST.perfiles.find(x => x.id === TZ.sub.slice(2)); if (p) return vistaPerfilTZ(p); TZ.sub = ''; }
  const fila_p = p => `<button class="fila-t" onclick="TZ.sub='p:${p.id}';TZ.borrar='';ERR='';pintar()">${avatarHTML(p)}<span class="tx2"><b>${esc(p.n)}</b><small>${p.t === 'doc' ? 'Clase' : 'Niño o niña'}${p.id === EST.act ? ' · activo' : ''}</small></span>${ico('chev', 18)}</button>`;
  const doc = perfilesDe('doc'), fam = perfilesDe('fam'), act = perfilAct();
  const n = (k, a, b) => `${k} ${k === 1 ? a : b}`;
  const vacio = t => `<p class="fila-t vacia mu">${t}</p>`;
  return `<main class="pantalla tutor tzp">${cabTZ(act ? avatarHTML(act) : `<span class="av doc" aria-hidden="true">${ico('lock', 22)}</span>`, 'Zona del tutor', `${n(doc.length, 'clase', 'clases')} · ${n(fam.length, 'niño o niña', 'niños y niñas')}`)}
  ${EST.bloq ? '<p class="aviso">Estos datos son de una versión más nueva de Lexi: no se modifican desde aquí.</p>' : ''}
  <div class="tz-grid"><div class="tz-col">
  ${seccion('Clases', doc.length ? doc.map(fila_p).join('') : vacio('Aún no hay clases.'))}
  ${seccion('Niños y niñas', fam.length ? fam.map(fila_p).join('') : vacio('Aún no hay niños.'))}
  ${seccion('Aula', fila('grad', 'Modo Docente', 'Todo abierto, sin guardar: para explicar', "entrarDocente()") + fila('download', 'Imprimir tarjetas', 'Para el muro de la clase: grandes o pequeñas', "go('tarj')") + fila('download', 'Hoja para las familias', 'Las palabras de la semana, para imprimir o guardar en PDF', "go('hoja')"), TEXTO_ATAJOS)}
  </div><div class="tz-col">
  ${seccion('Sesión «Hoy»', ajuste('book', 'Palabras nuevas por sesión', '', seg([[1, '1'], [2, '2']], EST.ajustes.nuevas === 1 ? 1 : 2, 'nuevasTZ'))
    + ajuste('spark', '¿La hemos encontrado?', 'Preguntarlo al empezar «Hoy»', seg([[true, 'Sí'], [false, 'No']], !!EST.ajustes.preg, 'pregTZ')),
    'Nunca más de 6 palabras nuevas por semana. Con sesión todos los días van bien 2; con 3 o 4 sesiones a la semana conviene 1.')}
  ${typeof accSec === 'function' ? accSec() : ''}
  ${seccion('Datos', fila('download', 'Guardar copia de seguridad', 'Archivo con clases, niños y PIN', 'exportar()') + botonArchivo('Restaurar copia') + fila('key', 'Cambiar PIN', '', "TZ.fase='nuevo';TZ.pin='';go('pin')"))}
  </div></div></main>`;
};
function vistaPerfilTZ(p) {
  const cambia = p.t === 'doc' ? 'Cambiar de clase' : 'Cambiar de niño';
  return `<main class="pantalla tutor tzp">${cabTZ(avatarHTML(p), esc(p.n), `Zona del tutor · <button class="enlace-tz" onclick="TZ.sub='';TZ.borrar='';ERR='';NUEVO_NOM='';pintar()">${cambia}</button>`, true)}
  <div class="tz-grid"><div class="tz-col">
  <section class="tz-sec"><h2 class="tz-et">${p.t === 'doc' ? 'Clase' : 'Niño o niña'}</h2><form class="grupo" onsubmit="renombrarTZ(event,'${p.id}')" novalidate>
    <div class="fila-t fija">${ico('edit', 22)}<span class="tx2"><b>Nombre</b></span><input id="nom" class="campo mini" maxlength="20" autocomplete="off" value="${esc(NUEVO_NOM || p.n)}" aria-label="Nombre" oninput="NUEVO_NOM=this.value;ERR=''"><button class="bt-mini" type="submit">Guardar</button></div>
  </form><p class="error tz-nota" id="err" role="alert">${esc(ERR)}</p></section>
  ${p.t === 'fam' ? seccion('Animal', `<div class="fila-t fija col">${elegirAnimal(p.av, `animalTZ`)}</div>`) : ''}
  </div><div class="tz-col">
  ${seccion('Progreso', `<button class="fila-t" onclick="abrirResumen('${p.id}')">${ico('sprout', 22)}<span class="tx2"><b>${p.t === 'doc' ? 'Cómo va la clase' : 'Cómo va'}</b></span>${ico('chev', 18)}</button>`)}
  ${seccion('Borrar', TZ.borrar === p.id
    ? `<div class="fila-t fija col"><p><b>¿Borrar «${esc(p.n)}»?</b> Se pierde todo lo suyo y no se puede deshacer.${conSesion() ? ' Se borrará también de tu cuenta y de tus otros dispositivos.' : ''} Puedes guardar antes una copia de seguridad.</p><div class="dos"><button class="btn peligro" onclick="borrarTZ('${p.id}')">Sí, borrar</button><button class="btn sec" onclick="TZ.borrar='';pintar()">No</button></div></div>`
    : `<button class="fila-t peligro-t" onclick="TZ.borrar='${p.id}';pintar()">${ico('trash', 22)}<span class="tx2"><b>Borrar ${p.t === 'doc' ? 'esta clase' : 'este perfil'}</b><small>Se pierde todo lo suyo</small></span></button>`)}
  </div></div></main>`;
}
function renombrarTZ(ev, id) {
  ev.preventDefault(); const p = EST.perfiles.find(x => x.id === id); if (!p) return;
  const e = errorNombre(p.t, NUEVO_NOM || p.n, id);
  if (e) { ERR = e; pintar(); return; }
  renombrarPerfil(id, NUEVO_NOM || p.n); NUEVO_NOM = ''; ERR = ''; pintar(); toast('Nombre guardado');
}
function pregTZ(b) { b = !!b; fijarPreg(b); pintar(); toast(b ? 'Hoy preguntará por las palabras encontradas' : 'Hoy no preguntará por las palabras encontradas'); }
function nuevasTZ(n) { fijarNuevas(n); pintar(); toast(n === 1 ? '1 palabra nueva por sesión' : '2 palabras nuevas por sesión'); }
function animalTZ(i) { const id = TZ.sub.slice(2); cambiarAnimal(id, i); pintar(); }
function borrarTZ(id) { borrarPerfil(id); TZ.sub = ''; TZ.borrar = ''; NUEVO_NOM = ''; pintar(); toast('Perfil borrado'); }

function exportar() {
  const b = new Blob([exportarTexto()], { type: 'application/json' }), u = URL.createObjectURL(b), l = document.createElement('a');
  l.href = u; l.download = `lexi-copia-${hoy()}.json`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); toast('Copia descargada');
}
function leerArchivo(inp) {
  const f = inp.files[0]; if (!f) return;
  f.text().then(t => { const r = leerCopia(t); TZ.origen = PANT === 'pin' ? 'pin' : 'tz'; TZ.imp = r.datos || null; const e = r.error || ''; go('imp'); ERR = e; pintar(); });
}
SC.imp = function () {
  if (!TZ.imp) return `<main class="pantalla tutor"><h1 class="h-t">Restaurar copia</h1><p class="aviso" role="alert">${esc(ERR || 'No se pudo leer la copia')}</p><button class="btn sec" onclick="ERR='';go(TZ.origen)">Volver</button></main>`;
  const n = TZ.imp.perfiles.length;
  return `<main class="pantalla tutor"><h1 class="h-t">Restaurar copia</h1>
  <p>La copia tiene <b>${n} ${n === 1 ? 'perfil' : 'perfiles'}</b>. Si sigues, sustituye los datos actuales (se guardan antes por si acaso).</p>
  ${conSesion() ? '<p class="aviso" role="status">También cambiará en tu cuenta y en tus otros dispositivos.</p>' : ''}
  <div class="dos"><button class="btn" onclick="confirmarCopia()">Sustituir</button><button class="btn sec" onclick="TZ.imp=null;go(TZ.origen)">Cancelar</button></div></main>`;
};
function confirmarCopia() { aplicarCopia(TZ.imp, conSesion()); TZ.imp = null; TZ.sub = ''; TZ.hasta = 0; toast('Copia restaurada'); go('inicio'); }
