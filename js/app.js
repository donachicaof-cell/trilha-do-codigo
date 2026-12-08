{
const { DIAS, FASES, GLOSSARIO } = TRILHA;
const P = Portugol;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/* ---------- estado ---------- */
const KEY = 'trilha-codigo-v1';
let S = { done: {}, xp: 0, streak: { last: '', n: 0 }, all: false, drafts: {}, lab: null };
try { const r = localStorage.getItem(KEY); if (r) S = Object.assign(S, JSON.parse(r)); } catch (e) { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const dstr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const NIV = [[0, 'Estagiário'], [150, 'Júnior I'], [400, 'Júnior II'], [800, 'Pleno'], [1300, 'Sênior'], [1750, 'Arquiteto']];
const nivel = () => NIV.filter(n => S.xp >= n[0]).pop()[1];
const TIPO = { quiz: 'Quiz', fluxo: 'Fluxograma', parsons: 'Montar código', prever: 'Prever saída', codigo: 'Programar', js: 'JavaScript' };
const unlocked = i => S.all || i === 0 || !!S.done[FASES[i - 1].id] || !!S.done[FASES[i].id];
const nextIdx = () => { const i = FASES.findIndex(f => !S.done[f.id]); return i < 0 ? FASES.length - 1 : i; };

const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z" fill="${on ? 'var(--hl)' : 'none'}" stroke="${on ? '#8a6d00' : 'var(--line)'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const FLAME = '<svg width="16" height="16" viewBox="0 0 24 24" fill="#ffe14d"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10 7 12 2 12 2z"/></svg>';

/* ---------- texto e código ---------- */
const KWJ = new Set('function return let const var if else for while do of in new true false null undefined break continue switch case default class this typeof async await'.split(' '));
function hl(code, lang) {
  const re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|“[^”\n]*”)|(\b\d+(?:\.\d+)?\b)|([A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*)|([\s\S])/g;
  let o = '';
  code.replace(re, (m, c, s, n, w, x) => {
    if (c) o += `<i class="c">${esc(c)}</i>`; else if (s) o += `<i class="s">${esc(s)}</i>`; else if (n) o += `<i class="n">${n}</i>`;
    else if (w) o += (lang === 'js' ? KWJ.has(w) : P.KW.has(strip(w))) ? `<i class="k">${esc(w)}</i>` : esc(w);
    else o += esc(x);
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
  const parts = t.split(/~~~(\w*)\n?([\s\S]*?)~~~/g); let h = '';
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
  const g2 = nrm(got.split('\n').filter(l => !/digite|informe|insira|entre com|qual (e|é)/i.test(l)).join('\n'));
  if (g2 === e) return true;
  return e !== '' && g.endsWith(' ' + e) && /digite|informe|insira/.test(g);
}
const trTable = tr => tr.length ? `<table class="tr"><thead><tr><th>Linha</th><th>Variável</th><th>Novo valor</th></tr></thead><tbody>${tr.slice(0, 250).map(t => `<tr><td>${t.L}</td><td>${esc(t.n)}</td><td>${esc(t.v)}</td></tr>`).join('')}</tbody></table>${tr.length > 250 ? '<p class="qn">Mostrando os 250 primeiros passos.</p>' : ''}` : '<p class="qn">Nenhuma variável mudou de valor.</p>';

/* ---------- JavaScript em Web Worker (com tempo limite) ---------- */
function runJS(code, fn, tests, ms = 2500) {
  return new Promise(resolve => {
    const pre = `var __logs=[];function __f(x){try{return typeof x==='string'?x:JSON.stringify(x)}catch(e){return String(x)}}
var console={log:function(){__logs.push([].map.call(arguments,__f).join(' '))},error:function(){__logs.push([].map.call(arguments,__f).join(' '))}};
onmessage=function(m){var tests=m.data.tests,res=[],F=null;
${fn ? `try{F=(typeof ${fn}==='function')?${fn}:null}catch(e){}` : ''}
if(${fn ? '!F' : 'false'}){postMessage({nofn:true,logs:__logs});return}
for(var i=0;i<tests.length;i++){var a=tests[i];if(a[0]==='__BIG__'){var big=[];for(var j=0;j<1e6;j++)big.push(j);a=[big,a[1]]}
var l0=__logs.length;try{var v=F.apply(null,a);try{postMessage({probe:v})}catch(e){v=String(v)}res.push({ok:true,v:v,logs:__logs.slice(l0)})}catch(e){res.push({ok:false,err:String(e),logs:__logs.slice(l0)})}}
postMessage({res:res,logs:__logs})};
`;
    const nPre = pre.split('\n').length - 1;
    let w, done = false, timer;
    const fin = r => { if (done) return; done = true; clearTimeout(timer); try { w && w.terminate(); } catch (e) { } resolve(r); };
    try {
      w = new Worker(URL.createObjectURL(new Blob([pre + code + '\n'], { type: 'text/javascript' })));
    } catch (e) {
      try {
        const logs = []; const con = { log: (...a) => logs.push(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')) };
        const F = new Function('console', code + (fn ? `\nreturn typeof ${fn}==='function'?${fn}:null` : ''))(con);
        if (fn && !F) return fin({ nofn: true, logs });
        return fin({ res: (tests || []).map(a => { try { return { ok: true, v: F(...a) }; } catch (er) { return { ok: false, err: String(er) }; } }), logs });
      } catch (er) { return fin({ error: String(er) }); }
    }
    w.onmessage = m => { if (m.data.probe !== undefined || ('probe' in m.data)) return; fin(m.data); };
    w.onerror = e => { e.preventDefault(); fin({ error: e.message || 'Erro no código', line: e.lineno ? e.lineno - nPre : null }); };
    timer = setTimeout(() => fin({ timeout: true }), ms);
    w.postMessage({ tests: tests || [] });
  });
}
const jeq = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-9;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => jeq(x, b[i]));
  if (a && typeof a === 'object') { if (!b || typeof b !== 'object' || Array.isArray(b)) return false; const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => jeq(a[k], b[k])); }
  return a === b;
};
const show = v => v === undefined ? 'undefined (faltou o return?)' : JSON.stringify(v);
const showArgs = a => a[0] === '__BIG__' ? `[0, 1, 2, … 999999], ${a[1]}` : a.map(x => JSON.stringify(x)).join(', ');

/* ---------- editor com barra de símbolos ---------- */
const TB = {
  por: { k: ['<-', '"', '(', ')', ':', ',', '[', ']', '=', '<>', '>', '<', '>=', '<=', '+', '-', '*', '/', 'mod', 'div', '⇥'],
    s: [['escreval', 'escreval(|)'], ['leia', 'leia(|)'], ['se', 'se | entao\n   \nfimse'], ['senao', 'senao\n   |'], ['para', 'para i de 1 ate | faca\n   \nfimpara'], ['enquanto', 'enquanto | faca\n   \nfimenquanto'], ['repita', 'repita\n   |\nate '], ['escolha', 'escolha |\ncaso 1\n   \noutrocaso\n   \nfimescolha'], ['funcao', 'funcao |(x: inteiro): inteiro\ninicio\n   retorne x\nfimfuncao'], ['e', ' e '], ['ou', ' ou '], ['nao', 'nao ']] },
  js: { k: ['{', '}', '(', ')', '[', ']', ';', '=', '===', '!==', '=>', '"', '.', '+', '-', '*', '/', '%', '<', '>', '&&', '||', '!', '⇥'],
    s: [['return', 'return |;'], ['let', 'let | = '], ['if', 'if (|) {\n  \n}'], ['else', ' else {\n  |\n}'], ['for', 'for (let i = 0; i < |; i++) {\n  \n}'], ['for…of', 'for (const x of |) {\n  \n}'], ['while', 'while (|) {\n  \n}'], ['console.log', 'console.log(|);'], ['.length', '.length'], ['.push', '.push(|)']] }
};
function editor(host, value, lang, onChange) {
  host.innerHTML = `<div class="tb" data-r="k"></div><div class="tb" data-r="s"></div><div class="ed"><div class="gut" aria-hidden="true"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Editor de código"></textarea></div>`;
  const ta = $('textarea', host), gut = $('.gut', host);
  let errLine = null;
  const sync = () => {
    const n = ta.value.split('\n').length;
    gut.innerHTML = Array.from({ length: n }, (_, i) => `<span${i + 1 === errLine ? ' class="bad"' : ''}>${i + 1}</span>`).join('');
    ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px';
  };
  const ins = txt => {
    const s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    const ls = v.lastIndexOf('\n', s - 1) + 1, ind = (v.slice(ls).match(/^[ \t]*/) || [''])[0];
    let t = txt === '⇥' ? '   ' : txt.replace(/\n/g, '\n' + ind);
    let cur = t.indexOf('|'); if (cur >= 0) t = t.replace('|', ''); else cur = t.length;
    ta.value = v.slice(0, s) + t + v.slice(e); ta.selectionStart = ta.selectionEnd = s + cur;
    sync(); onChange && onChange(ta.value);
  };
  const fill = l => {
    const tb = TB[l];
    $('[data-r=k]', host).innerHTML = tb.k.map(k => `<button type="button" data-t="${esc(k)}">${esc(k === '⇥' ? '⇥ tab' : k)}</button>`).join('');
    $('[data-r=s]', host).innerHTML = tb.s.map(([n, t]) => `<button type="button" class="sn" data-t="${esc(t)}">${esc(n)}</button>`).join('');
  };
  host.addEventListener('pointerdown', e => { const b = e.target.closest('.tb button'); if (!b) return; e.preventDefault(); if (document.activeElement !== ta) ta.focus(); ins(b.dataset.t); });
  host.addEventListener('mousedown', e => { if (e.target.closest('.tb button')) e.preventDefault(); });
  ta.addEventListener('input', () => { errLine = null; sync(); onChange && onChange(ta.value); });
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); ins('⇥'); } });
  ta.value = value; fill(lang); requestAnimationFrame(sync);
  return { get: () => ta.value, set: v => { ta.value = v; errLine = null; sync(); onChange && onChange(v); }, mark: l => { errLine = l; sync(); }, lang: l => fill(l), ta };
}
const errBox = (e, lang) => `<div class="err"><b>${e.line ? 'Linha ' + e.line + ': ' : ''}Erro de ${e.phase || (lang === 'js' ? 'JavaScript' : 'execução')}</b><br>${esc(e.msg)}</div>`;

/* ---------- trilha ---------- */
function renderTop() {
  const done = FASES.filter(f => S.done[f.id]).length, pct = Math.round(done / FASES.length * 100);
  const stars = FASES.reduce((a, f) => a + (S.done[f.id] || 0), 0);
  const today = dstr(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  const streak = (S.streak.last === today || S.streak.last === dstr(y)) ? S.streak.n : 0;
  $('#stats').innerHTML = `<span class="chip">${S.xp} XP</span><span class="chip">${nivel()}</span><span class="chip">${FLAME}${streak} ${streak === 1 ? 'dia seguido' : 'dias seguidos'}</span><span class="chip">${stars}/${FASES.length * 3} estrelas</span>`;
  $('#progTxt').textContent = `${done} de ${FASES.length} fases`;
  $('#progPct').textContent = pct + '%';
  $('#progBar').style.width = pct + '%';
  const i = nextIdx(), f = FASES[i];
  $('#btnCont').innerHTML = done === FASES.length ? `<span>Trilha completa!<small>Refaça qualquer fase para treinar</small></span>` : `<span>${done ? 'Continuar' : 'Começar'}<small>${f.dia === 8 ? 'Mundo Sênior' : 'Dia ' + f.dia} · ${esc(f.titulo)}</small></span>`;
}
const ZZ = [0, 55, 85, 55, 0, -55, -85, -55];
function renderTrilha() {
  let h = '', k = 0;
  for (const d of DIAS) {
    const fs = FASES.map((f, i) => [f, i]).filter(([f]) => f.dia === d.n);
    const ok = fs.filter(([f]) => S.done[f.id]).length;
    h += `<section class="day" aria-label="${d.n === 8 ? 'Mundo Sênior' : 'Dia ' + d.n}"><div class="dayh"><div class="dayn">${d.n === 8 ? 'Bônus<b>★</b>' : 'Dia<b>' + d.n + '</b>'}</div><div><h2>${esc(d.nome)}</h2><p>${esc(d.sub)}</p></div><span class="mini">${ok}/${fs.length}</span></div><div class="path">`;
    for (const [f, i] of fs) {
      const st = S.done[f.id] || 0, un = unlocked(i), on = un && !st && i === nextIdx();
      h += `<div class="stop" style="--x:${ZZ[k++ % 8]}"><button class="node${st ? ' ok' : ''}${on ? ' on' : ''}${f.chefe ? ' boss' : ''}" data-i="${i}" ${un ? '' : 'disabled'} aria-label="Fase ${i + 1}: ${esc(f.titulo)}${un ? '' : ' (bloqueada)'}">${un ? (f.chefe ? '★' : i + 1) : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'}</button>
      <div class="stars">${st ? [1, 2, 3].map(s => STAR(s <= st)).join('') : ''}</div><div class="lb">${esc(f.titulo)}</div><div class="tp">${TIPO[f.tipo]}</div></div>`;
    }
    h += `</div></section>`;
  }
  h += `<div class="card" style="text-align:center"><h3 style="font-size:22px">E depois da trilha?</h3><p style="color:var(--soft)">Veja na aba Conceitos a rota realista de júnior a sênior e o que estudar em seguida.</p></div>`;
  $('#vTrilha').innerHTML = h;
}
$('#vTrilha').addEventListener('click', e => { const b = e.target.closest('.node'); if (b && !b.disabled) openFase(+b.dataset.i); });
const refresh = () => { renderTop(); renderTrilha(); };

/* ---------- fase ---------- */
let cur = null;
const ov = $('#ov'), ob = $('#ovBody'), sheet = $('#sheet');
function openFase(i) {
  const f = FASES[i]; cur = { i, f, att: 0, hint: false, sol: false };
  $('#ovKick').textContent = `${f.dia === 8 ? 'Mundo Sênior' : 'Dia ' + f.dia} · Fase ${i + 1} · ${f.chefe ? 'Chefão' : TIPO[f.tipo]}`;
  $('#ovTitle').textContent = f.titulo;
  sheet.hidden = true;
  ob.innerHTML = `<article class="lesson">${md(f.licao, f.lang)}</article><div style="margin-top:16px"><button class="big w" id="goCh">Começar o desafio</button></div>`;
  $('#goCh').onclick = challenge;
  ov.hidden = false; ov.scrollTop = 0; document.body.classList.add('lock');
}
function closeFase() { ov.hidden = true; sheet.hidden = true; document.body.classList.remove('lock'); cur = null; refresh(); }
$('#ovBack').onclick = closeFase;

function challenge() {
  const f = cur.f; ov.scrollTop = 0;
  const rev = `<details class="rev"><summary>Rever a lição</summary><div class="lesson">${md(f.licao, f.lang)}</div></details>`;
  if (f.tipo === 'quiz' || f.tipo === 'fluxo') {
    ob.innerHTML = rev + (f.chart ? `<div class="fcw">${chart(f.chart)}</div>` : '') + '<div id="qz"></div>';
    quiz($('#qz'), f.qs, (first, n) => complete(n - first === 0 ? 3 : n - first === 1 ? 2 : 1));
  } else if (f.tipo === 'prever') prever(rev);
  else if (f.tipo === 'parsons') parsons(rev);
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
        ex.className = 'exp ok'; ex.innerHTML = `<b>${tried ? 'Agora sim!' : 'Isso!'}</b> ${inl(q.e)}<button class="big" id="qNext">${k + 1 < qs.length ? 'Próxima pergunta' : 'Concluir'}</button>`;
        $('#qNext', el).onclick = () => { k++; if (k < qs.length) { draw(); el.scrollIntoView({ block: 'start' }); } else onDone(first, qs.length); };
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
function prever(rev) {
  const f = cur.f, r = P.run(f.codigo, f.entrada || []);
  ob.innerHTML = rev + `<div class="enun"><p><b>Preveja:</b> o que este programa vai mostrar na tela? Faça o teste de mesa antes de responder.</p></div><pre class="code">${hl(f.codigo, 'por')}</pre>
  <label class="lbl" for="pred">Sua previsão (pode usar várias linhas)</label><textarea class="inp mono" id="pred" rows="3" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea>
  <div class="acts"><button class="big" id="pChk">Conferir previsão</button></div><div id="pRes"></div>`;
  const reveal = (ok) => {
    $('#pRes').innerHTML = `<div class="exp ${ok ? 'ok' : 'no'}"><b>${ok ? 'Previsão certa!' : 'Veja o que realmente acontece:'}</b></div><p class="lbl">Saída real</p><div class="console">${esc(r.outText)}</div><p class="lbl">Teste de mesa (cada mudança de variável)</p>${trTable(r.trace)}
    <div class="acts"><button class="btn2" id="pLab">Modificar no Laboratório</button></div>`;
    $('#pLab').onclick = () => { const c = f.codigo; closeFase(); goView('vLab'); labLoad('por', c, ''); };
  };
  $('#pChk').onclick = () => {
    const v = $('#pred').value; if (!v.trim()) { $('#pred').focus(); return; }
    if (sameOut(v, r.outText)) { reveal(true); complete(cur.att === 0 ? 3 : 2); return; }
    cur.att++;
    if (cur.att < 2) $('#pRes').innerHTML = `<div class="exp no"><b>Não é bem isso.</b> Anote numa folha o valor de cada variável linha por linha e tente de novo. Espaços e maiúsculas não importam.</div>`;
    else { $('#pRes').innerHTML = `<div class="exp no"><b>Ainda não.</b> Tudo bem: errar previsões é como se aprende a ler código.</div><div class="acts"><button class="big" id="pShow">Rodar e ver a resposta</button></div>`; $('#pShow').onclick = () => { reveal(false); complete(1); }; }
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
  const f = cur.f, js = f.tipo === 'js';
  ob.innerHTML = rev + `<div class="enun">${md(f.enun, js ? 'js' : 'por')}</div><div id="ced"></div>
  <div class="acts"><button class="big" id="cRun">Executar e testar</button><button class="btn2" id="cHint">Dica</button><button class="btn2" id="cSol" hidden>Ver solução</button><button class="btn2" id="cRst">Recomeçar código</button></div><div id="cRes"></div>`;
  const ed = editor($('#ced'), S.drafts[f.id] ?? f.inicial, js ? 'js' : 'por', v => { S.drafts[f.id] = v; save(); });
  const res = $('#cRes');
  $('#cHint').onclick = () => { cur.hint = true; res.insertAdjacentHTML('afterbegin', `<div class="exp ok"><b>Dica:</b> ${inl(f.dica || 'Releia a lição e o exemplo.')}</div>`); };
  $('#cRst').onclick = () => ed.set(f.inicial);
  $('#cSol').onclick = () => {
    cur.sol = true;
    res.innerHTML = `<div class="exp no"><b>Uma solução possível</b> (existem outras!). Leia, entenda cada linha e depois digite você mesmo — copiar sem entender não ensina.</div><pre class="code">${hl(f.sol, js ? 'js' : 'por')}</pre><div class="acts"><button class="btn2" id="cUse">Colocar no editor</button></div>`;
    $('#cUse').onclick = () => { ed.set(f.sol); ed.ta.scrollIntoView({ block: 'center' }); };
  };
  $('#cRun').onclick = async () => {
    const code = ed.get(); res.innerHTML = '<p class="qn">Rodando…</p>';
    if (f.req && !f.req.every(r => strip(code).includes(r))) { res.innerHTML = `<div class="err"><b>Falta uma parte</b><br>Este desafio pede que você crie uma <code>${f.req.join(', ')}</code>. É o objetivo da fase!</div>`; return; }
    const ok = js ? await testJS(code, f, res, ed) : testPor(code, f, res, ed);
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
  res.innerHTML = (all ? `<div class="exp ok"><b>Todos os testes passaram!</b></div>` : `<div class="exp no"><b>Alguns testes falharam.</b> Compare o esperado com o que seu programa mostrou.</div>`) + `<div class="tests">${rows.join('')}</div>` + (failTrace ? `<details class="rev"><summary>Ver teste de mesa do primeiro teste que falhou</summary>${trTable(failTrace)}</details>` : '');
  return all;
}
async function testJS(code, f, res, ed) {
  const r = await runJS(code, f.fn, f.testes.map(t => t[0]));
  if (r.timeout) { res.innerHTML = `<div class="err"><b>Tempo esgotado</b><br>Seu código demorou mais de 2,5 segundos. Provável laço infinito, ou um algoritmo lento demais para esse tamanho de entrada.</div>`; return false; }
  if (r.error) { ed.mark(r.line); res.innerHTML = errBox({ msg: r.error, line: r.line, phase: 'JavaScript' }, 'js'); return false; }
  if (r.nofn) { res.innerHTML = `<div class="err"><b>Função não encontrada</b><br>Crie uma função com o nome exato <code>${f.fn}</code> (maiúsculas importam).</div>`; return false; }
  let all = true;
  const rows = f.testes.map(([a, e], i) => {
    const o = r.res[i] || { ok: false, err: 'sem resultado' }; const ok = o.ok && jeq(o.v, e); all = all && ok;
    return `<div class="tst ${ok ? 'ok' : 'no'}"><h4><span>${esc(f.fn)}(${esc(showArgs(a))})</span><span>${ok ? '✓ passou' : '✗'}</span></h4><div class="g"><div><small>Esperado</small><pre>${esc(JSON.stringify(e))}</pre></div><div><small>Seu código</small><pre>${esc(o.ok ? show(o.v) : 'Erro: ' + o.err)}</pre></div></div>${o.logs && o.logs.length ? `<small>console.log</small><pre>${esc(o.logs.join('\n'))}</pre>` : ''}</div>`;
  });
  res.innerHTML = (all ? `<div class="exp ok"><b>Todos os testes passaram!</b></div>` : `<div class="exp no"><b>Alguns testes falharam.</b></div>`) + `<div class="tests">${rows.join('')}</div>`;
  return all;
}
function complete(stars) {
  const f = cur.f, prev = S.done[f.id] || 0, best = Math.max(prev, stars), dx = (best - prev) * 10;
  S.done[f.id] = best; S.xp += dx;
  const today = dstr(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  if (S.streak.last !== today) { S.streak.n = S.streak.last === dstr(y) ? S.streak.n + 1 : 1; S.streak.last = today; }
  save();
  const last = cur.i === FASES.length - 1, nx = cur.i + 1;
  const msg = f.chefe ? (f.dia === 6 ? 'Você já programa em Portugol: lê, decide, repete, organiza em funções e trata erros.' : f.dia === 7 ? 'Você escreveu lógica de verdade em JavaScript, uma linguagem usada no mercado.' : 'Você venceu o chefão final. Agora é construir projetos reais!') : ['Bom começo.', 'Muito bem!', 'Perfeito!'][stars - 1];
  sheet.innerHTML = `<div class="bigstars">${[1, 2, 3].map(s => STAR(s <= stars)).join('')}</div><h3>${last ? 'Trilha concluída!' : 'Fase concluída!'}</h3><p style="margin:6px 0">${msg}${dx ? ` <b>+${dx} XP</b>` : ''}</p>
  <div class="acts">${!last ? '<button class="big" id="sNext">Próxima fase</button>' : ''}<button class="btn2" id="sStay">Ficar aqui</button><button class="btn2" id="sMap">Trilha</button></div>`;
  sheet.hidden = false;
  if ($('#sNext')) $('#sNext').onclick = () => openFase(nx);
  $('#sStay').onclick = () => { sheet.hidden = true; };
  $('#sMap').onclick = closeFase;
}

/* revisão espaçada: 5 perguntas aleatórias de fases já feitas */
$('#btnRev').onclick = () => {
  let pool = FASES.filter(f => f.qs && S.done[f.id]).flatMap(f => f.qs);
  if (pool.length < 5) pool = FASES.filter(f => f.qs && f.dia <= 2).flatMap(f => f.qs);
  const qs = pool.sort(() => Math.random() - .5).slice(0, 5);
  cur = null; sheet.hidden = true;
  $('#ovKick').textContent = 'Prática espaçada'; $('#ovTitle').textContent = 'Revisão relâmpago';
  ob.innerHTML = `<div class="enun"><p>Lembrar algo dias depois fixa muito mais do que reler. 5 perguntas sorteadas do que você já estudou. +2 XP por acerto de primeira.</p></div><div id="qz"></div>`;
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
  ['por', 'Olá, mundo', 'algoritmo "ola"\nvar\n   nome: caractere\ninicio\n   leia(nome)\n   escreval("Olá, ", nome, "! Bem-vindo à programação.")\nfimalgoritmo', 'Gabriel'],
  ['por', 'Adivinhe o número', 'algoritmo "adivinha"\nvar\n   segredo, palpite, tentativas: inteiro\ninicio\n   segredo <- 42\n   tentativas <- 0\n   repita\n      leia(palpite)\n      tentativas <- tentativas + 1\n      se palpite < segredo entao\n         escreval("Mais alto!")\n      senao\n         se palpite > segredo entao\n            escreval("Mais baixo!")\n         fimse\n      fimse\n   ate palpite = segredo\n   escreval("Acertou em ", tentativas, " tentativas")\nfimalgoritmo', '50\n30\n42'],
  ['por', 'Matriz 3x3 (tabela)', 'algoritmo "matriz"\nvar\n   m: vetor[1..3, 1..3] de inteiro\n   i, j: inteiro\ninicio\n   para i de 1 ate 3 faca\n      para j de 1 ate 3 faca\n         m[i, j] <- i * j\n         escreva(m[i, j]:4)\n      fimpara\n      escreval("")\n   fimpara\nfimalgoritmo', ''],
  ['por', 'Procedimento e passagem por referência', 'algoritmo "referencia"\nvar\n   a, b: inteiro\nprocedimento trocar(var x, y: inteiro)\nvar\n   aux: inteiro\ninicio\n   aux <- x\n   x <- y\n   y <- aux\nfimprocedimento\ninicio\n   a <- 1\n   b <- 2\n   trocar(a, b)\n   escreval("a = ", a, ", b = ", b)\nfimalgoritmo', ''],
  ['por', 'Média com 2 casas decimais', 'algoritmo "formato"\nvar\n   n1, n2: real\ninicio\n   leia(n1, n2)\n   escreval("Média: ", (n1 + n2) / 2 :0:2)\nfimalgoritmo', '7\n8.5'],
  ['js', 'JS: Olá, console', 'const nome = "Gabriel";\nconsole.log("Olá, " + nome + "!");\nconsole.log(`Template string: 2 + 3 = ${2 + 3}`);\n\nfor (let i = 1; i <= 3; i++) {\n  console.log("Volta", i);\n}', ''],
  ['js', 'JS: classe (POO)', 'class Conta {\n  constructor(titular) {\n    this.titular = titular;\n    this.saldo = 0;\n  }\n  depositar(v) {\n    if (v > 0) this.saldo += v;\n  }\n}\n\nconst c = new Conta("Ana");\nc.depositar(100);\nc.depositar(-5);\nconsole.log(c.titular, c.saldo);', ''],
  ['js', 'JS: map, filter, reduce', 'const notas = [8, 5.5, 9, 6, 10];\nconst aprovadas = notas.filter(n => n >= 7);\nconst dobro = notas.map(n => n * 2);\nconst soma = notas.reduce((acc, n) => acc + n, 0);\nconsole.log(aprovadas);\nconsole.log(dobro);\nconsole.log("Média:", soma / notas.length);', '']
];
$('#labEx').innerHTML = '<option value="">Carregar exemplo…</option>' + EX.map((e, i) => `<option value="${i}">${esc(e[1])}</option>`).join('');
const lab = S.lab || { mode: 'por', code: EX[0][2], inp: EX[0][3] };
const labEd = editor($('#labEd'), lab.code, lab.mode, v => { lab.code = v; S.lab = lab; save(); });
$('#labMode').value = lab.mode; $('#labIn').value = lab.inp;
let labTr = false;
function labLoad(mode, code, inp) { lab.mode = mode; $('#labMode').value = mode; labEd.lang(mode); labEd.set(code); $('#labIn').value = inp; lab.inp = inp; S.lab = lab; save(); $('#labOut').innerHTML = '<span class="mu">Toque em Executar.</span>'; $('#labTrace').innerHTML = ''; }
$('#labMode').onchange = e => { lab.mode = e.target.value; labEd.lang(lab.mode); S.lab = lab; save(); };
$('#labEx').onchange = e => { const x = EX[+e.target.value]; if (x) labLoad(x[0], x[2], x[3]); e.target.value = ''; };
$('#labIn').oninput = e => { lab.inp = e.target.value; S.lab = lab; save(); };
async function labRun() {
  const out = $('#labOut'), code = labEd.get();
  if (lab.mode === 'por') {
    const r = P.run(code, $('#labIn').value.split('\n').filter(x => x.trim() !== ''));
    out.innerHTML = r.out.map(o => o.t === 'in' ? `<span class="in">› ${esc(o.s)}</span>` : esc(o.s)).join('') + (r.error ? `<span class="er">\n${r.error.line ? 'Linha ' + r.error.line + ': ' : ''}${esc(r.error.msg)}</span>` : `<span class="mu">\n— fim (${r.steps} passos)</span>`);
    if (r.error) labEd.mark(r.error.line);
    $('#labTrace').innerHTML = labTr ? `<p class="lbl">Teste de mesa</p>${trTable(r.trace)}` : '';
  } else {
    out.innerHTML = '<span class="mu">Rodando…</span>';
    const r = await runJS(code, null, []);
    out.innerHTML = r.timeout ? '<span class="er">Tempo esgotado (laço infinito?)</span>' : esc((r.logs || []).join('\n')) + (r.error ? `<span class="er">\n${r.line ? 'Linha ' + r.line + ': ' : ''}${esc(r.error)}</span>` : '<span class="mu">\n— fim</span>');
    if (r.error) labEd.mark(r.line);
    $('#labTrace').innerHTML = labTr ? '<p class="qn">O teste de mesa automático é só para Portugol. Em JS, use console.log para inspecionar variáveis.</p>' : '';
  }
}
$('#labRun').onclick = labRun;
$('#labTr').onclick = () => { labTr = !labTr; $('#labTr').textContent = labTr ? 'Esconder teste de mesa' : 'Teste de mesa'; labRun(); };
$('#labCopy').onclick = async () => { try { await navigator.clipboard.writeText(labEd.get()); $('#labCopy').textContent = 'Copiado!'; } catch (e) { labEd.ta.select(); $('#labCopy').textContent = 'Selecionado: copie'; } setTimeout(() => $('#labCopy').textContent = 'Copiar código', 1800); };

/* ---------- manual ---------- */
const MAN = [
  ['Estrutura do programa', 'algoritmo "nome"\nvar\n   x: inteiro\ninicio\n   // comandos\nfimalgoritmo', '// não precisa de estrutura fixa\nlet x;\n// comandos'],
  ['Tipos e declaração', 'idade: inteiro\npreco: real\nnome: caractere\nok: logico', 'let idade = 0;\nlet preco = 9.9;\nlet nome = "Ana";\nlet ok = true;'],
  ['Atribuição', 'x <- 10\nx <- x + 1', 'x = 10;\nx++; // ou x += 1'],
  ['Saída e entrada', 'escreva("sem pular linha")\nescreval("com quebra: ", x)\nescreval(m:6:2) // 2 casas\nleia(x)', 'console.log("Texto:", x);\nconsole.log(m.toFixed(2));\n// entrada: prompt() no navegador'],
  ['Operadores', '+  -  *  /  ^\ndiv (inteira)  mod (resto)\n=  <>  >  <  >=  <=\ne  ou  nao', '+  -  *  /  **\nMath.trunc(a / b)   %\n===  !==  >  <  >=  <=\n&&  ||  !'],
  ['Decisão', 'se x > 0 entao\n   escreval("positivo")\nsenao\n   escreval("não positivo")\nfimse', 'if (x > 0) {\n  console.log("positivo");\n} else {\n  console.log("não positivo");\n}'],
  ['Escolha', 'escolha op\ncaso 1\n   ...\ncaso 2, 3\n   ...\noutrocaso\n   ...\nfimescolha', 'switch (op) {\n  case 1: ...; break;\n  case 2: case 3: ...; break;\n  default: ...\n}'],
  ['Laço para', 'para i de 1 ate 10 passo 2 faca\n   escreval(i)\nfimpara', 'for (let i = 1; i <= 10; i += 2) {\n  console.log(i);\n}'],
  ['Laço enquanto e repita', 'enquanto x > 0 faca\n   x <- x - 1\nfimenquanto\n\nrepita\n   leia(x)\nate x > 0', 'while (x > 0) {\n  x--;\n}\n\ndo {\n  x = ler();\n} while (!(x > 0));'],
  ['Vetores e matrizes', 'v: vetor[1..5] de inteiro\nm: vetor[1..3, 1..3] de real\nv[1] <- 10\nm[2, 3] <- 1.5', 'const v = [0, 0, 0, 0, 0];\nconst m = [[0,0,0],[0,0,0],[0,0,0]];\nv[0] = 10;      // começa em 0!\nm[1][2] = 1.5;'],
  ['Funções e procedimentos', 'funcao soma(a, b: inteiro): inteiro\ninicio\n   retorne a + b\nfimfuncao\n\nprocedimento ola(n: caractere)\ninicio\n   escreval("Olá ", n)\nfimprocedimento', 'function soma(a, b) {\n  return a + b;\n}\n\nconst ola = n => console.log("Olá " + n);'],
  ['Funções prontas', 'compr(s)  copia(s, ini, n)\nmaiusc(s)  minusc(s)  pos(sub, s)\nint(x)  abs(x)  raizq(x)  exp(b, e)\narredonda(x)  asc(c)  carac(n)', 's.length  s.substr(ini - 1, n)\ns.toUpperCase()  s.toLowerCase()\nMath.trunc  Math.abs  Math.sqrt  Math.pow\nMath.round  s.charCodeAt(0)'],
  ['Comentários', '// comentário de uma linha\n{ comentário de\n  várias linhas }', '// uma linha\n/* várias\n   linhas */']
];
$('#manual').innerHTML = MAN.map(([t, a, b]) => `<h3 class="manh">${esc(t)}</h3><div class="two"><div><small>Portugol</small><pre class="code">${hl(a, 'por')}</pre></div><div><small>JavaScript</small><pre class="code">${hl(b, 'js')}</pre></div></div>`).join('') +
  `<h3 class="manh">Erros mais comuns</h3><div class="lesson">${md(`- Usar {{=}} para guardar valor: o certo é {{x <- 5}}. O {{=}} compara.
- Esquecer {{fimse}}, {{fimpara}} ou {{fimenquanto}}: todo bloco aberto precisa ser fechado.
- Esquecer {{entao}} no {{se}} ou {{faca}} no {{para}}/{{enquanto}}.
- Usar variável sem declarar na seção {{var}}.
- Guardar um número com vírgula (6.5) numa variável {{inteiro}}.
- Laço {{enquanto}} sem mudar a variável da condição: laço infinito.
- Acumulador sem valor inicial ({{soma <- 0}}, {{produto <- 1}}).
- Em JS: confundir {{=}} com {{===}} e esquecer que arrays começam no índice 0.

Este jogo aceita acentos e maiúsculas nos comandos ({{então}}, {{Escreval}}) e as aspas curvas do iPhone. No VisuAlg do computador, prefira escrever sem acento.`)}</div>`;

/* ---------- conceitos e método ---------- */
$('#guia').innerHTML = `<div class="lesson">${md(`**Seja realista com você:** em uma semana dá para aprender a **programar de verdade** — lógica, Portugol e os primeiros programas em JavaScript. Chegar a **sênior** é outra escala: normalmente leva anos de projetos reais, trabalho em equipe e erros resolvidos. Esta trilha entrega a base e o mapa.

**Plano de 7 dias:** um dia da trilha por dia, de 1h a 2h. Não pule fases. O Mundo Sênior é bônus para depois do dia 7 (ou para a segunda semana).`)}</div>
<h3 class="manh">Como este jogo te ensina (e por quê)</h3><div class="lesson">${md(`- **Exemplo antes do exercício**: cada fase começa com uma lição curta e um exemplo resolvido. Estudos mostram que combinar exemplos resolvidos com problemas de completar funciona melhor do que só exemplos ou só problemas.
- **PRIMM** (Prever, Rodar, Investigar, Modificar, Criar): você **lê e prevê** código antes de escrever. O botão "Modificar no Laboratório" fecha o ciclo.
- **Problemas de Parsons**: montar linhas embaralhadas foca na lógica sem a barreira da digitação. É uma ponte entre ler e escrever do zero.
- **Teste de mesa**: a ferramenta manual mais importante. O Laboratório mostra a tabela de variáveis passo a passo.
- **Feedback imediato**: testes automáticos, como nas empresas. Erro de lógica aparece na hora.
- **Ajuda que diminui aos poucos**: dica → solução só depois de 3 tentativas. Usar ajuda custa estrelas, não o progresso.
- **Prática espaçada**: a Revisão relâmpago sorteia perguntas antigas. Fazer um pouco todo dia vale mais que muito num dia só.`)}</div>
<h3 class="manh">A rota de júnior a sênior</h3><div class="lesson">${md(`1. **Fundamentos (esta trilha)**: lógica, estruturas, funções, vetores, uma linguagem real.
2. **Ferramentas do dia a dia**: VS Code, terminal, Git e GitHub. Publique cada exercício.
3. **Uma área**: web front-end (HTML, CSS, JavaScript, React), back-end (Node.js ou Python, APIs, banco de dados SQL) ou dados.
4. **Projetos reais**: 3 a 5 projetos completos no GitHub. Ideia: uma ferramenta para a sua escola ou edtech.
5. **Júnior** (0–2 anos): entrega tarefas com ajuda, aprende com code review.
6. **Pleno** (2–5 anos): entrega funcionalidades inteiras sozinho, escreve testes, ajuda colegas.
7. **Sênior** (5+ anos, em média): decide arquitetura, enxerga trade-offs, ensina o time e cuida da qualidade do sistema todo.

Estude também: estruturas de dados e algoritmos, inglês técnico (a documentação é em inglês) e como explicar seu código para outras pessoas.`)}</div>`;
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
  S = { done: {}, xp: 0, streak: { last: '', n: 0 }, all: false, drafts: {}, lab: S.lab }; save(); refresh(); $('#cfg').hidden = true;
};
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#cfg').hidden) $('#cfg').hidden = true; else if (!ov.hidden) closeFase(); } });

refresh();
}
