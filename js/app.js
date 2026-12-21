{
const { DIAS, FASES, GLOSSARIO } = TRILHA;
const P = Portugol;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const fixQuotes = s => String(s).replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
const fixDash = s => String(s).replace(/[—–]/g, '--');

/* ---------- estado salvo no aparelho ---------- */
const KEY = 'trilha-codigo-v1';
let S = { done: {}, xp: 0, streak: { last: '', n: 0 }, all: false, drafts: {}, lab: null, track: 'b' };
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const dstr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const NIV = [[0, 'Estagiário'], [150, 'Júnior I'], [400, 'Júnior II'], [800, 'Pleno I'], [1200, 'Pleno II'], [1700, 'Sênior'], [2400, 'Especialista'], [3100, 'Staff'], [3800, 'Principal']];
const nivel = () => NIV.filter(n => S.xp >= n[0]).pop()[1];
const TIPO = { quiz: 'Quiz', fluxo: 'Fluxograma', parsons: 'Montar código', prever: 'Prever saída', codigo: 'Programar', js: 'JavaScript', preverjs: 'Prever (JS)', sql: 'SQL', cmd: 'Terminal' };
const trackOf = f => f.dia >= 9 ? 'a' : 'b';
const IDX = { b: [], a: [] };
FASES.forEach((f, i) => IDX[trackOf(f)].push(i));
const posIn = i => IDX[trackOf(FASES[i])].indexOf(i);
const unlocked = i => {
  if (S.all || S.done[FASES[i].id]) return true;
  const L = IDX[trackOf(FASES[i])], p = L.indexOf(i);
  return p === 0 || !!S.done[FASES[L[p - 1]].id];
};
const nextIdx = (t = S.track) => { const L = IDX[t]; const i = L.find(j => !S.done[FASES[j].id]); return i === undefined ? L[L.length - 1] : i; };
const rot = n => 'Fase ' + n;
const mIn = i => FASES.filter((g, j) => j < i && g.dia === FASES[i].dia).length + 1;
const lastOfFase = i => !FASES.some((g, j) => j > i && g.dia === FASES[i].dia);
const badge = n => `Fase<b>${n}</b>`;
const langOf = f => f.lang || ({ js: 'js', preverjs: 'js', sql: 'sql', cmd: 'sh' }[f.tipo]) || 'por';

const STAR = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" fill="${on ? 'var(--hl)' : 'none'}" stroke="${on ? '#8a6d00' : 'var(--line)'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const FLAME = '<svg width="16" height="16" viewBox="0 0 24 24" fill="#ffe14d" aria-hidden="true"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10 7 12 2 12 2z"/></svg>';

/* ---------- realce de código e mini-markdown ---------- */
const KWJ = new Set('function return let const var if else for while do of in new true false null undefined break continue switch case default class extends super this typeof instanceof async await try catch finally throw static get set'.split(' '));
const KWS = new Set('select from where and or not as join inner left outer on group by having order asc desc limit offset null is in like between insert into values update set delete create table distinct count sum avg min max round upper lower length coalesce primary key integer text real varchar begin commit rollback'.split(' '));
const KWSH = new Set('git npm node npx cd ls pwd mkdir touch cat cp mv rm docker clear echo'.split(' '));
const STR = '"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|“[^”\\n]*”';
const RX = {
  js: new RegExp('(\\/\\/[^\\n]*)|(' + STR + ')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*)|([\\s\\S])', 'g'),
  sql: new RegExp('(--[^\\n]*)|(' + STR + ')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*)|([\\s\\S])', 'g'),
  sh: new RegExp('(#[^\\n]*)|(' + STR + ')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*)|([\\s\\S])', 'g')
};
function hl(code, lang) {
  const re = RX[lang] || RX.js; let o = '';
  String(code).replace(re, (m, c, s, n, w, x) => {
    if (c) o += `<i class="c">${esc(c)}</i>`;
    else if (s) o += `<i class="s">${esc(s)}</i>`;
    else if (n) o += `<i class="n">${n}</i>`;
    else if (w) {
      const kw = lang === 'js' ? KWJ.has(w) : lang === 'sql' ? KWS.has(w.toLowerCase()) : lang === 'sh' ? KWSH.has(w) : P.KW.has(strip(w));
      o += kw ? `<i class="k">${esc(w)}</i>` : esc(w);
    } else o += esc(x);
    return m;
  });
  return o;
}
const inl = s => esc(s).replace(/\{\{(.+?)\}\}/g, (m, c) => `<code>${c}</code>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function mdText(t) {
  let h = '';
  for (const blk of t.trim().split(/\n\s*\n/)) {
    if (!blk.trim()) continue;
    let buf = [], list = null, lt = '';
    const fP = () => { if (buf.length) { h += `<p>${buf.map(inl).join('<br>')}</p>`; buf = []; } };
    const fL = () => { if (list) { h += `<${lt}>${list.map(x => `<li>${inl(x)}</li>`).join('')}</${lt}>`; list = null; } };
    for (const ln of blk.split('\n')) {
      const m = ln.match(/^\s*(-|\d+\.)\s+(.*)/);
      if (m) { fP(); const t2 = m[1] === '-' ? 'ul' : 'ol'; if (list && lt !== t2) fL(); if (!list) { list = []; lt = t2; } list.push(m[2]); }
      else { fL(); buf.push(ln); }
    }
    fP(); fL();
  }
  return h;
}
function md(t, lang) {
  const parts = String(t).split(/~~~(\w*)\n?([\s\S]*?)~~~/g); let h = '';
  for (let i = 0; i < parts.length; i += 3) {
    h += mdText(parts[i]);
    if (i + 2 < parts.length) h += `<pre class="code">${hl(parts[i + 2].replace(/\n$/, ''), parts[i + 1] || lang || 'por')}</pre>`;
  }
  return h;
}
const nrm = s => strip(s).replace(/(\d),(\d)/g, '$1.$2').replace(/(\d+)\.0+(?!\d)/g, '$1').replace(/\s+/g, ' ').trim();
function sameOut(got, exp) {
  const g = nrm(got), e = nrm(exp);
  if (g === e) return true;
  const g2 = nrm(String(got).split('\n').filter(l => !/digite|informe|insira|entre com|qual (e|é)/i.test(l)).join('\n'));
  if (g2 === e) return true;
  return e !== '' && g.endsWith(' ' + e) && /digite|informe|insira/.test(g);
}
const trTable = tr => tr.length ? `<div class="scroll"><table class="tr"><thead><tr><th>Linha</th><th>Variável</th><th>Novo valor</th></tr></thead><tbody>${tr.slice(0, 250).map(t => `<tr><td>${t.L}</td><td>${esc(t.n)}</td><td>${esc(t.v)}</td></tr>`).join('')}</tbody></table></div>${tr.length > 250 ? '<p class="qn">Mostrando os 250 primeiros passos.</p>' : ''}` : '<p class="qn">Nenhuma variável mudou de valor.</p>';
const errBox = e => `<div class="err"><b>${e.line ? 'Linha ' + e.line + ': ' : ''}Erro ${e.phase ? 'de ' + e.phase : ''}</b><br>${esc(e.msg)}</div>`;

/* ---------- JavaScript num Web Worker, com tempo limite ---------- */
function workerSrc(code, opt) {
  const fn = opt.fn || null;
  const pre = [
    'var __logs=[];',
    'function __f(x){try{return typeof x==="string"?x:(x===undefined?"undefined":JSON.stringify(x))}catch(e){return String(x)}}',
    'var console={log:function(){__logs.push([].map.call(arguments,__f).join(" "))}};console.error=console.warn=console.info=console.log;',
    'function __s(v){if(v===undefined)return{__u:1};try{return JSON.parse(JSON.stringify(v,function(k,x){return x===undefined?null:x}))}catch(e){return String(v)}}',
    'function __e(e){return e&&e.message!==undefined?(e.name&&e.name!=="Error"?e.name+": ":"")+e.message:String(e)}',
    'onmessage=async function(m){var d=m.data,res=[],i,l0,v;',
    'if(d.mode==="fn"){var F=' + (fn ? '(typeof ' + fn + '==="function"?' + fn + ':null)' : 'null') + ';if(!F){postMessage({nofn:true,logs:__logs});return}',
    'for(i=0;i<d.tests.length;i++){var a=d.tests[i];if(a[0]==="__BIG__"){var big=[];for(var j=0;j<1e6;j++)big.push(j);a=[big,a[1]]}l0=__logs.length;try{v=await F.apply(null,a);res.push({ok:true,v:__s(v),logs:__logs.slice(l0)})}catch(e){res.push({ok:false,err:__e(e),logs:__logs.slice(l0)})}}',
    'postMessage({res:res,logs:__logs});return}',
    'if(d.mode==="casos"){for(i=0;i<__C.length;i++){l0=__logs.length;try{v=await __C[i]();res.push({ok:true,v:__s(v),logs:__logs.slice(l0)})}catch(e){res.push({ok:false,err:__e(e),logs:__logs.slice(l0)})}}postMessage({res:res,logs:__logs});return}',
    'await new Promise(function(r){setTimeout(r,d.wait||0)});postMessage({logs:__logs})};',
    ''
  ].join('\n');
  const post = '\n;var __C=[' + (opt.casos || []).map(c => 'async function(){\n' + c[1] + '\n}').join(',\n') + '];\n';
  return { src: pre + code + post, nPre: pre.split('\n').length - 1 };
}
async function runMain(src, msg) {
  try {
    let out = null;
    const h = new Function('onmessage', 'postMessage', src + '\n;return onmessage;')(null, m => { out = m; });
    await h({ data: msg });
    return out || { error: 'Sem resposta' };
  } catch (e) { return { error: String(e && e.message || e) }; }
}
function runJS(code, opt = {}) {
  code = fixQuotes(code);
  return new Promise(resolve => {
    const { src, nPre } = workerSrc(code, opt);
    const msg = { mode: opt.mode || 'run', tests: opt.tests || [], wait: opt.wait || 0 };
    let w = null, url = null, done = false, timer;
    const fin = r => { if (done) return; done = true; clearTimeout(timer); try { w && w.terminate(); } catch (e) { } try { url && URL.revokeObjectURL(url); } catch (e) { } resolve(r); };
    try { url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); w = new Worker(url); }
    catch (e) { runMain(src, msg).then(fin); return; }
    w.onmessage = m => fin(m.data);
    w.onerror = e => { if (e.preventDefault) e.preventDefault(); fin({ error: e.message || 'Erro no código', line: e.lineno ? e.lineno - nPre : null }); };
    timer = setTimeout(() => fin({ timeout: true }), opt.ms || 4500);
    w.postMessage(msg);
  });
}
const un = v => (v && typeof v === 'object' && !Array.isArray(v) && v.__u === 1 && Object.keys(v).length === 1) ? undefined : v;
const jeq = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => jeq(x, b[i]));
  if (a && typeof a === 'object') { if (!b || typeof b !== 'object' || Array.isArray(b)) return false; const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => jeq(a[k], b[k])); }
  return a === b;
};
const show = v => v === undefined ? 'undefined (faltou o return?)' : JSON.stringify(v);
const showArgs = a => a[0] === '__BIG__' ? `[0, 1, 2, … 999999], ${a[1]}` : a.map(x => JSON.stringify(x)).join(', ');
const stripComments = c => String(c).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');

/* ---------- SQL ---------- */
const fmtCell = v => typeof v === 'number' ? (Number.isInteger(v) ? String(v) : String(+v.toFixed(4))) : String(v);
const sqlTable = (r, max = 20) => `<div class="scroll"><table class="tr sqlt"><thead><tr>${r.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.rows.slice(0, max).map(row => `<tr>${row.map(v => `<td>${v === null ? '<i class="nul">NULL</i>' : esc(fmtCell(v))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="qn">${r.rows.length} linha(s)${r.rows.length > max ? `, mostrando ${max}` : ''}</p>`;
const schemaHTML = () => Object.entries(SQLX.ESCOLA.tables).map(([n, t]) => `<p class="lbl">${esc(n)} (${t.cols.map(esc).join(', ')})</p>${sqlTable(t, 50)}`).join('');
const cellEq = (x, y) => {
  if (x === null || y === null) return x === y;
  const nx = typeof x === 'number' ? x : (typeof y === 'number' && String(x).trim() !== '' && !isNaN(+x) ? +x : null);
  const ny = typeof y === 'number' ? y : (typeof x === 'number' && String(y).trim() !== '' && !isNaN(+y) ? +y : null);
  if (nx !== null && ny !== null) return Math.abs(nx - ny) < 0.006;
  return strip(String(x)).trim() === strip(String(y)).trim();
};
const rowEq = (r, s) => r.length === s.length && r.every((x, i) => cellEq(x, s[i]));
const rowKey = r => JSON.stringify(r.map(v => typeof v === 'number' ? Math.round(v * 100) / 100 : v === null ? null : strip(String(v)).trim()));
function compareSQL(got, exp, ordem) {
  if (got.cols.length !== exp.cols.length) return { ok: false, msg: `Seu resultado tem ${got.cols.length} coluna(s); o esperado tem ${exp.cols.length}. Confira o que vai depois do SELECT.` };
  if (got.rows.length !== exp.rows.length) return { ok: false, msg: `Seu resultado tem ${got.rows.length} linha(s); o esperado tem ${exp.rows.length}. Confira os filtros (WHERE, HAVING, JOIN, LIMIT).` };
  if (got.rows.every((r, i) => rowEq(r, exp.rows[i]))) return { ok: true };
  const srt = rows => rows.slice().sort((a, b) => rowKey(a) < rowKey(b) ? -1 : rowKey(a) > rowKey(b) ? 1 : 0);
  const sg = srt(got.rows), se = srt(exp.rows), same = sg.every((r, i) => rowEq(r, se[i]));
  if (same && !ordem) return { ok: true };
  if (same) return { ok: false, msg: 'As linhas estão certas, mas a ordem não. Confira o ORDER BY.' };
  return { ok: false, msg: 'Alguns valores são diferentes do esperado. Confira também a ordem das colunas no SELECT.' };
}
const sqlResult = (r, f) => {
  if (f.verifica) { const v = SQLX.run(f.verifica, r.db); return v.error ? null : v.results[0]; }
  return r.results.filter(x => x.cols).pop() || null;
};

/* ---------- editor com barra de símbolos (toque, não arraste) ---------- */
const TB = {
  por: { k: ['<-', '"', '(', ')', ':', ',', '[', ']', '=', '<>', '>', '<', '>=', '<=', '+', '-', '*', '/', 'mod', 'div', '⇥'],
    s: [['escreval', 'escreval(|)'], ['leia', 'leia(|)'], ['se', 'se | entao\n   \nfimse'], ['senao', 'senao\n   |'], ['para', 'para i de 1 ate | faca\n   \nfimpara'], ['enquanto', 'enquanto | faca\n   \nfimenquanto'], ['repita', 'repita\n   |\nate '], ['escolha', 'escolha |\ncaso 1\n   \noutrocaso\n   \nfimescolha'], ['funcao', 'funcao |(x: inteiro): inteiro\ninicio\n   retorne x\nfimfuncao'], ['procedimento', 'procedimento |(x: inteiro)\ninicio\n   \nfimprocedimento'], ['e', ' e '], ['ou', ' ou '], ['nao', 'nao ']] },
  js: { k: ['{', '}', '(', ')', '[', ']', ';', '=', '===', '!==', '=>', '"', "'", '.', ',', '+', '-', '*', '/', '%', '<', '>', '&&', '||', '!', '?', ':', '⇥'],
    s: [['return', 'return |;'], ['const', 'const | = '], ['let', 'let | = '], ['if', 'if (|) {\n  \n}'], ['else', ' else {\n  |\n}'], ['for', 'for (let i = 0; i < |; i++) {\n  \n}'], ['for…of', 'for (const x of |) {\n  \n}'], ['while', 'while (|) {\n  \n}'], ['function', 'function |() {\n  \n}'], ['=> fn', '(x) => |'], ['class', 'class | {\n  constructor() {\n    \n  }\n}'], ['this.', 'this.|'], ['async', 'async '], ['await', 'await '], ['try', 'try {\n  |\n} catch (e) {\n  \n}'], ['throw', 'throw new Error("|");'], ['console.log', 'console.log(|);'], ['.length', '.length'], ['.push', '.push(|)'], ['new Map', 'new Map()'], ['new Set', 'new Set()']] },
  sql: { k: ['*', ',', '(', ')', "'", '=', '<>', '>', '<', '>=', '<=', ';', '.', '%', '⇥'],
    s: [['SELECT', 'SELECT |'], ['FROM', '\nFROM |'], ['WHERE', '\nWHERE |'], ['JOIN … ON', '\nJOIN | ON '], ['LEFT JOIN', '\nLEFT JOIN | ON '], ['GROUP BY', '\nGROUP BY |'], ['HAVING', '\nHAVING |'], ['ORDER BY', '\nORDER BY |'], ['LIMIT', '\nLIMIT |'], ['COUNT(*)', 'COUNT(*)'], ['AVG()', 'AVG(|)'], ['SUM()', 'SUM(|)'], ['ROUND()', 'ROUND(|, 2)'], ['AS', ' AS '], ['AND', ' AND '], ['OR', ' OR '], ['IS NULL', ' IS NULL'], ['LIKE', " LIKE '|%'"], ['DISTINCT', 'DISTINCT '], ['UPDATE', 'UPDATE | SET  WHERE ;'], ['DELETE', 'DELETE FROM | WHERE ;'], ['INSERT', 'INSERT INTO | () VALUES ();']] }
};
function editor(host, value, lang, onChange) {
  host.innerHTML = `<div class="tb" data-r="k"></div><div class="tb" data-r="s"></div><div class="ed"><div class="gut" aria-hidden="true"></div><textarea spellcheck="false" autocapitalize="none" autocomplete="off" autocorrect="off" wrap="off" aria-label="Editor de código"></textarea></div>`;
  const ta = $('textarea', host), gut = $('.gut', host);
  let errLine = null, focado = false, tap = null;
  const sync = () => {
    const n = ta.value.split('\n').length;
    gut.innerHTML = Array.from({ length: n }, (_, i) => `<span${i + 1 === errLine ? ' class="bad"' : ''}>${i + 1}</span>`).join('');
    ta.style.height = 'auto'; ta.style.height = (ta.scrollHeight + 2) + 'px';
  };
  const ins = txt => {
    if (!focado && document.activeElement !== ta) ta.selectionStart = ta.selectionEnd = ta.value.length;
    const s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    const ls = v.lastIndexOf('\n', s - 1) + 1, ind = (v.slice(ls).match(/^[ \t]*/) || [''])[0];
    let t = txt === '⇥' ? (lang === 'js' ? '  ' : '   ') : txt.replace(/\n/g, '\n' + ind);
    let cur = t.indexOf('|'); if (cur >= 0) t = t.slice(0, cur) + t.slice(cur + 1); else cur = t.length;
    ta.value = v.slice(0, s) + t + v.slice(e); ta.selectionStart = ta.selectionEnd = s + cur;
    errLine = null; sync(); onChange && onChange(ta.value);
  };
  const fill = l => {
    lang = l; const tb = TB[l] || TB.por;
    $('[data-r=k]', host).innerHTML = tb.k.map(k => `<button type="button" data-t="${esc(k)}">${esc(k === '⇥' ? '⇥ tab' : k)}</button>`).join('');
    $('[data-r=s]', host).innerHTML = tb.s.map(([n, t]) => `<button type="button" class="sn" data-t="${esc(t)}">${esc(n)}</button>`).join('');
  };
  host.addEventListener('pointerdown', e => { const b = e.target.closest('.tb button'); if (!b) return; e.preventDefault(); tap = { b, x: e.clientX, y: e.clientY }; });
  host.addEventListener('pointerup', e => {
    const b = e.target.closest('.tb button');
    if (b && tap && tap.b === b && Math.abs(e.clientX - tap.x) < 12 && Math.abs(e.clientY - tap.y) < 12) { ins(b.dataset.t); if (document.activeElement !== ta) ta.focus(); }
    tap = null;
  });
  host.addEventListener('pointercancel', () => { tap = null; });
  host.addEventListener('mousedown', e => { if (e.target.closest('.tb button')) e.preventDefault(); });
  host.addEventListener('click', e => { const b = e.target.closest('.tb button'); if (b && e.detail === 0) ins(b.dataset.t); });
  ta.addEventListener('focus', () => { focado = true; });
  ta.addEventListener('input', () => { errLine = null; sync(); onChange && onChange(ta.value); });
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); ins('⇥'); } });
  ta.value = value; fill(lang); requestAnimationFrame(sync);
  return { get: () => ta.value, set: v => { ta.value = v; errLine = null; sync(); onChange && onChange(v); }, mark: l => { errLine = l; sync(); }, lang: l => fill(l), ta };
}

/* ---------- topo e trilha ---------- */
function renderTop() {
  const L = IDX[S.track], done = L.filter(i => S.done[FASES[i].id]).length, pct = Math.round(done / L.length * 100);
  const stars = FASES.reduce((a, f) => a + (S.done[f.id] || 0), 0);
  const today = dstr(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  const streak = (S.streak.last === today || S.streak.last === dstr(y)) ? S.streak.n : 0;
  $('#stats').innerHTML = `<span class="chip">${S.xp} XP</span><span class="chip">${nivel()}</span><span class="chip">${FLAME}${streak} ${streak === 1 ? 'dia seguido' : 'dias seguidos'}</span><span class="chip">${stars}/${FASES.length * 3} estrelas</span>`;
  $$('.seg button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === S.track ? 'true' : 'false'));
  $('#segB').textContent = `${IDX.b.filter(i => S.done[FASES[i].id]).length}/${IDX.b.length} missões`;
  $('#segA').textContent = `${IDX.a.filter(i => S.done[FASES[i].id]).length}/${IDX.a.length} missões`;
  $('#progTxt').textContent = `${S.track === 'b' ? 'Trilha básica' : 'Trilha avançada'}: ${done} de ${L.length} missões`;
  $('#progPct').textContent = pct + '%';
  $('#progBar').style.width = pct + '%';
  const i = nextIdx(), f = FASES[i];
  $('#btnCont').innerHTML = done === L.length ? `<span>Trilha completa!<small>Refaça qualquer missão para treinar</small></span>` : `<span>${done ? 'Continuar' : 'Começar'}<small>${esc(rot(f.dia))} · Missão ${mIn(i)} · ${esc(f.titulo)}</small></span>`;
}
const ZZ = [0, 55, 85, 55, 0, -55, -85, -55];
function renderTrilha() {
  let h = '', k = 0;
  if (S.track === 'a' && !S.all && !IDX.b.every(i => S.done[FASES[i].id]))
    h += `<div class="card"><b>Trilha avançada</b><p style="margin:6px 0 0;color:var(--soft)">Ela começa onde a básica termina. Você pode entrar agora, mas o ideal é ter feito a trilha básica antes.</p></div>`;
  const nx = nextIdx();
  for (const d of DIAS.filter(d => (d.n >= 9 ? 'a' : 'b') === S.track)) {
    const fs = FASES.map((f, i) => [f, i]).filter(([f]) => f.dia === d.n);
    const ok = fs.filter(([f]) => S.done[f.id]).length;
    h += `<section class="day" aria-label="${esc(rot(d.n))}"><div class="dayh"><div class="dayn">${badge(d.n)}</div><div><h2>${esc(d.nome)}</h2><p>${esc(d.sub)}</p></div><span class="mini">${ok}/${fs.length}</span></div><div class="path">`;
    for (const [f, i] of fs) {
      const st = S.done[f.id] || 0, un2 = unlocked(i), on = un2 && !st && i === nx;
      h += `<div class="stop" style="--x:${ZZ[k++ % 8]}"><button class="node${st ? ' ok' : ''}${on ? ' on' : ''}${f.chefe ? ' boss' : ''}" data-i="${i}" ${un2 ? '' : 'disabled'} aria-label="Missão ${mIn(i)}: ${esc(f.titulo)}${un2 ? '' : ' (bloqueada)'}">${un2 ? (f.chefe ? '★' : mIn(i)) : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'}</button>
      <div class="stars">${st ? [1, 2, 3].map(s => STAR(s <= st)).join('') : ''}</div><div class="lb">${esc(f.titulo)}</div><div class="tp">${f.chefe ? 'Chefão · ' : ''}${TIPO[f.tipo]}</div></div>`;
    }
    h += `</div></section>`;
  }
  h += S.track === 'b'
    ? `<div class="card" style="text-align:center"><h3 style="font-size:22px">Terminou a básica?</h3><p style="color:var(--soft)">A Trilha Avançada continua daqui: estruturas de dados, algoritmos, SQL, Git, arquitetura, segurança e compiladores.</p><button class="big" data-go="a">Ir para a Trilha Avançada</button></div>`
    : `<div class="card" style="text-align:center"><h3 style="font-size:22px">E depois do Ultra?</h3><p style="color:var(--soft)">Projetos reais. Veja na aba Conceitos a rota de júnior a sênior e ideias de projetos.</p><button class="big" data-view="vConc">Ver próximos passos</button></div>`;
  $('#vTrilha').innerHTML = h;
}
$('#vTrilha').addEventListener('click', e => {
  const b = e.target.closest('.node'); if (b && !b.disabled) return openFase(+b.dataset.i);
  const g = e.target.closest('[data-go]'); if (g) { S.track = g.dataset.go; save(); refresh(); window.scrollTo(0, 0); }
  const v = e.target.closest('[data-view]'); if (v) goView(v.dataset.view);
});
$$('.seg button').forEach(b => b.onclick = () => { S.track = b.dataset.t; save(); refresh(); });
const refresh = () => { renderTop(); renderTrilha(); };

/* ---------- fase ---------- */
let cur = null;
const ov = $('#ov'), ob = $('#ovBody'), sheet = $('#sheet');
function openFase(i, direto) {
  const f = FASES[i]; cur = { i, f, att: 0, hint: false, sol: false };
  $('#ovKick').textContent = `${rot(f.dia)} · Missão ${mIn(i)} · ${f.chefe ? 'Chefão' : TIPO[f.tipo]}`;
  $('#ovTitle').textContent = f.titulo;
  sheet.hidden = true;
  ov.hidden = false; ov.scrollTop = 0; document.body.classList.add('lock');
  if (direto || !AULAS[f.id]) {
    if (!AULAS[f.id]) { ob.innerHTML = `<article class="lesson">${md(f.licao, langOf(f))}</article><div style="margin-top:16px"><button class="big w" id="goCh">Começar a missão</button></div>`; $('#goCh').onclick = challenge; }
    else challenge();
    return;
  }
  aula(f);
}

/* ---------- aula em passos (pré-teste, ideia, explicação, exemplo resolvido, erro comum, checagem, resumo) ---------- */
const AULAS = TRILHA.AULAS || {};
function pedacos(licao) {
  const un = [];
  String(licao || '').trim().split(/(~~~\w*\n?[\s\S]*?~~~)/).forEach((p, k) => {
    if (k % 2) un.push({ t: p, code: true });
    else p.split(/\n\s*\n/).forEach(x => { if (x.trim()) un.push({ t: x.trim(), code: false }); });
  });
  const cards = []; let c = [], len = 0;
  const fecha = () => { if (c.length) cards.push(c); c = []; len = 0; };
  for (const u of un) {
    c.push(u); len += u.code ? 0 : u.t.length;
    if (u.code || len > 420) fecha();
  }
  if (c.length) {
    const t = c.map(u => u.t).join('');
    if (cards.length && t.length < 140 && !c.some(u => u.code)) cards[cards.length - 1].push(...c); else cards.push(c);
  }
  return cards.map(cs => cs.map(u => u.t).join('\n\n'));
}
function mcq(q, gate) {
  return `<h3 class="qq">${inl(q[0])}</h3><div class="opts">${q[1].map((o, j) => `<button class="opt" data-j="${j}">${inl(o)}</button>`).join('')}</div><div class="exp" hidden></div>`;
}
function aulaCards(f) {
  const a = AULAS[f.id], L = a.l || langOf(f), cards = [];
  cards.push({ t: 'Pergunta-desafio', k: 'pre', h: `<p class="aint">Chute sem medo: tentar responder antes da aula prepara o cérebro para aprender. Errar aqui não custa nada.</p>${mcq(a.p)}`, q: a.p });
  cards.push({ t: 'A ideia em uma frase', h: `<p class="aidea">${inl(a.i)}</p><div class="analog"><b>Pense assim</b><p>${inl(a.an)}</p></div>` });
  const ps = pedacos(f.licao);
  ps.forEach((p, k) => cards.push({ t: ps.length > 1 ? `Explicação ${k + 1} de ${ps.length}` : 'Explicação', h: `<div class="lesson">${md(p, langOf(f))}</div>` }));
  cards.push({ t: 'Exemplo resolvido', h: `<p class="aint">Acompanhe cada etapa: <b>${inl(a.ex[0])}</b></p><ol class="sg">${a.ex[1].map(([l, c]) => `<li><b class="sgl">${inl(l)}</b><div>${md(c, L)}</div></li>`).join('')}</ol>` });
  cards.push({ t: 'Erro comum', h: `<p class="aint">Quase todo mundo erra isto no começo. Compare:</p><p class="tag bad">✗ Errado</p><pre class="code cbad">${hl(a.er[0], L)}</pre><p class="tag good">✓ Certo</p><pre class="code cgood">${hl(a.er[1], L)}</pre><div class="analog"><b>Por quê?</b><p>${inl(a.er[2])}</p></div>` });
  a.c.forEach((q, k) => cards.push({ t: a.c.length > 1 ? `Checagem ${k + 1} de ${a.c.length}` : 'Checagem rápida', k: 'chk', h: `<p class="aint">Responda certo para continuar.</p>${mcq(q)}`, q }));
  cards.push({ t: 'Resumo', k: 'fim', h: `<div class="resumo"><b>Guarde isto</b><ul>${a.r.map(x => `<li>${inl(x)}</li>`).join('')}</ul></div><p class="aint">Agora é com você: na missão, você vai aplicar exatamente isso.</p>` });
  return cards;
}
function aula(f) {
  const cards = aulaCards(f); let k = 0; const ok = new Set();
  const draw = () => {
    const c = cards[k], gated = (c.k === 'pre' || c.k === 'chk') && !ok.has(k);
    ob.innerHTML = `<div class="aula"><div class="aprog"><i style="width:${Math.round((k + 1) / cards.length * 100)}%"></i></div>
      <p class="qn">Aula · passo ${k + 1} de ${cards.length} · ${esc(c.t)}</p><div class="acard">${c.h}</div>
      <div class="anav">${k ? '<button class="btn2" id="aBack">Voltar</button>' : ''}<button class="big" id="aNext" ${gated ? 'disabled' : ''}>${c.k === 'fim' ? 'Começar a missão' : 'Continuar'}</button></div>
      ${S.done[f.id] && c.k !== 'fim' ? '<button class="skip" id="aSkip">Já fiz esta missão: ir direto para ela</button>' : ''}</div>`;
    ov.scrollTop = 0;
    if ($('#aBack')) $('#aBack').onclick = () => { k--; draw(); };
    $('#aNext').onclick = () => { if (c.k === 'fim') challenge(); else { k++; draw(); } };
    if ($('#aSkip')) $('#aSkip').onclick = challenge;
    if (c.q) {
      const q = c.q, ex = $('.exp', ob);
      if (ok.has(k)) { $$('.opt', ob).forEach((b, j) => { b.disabled = true; if (j === q[2]) b.classList.add('ok'); }); ex.hidden = false; ex.className = 'exp ok'; ex.innerHTML = inl(q[3]); }
      $$('.opt', ob).forEach(b => b.onclick = () => {
        const j = +b.dataset.j; ex.hidden = false;
        if (j === q[2] || c.k === 'pre') {
          $$('.opt', ob).forEach((x, i2) => { x.disabled = true; if (i2 === q[2]) x.classList.add('ok'); });
          if (j !== q[2]) b.classList.add('no');
          ex.className = 'exp ' + (j === q[2] ? 'ok' : 'no');
          ex.innerHTML = `<b>${j === q[2] ? 'Isso!' : 'Boa tentativa.'}</b> ${j === q[2] ? '' : 'A resposta é a destacada em verde. '}${inl(q[3])}`;
          ok.add(k); $('#aNext').disabled = false; ex.scrollIntoView({ block: 'nearest' });
        } else { b.classList.add('no'); b.disabled = true; ex.className = 'exp no'; ex.innerHTML = '<b>Ainda não.</b> Volte uma tela se precisar e tente outra opção.'; }
      });
    }
  };
  // deslizar para os lados troca de passo
  let x0 = null;
  ob.ontouchstart = e => { x0 = $('.aula', ob) && e.touches.length === 1 && !e.target.closest('pre,.scroll') ? [e.touches[0].clientX, e.touches[0].clientY] : null; };
  ob.ontouchend = e => {
    if (!x0 || !$('.aula', ob)) return; const t = e.changedTouches[0], dx = t.clientX - x0[0], dy = t.clientY - x0[1]; x0 = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .6) return;
    if (dx < 0 && !$('#aNext').disabled && cards[k].k !== 'fim') { k++; draw(); } else if (dx > 0 && k) { k--; draw(); }
  };
  draw();
}
function revisao(f) {
  const a = AULAS[f.id];
  if (!a) return `<details class="rev"><summary>Rever a lição</summary><div class="lesson">${md(f.licao, langOf(f))}</div></details>`;
  const L = a.l || langOf(f);
  return `<details class="rev"><summary>Rever a aula</summary><div class="resumo"><b>Resumo</b><ul>${a.r.map(x => `<li>${inl(x)}</li>`).join('')}</ul></div><p class="lbl">Exemplo resolvido: ${inl(a.ex[0])}</p><ol class="sg">${a.ex[1].map(([l, c]) => `<li><b class="sgl">${inl(l)}</b><div>${md(c, L)}</div></li>`).join('')}</ol><p class="lbl">Explicação completa</p><div class="lesson">${md(f.licao, langOf(f))}</div></details>`;
}
function closeFase() { ov.hidden = true; sheet.hidden = true; document.body.classList.remove('lock'); cur = null; refresh(); }
$('#ovBack').onclick = closeFase;

function challenge() {
  const f = cur.f; ov.scrollTop = 0;
  const rev = revisao(f);
  if (f.tipo === 'quiz' || f.tipo === 'fluxo') {
    ob.innerHTML = rev + (f.chart ? `<div class="fcw">${chart(f.chart)}</div>` : '') + '<div id="qz"></div>';
    quiz($('#qz'), f.qs, (first, n) => complete(n - first === 0 ? 3 : n - first === 1 ? 2 : 1));
  } else if (f.tipo === 'prever') {
    const r = P.run(f.codigo, f.entrada || []);
    predict(rev, `<pre class="code">${hl(f.codigo, 'por')}</pre>`, Promise.resolve(r.outText), `<p class="lbl">Teste de mesa (cada mudança de variável)</p>${trTable(r.trace)}`, 'por', f.codigo);
  } else if (f.tipo === 'preverjs') {
    predict(rev, `<pre class="code">${hl(f.codigo, 'js')}</pre>`, runJS(f.codigo, { mode: 'run', wait: 500 }).then(r => (r.logs || []).join('\n')), '', 'js', f.codigo);
  } else if (f.tipo === 'parsons') parsons(rev);
  else if (f.tipo === 'cmd') cmdPhase(rev);
  else codeChallenge(rev);
}
function quiz(el, qs, onDone) {
  let k = 0, first = 0;
  const draw = () => {
    const q = qs[k]; let tried = false;
    el.innerHTML = `<p class="qn">Pergunta ${k + 1} de ${qs.length}</p><h3 class="qq">${inl(q.q)}</h3><div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${inl(o)}</button>`).join('')}</div><div class="exp" hidden></div>`;
    $$('.opt', el).forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ex = $('.exp', el); ex.hidden = false;
      if (j === q.a) {
        b.classList.add('ok'); $$('.opt', el).forEach(x => x.disabled = true); if (!tried) first++;
        ex.className = 'exp ok'; ex.innerHTML = `<b>${tried ? 'Agora sim!' : 'Isso!'}</b> ${inl(q.e || '')}<button class="big" id="qNext">${k + 1 < qs.length ? 'Próxima pergunta' : 'Concluir'}</button>`;
        $('#qNext', el).onclick = () => { k++; if (k < qs.length) { draw(); el.scrollIntoView({ block: 'start' }); } else onDone(first, qs.length); };
        ex.scrollIntoView({ block: 'nearest' });
      } else { tried = true; if (cur) cur.att++; b.classList.add('no'); b.disabled = true; ex.className = 'exp no'; ex.innerHTML = '<b>Ainda não.</b> Releia a pergunta com calma e tente outra opção.'; }
    });
  };
  draw();
}
function chart(nodes) {
  return '<div class="fc">' + nodes.map(n => n.t === 'd'
    ? `<div class="fc" style="width:100%"><div class="sh dia">${esc(n.s)}</div><div class="br"><div class="col"><b class="lab">Sim</b>${chart(n.y)}</div><div class="col"><b class="lab">Não</b>${chart(n.n)}</div></div></div>`
    : `<div class="sh ${n.t}"><span>${esc(n.s)}</span></div>`).join('<div class="arr"></div>') + '</div>';
}
function predict(rev, codeHTML, outP, extraHTML, lang, codigo) {
  ob.innerHTML = rev + `<div class="enun"><p><b>Preveja:</b> o que este programa vai mostrar${lang === 'js' ? ' no console' : ' na tela'}? Responda antes de rodar: é assim que se aprende a ler código.</p></div>${codeHTML}
  <label class="lbl" for="pred">Sua previsão (uma linha por saída)</label><textarea class="inp mono" id="pred" rows="4" spellcheck="false" autocapitalize="none" autocorrect="off" autocomplete="off"></textarea>
  <div class="acts"><button class="big" id="pChk">Conferir previsão</button></div><div id="pRes"></div>`;
  let out = null; outP.then(o => { out = o; });
  const reveal = ok => {
    $('#pRes').innerHTML = `<div class="exp ${ok ? 'ok' : 'no'}"><b>${ok ? 'Previsão certa!' : 'Veja o que realmente acontece:'}</b></div><p class="lbl">Saída real</p><div class="console">${esc(out)}</div>${extraHTML}
    <div class="acts"><button class="btn2" id="pLab">Modificar no Laboratório</button></div>`;
    $('#pLab').onclick = () => { closeFase(); goView('vLab'); labLoad(lang, codigo, ''); };
    $('#pRes').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  $('#pChk').onclick = async () => {
    const v = $('#pred').value; if (!v.trim()) { $('#pred').focus(); return; }
    if (out === null) out = await outP;
    if (document.activeElement) document.activeElement.blur();
    if (sameOut(v, out)) { reveal(true); complete(cur.att === 0 ? 3 : 2); return; }
    cur.att++;
    if (cur.att < 2) $('#pRes').innerHTML = `<div class="exp no"><b>Não é bem isso.</b> Siga o código linha por linha, anotando o valor de cada variável, e tente de novo. Espaços e maiúsculas não importam.</div>`;
    else { $('#pRes').innerHTML = `<div class="exp no"><b>Ainda não.</b> Tudo bem: errar previsões é parte de aprender a ler código.</div><div class="acts"><button class="big" id="pShow">Rodar e ver a resposta</button></div>`; $('#pShow').onclick = () => { reveal(false); complete(1); }; }
  };
}
function parsons(rev) {
  const f = cur.f, L = f.linhas;
  let pool = L.map((l, i) => ({ l, i })); do pool.sort(() => Math.random() - .5); while (pool.every((x, i) => x.i === i) && L.length > 1);
  let ans = [], bad = -1;
  ob.innerHTML = rev + `<div class="enun">${md(f.enun)}</div><p class="lbl">Seu programa</p><div class="ans" id="pa"></div><p class="lbl">Linhas disponíveis (toque para usar)</p><div class="pool" id="pp"></div><div class="acts"><button class="big" id="pc" disabled>Conferir</button><button class="btn2" id="pz">Recomeçar</button></div><div id="pr"></div>`;
  const draw = () => {
    $('#pa').innerHTML = ans.length ? ans.map((x, j) => `<button class="ln${j === bad ? ' bad' : ''}" data-a="${j}"><em>${j + 1}</em>${hl(x.l, 'por')}</button>`).join('') : '<div class="empty">Toque nas linhas abaixo, na ordem em que o programa deve executar.</div>';
    $('#pp').innerHTML = pool.length ? pool.map((x, j) => `<button class="ln" data-p="${j}">${hl(x.l.trim(), 'por')}</button>`).join('') : '<div class="empty">Todas as linhas usadas. Confira!</div>';
    $('#pc').disabled = pool.length > 0;
  };
  $('#pa').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; pool.push(...ans.splice(+b.dataset.a, 1)); bad = -1; draw(); };
  $('#pp').onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; ans.push(...pool.splice(+b.dataset.p, 1)); bad = -1; draw(); };
  $('#pz').onclick = () => { pool.push(...ans); ans = []; bad = -1; draw(); };
  $('#pc').onclick = () => {
    const code = ans.map(x => x.l).join('\n'), ref = L.join('\n');
    let ok = ans.every((x, j) => x.l === L[j]);
    if (!ok && f.entradas) ok = f.entradas.every(t => { const a = P.run(code, t), b = P.run(ref, t); return !a.error && a.outText === b.outText; });
    if (ok) { bad = -1; draw(); $('#pr').innerHTML = `<div class="exp ok"><b>Programa montado!</b> Rodando com as entradas de teste, tudo certo.</div>`; complete(cur.att === 0 ? 3 : cur.att < 3 ? 2 : 1); return; }
    cur.att++; bad = ans.findIndex((x, j) => x.l !== L[j]); draw();
    $('#pr').innerHTML = `<div class="exp no"><b>Quase.</b> A linha ${bad + 1} não está no lugar certo. Toque nela para devolvê-la e reorganize.</div>`;
  };
  draw();
}
function codeChallenge(rev) {
  const f = cur.f, lang = f.tipo === 'js' ? 'js' : f.tipo === 'sql' ? 'sql' : 'por';
  ob.innerHTML = rev + `<div class="enun">${md(f.enun, lang)}</div>${lang === 'sql' ? `<details class="rev"><summary>Ver as tabelas do banco</summary>${schemaHTML()}</details>` : ''}<div id="ced"></div>
  <div class="acts"><button class="big" id="cRun">${lang === 'sql' ? 'Executar e conferir' : 'Executar e testar'}</button><button class="btn2" id="cHint">Dica</button><button class="btn2" id="cSol" hidden>Ver solução</button><button class="btn2" id="cRst">Recomeçar código</button></div><div id="cRes"></div>`;
  const ed = editor($('#ced'), S.drafts[f.id] ?? f.inicial, lang, v => { S.drafts[f.id] = v; save(); });
  const res = $('#cRes');
  $('#cHint').onclick = () => { cur.hint = true; res.insertAdjacentHTML('afterbegin', `<div class="exp ok"><b>Dica:</b> ${inl(f.dica || 'Releia a lição e o exemplo.')}</div>`); res.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
  $('#cRst').onclick = () => ed.set(f.inicial);
  $('#cSol').onclick = () => {
    cur.sol = true;
    res.innerHTML = `<div class="exp no"><b>Uma solução possível</b> (existem outras!). Leia, entenda cada linha e depois digite você mesmo: copiar sem entender não ensina.</div><pre class="code">${hl(f.sol, lang)}</pre><div class="acts"><button class="btn2" id="cUse">Colocar no editor</button></div>`;
    $('#cUse').onclick = () => { ed.set(f.sol); ed.ta.scrollIntoView({ block: 'center' }); };
  };
  $('#cRun').onclick = async () => {
    const code = ed.get();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    res.innerHTML = '<p class="qn">Rodando…</p>';
    const semCom = lang === 'js' ? stripComments(code) : code;
    const proib = (f.proibido || []).find(x => semCom.includes(x));
    if (proib) { res.innerHTML = `<div class="err"><b>Regra do desafio</b><br>Neste desafio não vale usar <code>${esc(proib)}</code>. A ideia é você construir isso na mão.</div>`; return; }
    if (f.req && !f.req.every(r => strip(code).includes(r))) { res.innerHTML = `<div class="err"><b>Falta uma parte</b><br>Este desafio pede que você crie uma <code>${f.req.join(', ')}</code>. É o objetivo da missão!</div>`; return; }
    if (f.exige && !f.exige.re.test(code)) { res.innerHTML = `<div class="err"><b>Falta uma parte</b><br>${esc(f.exige.msg)}</div>`; return; }
    const ok = lang === 'js' ? await testJS(code, f, res, ed) : lang === 'sql' ? testSQL(code, f, res, ed) : testPor(code, f, res, ed);
    res.scrollIntoView({ block: 'start', behavior: 'smooth' });
    if (ok) complete(cur.sol ? 1 : (cur.att === 0 && !cur.hint) ? 3 : cur.att < 3 ? 2 : 1);
    else { cur.att++; if (cur.att >= 3) $('#cSol').hidden = false; }
  };
}
function testPor(code, f, res, ed) {
  const rows = []; let all = true, failTrace = null;
  for (const t of f.testes) {
    const exp = P.run(f.sol, t).outText, got = P.run(code, t);
    if (got.error) { ed.mark(got.error.line); res.innerHTML = errBox(got.error) + (got.error.phase === 'execução' && t.length ? `<p class="qn">Com as entradas: ${esc(t.join(', '))}</p>` : '') + (got.outText ? `<p class="lbl">Saída até o erro</p><div class="console">${esc(got.outText)}</div>` : ''); return false; }
    const ok = sameOut(got.outText, exp); all = all && ok; if (!ok && !failTrace) failTrace = got.trace;
    rows.push(`<div class="tst ${ok ? 'ok' : 'no'}"><h4><span>${t.length ? 'Entradas: ' + esc(t.join(', ')) : 'Sem entradas'}</span><span>${ok ? '✓ passou' : '✗ diferente'}</span></h4><div class="g"><div><small>Esperado</small><pre>${esc(exp) || ' '}</pre></div><div><small>Seu programa</small><pre>${esc(got.outText) || '(nada)'}</pre></div></div></div>`);
  }
  res.innerHTML = (all ? `<div class="exp ok"><b>Todos os testes passaram!</b></div>` : `<div class="exp no"><b>Alguns testes falharam.</b> Compare o esperado com o que seu programa mostrou.</div>`) + `<div class="tests">${rows.join('')}</div>` + (failTrace ? `<details class="rev"><summary>Ver o teste de mesa do primeiro teste que falhou</summary>${trTable(failTrace)}</details>` : '');
  return all;
}
async function testJS(code, f, res, ed) {
  const casos = f.casos;
  const r = await runJS(code, casos ? { mode: 'casos', casos, ms: 6000 } : { mode: 'fn', fn: f.fn, tests: f.testes.map(t => t[0]) });
  if (r.timeout) { res.innerHTML = `<div class="err"><b>Tempo esgotado</b><br>Seu código demorou demais. Provável laço infinito, ou um algoritmo lento demais para o tamanho da entrada (veja a complexidade pedida no enunciado).</div>`; return false; }
  if (r.error) { ed.mark(r.line); res.innerHTML = errBox({ msg: r.error, line: r.line, phase: 'JavaScript' }); return false; }
  if (r.nofn) { res.innerHTML = `<div class="err"><b>Função não encontrada</b><br>Crie uma função com o nome exato <code>${esc(f.fn)}</code> (maiúsculas importam).</div>`; return false; }
  let all = true, pass = 0;
  const list = casos ? casos.map(c => ({ t: c[0], exp: c[2], body: c[1] })) : f.testes.map(([a, e]) => ({ t: `${f.fn}(${showArgs(a)})`, exp: e }));
  const rows = list.map((c, i) => {
    const o = r.res[i] || { ok: false, err: 'sem resultado' }, v = un(o.v), ok = o.ok && jeq(v, c.exp); all = all && ok; if (ok) pass++;
    return `<div class="tst ${ok ? 'ok' : 'no'}"><h4><span>${esc(c.t)}</span><span>${ok ? '✓ passou' : '✗'}</span></h4><div class="g"><div><small>Esperado</small><pre>${esc(JSON.stringify(c.exp))}</pre></div><div><small>Seu código</small><pre>${esc(o.ok ? show(v) : 'Erro: ' + o.err)}</pre></div></div>${o.logs && o.logs.length ? `<small>console.log</small><pre>${esc(o.logs.join('\n'))}</pre>` : ''}${c.body ? `<details><summary>Ver o código do teste</summary><pre class="code">${hl(c.body, 'js')}</pre></details>` : ''}</div>`;
  });
  res.innerHTML = (all ? `<div class="exp ok"><b>Todos os ${list.length} testes passaram!</b></div>` : `<div class="exp no"><b>${pass} de ${list.length} testes passaram.</b> Veja os que falharam abaixo.</div>`) + `<div class="tests">${rows.join('')}</div>`;
  return all;
}
function testSQL(code, f, res) {
  const u = SQLX.run(fixDash(code));
  if (u.error) { res.innerHTML = errBox({ msg: u.error, phase: 'SQL' }); return false; }
  const got = sqlResult(u, f);
  if (!got) { res.innerHTML = `<div class="err"><b>Nada para conferir</b><br>${f.verifica ? 'Não consegui conferir a tabela depois dos seus comandos.' : 'Seu código não tem um SELECT com resultado.'}</div>`; return false; }
  const exp = f._exp || (f._exp = sqlResult(SQLX.run(f.sol), f));
  const c = compareSQL(got, exp, f.ordem);
  const msgs = u.results.filter(x => x.msg).map(x => `<p class="okmsg">✓ ${esc(x.msg)}</p>`).join('');
  res.innerHTML = (c.ok ? `<div class="exp ok"><b>Resultado correto!</b></div>` : `<div class="exp no"><b>Ainda não.</b> ${esc(c.msg)}</div>`) + msgs +
    `<p class="lbl">${f.verifica ? 'Tabela depois dos seus comandos' : 'Seu resultado'}</p>${sqlTable(got)}<p class="lbl">Esperado</p>${sqlTable(exp)}`;
  return c.ok;
}
const KNOWN = new Set('pwd ls cd mkdir touch cat cp mv rm git npm node npx docker clear echo'.split(' '));
const normCmd = s => fixDash(fixQuotes(s)).replace(/^\s*\$\s*/, '').trim().replace(/\s+/g, ' ');
function cmdPhase(rev) {
  const f = cur.f; let k = 0, wrong = 0, cwd = f.cwd || '~';
  ob.innerHTML = rev + `<div class="enun" id="cTask"></div><div class="term" id="term" aria-live="polite"><span class="o">Terminal simulado. Digite o comando e toque em ↵.</span>\n</div>
  <form class="cmdl" id="cForm" autocomplete="off"><span class="ps" id="cPs"></span><input id="cIn" type="text" inputmode="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-label="Comando"><button class="big" type="submit" aria-label="Executar comando">↵</button></form>
  <div class="acts"><button class="btn2" id="cHint" type="button" hidden>Mostrar o comando</button></div>`;
  const term = $('#term'), inp = $('#cIn');
  const draw = () => {
    $('#cTask').innerHTML = `<p class="qn">Passo ${k + 1} de ${f.passos.length}</p><p><b>${inl(f.passos[k].p)}</b></p>`;
    $('#cPs').textContent = cwd + ' $';
    $('#cHint').hidden = wrong < 2;
  };
  $('#cForm').onsubmit = e => {
    e.preventDefault();
    const v = normCmd(inp.value); if (!v) return;
    const st = f.passos[k], v2 = v.charAt(0).toLowerCase() + v.slice(1);
    term.insertAdjacentHTML('beforeend', `<div><span class="ps">${esc(cwd)} $</span> ${esc(v)}</div>`);
    if (st.r.some(re => re.test(v) || re.test(v2))) {
      if (st.out) term.insertAdjacentHTML('beforeend', `<div class="o">${esc(st.out)}</div>`);
      if (st.cwd) cwd = st.cwd;
      k++; wrong = 0; inp.value = '';
      if (k >= f.passos.length) {
        term.insertAdjacentHTML('beforeend', '<div class="okl">✓ Todos os passos concluídos</div>');
        $('#cForm').hidden = true; $('#cHint').hidden = true; $('#cTask').innerHTML = '<p><b>Terminal dominado!</b></p>';
        if (document.activeElement) document.activeElement.blur();
        const st2 = cur.att === 0 ? 3 : cur.att <= 2 ? 2 : 1;
        complete(cur.hint ? Math.min(2, st2) : st2);
      } else draw();
    } else {
      wrong++; cur.att++;
      const cmd = v.split(' ')[0];
      term.insertAdjacentHTML('beforeend', `<div class="er">${KNOWN.has(cmd.toLowerCase()) ? 'Esse comando não resolve este passo. Releia o pedido.' : esc(cmd) + ': comando não encontrado'}</div>`);
      draw();
    }
    term.scrollTop = term.scrollHeight;
  };
  $('#cHint').onclick = () => { cur.hint = true; inp.value = f.passos[k].ex; inp.focus(); };
  draw();
}
function complete(stars) {
  const f = cur.f, prev = S.done[f.id] || 0, best = Math.max(prev, stars), dx = (best - prev) * 10;
  S.done[f.id] = best; S.xp += dx;
  const today = dstr(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  if (S.streak.last !== today) { S.streak.n = S.streak.last === dstr(y) ? S.streak.n + 1 : 1; S.streak.last = today; }
  save();
  const L = IDX[trackOf(f)], p = L.indexOf(cur.i), last = p === L.length - 1, nx = L[p + 1];
  const BOSS = {
    6: 'Você já programa em Portugol: lê, decide, repete, organiza em funções e trata erros.',
    7: 'Você escreveu lógica de verdade em JavaScript, uma linguagem usada no mercado.',
    8: 'Você venceu o chefão do Mundo Sênior. A Trilha Avançada continua daqui!',
    9: 'Portugol avançado dominado: matrizes, recursão e validações reais.',
    10: 'Você escreve JavaScript como profissional.',
    11: 'Você domina as estruturas de dados cobradas em entrevistas técnicas.',
    12: 'Algoritmos clássicos de entrevista: vencidos.',
    13: 'Código assíncrono sem medo.',
    14: 'Você consulta e altera bancos de dados de verdade.',
    16: 'Você pensa em arquitetura, segurança e escala.',
    17: 'Você construiu uma linguagem de programação. Poucos programadores fizeram isso.'
  };
  const msg = f.chefe ? (BOSS[f.dia] || 'Chefão vencido!') : ['Bom começo.', 'Muito bem!', 'Perfeito!'][stars - 1];
  const title = last ? (trackOf(f) === 'b' ? 'Trilha básica concluída!' : 'Trilha avançada concluída!') : lastOfFase(cur.i) ? `Fase ${f.dia} concluída!` : 'Missão concluída!';
  const btn = !last ? `<button class="big" id="sNext">${lastOfFase(cur.i) ? 'Começar a Fase ' + (f.dia + 1) : 'Próxima missão'}</button>` : trackOf(f) === 'b' ? '<button class="big" id="sAdv">Começar a Trilha Avançada</button>' : '<button class="big" id="sConc">Ver próximos passos</button>';
  sheet.innerHTML = `<div class="bigstars">${[1, 2, 3].map(s => STAR(s <= stars)).join('')}</div><h3>${title}</h3><p style="margin:6px 0">${esc(msg)}${dx ? ` <b>+${dx} XP</b>` : ''}</p><div class="acts">${btn}<button class="btn2" id="sStay">Ficar aqui</button><button class="btn2" id="sMap">Trilha</button></div>`;
  sheet.hidden = false;
  if ($('#sNext')) $('#sNext').onclick = () => openFase(nx);
  if ($('#sAdv')) $('#sAdv').onclick = () => { S.track = 'a'; save(); refresh(); openFase(IDX.a[0]); };
  if ($('#sConc')) $('#sConc').onclick = () => { closeFase(); goView('vConc'); };
  $('#sStay').onclick = () => { sheet.hidden = true; };
  $('#sMap').onclick = closeFase;
}

/* prática espaçada: 5 perguntas aleatórias do que já foi estudado */
$('#btnRev').onclick = () => {
  let pool = FASES.filter(f => f.qs && S.done[f.id]).flatMap(f => f.qs);
  if (pool.length < 5) pool = FASES.filter(f => f.qs && f.dia <= 2).flatMap(f => f.qs);
  const qs = pool.slice().sort(() => Math.random() - .5).slice(0, 5);
  cur = null; sheet.hidden = true;
  $('#ovKick').textContent = 'Prática espaçada'; $('#ovTitle').textContent = 'Revisão relâmpago';
  ob.innerHTML = `<div class="enun"><p>Lembrar algo dias depois fixa muito mais do que reler. São 5 perguntas sorteadas do que você já estudou, valendo +2 XP por acerto de primeira.</p></div><div id="qz"></div>`;
  ov.hidden = false; ov.scrollTop = 0; document.body.classList.add('lock');
  quiz($('#qz'), qs, (first, n) => { S.xp += first * 2; save(); sheet.innerHTML = `<h3>${first} de ${n} de primeira</h3><p>+${first * 2} XP. Volte amanhã para outra rodada.</p><div class="acts"><button class="big" id="sMap">Voltar à trilha</button></div>`; sheet.hidden = false; $('#sMap').onclick = closeFase; });
};
$('#btnCont').onclick = () => openFase(nextIdx());

/* ---------- abas ---------- */
function goView(v) {
  $$('.tabs button').forEach(b => b.setAttribute('aria-current', b.dataset.v === v ? 'page' : 'false'));
  $$('.view').forEach(x => x.hidden = x.id !== v);
  $('#topo').hidden = v !== 'vTrilha';
  window.scrollTo(0, 0);
}
$$('.tabs button').forEach(b => b.onclick = () => goView(b.dataset.v));

/* ---------- laboratório ---------- */
const EX = [
  ['por', 'Olá, mundo', 'algoritmo "ola"\nvar\n   nome: caractere\ninicio\n   leia(nome)\n   escreval("Olá, ", nome, "! Bem-vindo à programação.")\nfimalgoritmo', 'Maria'],
  ['por', 'Adivinhe o número', 'algoritmo "adivinha"\nvar\n   segredo, palpite, tentativas: inteiro\ninicio\n   segredo <- 42\n   tentativas <- 0\n   repita\n      leia(palpite)\n      tentativas <- tentativas + 1\n      se palpite < segredo entao\n         escreval("Mais alto!")\n      senao\n         se palpite > segredo entao\n            escreval("Mais baixo!")\n         fimse\n      fimse\n   ate palpite = segredo\n   escreval("Acertou em ", tentativas, " tentativas")\nfimalgoritmo', '50\n30\n42'],
  ['por', 'Matriz 3x3 (tabuada)', 'algoritmo "matriz"\nvar\n   m: vetor[1..3, 1..3] de inteiro\n   i, j: inteiro\ninicio\n   para i de 1 ate 3 faca\n      para j de 1 ate 3 faca\n         m[i, j] <- i * j\n         escreva(m[i, j]:4)\n      fimpara\n      escreval("")\n   fimpara\nfimalgoritmo', ''],
  ['por', 'Passagem por referência', 'algoritmo "referencia"\nvar\n   a, b: inteiro\nprocedimento trocar(var x, y: inteiro)\nvar\n   aux: inteiro\ninicio\n   aux <- x\n   x <- y\n   y <- aux\nfimprocedimento\ninicio\n   a <- 1\n   b <- 2\n   trocar(a, b)\n   escreval("a = ", a, ", b = ", b)\nfimalgoritmo', ''],
  ['por', 'Média com 2 casas decimais', 'algoritmo "formato"\nvar\n   n1, n2: real\ninicio\n   leia(n1, n2)\n   escreval("Média: ", (n1 + n2) / 2 :0:2)\nfimalgoritmo', '7\n8.5'],
  ['js', 'JS: Olá, console', 'const nome = "Maria";\nconsole.log("Olá, " + nome + "!");\n\nfor (let i = 1; i <= 3; i++) {\n  console.log("Volta", i);\n}', ''],
  ['js', 'JS: classe (POO)', 'class Conta {\n  constructor(titular) {\n    this.titular = titular;\n    this.saldo = 0;\n  }\n  depositar(v) {\n    if (v > 0) this.saldo += v;\n    return this;\n  }\n}\n\nconst c = new Conta("Ana");\nc.depositar(100).depositar(-5);\nconsole.log(c.titular, c.saldo);', ''],
  ['js', 'JS: map, filter, reduce', 'const notas = [8, 5.5, 9, 6, 10];\nconst aprovadas = notas.filter(n => n >= 7);\nconst dobro = notas.map(n => n * 2);\nconst soma = notas.reduce((acc, n) => acc + n, 0);\nconsole.log(aprovadas);\nconsole.log(dobro);\nconsole.log("Média:", soma / notas.length);', ''],
  ['js', 'JS: event loop e async', 'console.log("1 síncrono");\nsetTimeout(() => console.log("4 timeout"), 0);\nPromise.resolve().then(() => console.log("3 promise"));\n(async () => {\n  await null;\n  console.log("3b depois do await");\n})();\nconsole.log("2 síncrono");', ''],
  ['sql', 'SQL: alunos e cursos', 'SELECT a.nome, c.nome AS curso\nFROM alunos a\nLEFT JOIN cursos c ON a.curso_id = c.id\nORDER BY a.nome;', ''],
  ['sql', 'SQL: média por disciplina', 'SELECT disciplina, COUNT(*) AS qtd, ROUND(AVG(nota), 2) AS media\nFROM notas\nGROUP BY disciplina\nORDER BY media DESC;', ''],
  ['sql', 'SQL: criar e consultar uma tabela', "CREATE TABLE livros (id INTEGER PRIMARY KEY, titulo TEXT, ano INTEGER);\nINSERT INTO livros VALUES (1, 'Dom Casmurro', 1899), (2, 'Vidas Secas', 1938), (3, 'O Quinze', 1930);\nSELECT titulo, ano FROM livros WHERE ano > 1900 ORDER BY ano;", '']
];
$('#labEx').innerHTML = '<option value="">Carregar exemplo…</option>' + EX.map((e, i) => `<option value="${i}">${esc(e[1])}</option>`).join('');
const lab = S.lab || { mode: 'por', code: EX[0][2], inp: EX[0][3] };
const labEd = editor($('#labEd'), lab.code, lab.mode, v => { lab.code = v; S.lab = lab; save(); });
let labTr = false;
const labUI = () => { $('#labMode').value = lab.mode; $('#labInBox').hidden = lab.mode !== 'por'; $('#labTr').textContent = lab.mode === 'sql' ? (labTr ? 'Esconder tabelas' : 'Ver tabelas') : (labTr ? 'Esconder teste de mesa' : 'Teste de mesa'); };
$('#labIn').value = lab.inp || ''; labUI();
function labLoad(mode, code, inp) { lab.mode = mode; labEd.lang(mode); labEd.set(code); $('#labIn').value = inp; lab.inp = inp; S.lab = lab; save(); labUI(); $('#labOut').innerHTML = '<span class="mu">Toque em Executar.</span>'; $('#labTrace').innerHTML = ''; }
$('#labMode').onchange = e => { lab.mode = e.target.value; labEd.lang(lab.mode); S.lab = lab; save(); labTr = false; labUI(); $('#labTrace').innerHTML = ''; };
$('#labEx').onchange = e => { const x = EX[+e.target.value]; if (x) labLoad(x[0], x[2], x[3]); e.target.value = ''; };
$('#labIn').oninput = e => { lab.inp = e.target.value; S.lab = lab; save(); };
async function labRun() {
  const out = $('#labOut'), code = labEd.get();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  if (lab.mode === 'por') {
    const r = P.run(code, $('#labIn').value.split('\n').filter(x => x.trim() !== ''));
    out.innerHTML = r.out.map(o => o.t === 'in' ? `<span class="in">› ${esc(o.s)}</span>` : esc(o.s)).join('') + (r.error ? `<span class="er">\n${r.error.line ? 'Linha ' + r.error.line + ': ' : ''}${esc(r.error.msg)}</span>` : `<span class="mu">\n— fim (${r.steps} passos)</span>`);
    if (r.error) labEd.mark(r.error.line);
    $('#labTrace').innerHTML = labTr ? `<p class="lbl">Teste de mesa</p>${trTable(r.trace)}` : '';
  } else if (lab.mode === 'js') {
    out.innerHTML = '<span class="mu">Rodando…</span>';
    const r = await runJS(code, { mode: 'run', wait: 400 });
    out.innerHTML = r.timeout ? '<span class="er">Tempo esgotado (laço infinito?)</span>' : esc((r.logs || []).join('\n')) + (r.error ? `<span class="er">\n${r.line ? 'Linha ' + r.line + ': ' : ''}${esc(r.error)}</span>` : '<span class="mu">\n— fim</span>');
    if (r.error) labEd.mark(r.line);
    $('#labTrace').innerHTML = labTr ? '<p class="qn">O teste de mesa automático é do Portugol. Em JavaScript, use console.log para inspecionar variáveis.</p>' : '';
  } else {
    const r = SQLX.run(fixDash(code));
    out.innerHTML = r.error ? `<span class="er">${esc(r.error)}</span>` : `<span class="mu">${r.results.length} comando(s) executado(s). O banco volta ao original a cada execução.</span>`;
    $('#labTrace').innerHTML = r.results.map(x => x.msg ? `<p class="okmsg">✓ ${esc(x.msg)}</p>` : sqlTable(x, 100)).join('') + (labTr ? `<p class="lbl">Tabelas do banco</p>${schemaHTML()}` : '');
  }
}
$('#labRun').onclick = labRun;
$('#labTr').onclick = () => { labTr = !labTr; labUI(); labRun(); };
$('#labCopy').onclick = async () => { try { await navigator.clipboard.writeText(labEd.get()); $('#labCopy').textContent = 'Copiado!'; } catch (e) { labEd.ta.focus(); labEd.ta.select(); $('#labCopy').textContent = 'Selecionado: copie'; } setTimeout(() => $('#labCopy').textContent = 'Copiar código', 1800); };

/* ---------- manual ---------- */
const MAN = [
  ['Estrutura do programa', 'algoritmo "nome"\nvar\n   x: inteiro\ninicio\n   // comandos\nfimalgoritmo', '// não precisa de estrutura fixa\nlet x;\n// comandos'],
  ['Tipos e declaração', 'idade: inteiro\npreco: real\nnome: caractere\nok: logico', 'let idade = 0;\nlet preco = 9.9;\nlet nome = "Ana";\nlet ok = true;'],
  ['Atribuição', 'x <- 10\nx <- x + 1', 'x = 10;\nx++; // ou x += 1'],
  ['Saída e entrada', 'escreva("sem pular linha")\nescreval("com quebra: ", x)\nescreval(m:6:2) // 2 casas\nleia(x)', 'console.log("Texto:", x);\nconsole.log(m.toFixed(2));\n// entrada: formulários ou prompt()'],
  ['Operadores', '+  -  *  /  ^\ndiv (inteira)  mod (resto)\n=  <>  >  <  >=  <=\ne  ou  nao', '+  -  *  /  **\nMath.trunc(a / b)   %\n===  !==  >  <  >=  <=\n&&  ||  !'],
  ['Decisão', 'se x > 0 entao\n   escreval("positivo")\nsenao\n   escreval("não positivo")\nfimse', 'if (x > 0) {\n  console.log("positivo");\n} else {\n  console.log("não positivo");\n}'],
  ['Escolha', 'escolha op\ncaso 1\n   ...\ncaso 2, 3\n   ...\noutrocaso\n   ...\nfimescolha', 'switch (op) {\n  case 1: ...; break;\n  case 2: case 3: ...; break;\n  default: ...\n}'],
  ['Laço para', 'para i de 1 ate 10 passo 2 faca\n   escreval(i)\nfimpara', 'for (let i = 1; i <= 10; i += 2) {\n  console.log(i);\n}'],
  ['Laço enquanto e repita', 'enquanto x > 0 faca\n   x <- x - 1\nfimenquanto\n\nrepita\n   leia(x)\nate x > 0', 'while (x > 0) {\n  x--;\n}\n\ndo {\n  x = ler();\n} while (!(x > 0));'],
  ['Vetores e matrizes', 'v: vetor[1..5] de inteiro\nm: vetor[1..3, 1..3] de real\nv[1] <- 10\nm[2, 3] <- 1.5', 'const v = [0, 0, 0, 0, 0];\nconst m = [[0,0,0],[0,0,0],[0,0,0]];\nv[0] = 10;      // começa em 0!\nm[1][2] = 1.5;'],
  ['Funções e procedimentos', 'funcao soma(a, b: inteiro): inteiro\ninicio\n   retorne a + b\nfimfuncao\n\nprocedimento ola(n: caractere)\ninicio\n   escreval("Olá ", n)\nfimprocedimento', 'function soma(a, b) {\n  return a + b;\n}\n\nconst ola = n => console.log("Olá " + n);'],
  ['Funções prontas', 'compr(s)  copia(s, ini, n)\nmaiusc(s)  minusc(s)  pos(sub, s)\nint(x)  abs(x)  raizq(x)  exp(b, e)\narredonda(x)  asc(c)  carac(n)\nnumpcarac(n)  caracpnum(s)', 's.length  s.substr(ini - 1, n)\ns.toUpperCase()  s.toLowerCase()\nMath.trunc  Math.abs  Math.sqrt  Math.pow\nMath.round  s.charCodeAt(0)\nString(n)  Number(s)'],
  ['Comentários', '// comentário de uma linha\n{ comentário de\n  várias linhas }', '// uma linha\n/* várias\n   linhas */']
];
const JSMOD = [
  '~~~js',
  '// desestruturação e spread',
  'const { nome, idade = 0 } = pessoa;',
  'const [primeiro, ...resto] = lista;',
  'const copia = { ...obj, ativo: true };',
  '',
  '// funções',
  'const dobro = x => x * 2;',
  'function soma(a, b = 0) { return a + b; }',
  'const msg = `Olá, ${nome}!`;      // template string (crase)',
  '',
  '// arrays',
  'lista.map(f)   lista.filter(f)   lista.reduce(f, inicial)',
  'lista.find(f)  lista.some(f)     lista.every(f)',
  'lista.includes(x)  lista.indexOf(x)  lista.slice(a, b)',
  'lista.sort((a, b) => a - b)       // números: passe a função!',
  '',
  '// objetos e coleções',
  'Object.keys(o)  Object.values(o)  Object.entries(o)',
  'const m = new Map();  m.set(k, v);  m.get(k);  m.has(k);',
  'const s = new Set([1, 2, 2]);     // s.size === 2',
  '',
  '// classes',
  'class Animal {',
  '  constructor(nome) { this.nome = nome; }',
  '  falar() { return "..."; }',
  '}',
  'class Cao extends Animal {',
  '  falar() { return "Au!"; }',
  '}',
  '',
  '// erros',
  'try { arriscado(); } catch (e) { console.log(e.message); }',
  'throw new Error("mensagem");',
  '',
  '// assíncrono',
  'const esperar = ms => new Promise(r => setTimeout(r, ms));',
  'async function carregar() {',
  '  const r = await fetch("/api/alunos");',
  '  return await r.json();',
  '}',
  'await Promise.all([tarefa1(), tarefa2()]);   // em paralelo',
  '~~~'
].join('\n');
const SQLMAN = `~~~sql
SELECT coluna, COUNT(*) AS qtd        -- 5º calcula as colunas
FROM tabela t                         -- 1º de onde vêm os dados
JOIN outra o ON o.id = t.outra_id     -- 1º junta tabelas
WHERE condicao                        -- 2º filtra linhas
GROUP BY coluna                       -- 3º forma grupos
HAVING COUNT(*) > 1                   -- 4º filtra grupos
ORDER BY qtd DESC                     -- 6º ordena
LIMIT 10;                             -- 7º limita

INSERT INTO t (a, b) VALUES (1, 'x');
UPDATE t SET a = 2 WHERE id = 1;      -- sem WHERE muda TUDO
DELETE FROM t WHERE id = 1;
CREATE TABLE t (id INTEGER PRIMARY KEY, nome TEXT);
~~~

- Filtros: = <> > < >= <=, AND, OR, NOT, LIKE 'A%', IN (...), BETWEEN a AND b, IS NULL
- Agregações: COUNT, SUM, AVG, MIN, MAX e COUNT(DISTINCT coluna)
- Funções: ROUND, UPPER, LOWER, LENGTH, COALESCE, SUBSTR
- JOIN mantém só os pares; LEFT JOIN mantém tudo da tabela da esquerda
- Subconsulta: WHERE idade > (SELECT AVG(idade) FROM alunos)`;
const SHMAN = `~~~sh
pwd   ls -la   cd pasta   cd ..   mkdir nome   touch arq   cat arq
cp origem destino   mv origem destino   rm arq     # rm não tem lixeira

git init                     # cria o repositório
git status                   # o que mudou?
git add .                    # prepara tudo
git commit -m "mensagem"     # salva uma versão
git log --oneline            # histórico
git switch -c nova-branch    # cria e entra numa branch
git merge nova-branch        # junta na branch atual
git remote add origin URL    # liga ao GitHub
git push -u origin main      # envia
git pull                     # baixa e junta
git clone URL                # copia um repositório
git revert <commit>          # desfaz criando um commit novo

npm init -y                  # cria o package.json
npm install pacote           # instala dependência
npm install -D pacote        # só para desenvolvimento
npm test                     # roda os testes
node arquivo.js              # executa com o Node
~~~`;
const BIGO = `- **O(1)**: acessar array[i], Map.get, Set.has, push e pop
- **O(log n)**: busca binária; inserir e remover em heap ou árvore equilibrada
- **O(n)**: percorrer uma lista, busca linear, includes, indexOf, shift
- **O(n log n)**: merge sort, quick sort (em média), .sort()
- **O(n²)**: dois laços aninhados; bubble, selection e insertion sort
- **O(2ⁿ)**: testar todas as combinações; Fibonacci recursivo sem memoização
- **O(n!)**: testar todas as permutações

Com n = 1 milhão: O(log n) ≈ 20 passos, O(n) = 1 milhão, O(n log n) ≈ 20 milhões e O(n²) = 1 trilhão.`;
const ERROS = `- Usar {{=}} para guardar valor em Portugol: o certo é {{x <- 5}}. O {{=}} compara.
- Esquecer {{fimse}}, {{fimpara}} ou {{fimenquanto}}: todo bloco aberto precisa ser fechado.
- Esquecer {{entao}} no {{se}} ou {{faca}} no {{para}} e no {{enquanto}}.
- Usar variável sem declarar na seção {{var}}.
- Guardar um número com vírgula (6.5) numa variável {{inteiro}}.
- Laço {{enquanto}} sem mudar a variável da condição: laço infinito.
- Acumulador sem valor inicial ({{soma <- 0}}, {{produto <- 1}}).
- Em JS: confundir {{=}} com {{===}} e esquecer que arrays começam no índice 0.
- Em JS: esquecer o {{return}} (a função devolve undefined) ou o {{await}} (você recebe uma Promise).
- Em SQL: textos com aspas simples ('Recife'), {{IS NULL}} em vez de {{= NULL}} e UPDATE/DELETE sem WHERE.

Este jogo aceita acentos e maiúsculas nos comandos do Portugol ({{então}}, {{Escreval}}) e as aspas curvas do iPhone. No VisuAlg do computador, prefira escrever sem acento.`;
const SEC = [['Portugol ↔ JS', 'm1'], ['JavaScript moderno', 'm2'], ['SQL', 'm3'], ['Terminal, Git e npm', 'm4'], ['Complexidade', 'm5'], ['Erros comuns', 'm6']];
$('#manNav').innerHTML = SEC.map(([t, id]) => `<button type="button" data-s="${id}">${esc(t)}</button>`).join('');
$('#manNav').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { const el = document.getElementById(b.dataset.s); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
$('#manual').innerHTML = `<h3 class="manh" id="m1">Portugol ↔ JavaScript</h3>` + MAN.map(([t, a, b]) => `<p class="lbl">${esc(t)}</p><div class="two"><div><small>Portugol</small><pre class="code">${hl(a, 'por')}</pre></div><div><small>JavaScript</small><pre class="code">${hl(b, 'js')}</pre></div></div>`).join('') +
  `<h3 class="manh" id="m2">JavaScript moderno</h3><div class="lesson">${md(JSMOD, 'js')}</div>` +
  `<h3 class="manh" id="m3">SQL</h3><div class="lesson">${md(SQLMAN, 'sql')}</div>` +
  `<h3 class="manh" id="m4">Terminal, Git e npm</h3><div class="lesson">${md(SHMAN, 'sh')}</div>` +
  `<h3 class="manh" id="m5">Complexidade (Big O)</h3><div class="lesson">${md(BIGO)}</div>` +
  `<h3 class="manh" id="m6">Erros mais comuns</h3><div class="lesson">${md(ERROS)}</div>`;

/* ---------- conceitos e método ---------- */
$('#guia').innerHTML = `<div class="lesson">${md(`**Seja realista com você:** em uma semana dá para aprender a **programar de verdade**: lógica, Portugol e os primeiros programas em JavaScript. Chegar a **sênior** é outra escala, que normalmente leva anos de projetos reais, trabalho em equipe e problemas resolvidos. Estas trilhas entregam a base, as ferramentas e o mapa.

**Duas trilhas:**
- **Básica**: Fases 1 a 8, com ${IDX.b.length} missões. Ritmo sugerido: uma fase por dia, de 1 a 2 horas (a Fase 8 é o Mundo Sênior).
- **Avançada**: Fases 9 a 17, com ${IDX.a.length} missões, do Portugol avançado aos compiladores. Uma fase a cada 2 ou 3 dias, cerca de 4 semanas.
- **Cada missão começa com uma aula em passos**: pergunta-desafio, ideia + analogia, explicação em pedaços, exemplo resolvido, erro comum, checagem e resumo. Só depois vem a prática.`)}</div>
<h3 class="manh">Como este jogo te ensina (e por quê)</h3><div class="lesson">${md(`- **Exemplo antes do exercício**: cada missão começa com uma aula em passos e um exemplo resolvido. Combinar exemplos resolvidos com problemas funciona melhor do que só exemplos ou só problemas.
- **PRIMM** (Prever, Rodar, Investigar, Modificar, Criar): você **lê e prevê** código antes de escrever. O botão "Modificar no Laboratório" fecha o ciclo.
- **Problemas de Parsons**: montar linhas embaralhadas foca na lógica sem a barreira da digitação. É uma ponte entre ler e escrever do zero.
- **Teste de mesa**: a ferramenta manual mais importante. O Laboratório mostra a tabela de variáveis passo a passo.
- **Feedback imediato**: testes automáticos, como nas empresas. Você vê na hora qual caso falhou e por quê.
- **Prática deliberada**: cada desafio mira uma habilidade específica, um pouco acima do seu nível atual, com correção na hora.
- **Ajuda que diminui aos poucos**: dica primeiro; a solução só depois de 3 tentativas. Usar ajuda custa estrelas, não o progresso.
- **Prática espaçada**: a Revisão relâmpago sorteia perguntas antigas. Lembrar algo dias depois fixa mais do que reler; um pouco todo dia vale mais que muito num dia só.`)}</div>
<h3 class="manh">A rota de júnior a sênior</h3><div class="lesson">${md(`1. **Fundamentos** (Trilha básica): lógica, estruturas, funções, vetores e uma linguagem real.
2. **Ofício** (Trilha avançada): estruturas de dados, algoritmos, assíncrono, SQL, Git, arquitetura, segurança.
3. **Uma área**: web front-end (HTML, CSS, JavaScript, React), back-end (Node.js ou Python, APIs, bancos de dados) ou dados.
4. **Projetos reais**: 3 a 5 projetos completos no GitHub, com README, testes e deploy.
5. **Júnior** (0–2 anos): entrega tarefas com ajuda e aprende muito com code review.
6. **Pleno** (2–5 anos): entrega funcionalidades inteiras sozinho, escreve testes e ajuda colegas.
7. **Sênior** (em média 5+ anos): decide arquitetura, enxerga trade-offs, ensina o time e cuida da qualidade do sistema todo.

Estude também: inglês técnico (a documentação é em inglês) e como explicar seu código para outras pessoas.`)}</div>
<h3 class="manh">Projetos para depois das trilhas</h3><div class="lesson">${md(`- **Lista de tarefas** com HTML, CSS e JavaScript, salvando no navegador. Depois, a mesma lista com uma API e um banco de dados.
- **API REST** com Node.js e Express: cadastro de alunos e notas, com SQL, testes com Jest e deploy.
- **Sistema para uma escola**: matrículas, turmas e boletins, com login e níveis de permissão (lembre do OWASP!).
- **Um jogo educativo** como este, em outra linguagem (Python, por exemplo).
- **Contribuir com projetos open source** no GitHub: comece corrigindo documentação ou bugs marcados como "good first issue".
- **Ler o livro "Crafting Interpreters"** (gratuito na internet) e construir uma linguagem completa.`)}</div>`;
function renderGlos(q) {
  const f = strip(q || '');
  $('#glos').innerHTML = GLOSSARIO.filter(([t, d]) => !f || strip(t + ' ' + d).includes(f)).map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('') || '<dd>Nenhum conceito encontrado.</dd>';
}
$('#gBusca').oninput = e => renderGlos(e.target.value);
renderGlos('');

/* ---------- configurações ---------- */
let resetArm = false;
$('#btnCfg').onclick = () => { $('#cfgAll').checked = S.all; $('#cfgMsg').textContent = ''; resetArm = false; $('#cfgReset').textContent = 'Zerar progresso'; $('#cfg').hidden = false; };
$('#cfgAll').onchange = e => { S.all = e.target.checked; save(); refresh(); };
$('#cfgOk').onclick = () => $('#cfg').hidden = true;
$('#cfg').onclick = e => { if (e.target.id === 'cfg') $('#cfg').hidden = true; };
$('#cfgReset').onclick = () => {
  if (!resetArm) { resetArm = true; $('#cfgReset').textContent = 'Toque de novo para confirmar'; $('#cfgMsg').textContent = 'Isso apaga estrelas, XP e códigos salvos.'; return; }
  S = { done: {}, xp: 0, streak: { last: '', n: 0 }, all: false, drafts: {}, lab: S.lab, track: 'b' }; save(); refresh(); $('#cfg').hidden = true;
};
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#cfg').hidden) $('#cfg').hidden = true; else if (!ov.hidden) closeFase(); } });

refresh();
}
