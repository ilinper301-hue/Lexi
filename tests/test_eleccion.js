/* Elección de tarea (T1-T6) y de frase (T7), docs/pedagogia.md apartado 5 y tests 32-39 del apartado 12.
   Funciones puras con el día como dato; presentación de referencia: lunes 16-11-2026. Uso: node tests/test_eleccion.js
   (El doc pone estos tests en test_tareas.js; aquí están aparte. Lo que toca a la pantalla de «Jugamos» está en test_tareas.js.) */
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const R = path.join(__dirname, '..', 'src', 'js');
const arch = ['00-util.js', '05-palabras.js', ...fs.readdirSync(path.join(R, 'palabras')).sort().map(f => 'palabras/' + f), '30-escala-logica.js', '32-eleccion.js'];
const codigo = arch.map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n');
const A = vm.runInContext(codigo + '\n;({presentarRegistro,valorarPalabra,tareaHecha,palabraNueva,sumarDias,PALABRAS,palabraPorId,TAREAS_ENTENDER,TAREAS_USAR,elegirTarea,grupoQueToca,grupoDe,fraseDe,tareasDisponibles,distractoresElige,ordenPaquete,formaGesto,GESTOS_PARECIDOS,preguntasRelaciona,preguntaRelaciona,PAQUETE_1})', vm.createContext({ console }));
const { presentarRegistro, valorarPalabra: valorar, tareaHecha, palabraNueva, sumarDias, elegirTarea, grupoQueToca, grupoDe, fraseDe, tareasDisponibles, distractoresElige, ordenPaquete, formaGesto } = A;
const d = n => sumarDias('2026-11-16', n - 16), L16 = d(16);
const pres = () => presentarRegistro(palabraNueva(), L16);
const ficha = id => JSON.parse(JSON.stringify(A.palabraPorId(id)));
const FRAGIL = ficha('fragil');
const ENT = A.TAREAS_ENTENDER, USA = A.TAREAS_USAR;
/** Palabra presentada el 16, en el paso y con las tareas hechas que se pidan (`u`) y la última (`ut`). */
const reg = (e, u = {}, ut = '', extra = {}) => ({ ...pres(), e, u, ut, ...extra });
/** Mismo generador pseudoaleatorio de siempre, para que el test sea repetible. */
let semilla = 12345; const azar = () => (semilla = (semilla * 1103515245 + 12345) % 2147483648) / 2147483648;
const igual = (x, y) => assert.deepStrictEqual(JSON.parse(JSON.stringify(x)), JSON.parse(JSON.stringify(y)));
const pick = l => l[Math.floor(azar() * l.length)];

let n = 0; const t = (nombre, f) => { f(); n++; console.log('  ok ' + nombre); };

t('32. grupo que toca: paso 2 entender; paso 3 usar; paso 4 alterna; tras «pocos» entender (T1)', () => {
  for (const ut of ['', 'sentido', 'acaba', 'habla']) {
    assert.strictEqual(grupoQueToca(reg(2, {}, ut), d(17)), 'entender');
    assert.strictEqual(grupoQueToca(reg(3, {}, ut), d(17)), 'usar');
    assert(ENT.includes(elegirTarea(reg(2, {}, ut), FRAGIL, d(17), { otras: 2 })));
    assert(USA.includes(elegirTarea(reg(3, {}, ut), FRAGIL, d(17), { otras: 2 })));
  }
  assert.strictEqual(grupoQueToca(reg(4, {}, ''), d(30)), 'usar'); /* sin última tarea: usar */
  assert.strictEqual(grupoQueToca(reg(4, { sentido: 1 }, 'sentido'), d(30)), 'usar');
  assert.strictEqual(grupoQueToca(reg(4, { acaba: 1 }, 'acaba'), d(30)), 'entender');
  assert(USA.includes(elegirTarea(reg(4, { ejemplo: 1 }, 'ejemplo'), FRAGIL, d(30), { otras: 2 })));
  assert(ENT.includes(elegirTarea(reg(4, { habla: 1 }, 'habla'), FRAGIL, d(30), { otras: 2 })));
  /* tras «pocos» (la última valoración), entender aunque esté en el paso 3 o 4 */
  for (const e of [3, 4]) {
    const a = valorar(reg(e, {}, '', { prox: d(20) }), e === 3 ? 'acaba' : 'sentido', 'pocos', d(20));
    assert.strictEqual(a.val[a.val.length - 1].v, 'pocos');
    assert.strictEqual(grupoQueToca(a, d(21)), 'entender');
    assert(ENT.includes(elegirTarea(a, FRAGIL, d(21), { otras: 2 })));
  }
  /* un «casi todos» posterior quita ese efecto */
  let a = valorar(reg(3, {}, '', { prox: d(20) }), 'acaba', 'pocos', d(20)); a = valorar(a, 'sentido', 'todos', d(21));
  assert.strictEqual(grupoQueToca(a, d(22)), 'usar');
});

t('33. si hoy ya es día bueno del grupo que toca, sale el otro (T1c)', () => {
  let a = valorar(pres(), 'ejemplo', 'todos', d(17)); /* paso 2, día bueno de entender hoy */
  assert.strictEqual(a.e, 2); igual(a.dA, [d(17)]);
  assert.strictEqual(grupoQueToca(a, d(17)), 'usar'); assert(USA.includes(elegirTarea(a, FRAGIL, d(17), { otras: 2 })));
  assert.strictEqual(grupoQueToca(a, d(18)), 'entender'); /* mañana vuelve a tocar entender */
  a = valorar(a, 'sentido', 'todos', d(18)); assert.strictEqual(a.e, 3);
  a = valorar(a, 'acaba', 'todos', d(19)); /* paso 3, día bueno de usar hoy */
  assert.strictEqual(a.e, 3); igual(a.dB, [d(19)]);
  assert.strictEqual(grupoQueToca(a, d(19)), 'entender'); assert(ENT.includes(elegirTarea(a, FRAGIL, d(19), { otras: 2 })));
  assert.strictEqual(grupoQueToca(a, d(20)), 'usar');
});

t('34. nunca la misma tarea que la última de esa palabra, valorada o no (300 pasos al azar) (T3)', () => {
  let a = pres(), dia = d(17), pasos = 0;
  while (pasos < 300) {
    const ut = a.ut, tarea = elegirTarea(a, FRAGIL, dia, { otras: pick([0, 1, 2, 3]), evitar: pick([[], ['sentido'], ['acaba', 'habla'], ['ejemplo']]) });
    assert(tarea, 'siempre hay alguna tarea con la ficha completa'); if (ut) assert.notStrictEqual(tarea, ut, `paso ${pasos}: repite ${ut}`);
    a = azar() < 0.3 ? tareaHecha(a, tarea) : valorar(a, tarea, pick(['todos', 'todos', 'mitad', 'pocos']), dia);
    if (azar() < 0.5) dia = sumarDias(dia, 1 + Math.floor(azar() * 3)); pasos++;
  }
});

t('35. rotación: paso 2 sentido, ejemplo, elige, sentido…; paso 3 acaba, habla, relaciona, acaba… (T5)', () => {
  let a = reg(2), v = [];
  for (let i = 0; i < 7; i++) { const x = elegirTarea(a, FRAGIL, d(17), { otras: 2 }); v.push(x); a = tareaHecha(a, x); }
  igual(v, ['sentido', 'ejemplo', 'elige', 'gesto', 'sentido', 'ejemplo', 'elige']);
  a = reg(3); v = [];  /* `enorme`: tiene pregunta de `relaciona` sin otras palabras presentadas («gigante») */
  for (let i = 0; i < 6; i++) { const x = elegirTarea(a, ficha('enorme'), d(17), { otras: 2 }); v.push(x); a = tareaHecha(a, x); }
  igual(v, ['acaba', 'habla', 'relaciona', 'acaba', 'habla', 'relaciona']);
  /* gana la que menos veces se ha hecho; a igualdad, el orden fijo */
  assert.strictEqual(elegirTarea(reg(2, { sentido: 3, ejemplo: 1, elige: 2, gesto: 2 }, 'elige'), FRAGIL, d(17), { otras: 2 }), 'ejemplo');
  assert.strictEqual(elegirTarea(reg(2, { sentido: 1, ejemplo: 1, elige: 1, gesto: 1 }, 'sentido'), FRAGIL, d(17), { otras: 2 }), 'ejemplo');
  assert.strictEqual(elegirTarea(reg(3, { acaba: 2, habla: 1, relaciona: 1 }, ''), FRAGIL, d(17), { otras: 2 }), 'habla');
  assert.strictEqual(elegirTarea(reg(2, { sentido: 1, ejemplo: 1, elige: 1 }, 'sentido'), FRAGIL, d(17), { otras: 2 }), 'gesto'); /* la que menos veces se ha hecho */
});

t('36. «elige» no sale si no hay otras 2 palabras presentadas y sus opciones son siempre presentadas (T2)', () => {
  assert(!tareasDisponibles(FRAGIL, 0).includes('elige')); assert(!tareasDisponibles(FRAGIL, 1).includes('elige')); assert(tareasDisponibles(FRAGIL, 2).includes('elige'));
  for (const otras of [0, 1]) { let a = reg(2); for (let i = 0; i < 30; i++) { const x = elegirTarea(a, FRAGIL, d(17), { otras }); assert.notStrictEqual(x, 'elige'); a = tareaHecha(a, x); } }
  const F = (id, semana, orden) => ({ id, semana, orden });
  const p = F('p', 2, 3), todas = [F('a', 1, 1), F('b', 1, 2), F('c', 2, 1), F('d', 2, 2), F('e', 2, 4), F('p', 2, 3), F('f', 3, 1)];
  const ids = (pr, k = 0) => distractoresElige(p, pr, k).map(x => x.id);
  for (let k = 0; k < 8; k++) { const r = ids(todas.filter(x => x.id !== 'f'), k); assert.strictEqual(r.length, 2); r.forEach(id => assert(['c', 'd', 'e'].includes(id), 'primero de su semana: ' + id)); }
  assert.strictEqual(new Set([0, 1, 2].map(k => ids(todas, k).join())).size, 3, 'las opciones cambian de una vuelta a otra');
  assert.strictEqual(ids([F('p', 2, 3), F('d', 2, 2), F('b', 1, 2), F('a', 1, 1)])[0], 'd'); /* si faltan, de semanas anteriores */
  assert(['a', 'b'].includes(ids([F('p', 2, 3), F('d', 2, 2), F('b', 1, 2), F('a', 1, 1)])[1]));
  igual(ids([F('p', 2, 3), F('d', 2, 2)]), ['d']); /* con solo 1 no se inventa otra: elige no sale (arriba) */
  igual(ids([F('p', 2, 3)]), []);
  assert(!ids(todas).includes('p'));
});

t('37. «Jugamos» pone 2 tareas de tipo distinto; «Recordamos» no repite el tipo de la anterior si hay otra del grupo (T4)', () => {
  let casos = 0;
  for (let i = 0; i < 600; i++) {
    const nr = () => reg(pick([2, 3, 4]), { sentido: Math.floor(azar() * 4), ejemplo: Math.floor(azar() * 4), elige: Math.floor(azar() * 4), acaba: Math.floor(azar() * 4), habla: Math.floor(azar() * 4) },
      pick(['', 'sentido', 'ejemplo', 'elige', 'acaba', 'habla']));
    const otras = pick([0, 2, 3]), ev = [];
    for (let k = 0; k < 3; k++) {
      const a = nr(), dia = d(17), x = elegirTarea(a, FRAGIL, dia, { otras, evitar: ev });
      if (ev.length) { /* ¿había otra del mismo grupo que ni repitiera tipo ni la última tarea de esa palabra? */
        const g = grupoQueToca(a, dia), otraDelGrupo = tareasDisponibles(FRAGIL, otras).some(c => grupoDe(c) === g && c !== a.ut && !ev.includes(c));
        if (otraDelGrupo) { assert(!ev.includes(x), `repite el tipo ${x}`); assert.strictEqual(grupoDe(x), g); casos++; }
      }
      ev.push(x);
    }
  }
  assert(casos > 300);
});

t('38. frases: 12 veces `sentido` recorre las 4 sin repetir seguidas; `ejemplo` alterna sí y no; `acaba` alterna sus 2 (T7)', () => {
  let a = reg(2), vistas = [];
  for (let i = 0; i < 12; i++) { const k = a.u.sentido | 0; vistas.push(fraseDe(FRAGIL, 'sentido', k).t); a = tareaHecha(a, 'sentido'); }
  assert.strictEqual(new Set(vistas).size, 4); vistas.forEach((v, i) => { if (i) assert.notStrictEqual(v, vistas[i - 1]); });
  const d = FRAGIL.sentido.findIndex(s => s.t === vistas[0]); igual(vistas.slice(0, 4), [0, 1, 2, 3].map(i => FRAGIL.sentido[(i + d) % 4].t)); /* en el orden de la ficha, desde su arranque (T8) */
  igual(vistas.slice(4, 8), vistas.slice(0, 4)); /* al acabar se vuelve a empezar */
  a = reg(2); vistas = [];
  for (let i = 0; i < 12; i++) { const e = fraseDe(FRAGIL, 'ejemplo', a.u.ejemplo | 0); vistas.push(e); a = tareaHecha(a, 'ejemplo'); }
  vistas.forEach((e, i) => { if (i) assert.notStrictEqual(e.ok, vistas[i - 1].ok, `ejemplo ${i}: sí y no alternados`); });
  assert.strictEqual(new Set(vistas.slice(0, 6).map(e => e.t)).size, 6); igual(vistas.slice(6).map(e => e.t), vistas.slice(0, 6).map(e => e.t));
  a = reg(3); vistas = [];
  for (let i = 0; i < 6; i++) { vistas.push(fraseDe(FRAGIL, 'acaba', a.u.acaba | 0)); a = tareaHecha(a, 'acaba'); }
  igual(vistas, [0, 1, 0, 1, 0, 1].map(i => FRAGIL.acaba[i]));
  assert.strictEqual(fraseDe(FRAGIL, 'habla', 5), FRAGIL.habla);
  /* sin valorar también avanza la cuenta (R7, T7): la siguiente vez sale otra frase */
  const sin = tareaHecha(reg(2), 'sentido'); assert.notStrictEqual(fraseDe(FRAGIL, 'sentido', sin.u.sentido), fraseDe(FRAGIL, 'sentido', 0));
  /* T8 · la primera vez no siempre es «sí»: en `sentido` y en `ejemplo` hay palabras que empiezan por «no» */
  const primeras = t => A.PALABRAS.map(p => fraseDe(p, t, 0).ok);
  for (const t of ['sentido', 'ejemplo']) { const pr = primeras(t), no = pr.filter(x => !x).length; assert.ok(no >= pr.length / 3 && no <= pr.length * 2 / 3, `${t}: empiezan por «no» ${no} de ${pr.length}`); }
  /* y con todas las fichas de verdad */
  for (const p of A.PALABRAS) { assert.strictEqual(new Set([0, 1, 2, 3].map(k => fraseDe(p, 'sentido', k).t)).size, 4); assert.strictEqual(new Set([0, 1, 2, 3, 4, 5].map(k => fraseDe(p, 'ejemplo', k).t)).size, 6); }
});

t('39. si del grupo que toca solo queda la última tarea hecha, se coge una del otro grupo; antes se olvida T4 (T6, T3)', () => {
  const solo = JSON.parse(JSON.stringify(FRAGIL)); solo.ejemplos = []; solo.gesto = ''; /* entender sin `ejemplo` y sin `elige` (otras 0): solo `sentido` */
  const a = reg(2, { sentido: 1 }, 'sentido');
  igual(tareasDisponibles(solo, 0).filter(x => ENT.includes(x)), ['sentido']);
  const x = elegirTarea(a, solo, d(17), { otras: 0 }); assert(USA.includes(x), 'sale una de usar: ' + x);
  /* T6: antes de dejar el grupo se olvida la variedad de T4 */
  assert.strictEqual(elegirTarea(reg(2, { sentido: 1 }, 'sentido'), { ...FRAGIL, gesto: '' }, d(17), { otras: 0, evitar: ['ejemplo'] }), 'ejemplo');
  /* T4 sí se respeta mientras haya otra opción en el grupo */
  assert.strictEqual(elegirTarea(reg(3, {}, ''), FRAGIL, d(17), { otras: 0, evitar: ['acaba'] }), 'habla');
  /* en el otro grupo también se prefiere variar */
  assert.strictEqual(elegirTarea(a, solo, d(17), { otras: 0, evitar: ['acaba'] }), 'habla');
  /* T3 no se rompe nunca: si lo único posible es la última tarea, no hay tarea */
  const unica = { ...FRAGIL, ejemplos: [], acaba: [], habla: '', gesto: '', rel: { parecida: [], contraria: [] } };
  assert.strictEqual(elegirTarea(reg(2, { sentido: 1 }, 'sentido'), unica, d(17), { otras: 0 }), null);
});

t('orden del paquete: el de docs/semana-01.md, no el alfabético', () => {
  igual(ordenPaquete().filter(id => A.palabraPorId(id).semana === 1), ['observar', 'comparar', 'ordenar', 'enorme', 'fragil', 'curioso']);
  igual(ordenPaquete([{ id: 'x', semana: 2, orden: 1 }, { id: 'y', semana: 1, orden: 6 }, { id: 'z', semana: 1, orden: 2 }]), ['z', 'y', 'x']);
});

/* ---- Tarea `gesto` (tests 58-63 y 66 de docs/tareas-gesto-relaciona.md, apartado 8; el 64 está en test_tareas.js y el 65 en test_escala.js) ---- */
const G = (id, semana, orden) => ({ id, semana, orden, gesto: 'gesto de ' + id });
const ids = f => f.otras.map(x => x.id);
t('58. `gesto` está disponible para cualquier palabra presentada con ficha (G1)', () => {
  A.PALABRAS.forEach(p => assert(tareasDisponibles(p, 0).includes('gesto'), p.id));
  assert(!tareasDisponibles({ ...FRAGIL, gesto: '' }, 0).includes('gesto'));
});
t('59. primera vez forma 1, segunda forma 2, tercera forma 1 (G2)', () => {
  const p = G('p', 2, 3), pr = [p, G('a', 2, 1), G('b', 2, 2), G('c', 2, 4)];
  assert.deepStrictEqual([0, 1, 2, 3, 4].map(k => formaGesto(p, pr, k).forma), [1, 2, 1, 2, 1]);
});
t('60. forma 2 con una sola palabra más en su semana y ninguna en la anterior: sale la forma 1 (G2, G3)', () => {
  const p = G('p', 2, 3);
  assert.strictEqual(formaGesto(p, [p, G('a', 2, 1)], 1).forma, 1);
  assert.strictEqual(formaGesto(p, [p, G('a', 2, 1), G('z', 3, 1)], 1).forma, 1, 'las de semanas posteriores no valen');
  assert.strictEqual(formaGesto(p, [p], 1).forma, 1);
});
t('61. forma 2: las otras dos son de su semana y presentadas; si faltan, de la anterior (G3)', () => {
  const p = G('p', 2, 3), todas = [p, G('a', 2, 1), G('b', 2, 2), G('c', 2, 4), G('x', 1, 5), G('y', 1, 6), G('z', 3, 1)];
  for (let k = 1; k < 12; k += 2) { const f = formaGesto(p, todas, k); assert.strictEqual(f.forma, 2); f.otras.forEach(o => assert(['a', 'b', 'c'].includes(o.id), o.id)); assert.notStrictEqual(f.otras[0].id, f.otras[1].id); }
  const f = formaGesto(p, [p, G('a', 2, 1), G('x', 1, 5), G('y', 1, 6)], 1);
  assert.strictEqual(f.forma, 2); assert.strictEqual(ids(f)[0], 'a'); assert(['x', 'y'].includes(ids(f)[1]));
  assert.strictEqual(formaGesto(p, [p, G('x', 1, 5), G('y', 1, 6)], 1).forma, 2); /* ninguna de su semana: las dos de la anterior */
});
t('62. forma 2 de `oscuro`: `descubrir` nunca sale entre las opciones; tampoco las demás parejas (G3)', () => {
  const o = G('oscuro', 6, 1), todas = [o, G('descubrir', 6, 2), G('a', 6, 3), G('b', 6, 4), G('c', 5, 1)];
  for (let k = 1; k < 20; k += 2) assert(!ids(formaGesto(o, todas, k)).includes('descubrir'));
  /* si la única compañera posible es de gesto parecido, no hay forma 2 */
  assert.strictEqual(formaGesto(o, [o, G('descubrir', 6, 2), G('a', 6, 3)], 1).forma, 1);
  A.GESTOS_PARECIDOS.forEach(g => g.forEach(x => g.filter(y => y !== x).forEach(y => {
    const p = G(x, 5, 1); assert(!ids(formaGesto(p, [p, G(y, 5, 2), G('m', 5, 3), G('n', 5, 4)], 1)).includes(y), x + ' ' + y);
  })));
});
t('63. forma 2: la buena cambia de sitio y las otras dos rotan de una vez a la siguiente (G4)', () => {
  const p = G('p', 2, 3), pr = [p, G('a', 2, 1), G('b', 2, 2), G('c', 2, 4), G('d', 2, 5)];
  const fs2 = [1, 3, 5, 7].map(k => formaGesto(p, pr, k));
  assert.deepStrictEqual(fs2.slice(0, 3).map(f => f.pos).sort(), [0, 1, 2]);
  for (let i = 1; i < fs2.length; i++) { assert.notStrictEqual(fs2[i].pos, fs2[i - 1].pos); assert.notStrictEqual(ids(fs2[i]).join(), ids(fs2[i - 1]).join()); }
});
t('66. «pocos» en `gesto` baja un paso y borra los días buenos, como en cualquier tarea de entender (G9)', () => {
  let a = valorar(valorar(reg(2), 'sentido', 'todos', d(17)), 'ejemplo', 'todos', d(18)); assert.strictEqual(a.e, 3);
  a = valorar(a, 'gesto', 'pocos', d(19)); assert.strictEqual(a.e, 2); igual([a.dA, a.dB], [[], []]);
  assert.strictEqual(valorar(reg(2), 'gesto', 'pocos', d(17)).e, 2);
});

const preguntasRelaciona_ = (p, pr, q) => { const l = A.preguntasRelaciona(p, pr); return preguntaRelaciona(p, pr, l.findIndex(x => x.q === q)); };
/* ---- `relaciona` (tests 67-74 de docs/tareas-gesto-relaciona.md) ---- */
const { preguntaRelaciona } = A;
const R_ = (id, palabra, rel) => ({ ...JSON.parse(JSON.stringify(A.palabraPorId('observar'))), id, palabra, rel: { parecida: [], contraria: [], familia: [], ...rel } });
const DIM = R_('diminuto', 'diminuto', { parecida: ['muy pequeño'], contraria: ['enorme'] });
const DEL = R_('delicado', 'delicado', { parecida: ['frágil'], contraria: ['resistente', 'fuerte'] });
const RES = R_('resistente', 'resistente', { parecida: ['fuerte'], contraria: ['frágil', 'delicado'] });
const sinT = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), ENORME = ficha('enorme'), qs = (p, pr) => A.preguntasRelaciona(p, pr).map(x => x.q);
t('67. `relaciona` no está disponible para comparar, curioso, ser vivo ni estación (L3)', () => {
  for (const id of ['comparar', 'curioso']) assert(!tareasDisponibles(ficha(id), 2, A.PALABRAS).includes('relaciona'), id);
  for (const p of [R_('ser-vivo', 'ser vivo', {}), R_('estacion', 'estación', {})]) assert(!tareasDisponibles(p, 2, [p]).includes('relaciona'), p.id);
  assert(tareasDisponibles(ENORME, 2, []).includes('relaciona'));
});
t('68. `frágil`: sin delicado ni resistente presentadas no tiene pregunta; con ellas valen las dos (L2; «duro» va en rel.mas desde 2.º, semana 24)', () => {
  igual(qs(FRAGIL, [FRAGIL]), []);
  igual(qs(FRAGIL, [FRAGIL, DEL, RES]).sort(), ['delicado', 'resistente']);
});
t('69. orden de `enorme`: gigante, diminuto, muy grande; sin `diminuto` presentada: gigante, muy grande (L4)', () => {
  igual(qs(ENORME, [ENORME, DIM]), ['gigante', 'diminuto', 'muy grande']); igual(qs(ENORME, [ENORME]), ['gigante', 'muy grande']);
  igual(A.preguntasRelaciona(ENORME, [ENORME, DIM]).map(x => x.tipo), ['parecida', 'contraria', 'parecida']);
});
t('70. nunca la misma pregunta dos veces seguidas si la palabra tiene más de una (L4, T7)', () => {
  for (const [p, pr] of [[ENORME, [ENORME, DIM]], [ENORME, [ENORME]], [FRAGIL, [FRAGIL, DEL, RES]]])
    for (let k = 0; k < 12; k++) assert.notStrictEqual(preguntaRelaciona(p, pr, k).q, preguntaRelaciona(p, pr, k + 1).q);
});
t('71. la pregunta no lleva la palabra que se trabaja (L5)', () => {
  for (const p of A.PALABRAS) for (let k = 0; k < 6; k++) { const r = preguntaRelaciona(p, A.PALABRAS, k); if (r) assert(!sinT(r.q).includes(sinT(p.palabra)), p.id + ': ' + r.q); }
});
t('72. «lo contrario de resistente» con frágil y delicado presentadas: añade «También vale» (L7)', () => {
  const pr = [FRAGIL, DEL, RES], r = preguntasRelaciona_(FRAGIL, pr, 'resistente');
  igual(r.tambien, ['delicado']); igual(preguntasRelaciona_(DEL, pr, 'resistente').tambien, ['frágil']);
  igual(preguntasRelaciona_(ENORME, [ENORME, DIM], 'gigante').tambien, []);
});
t('73. ningún elemento de `rel.mas` sale nunca como pregunta (L2)', () => {
  const p = R_('x', 'equis', { parecida: ['rápido'], mas: ['minúsculo', 'semejante'] }), pr = [p];
  for (let k = 0; k < 6; k++) assert.strictEqual(preguntaRelaciona(p, pr, k).q, 'rápido');
});
t('74. `relaciona` es tarea de usar: cuenta como día bueno de usar (E3) y «pocos» baja un paso (E8) (G9, L9)', () => {
  assert.strictEqual(grupoDe('relaciona'), 'usar');
  let a = valorar(valorar(pres(), 'ejemplo', 'todos', d(17)), 'sentido', 'todos', d(18)); assert.strictEqual(a.e, 3);
  a = valorar(a, 'relaciona', 'todos', d(19)); igual(a.dB, [d(19)]); assert.strictEqual(a.e, 3);
  a = valorar(a, 'relaciona', 'todos', d(30)); assert.strictEqual(a.e, 4, 'dos días buenos de usar: sube');
  a = valorar(a, 'relaciona', 'pocos', d(40)); assert.strictEqual(a.e, 3, 'pocos en La usamos baja un paso');
});
t('el listado PAQUETE_1 coincide con las 180 palabras de 1.º de docs/', () => {
  const { leerDocs } = require('../tools/validar-docs.js'), doc = leerDocs(path.resolve(__dirname, '..', 'docs')).todas.filter(p => p.curso === 1).map(p => sinT(p.palabra));
  igual([...A.PAQUETE_1].sort(), doc.sort());
});

console.log(n + ' pruebas correctas');
