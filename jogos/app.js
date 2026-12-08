'use strict';
/* Apostila de Jogos — leitura com jogos que rodam no próprio app.
   Conteúdo: conteudo.json (gerado por fonte/build.py). 3D: lib/three.module.min.js (Three.js). */

// ===================================================================== utilidades
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('jg.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('jg.' + k, JSON.stringify(v)); } catch (e) { /* cheio ou bloqueado */ } },
  del(k) { try { localStorage.removeItem('jg.' + k); } catch (e) { /* nada */ } },
};
function h(tag, attrs, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) e.append(f);
  return e;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let tAviso = 0;
function aviso(msg) {
  const a = $('#aviso');
  a.textContent = msg; a.classList.add('ver');
  clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ver'), 2400);
}
async function copiar(txt) {
  try { await navigator.clipboard.writeText(txt); }
  catch (e) {
    const t = h('textarea', { style: 'position:fixed;top:-100px;opacity:0' }); t.value = txt;
    document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (e2) { /* nada */ } t.remove();
  }
  aviso('Copiado!');
}
const segundos = t0 => ((performance.now() - t0) / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + ' s';
const ehStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

// ===================================================================== aparência
const FONTES = {
  atkinson: ['Legível', "'Atkinson Hyperlegible', system-ui, sans-serif"],
  literata: ['Livro', "Literata, Georgia, 'Times New Roman', serif"],
  nunito: ['Arredondada', "Nunito, system-ui, sans-serif"],
  lexend: ['Leitura fácil', "Lexend, system-ui, sans-serif"],
  sistema: ['Do aparelho', "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"],
};
const ESPACOS = { compacto: ['Compacto', 1.45], normal: ['Normal', 1.65], amplo: ['Amplo', 1.9] };
const TEMAS = {
  claro: ['Claro', '#fbfaf7'], sepia: ['Sépia', '#f4ecd8'], escuro: ['Escuro', '#181b21'], preto: ['Preto', '#000'],
  auto: ['Automático', 'linear-gradient(135deg,#fbfaf7 50%,#181b21 50%)'],
};
const cfg = Object.assign({ tam: 18, fonte: 'atkinson', esp: 'normal', tema: 'auto', quebra: false }, LS.get('cfg', {}));
const escuroMQ = matchMedia('(prefers-color-scheme: dark)');

function aplicarCfg() {
  const r = document.documentElement;
  cfg.tam = Math.min(32, Math.max(13, cfg.tam));
  if (!FONTES[cfg.fonte]) cfg.fonte = 'atkinson';
  if (!ESPACOS[cfg.esp]) cfg.esp = 'normal';
  if (!TEMAS[cfg.tema]) cfg.tema = 'auto';
  r.style.setProperty('--fs', cfg.tam + 'px');
  r.style.setProperty('--fonte', FONTES[cfg.fonte][1]);
  r.style.setProperty('--lh', ESPACOS[cfg.esp][1]);
  r.dataset.tema = cfg.tema === 'auto' ? (escuroMQ.matches ? 'escuro' : 'claro') : cfg.tema;
  r.classList.toggle('quebra', !!cfg.quebra);
  const meta = $('meta[name=theme-color]');
  if (meta) meta.content = getComputedStyle(r).getPropertyValue('--barra').trim() || '#4b2a8c';
  LS.set('cfg', cfg);
  desenharAjustes();
}
if (escuroMQ.addEventListener) escuroMQ.addEventListener('change', () => cfg.tema === 'auto' && aplicarCfg());
else if (escuroMQ.addListener) escuroMQ.addListener(() => cfg.tema === 'auto' && aplicarCfg());

function chip(rotulo, ativo, aoClicar, extra) {
  return h('button', { class: 'chip', 'aria-pressed': String(!!ativo), onclick: aoClicar }, extra || null, rotulo);
}
function desenharAjustes() {
  const tv = $('#tam-v'); if (!tv) return;
  tv.textContent = cfg.tam;
  $('#aj-tema').replaceChildren(...Object.entries(TEMAS).map(([k, [nome, cor]]) =>
    chip(nome, cfg.tema === k, () => { cfg.tema = k; aplicarCfg(); }, h('span', { class: 'amostra-tema', style: 'background:' + cor }))));
  $('#aj-fonte').replaceChildren(...Object.entries(FONTES).map(([k, [nome, fam]]) =>
    chip(nome, cfg.fonte === k, () => { cfg.fonte = k; aplicarCfg(); }, h('span', { style: `font-family:${fam};font-size:19px;font-weight:700` }, 'Aa'))));
  $('#aj-esp').replaceChildren(...Object.entries(ESPACOS).map(([k, [nome]]) =>
    chip(nome, cfg.esp === k, () => { cfg.esp = k; aplicarCfg(); })));
  $('#aj-quebra').replaceChildren(
    chip('Rolar para o lado', !cfg.quebra, () => { cfg.quebra = false; aplicarCfg(); }),
    chip('Quebrar a linha', cfg.quebra, () => { cfg.quebra = true; aplicarCfg(); }));
}

// ===================================================================== progresso e XP
const prog = { feito: new Set(LS.get('feito', [])), lido: new Set(LS.get('lido', [])), quiz: LS.get('quiz', {}) };
function salvarProg() { LS.set('feito', [...prog.feito]); LS.set('lido', [...prog.lido]); LS.set('quiz', prog.quiz); }
const feitosDo = cap => Object.keys(cap.exs || {}).filter(n => prog.feito.has(cap.id + ':' + n)).length;
function calcularXP() {
  const acertos = Object.values(prog.quiz).filter(v => v === true).length;
  const xp = prog.feito.size * 10 + prog.lido.size * 5 + acertos * 2;
  return { xp, nivel: Math.floor(xp / 100) + 1, resto: xp % 100, acertos };
}
function ganhou(pontos, motivo) { aviso(`+${pontos} XP · ${motivo}`); }

// ===================================================================== JavaScript: console, testes e palco
const PRELUDIO = `var __mudo = false;
function __fmt(v, d) {
  d = d || 0;
  if (typeof v === 'string') return d ? JSON.stringify(v) : v;
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : '') + ']';
  if (typeof v === 'number') return Object.is(v, -0) ? '0' : String(v);
  if (typeof v !== 'object') return String(v);
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (d > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
  try {
    if (Array.isArray(v)) return '[ ' + v.map(function (x) { return __fmt(x, d + 1); }).join(', ') + ' ]';
    if (v instanceof Map) return 'Map(' + v.size + ') { ' + Array.from(v).map(function (p) { return __fmt(p[0], d + 1) + ' => ' + __fmt(p[1], d + 1); }).join(', ') + ' }';
    if (v instanceof Set) return 'Set(' + v.size + ') { ' + Array.from(v).map(function (x) { return __fmt(x, d + 1); }).join(', ') + ' }';
    if (v instanceof Date) return v.toString();
    if (typeof Element !== 'undefined' && v instanceof Element) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + '>';
    if (v.isVector3 || v.isVector2) return v.constructor.name + ' { x: ' + __fmt(v.x) + ', y: ' + __fmt(v.y) + (v.isVector3 ? ', z: ' + __fmt(v.z) : '') + ' }';
    if (v.isObject3D) return (v.type || 'Object3D') + (v.name ? ' "' + v.name + '"' : '');
    var nome = v.constructor && v.constructor !== Object && v.constructor.name ? v.constructor.name + ' ' : '';
    return nome + '{ ' + Object.keys(v).map(function (k) { return (/^[A-Za-z_$][\\w$]*$/.test(k) ? k : JSON.stringify(k)) + ': ' + __fmt(v[k], d + 1); }).join(', ') + ' }';
  } catch (e) { return String(v); }
}
function __saida(err, args) { if (!__mudo) __post({ t: 'out', err: err, s: Array.prototype.map.call(args, function (x) { return __fmt(x); }).join(' ') }); }
console.log = console.info = console.debug = console.dir = function () { __saida(false, arguments); };
console.warn = console.error = function () { __saida(true, arguments); };
console.table = function (x) { __saida(false, [x]); };
function __linha(e) {
  var s = (e && e.stack) || '';
  var m = s.match(/<anonymous>:(\\d+):\\d+/) || s.match(/> eval:(\\d+):\\d+/);
  return m ? +m[1] : 0;
}
function __erro(e) { var l = __linha(e); return (e && e.name ? e.name + ': ' + e.message : 'Erro: ' + e) + (l ? '   (linha ' + l + ')' : ''); }
function __rodar(anteriores, codigo) {
  __mudo = true;
  anteriores.forEach(function (a) { try { (0, eval)(a); } catch (e) {} });
  __mudo = false;
  try { (0, eval)(codigo); __post({ t: 'fim', ok: true }); }
  catch (e) { __post({ t: 'fim', ok: false, erro: __erro(e) }); }
}
var __res = [], __linhaAtual = '';
function __eq(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number' && isNaN(a) && isNaN(b)) return true;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    return ka.every(function (k) { return Object.prototype.hasOwnProperty.call(b, k) && __eq(a[k], b[k]); });
  }
  return false;
}
function igual(obtido, esperado, nome) { __res.push({ ok: __eq(obtido, esperado), nome: nome || __linhaAtual, det: 'esperado ' + __fmt(esperado, 1) + ', veio ' + __fmt(obtido, 1) }); }
function perto(obtido, esperado, nome, tol) {
  tol = tol == null ? 0.01 : tol;
  __res.push({ ok: typeof obtido === 'number' && Math.abs(obtido - esperado) <= tol, nome: nome || __linhaAtual, det: 'esperado perto de ' + __fmt(esperado, 1) + ', veio ' + __fmt(obtido, 1) });
}
function verdade(condicao, nome) { __res.push({ ok: !!condicao, nome: nome || __linhaAtual, det: 'a condição deu falso' }); }
function __testar(codigo, linhas) {
  try { (0, eval)(codigo); } catch (e) { __post({ t: 'testes', erroCodigo: __erro(e) }); return; }
  linhas.forEach(function (l) {
    __linhaAtual = l;
    try { (0, eval)(l); } catch (e) { __res.push({ ok: false, nome: l, det: e.name + ': ' + e.message }); }
  });
  __post({ t: 'testes', res: __res });
}
`;
const PRELUDIO_PALCO = `var __post = function (m) { try { parent.postMessage(m, '*'); } catch (e) {} };
${PRELUDIO}
window.alert = function (m) { __saida(false, ['[alerta] ' + m]); };
window.confirm = function (m) { __saida(false, ['[confirmação] ' + m + ' → OK']); return true; };
window.prompt = function (m, d) { __saida(false, ['[pergunta] ' + m]); return d || ''; };
window.addEventListener('error', function (e) { __post({ t: 'out', err: true, s: (e.message || 'Erro') + (e.lineno && e.lineno > __OFFSET ? '   (linha ' + (e.lineno - __OFFSET) + ')' : '') }); });
window.addEventListener('unhandledrejection', function (e) { __post({ t: 'out', err: true, s: 'Erro: ' + __fmt(e.reason) }); });
`;
// const/let/class no começo da linha viram var: assim um bloco enxerga o que o anterior criou
const preparar = c => c.replace(/^(const|let)(\s)/gm, 'var$2').replace(/^class\s+([A-Za-z_$][\w$]*)/gm, 'var $1 = class $1');
const json = x => JSON.stringify(x).replace(/</g, '\\u003c');

function noWorker(corpo, ui, limiteMs) {
  return new Promise(fim => {
    const src = 'var __post = function (m) { postMessage(m); };\n' + PRELUDIO +
      'if (typeof localStorage === "undefined") { var __ls = new Map(); self.localStorage = { getItem: function (k) { return __ls.has(String(k)) ? __ls.get(String(k)) : null; }, setItem: function (k, v) { __ls.set(String(k), String(v)); }, removeItem: function (k) { __ls.delete(String(k)); }, clear: function () { __ls.clear(); }, key: function (i) { return Array.from(__ls.keys())[i] || null; }, get length() { return __ls.size; } }; }\n' +
      'self.addEventListener("unhandledrejection", function (e) { __post({ t: "out", err: true, s: "Erro: " + __fmt(e.reason) }); });\n' + corpo;
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    const w = new Worker(url);
    let saida = '', resolvido = false, tLimite = 0, tVida = 0;
    const responder = r => { if (!resolvido) { resolvido = true; fim(Object.assign({ saida }, r)); } };
    const encerrar = () => { clearTimeout(tLimite); clearTimeout(tVida); w.terminate(); URL.revokeObjectURL(url); };
    ui.parar = () => { encerrar(); responder({ ok: false, parado: true }); };
    w.onmessage = e => {
      const m = e.data;
      if (m.t === 'out') {
        saida += m.s + '\n'; ui.escrever(m.s + '\n', m.err);
        if (saida.length > 300000) { encerrar(); responder({ ok: false, parado: true, motivo: 'Saída grande demais (repetição infinita?). Parei a execução.' }); }
      } else if (m.t === 'fim') {
        clearTimeout(tLimite);
        setTimeout(() => responder({ ok: m.ok, erro: m.erro }), 350);
        tVida = setTimeout(encerrar, 4000);
      } else if (m.t === 'testes') { encerrar(); responder(Object.assign({ ok: !m.erroCodigo }, m)); }
    };
    w.onerror = e => { e.preventDefault(); encerrar(); responder({ ok: false, erro: e.message || 'Erro de JavaScript', erroCodigo: e.message }); };
    tLimite = setTimeout(() => { encerrar(); responder({ ok: false, parado: true, motivo: `Passou de ${limiteMs / 1000} segundos sem terminar (repetição infinita?). Parei a execução.` }); }, limiteMs);
  });
}
const rodarJS = (codigo, anteriores, ui) =>
  noWorker('__rodar(' + json(anteriores.map(preparar)) + ', ' + json(preparar(codigo)) + ');\n', ui, 8000);
function rodarTestes(codigo, testes, ui) {
  const linhas = testes.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).map(preparar);
  return noWorker('__testar(' + json(preparar(codigo)) + ', ' + json(linhas) + ');\n', ui, 6000);
}

const LIB = new URL('lib/', location.href).href;
const importmap = () => '<script type="importmap">' + JSON.stringify({ imports: { three: LIB + 'three.module.min.js', 'three/addons/': LIB + 'addons/' } }) + '<\/script>';
const Palco = (() => {
  let ativo = null;
  const ouvintes = new WeakMap();
  window.addEventListener('message', e => { const f = ouvintes.get(e.source); if (f) f(e.data); });
  function documento(codigo) {
    const cab = importmap() + '\n<script>var __OFFSET = @@OFF@@;\n' + PRELUDIO_PALCO + '<\/script>\n';
    const c = cab.replace('@@OFF@@', cab.split('\n').length - 1);
    const m = /<head[^>]*>/i.exec(codigo);
    return m ? codigo.slice(0, m.index + m[0].length) + c + codigo.slice(m.index + m[0].length) : c + codigo;
  }
  function cheia(ctl, sim) {
    ctl.caixa.classList.toggle('cheia', sim);
    document.body.classList.toggle('palco-aberto', sim);
    if (sim) { history.pushState({ palco: 1 }, ''); setTimeout(() => { try { ctl.ifr.contentWindow.focus(); } catch (e) { /* nada */ } }, 100); }
    ctl.cheia = sim;
  }
  window.addEventListener('popstate', () => { if (ativo && ativo.cheia) cheia(ativo, false); });
  function rodar(codigo, s) {
    if (ativo) ativo.parar('Pausado para economizar bateria: outro exemplo começou. Toque em Jogar para rodar de novo.');
    const ifr = h('iframe', { class: 'palco-quadro', title: 'Palco do jogo', allow: 'autoplay; fullscreen' });
    const caixa = h('div', { class: 'palco' });
    const ctl = { ifr, caixa, cheia: false };
    caixa.append(ifr, h('button', { class: 'palco-sair', onclick: () => { if (ctl.cheia) history.back(); } }, '✕ Sair da tela cheia'));
    s.quadro.replaceChildren(caixa);
    let linhas = 0;
    ouvintes.set(ifr.contentWindow, m => {
      if (m.t !== 'out') return;
      linhas++;
      if (linhas < 400) s.escrever(m.s + '\n', m.err);
      else if (linhas === 400) s.escrever('(mensagens demais: parei de mostrar)\n', true);
    });
    ctl.parar = msg => {
      if (ctl.cheia) cheia(ctl, false);
      ifr.remove();
      s.quadro.replaceChildren(h('div', { class: 'palco-parado' }, msg || 'Parado.'));
      s.btCheia.hidden = true; s.btParar.hidden = true;
      if (ativo === ctl) ativo = null;
    };
    ctl.telaCheia = () => cheia(ctl, true);
    ifr.srcdoc = documento(codigo);
    ativo = ctl;
    return ctl;
  }
  function standalone(codigo) {
    if (codigo.includes('<script type="importmap"') || !/from\s+["']three/.test(codigo)) return codigo;
    const m = /<head[^>]*>/i.exec(codigo);
    return m ? codigo.slice(0, m.index + m[0].length) + '\n' + importmap() + codigo.slice(m.index + m[0].length) : importmap() + '\n' + codigo;
  }
  return { rodar, standalone, parar: () => ativo && ativo.parar() };
})();
function baixar(nome, texto) {
  const a = h('a', { href: URL.createObjectURL(new Blob([texto], { type: 'text/html' })), download: nome });
  document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}

// ===================================================================== saída de um bloco
class Saida {
  constructor() {
    this.st = h('span', { class: 'st' });
    this.btCheia = h('button', { class: 'bt bt-pri', hidden: true }, '⛶ Tela cheia');
    this.btParar = h('button', { class: 'bt bt-parar', hidden: true }, '■ Parar');
    this.btFechar = h('button', { class: 'bt', 'aria-label': 'Fechar a saída', onclick: () => this.fechar() }, '✕');
    this.txt = h('pre', { class: 'saida-txt' });
    this.quadro = h('div');
    this.extra = h('div');
    this.el = h('div', { class: 'saida', hidden: true }, h('div', { class: 'saida-cab' }, this.st, this.btCheia, this.btParar, this.btFechar), this.quadro, this.extra, this.txt);
    this.fila = []; this.agendado = false; this.n = 0;
  }
  fechar() { if (this.aoFechar) this.aoFechar(); this.el.hidden = true; this.quadro.replaceChildren(); }
  abrir() { this.el.hidden = false; this.txt.replaceChildren(); this.extra.replaceChildren(); this.quadro.replaceChildren(); this.n = 0; this.fila = []; }
  status(msg, tipo) {
    this.st.className = 'st ' + (tipo || '');
    this.st.innerHTML = (tipo === 'rodando' ? '<span class="girando" aria-hidden="true"></span>' : '') + esc(msg);
  }
  escrever(s, err) {
    this.n++; this.fila.push([s, err]);
    if (!this.agendado) { this.agendado = true; requestAnimationFrame(() => this.descarregar()); }
  }
  descarregar() {
    this.agendado = false;
    const frag = document.createDocumentFragment();
    for (const [s, err] of this.fila) frag.append(err ? h('span', { class: 'e' }, s) : document.createTextNode(s));
    this.fila = [];
    this.txt.append(frag);
    this.txt.scrollTop = this.txt.scrollHeight;
  }
  vazio(msg) { this.txt.append(h('span', { class: 'vazio' }, msg)); }
  dica(texto) { if (texto) this.extra.append(h('div', { class: 'saida-dica' }, h('strong', {}, '💡 Dica: '), texto)); }
}
function dicaErro(erro) {
  if (/ReferenceError/.test(erro)) return 'Esse nome não existe. Confira se está escrito igual (maiúsculas contam!). Se ele foi criado num bloco anterior, execute aquele bloco primeiro.';
  if (/SyntaxError/.test(erro)) return 'O JavaScript não entendeu a escrita. Procure parêntese, chave, vírgula ou aspas faltando perto da linha indicada.';
  if (/is not a function/.test(erro)) return 'Você chamou algo com () que não é uma função. Confira o nome do método e o tipo do valor.';
  if (/Cannot read propert|undefined/.test(erro)) return 'Você tentou usar algo de um valor que é undefined ou null. Confira se a variável recebeu valor e se o nome da propriedade está certo.';
  if (/Assignment to constant/.test(erro)) return 'Você tentou mudar uma variável criada com const. Use let se ela precisa mudar.';
  return 'Leia a mensagem: ela diz o tipo do erro e o motivo.';
}

// ===================================================================== editor
const TECLAS = {
  js: ['⇥', ';', '(', ')', '{', '}', '"', "'", '`', '=', '>', '<', '[', ']', '.', ',', '+', '-', '*', '/', '!', '&', '|', '$', '↶'],
  jogo: ['⇥', '<', '>', '/', '=', '"', '(', ')', '{', '}', ';', '.', ',', "'", '[', ']', '+', '-', '*', '#', ':', '↶'],
};
const NOMES = { js: 'JavaScript', jogo: 'Jogo' };
function inserir(ta, txt) {
  ta.focus();
  let ok = false;
  try { ok = document.execCommand('insertText', false, txt); } catch (e) { ok = false; }
  if (!ok) { ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); }
}
function criarAreaEdicao(tipo, valor, aoMudar) {
  const recuo = '  ';
  const ta = h('textarea', { class: 'ed-txt', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', wrap: 'off', 'aria-label': 'Código' });
  ta.value = valor;
  const teclas = h('div', { class: 'ed-teclas', hidden: true, role: 'toolbar', 'aria-label': 'Símbolos' },
    TECLAS[tipo].map(k => h('button', {
      type: 'button', tabindex: '-1', 'aria-label': k === '⇥' ? 'Recuo' : k === '↶' ? 'Desfazer' : k,
      onpointerdown: e => {
        e.preventDefault();
        if (k === '↶') { ta.focus(); try { document.execCommand('undo'); } catch (e2) { /* nada */ } }
        else inserir(ta, k === '⇥' ? recuo : k);
      },
    }, k)));
  const ajustar = () => { ta.style.height = 'auto'; ta.style.height = Math.min(Math.max(ta.scrollHeight + 4, 120), innerHeight * 0.75) + 'px'; };
  ta.addEventListener('input', () => { ajustar(); aoMudar(ta.value); });
  ta.addEventListener('focus', () => { teclas.hidden = false; });
  ta.addEventListener('blur', () => { setTimeout(() => { if (document.activeElement !== ta) teclas.hidden = true; }, 150); });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (e.shiftKey) {
        const ini = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
        const n = ta.value.slice(ini).match(/^ {0,2}/)[0].length;
        if (n) { ta.setSelectionRange(ini, ini + n); inserir(ta, ''); }
      } else inserir(ta, recuo);
    } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      const ini = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
      const antes = ta.value.slice(ini, ta.selectionStart);
      let ind = antes.match(/^[ \t]*/)[0];
      if (/[{[(]\s*$/.test(antes) || /<(div|body|head|html|script|style|ul|section|main)[^>]*>\s*$/.test(antes)) ind += recuo;
      e.preventDefault();
      inserir(ta, '\n' + ind);
    } else if (e.key === 'Escape') ta.blur();
  });
  requestAnimationFrame(ajustar);
  return { ta, teclas, ajustar };
}

// ===================================================================== executor (mostra, edita, roda, testa)
class Executor {
  constructor(o) {
    // o: { fig, acoes, pre, tipo, original, chave, cap, bloco, isolado, teste, lugarTa, nomeArquivo, aoAcertar }
    Object.assign(this, o);
    this.saida = new Saida();
    this.area = null;
    this.btRodar = h('button', { class: 'bt bt-pri', onclick: () => this.rodar() }, this.tipo === 'jogo' ? '▶ Jogar' : '▶ Executar');
    if (this.pre) {
      this.btEditar = h('button', { class: 'bt', onclick: () => this.editar(this.codigo(), true) }, '✎ Editar');
      this.btRestaurar = h('button', { class: 'bt', hidden: true, onclick: () => this.restaurar() }, '↺ Restaurar');
      this.acoes.append(this.btEditar, this.btRestaurar);
    }
    if (this.teste) this.btTestar = h('button', { class: 'bt bt-pri', onclick: () => this.testar() }, '✓ Testar');
    this.acoes.append(this.btRodar);
    if (this.btTestar) { this.acoes.append(this.btTestar); this.btRodar.classList.remove('bt-pri'); }
    this.fig.append(this.saida.el);
    const salvo = this.chave ? LS.get(this.chave, null) : null;
    if (!this.pre) this.editar(salvo != null ? salvo : this.original, false);
    else if (salvo != null && salvo !== this.original) this.editar(salvo, false);
  }
  codigo() { return this.area ? this.area.ta.value : this.original; }
  editar(txt, focar) {
    if (!this.area) {
      this.area = criarAreaEdicao(this.tipo, txt, v => {
        if (this.chave) { if (this.pre && v === this.original) LS.del(this.chave); else LS.set(this.chave, v); }
        if (this.btRestaurar) this.btRestaurar.hidden = v === this.original;
      });
      if (this.pre) {
        this.pre.hidden = true;
        if (this.btVer) this.btVer.hidden = true;
        this.pre.after(this.area.teclas, this.area.ta);
      } else this.lugarTa.append(this.area.teclas, this.area.ta);
    }
    if (this.btEditar) this.btEditar.hidden = true;
    if (this.btRestaurar) this.btRestaurar.hidden = this.area.ta.value === this.original;
    if (focar) this.area.ta.focus();
  }
  restaurar() {
    if (!this.area) return;
    this.area.ta.remove(); this.area.teclas.remove(); this.area = null;
    LS.del(this.chave);
    if (this.btVer) { this.btVer.hidden = false; this.pre.hidden = this.recolhido; } else this.pre.hidden = false;
    this.btEditar.hidden = false; this.btRestaurar.hidden = true;
  }
  ocupado(sim) {
    this.btRodar.disabled = sim;
    if (this.btTestar) this.btTestar.disabled = sim;
    this.saida.btParar.hidden = !sim;
  }
  async rodar() {
    const s = this.saida, codigo = this.codigo();
    s.abrir();
    if (this.tipo === 'jogo') {
      const ctl = Palco.rodar(codigo, s);
      s.status('Rodando. Toque no jogo para jogar.', 'ok');
      s.btCheia.hidden = false; s.btCheia.onclick = ctl.telaCheia;
      s.btParar.hidden = false; s.btParar.onclick = () => ctl.parar('Parado. Toque em Jogar para começar de novo.');
      s.aoFechar = () => ctl.parar();
      if (matchMedia('(max-width: 700px)').matches) s.el.scrollIntoView({ block: 'nearest' });
      return;
    }
    s.status('Rodando…', 'rodando'); this.ocupado(true);
    const t0 = performance.now();
    const ui = { escrever: (x, e) => s.escrever(x, e) };
    s.btParar.onclick = () => ui.parar && ui.parar();
    const ant = this.isolado ? [] : anterioresJS(this);
    let r;
    try { r = await rodarJS(codigo, ant, ui); } finally { this.ocupado(false); }
    if (!this.isolado) lembrarJS(this, codigo);
    if (r.parado) { s.status(r.motivo || 'Parado.', 'erro'); return; }
    if (r.erro) {
      s.escrever(r.erro + '\n', true);
      s.dica(dicaErro(r.erro) + (/ReferenceError/.test(r.erro) && !this.isolado ? '' : ''));
      s.status('Deu erro (leia a mensagem em vermelho)', 'erro');
      return;
    }
    if (!s.n) s.vazio('(o código rodou, mas não mostrou nada no console)');
    s.status('✓ Concluído em ' + segundos(t0), 'ok');
  }
  async testar() {
    const s = this.saida, codigo = this.codigo();
    s.abrir(); s.status('Testando…', 'rodando'); this.ocupado(true);
    const ui = { escrever: (x, e) => s.escrever(x, e) };
    s.btParar.onclick = () => ui.parar && ui.parar();
    let r;
    try { r = await rodarTestes(codigo, this.teste, ui); } finally { this.ocupado(false); }
    if (r.parado) { s.status(r.motivo || 'Parado.', 'erro'); return; }
    if (r.erroCodigo) {
      s.status('Seu código deu erro antes dos testes', 'erro');
      s.escrever(r.erroCodigo + '\n', true); s.dica(dicaErro(r.erroCodigo));
      return;
    }
    const res = r.res || [];
    const ok = res.filter(t => t.ok).length;
    s.extra.append(h('ul', { class: 'testes' }, res.map(t => h('li', { class: t.ok ? 'ok' : 'no' },
      h('span', { class: 'ic', 'aria-label': t.ok ? 'passou' : 'falhou' }, t.ok ? '✓' : '✗'),
      h('span', {}, t.nome, t.ok ? null : h('small', {}, t.det))))));
    if (res.length && ok === res.length) {
      s.status(`✓ Passou em todos os ${res.length} testes!`, 'ok');
      s.extra.prepend(h('div', { class: 'parabens' }, '🎉 Muito bem! Exercício resolvido.'));
      if (this.aoAcertar) this.aoAcertar();
    } else {
      s.status(`Passou em ${ok} de ${res.length} testes`, 'erro');
      s.dica('Leia o teste que falhou: ele mostra o valor esperado e o que a sua função devolveu. Use console.log para investigar.');
    }
  }
}
const historicoJS = {};
function anterioresJS(ex) { const m = historicoJS[ex.cap.id]; return m ? [...m].filter(([k]) => k !== ex.bloco).map(([, v]) => v) : []; }
function lembrarJS(ex, codigo) { const m = historicoJS[ex.cap.id] || (historicoJS[ex.cap.id] = new Map()); m.delete(ex.bloco); m.set(ex.bloco, codigo); }

// ===================================================================== blocos de código
const tipoExec = b => (b.l === 'js' ? 'js' : b.l === 'jogo' ? 'jogo' : null);
function criarBloco(i, cap) {
  const b = D.blocos[i], tipo = tipoExec(b);
  const fig = h('figure', { class: 'cod cod-' + b.l });
  const acoes = h('div', { class: 'cod-acoes' });
  if (b.r || tipo || !['saida', 'texto'].includes(b.l)) fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, b.r || 'TEXTO'), acoes));
  const pre = h('pre', {}, h('code', { html: b.h }));
  fig.append(pre);
  if (!['saida', 'texto'].includes(b.l)) acoes.append(h('button', { class: 'bt', onclick: () => copiar(fig.querySelector('textarea.ed-txt')?.value ?? b.c) }, 'Copiar'));
  let btVer = null;
  const linhas = b.c.split('\n').length;
  if (b.l === 'jogo' && linhas > 30) {
    pre.hidden = true;
    btVer = h('button', { class: 'cod-ver', 'aria-expanded': 'false' }, `▸ Ver o código (${linhas} linhas)`);
    btVer.addEventListener('click', () => {
      pre.hidden = !pre.hidden; ex.recolhido = pre.hidden;
      btVer.textContent = (pre.hidden ? '▸ Ver' : '▾ Esconder') + ` o código (${linhas} linhas)`;
      btVer.setAttribute('aria-expanded', String(!pre.hidden));
    });
    pre.before(btVer);
  }
  const ex = tipo ? new Executor({ fig, acoes, pre, tipo, original: b.c, chave: 'ed.' + i, cap, bloco: i, isolado: false, btVer, recolhido: !!btVer }) : null;
  return fig;
}
function montarBlocos(raiz, cap) {
  $$('.cb[data-b]', raiz).forEach(el => el.replaceWith(criarBloco(+el.dataset.b, cap)));
  $$('.quiz[data-q]', raiz).forEach(el => montarQuiz(el, +el.dataset.q, cap));
}

// ===================================================================== teste rápido (quiz)
function montarQuiz(el, qi, cap) {
  el.removeAttribute('data-q');
  const perguntas = D.quizzes[qi];
  const placar = h('span');
  const atualizar = () => {
    const certas = perguntas.filter((_, i) => prog.quiz[qi + ':' + i] === true).length;
    placar.textContent = `${certas}/${perguntas.length} de primeira`;
  };
  el.append(h('div', { class: 'quiz-cab' }, h('span', {}, '❓ Teste rápido'), placar));
  perguntas.forEach((p, i) => {
    const chave = qi + ':' + i;
    const ops = h('div', { class: 'qz-ops', role: 'group' });
    const ex = h('div', { class: 'qz-ex', hidden: true });
    const botoes = p.o.map((txt, j) => h('button', { class: 'qz-op', html: `<span class="lt">${'ABCDEFG'[j]}</span><span>${txt}</span>` }));
    const fechar = () => {
      botoes.forEach((b, j) => { b.disabled = true; if (j === p.c) b.classList.add('certa'); });
      ex.hidden = false;
    };
    botoes.forEach((b, j) => b.addEventListener('click', () => {
      const primeira = !(chave in prog.quiz);
      if (j === p.c) {
        if (primeira) { prog.quiz[chave] = true; salvarProg(); ganhou(2, 'acertou de primeira'); }
        ex.className = 'qz-ex'; ex.innerHTML = '<strong>Certo!</strong> ' + p.e;
        fechar();
      } else {
        if (primeira) { prog.quiz[chave] = false; salvarProg(); }
        b.classList.add('errada'); b.disabled = true;
        ex.className = 'qz-ex errou'; ex.innerHTML = '<strong>Ainda não.</strong> Pense de novo e escolha outra opção.';
        ex.hidden = false;
      }
      atualizar(); atualizarSumario();
    }));
    ops.append(...botoes);
    el.append(h('div', { class: 'qz' }, h('p', { class: 'qz-p', html: `${i + 1}. ${p.p}` }), ops, ex));
    if (prog.quiz[chave] === true) { ex.innerHTML = '<strong>Certo!</strong> ' + p.e; fechar(); }
  });
  atualizar();
}

// ===================================================================== exercícios
function montarExercicios(raiz, cap) {
  const sec = $('section.exercicios', raiz);
  if (!sec) return;
  const cont = h('small');
  $('h2', sec).append(' ', cont);
  const atualizar = () => { cont.textContent = `${feitosDo(cap)} de ${cap.nex} feitos`; };
  $$('.ex', sec).forEach(ex => montarEx(ex, cap, atualizar));
  atualizar();
}
function montarEx(ex, cap, atualizar) {
  const n = ex.dataset.n, chave = cap.id + ':' + n;
  const dados = (cap.exs || {})[n] || {};
  const acoes = h('div', { class: 'ex-acoes' });
  const painel = h('div', { class: 'ex-painel', hidden: true });
  const caixaResp = h('div', { class: 'ex-resp', hidden: true });
  const btFeito = h('button', { class: 'bt bt-ok', 'aria-pressed': 'false' }, '✓ Feito');
  const marcar = sim => {
    const antes = prog.feito.has(chave);
    if (sim) prog.feito.add(chave); else prog.feito.delete(chave);
    salvarProg();
    btFeito.setAttribute('aria-pressed', String(sim));
    ex.classList.toggle('feito', sim);
    if (sim && !antes) ganhou(10, 'exercício feito');
    atualizar(); atualizarSumario();
  };
  btFeito.addEventListener('click', () => marcar(!prog.feito.has(chave)));
  if (dados.inicio) {
    const tipo = dados.inicio.tipo === 'jogo' ? 'jogo' : 'js';
    const bt = h('button', { class: 'bt', 'aria-expanded': 'false' }, dados.teste ? '✎ Resolver' : '✎ Praticar');
    let ed = null;
    bt.addEventListener('click', () => {
      if (!ed) {
        const fig = h('figure', { class: 'cod' });
        const acoesEd = h('div', { class: 'cod-acoes' });
        const lugarTa = h('div');
        fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, 'SUA SOLUÇÃO · ' + NOMES[tipo].toUpperCase()), acoesEd), lugarTa);
        acoesEd.append(h('button', { class: 'bt', onclick: () => { if (confirm('Voltar ao código inicial do exercício? O que você escreveu será apagado.')) { ed.area.ta.value = dados.inicio.c; ed.area.ta.dispatchEvent(new Event('input')); } } }, '↺'));
        painel.append(fig);
        ed = new Executor({ fig, acoes: acoesEd, lugarTa, tipo, original: dados.inicio.c, chave: 'pr.' + chave, cap, bloco: 'pr' + n, isolado: true,
          teste: dados.teste || null, aoAcertar: () => { if (!prog.feito.has(chave)) marcar(true); } });
      }
      painel.hidden = !painel.hidden;
      bt.setAttribute('aria-expanded', String(!painel.hidden));
    });
    acoes.append(bt);
  }
  if (dados.resposta) {
    const bt = h('button', { class: 'bt', 'aria-expanded': 'false' }, 'Ver resposta');
    bt.addEventListener('click', () => {
      if (!caixaResp.childElementCount) { caixaResp.innerHTML = '<div class="caixa-rot">Resposta</div>' + dados.resposta; montarBlocos(caixaResp, cap); }
      caixaResp.hidden = !caixaResp.hidden;
      bt.textContent = caixaResp.hidden ? 'Ver resposta' : 'Esconder resposta';
      bt.setAttribute('aria-expanded', String(!caixaResp.hidden));
    });
    acoes.append(bt);
  }
  acoes.append(btFeito);
  if (prog.feito.has(chave)) { btFeito.setAttribute('aria-pressed', 'true'); ex.classList.add('feito'); }
  ex.append(acoes, painel, caixaResp);
}

// ===================================================================== páginas
let D = null;
const CAPS = {};
let paginaAtual = null, restaurarPos = false, realcePendente = null, observador = null;

function rota() {
  const id = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  fecharTudo();
  Palco.parar();
  document.body.classList.remove('palco-aberto');
  if (id === 'oficina') mostrarOficina();
  else mostrarCap(CAPS[id] || CAPS.inicio);
}
function prepararPagina(id, titulo, tituloDoc) {
  paginaAtual = id;
  LS.set('ultimo', id);
  $('#b-titulo').textContent = titulo;
  document.title = tituloDoc;
  if (observador) { observador.disconnect(); observador = null; }
  marcarSumarioAtual();
  const main = $('#conteudo');
  main.replaceChildren();
  return main;
}
function irPara(pos) { requestAnimationFrame(() => { window.scrollTo(0, pos || 0); atualizarBarraLeitura(); }); }
function mostrarCap(cap) {
  const main = prepararPagina(cap.id, cap.n ? `${cap.n}. ${cap.titulo}` : cap.id === 'inicio' ? 'Apostila de Jogos' : cap.titulo,
    (cap.n ? `Cap. ${cap.n} — ` : '') + cap.titulo + ' · Apostila de Jogos');
  if (cap.n || cap.id === 'glossario') LS.set('ultimoCap', cap.id);
  if (cap.id === 'inicio') main.append(montarInicio());
  else main.append(h('header', { class: 'cap-cab' },
    cap.parte ? h('div', { class: 'cap-parte' }, cap.parte) : null,
    cap.n ? h('div', { class: 'cap-num' }, 'Capítulo ' + cap.n) : null,
    h('h1', {}, cap.titulo),
    cap.nex ? h('div', { class: 'cap-info' }, `${cap.nex} exercícios no fim do capítulo`) : null));
  const corpo = h('div', { class: 'corpo', html: cap.html });
  main.append(corpo);
  montarBlocos(corpo, cap);
  montarExercicios(corpo, cap);
  if (cap.id !== 'inicio') main.append(montarFimCap(cap));
  const pos = restaurarPos ? (LS.get('pos', {})[cap.id] || 0) : 0;
  restaurarPos = false;
  if (realcePendente) { const r = realcePendente; realcePendente = null; requestAnimationFrame(() => realcar(r)); }
  else irPara(pos);
}
function montarFimCap(cap) {
  const ant = D.capitulos[cap.i - 1], prox = D.capitulos[cap.i + 1];
  const fim = h('div', { class: 'cap-fim' });
  if (cap.n) {
    const bt = h('button', { class: 'bt bt-ok bt-lido' });
    const pintar = () => {
      const lido = prog.lido.has(cap.id);
      bt.setAttribute('aria-pressed', String(lido));
      bt.textContent = lido ? '✓ Capítulo lido (toque para desmarcar)' : 'Marcar capítulo como lido';
    };
    const marcar = sim => {
      if (sim === prog.lido.has(cap.id)) return;
      if (sim) { prog.lido.add(cap.id); ganhou(5, 'capítulo lido'); } else prog.lido.delete(cap.id);
      salvarProg(); pintar(); atualizarSumario();
    };
    bt.addEventListener('click', () => marcar(!prog.lido.has(cap.id)));
    pintar();
    fim.append(bt);
    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting) && window.scrollY > 300) marcar(true);
      }, { threshold: 0.5 });
      observador.observe(bt);
    }
  }
  const nome = c => c.n ? `${c.n}. ${c.titulo}` : c.titulo;
  fim.append(h('nav', { class: 'cap-nav', 'aria-label': 'Capítulos' },
    ant ? h('a', { href: '#' + ant.id }, h('small', {}, '← Anterior'), nome(ant)) : h('span'),
    prox ? h('a', { class: 'prox', href: '#' + prox.id }, h('small', {}, 'Próximo →'), nome(prox)) : null));
  return fim;
}

let pedidoInstalar = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pedidoInstalar = e; });
function medidor(rotulo, a, b) {
  const pct = Math.round(100 * a / Math.max(1, b));
  return [h('div', { class: 'linha' }, h('span', {}, rotulo), h('strong', {}, `${a} de ${b}`)),
    h('div', { class: 'medidor', role: 'progressbar', 'aria-valuenow': String(pct), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': rotulo }, h('i', { style: `width:${pct}%` }))];
}
function montarInicio() {
  const caps = D.capitulos.filter(c => c.n);
  const totalEx = caps.reduce((s, c) => s + (c.nex || 0), 0);
  const totalQz = D.quizzes.reduce((s, q) => s + q.length, 0);
  const lidos = caps.filter(c => prog.lido.has(c.id)).length;
  const feitos = caps.reduce((s, c) => s + feitosDo(c), 0);
  const x = calcularXP();
  const ult = CAPS[LS.get('ultimoCap', '')];
  const continuar = h('a', { class: 'bt bt-pri bt-grande', href: '#' + (ult ? ult.id : 'cap-1') },
    ult ? `Continuar: ${ult.n ? 'Cap. ' + ult.n + ' — ' : ''}${ult.titulo}` : 'Começar pelo capítulo 1');
  continuar.addEventListener('click', () => { restaurarPos = !!ult; });
  const sec = h('section', { class: 'inicio-topo' },
    h('p', { class: 'sobre' }, 'Jogos para celular, 3D e educativos'),
    h('h1', {}, 'Apostila de Jogos'),
    h('div', { class: 'painel-prog' },
      h('div', { class: 'nivel-xp' }, h('div', { class: 'selo', 'aria-label': 'Nível ' + x.nivel }, String(x.nivel)),
        h('div', { class: 'info' }, h('div', { class: 'linha' }, h('strong', {}, `Nível ${x.nivel}`), h('span', {}, `${x.xp} XP`)),
          h('div', { class: 'medidor', 'aria-label': 'XP até o próximo nível' }, h('i', { style: `width:${x.resto}%` })),
          h('small', {}, `Faltam ${100 - x.resto} XP para o nível ${x.nivel + 1}. Exercício: 10 · capítulo: 5 · pergunta certa de primeira: 2`))),
      medidor('Capítulos lidos', lidos, caps.length),
      medidor('Exercícios feitos', feitos, totalEx),
      medidor('Perguntas certas de primeira', x.acertos, totalQz),
      continuar),
    h('div', { class: 'atalhos' },
      h('button', { class: 'bt', onclick: () => abrir('#sumario') }, 'Sumário'),
      h('a', { class: 'bt', href: '#oficina' }, 'Oficina'),
      h('a', { class: 'bt', href: '#glossario' }, 'Glossário')),
    h('div', { class: 'irmas' },
      h('a', { href: '../' }, h('b', {}, 'Trilha do Código'), 'o jogo para treinar lógica'),
      h('a', { href: '../apostila/' }, h('b', {}, 'Apostila de Programação'), 'Python, web, SQL e mais')));
  if (!ehStandalone() && !LS.get('semInstalar', false)) {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const caixa = h('div', { class: 'instalar' },
      h('button', { 'aria-label': 'Fechar aviso', onclick: () => { LS.set('semInstalar', true); caixa.remove(); } }, '×'),
      h('strong', {}, '📌 Fixe na tela inicial. '),
      ios ? h('span', { html: 'No Safari, toque em <strong>Compartilhar</strong> (quadrado com seta para cima) e depois em <strong>Adicionar à Tela de Início</strong>.' })
        : h('span', { html: 'No Chrome, toque no menu <strong>⋮</strong> e em <strong>Instalar app</strong> (ou <strong>Adicionar à tela inicial</strong>).' }),
      pedidoInstalar ? h('div', {}, h('button', { class: 'bt bt-pri', style: 'margin-top:8px', onclick: () => { pedidoInstalar.prompt(); pedidoInstalar = null; } }, 'Instalar agora')) : null);
    sec.append(caixa);
  }
  return sec;
}

// ===================================================================== oficina (teste livre)
const OF_MODOS = { j2d: ['Jogo 2D', 'jogo'], j3d: ['Jogo 3D', 'jogo'], js: ['JavaScript', 'js'] };
const OF_MODELOS = {
  j2d: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #1b1f3a; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let largura, altura;
function ajustar() { largura = tela.width = innerWidth; altura = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

const jogador = { x: 100, y: 100, raio: 22 };
const estrela = { x: 200, y: 200, raio: 14 };
let pontos = 0;

tela.addEventListener("pointermove", (e) => { jogador.x = e.clientX; jogador.y = e.clientY; });
tela.addEventListener("pointerdown", (e) => { jogador.x = e.clientX; jogador.y = e.clientY; });

function novaEstrela() {
  estrela.x = 30 + Math.random() * (largura - 60);
  estrela.y = 60 + Math.random() * (altura - 90);
}

function quadro() {
  if (Math.hypot(jogador.x - estrela.x, jogador.y - estrela.y) < jogador.raio + estrela.raio) {
    pontos++;
    novaEstrela();
  }
  ctx.fillStyle = "#1b1f3a";
  ctx.fillRect(0, 0, largura, altura);
  ctx.fillStyle = "#ffd23f";
  ctx.beginPath(); ctx.arc(estrela.x, estrela.y, estrela.raio, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4dd0e1";
  ctx.beginPath(); ctx.arc(jogador.x, jogador.y, jogador.raio, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "white";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("Pontos: " + pontos, 14, 34);
  requestAnimationFrame(quadro);
}
novaEstrela();
quadro();
</script>
</body>
</html>
`,
  j3d: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#87ceeb");
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 2, 5);
camera.lookAt(0, 0.5, 0);

const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.appendChild(renderizador.domElement);

cena.add(new THREE.HemisphereLight("#ffffff", "#557755", 1.5));
const sol = new THREE.DirectionalLight("#ffffff", 2);
sol.position.set(3, 5, 2);
cena.add(sol);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: "#6ab04c" }));
chao.rotation.x = -Math.PI / 2;
cena.add(chao);

const cubo = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: "#e17055" }));
cubo.position.y = 1;
cena.add(cubo);

// toque na tela: o cubo muda de cor
renderizador.domElement.addEventListener("pointerdown", () => {
  cubo.material.color.setHSL(Math.random(), 0.7, 0.55);
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  cubo.rotation.y += 1.2 * dt;
  cubo.rotation.x += 0.6 * dt;
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
`,
  js: `// Teste qualquer código JavaScript aqui.
const alunos = [
  { nome: "Ana", pontos: 80 },
  { nome: "Bia", pontos: 95 },
  { nome: "Caio", pontos: 70 },
];

const media = alunos.reduce((soma, a) => soma + a.pontos, 0) / alunos.length;
console.log("Média:", media);

const melhor = alunos.reduce((a, b) => (a.pontos > b.pontos ? a : b));
console.log("Melhor:", melhor.nome);
`,
};
function mostrarOficina() {
  const main = prepararPagina('oficina', 'Oficina', 'Oficina · Apostila de Jogos');
  let modo = LS.get('ofModo', 'j2d');
  if (!OF_MODOS[modo]) modo = 'j2d';
  const area = h('div');
  const abas = h('div', { class: 'lab-abas', role: 'tablist' });
  const desenhar = () => {
    Palco.parar();
    abas.replaceChildren(...Object.entries(OF_MODOS).map(([k, [nome]]) =>
      h('button', { class: 'chip', role: 'tab', 'aria-pressed': String(k === modo), 'aria-selected': String(k === modo),
        onclick: () => { modo = k; LS.set('ofModo', k); desenhar(); } }, nome)));
    const [nome, tipo] = OF_MODOS[modo];
    const fig = h('figure', { class: 'cod' });
    const acoes = h('div', { class: 'cod-acoes' });
    const lugarTa = h('div');
    fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, nome.toUpperCase()), acoes), lugarTa);
    const ex = new Executor({ fig, acoes, lugarTa, tipo, original: OF_MODELOS[modo], chave: 'of.' + modo, cap: { id: 'oficina' }, bloco: 'of', isolado: true });
    acoes.prepend(
      h('button', { class: 'bt', onclick: () => { if (confirm('Voltar ao modelo inicial? O seu código será apagado.')) { LS.del('of.' + modo); desenhar(); } } }, '↺ Modelo'),
      h('button', { class: 'bt', onclick: () => copiar(ex.codigo()) }, 'Copiar'),
      tipo === 'jogo' ? h('button', { class: 'bt', onclick: () => baixar(modo === 'j3d' ? 'meu-jogo-3d.html' : 'meu-jogo.html', Palco.standalone(ex.codigo())) }, '⬇ Baixar') : null);
    area.replaceChildren(fig);
  };
  main.append(
    h('header', { class: 'cap-cab' }, h('div', { class: 'cap-parte' }, 'Teste livre'), h('h1', {}, 'Oficina')),
    h('p', {}, 'Crie à vontade. Cada aba guarda o seu rascunho no aparelho. ', h('strong', {}, 'Baixar'),
      ' gera um arquivo .html do seu jogo, que abre em qualquer navegador com internet e pode ser enviado para outras pessoas.'),
    abas, area);
  desenhar();
  irPara(0);
}

// ===================================================================== sumário, folhas e busca
function abrir(sel) {
  fecharTudo();
  const p = $(sel);
  p.hidden = false; $('#veu').hidden = false;
  if (sel === '#sumario') { const a = $('.sum-item.atual', p); if (a) a.scrollIntoView({ block: 'center' }); }
  if (sel === '#busca') setTimeout(() => $('#busca-txt').focus(), 50);
  else { const f = $('.fechar', p); if (f) f.focus({ preventScroll: true }); }
}
function fecharTudo() {
  ['#sumario', '#ajustes', '#busca'].forEach(s => { $(s).hidden = true; });
  $('#veu').hidden = true;
}
function itemSumario(c) {
  const n = c.n ? String(c.n) : c.id === 'glossario' ? 'G' : c.id === 'oficina' ? '▶' : 'i';
  return h('a', { class: 'sum-item' + (prog.lido.has(c.id) ? ' lido' : ''), href: '#' + c.id, 'data-id': c.id, onclick: () => setTimeout(fecharTudo, 0) },
    h('span', { class: 'sum-n', 'aria-hidden': 'true' }, prog.lido.has(c.id) ? '✓' : n),
    h('span', { class: 'sum-t' }, c.titulo),
    c.nex ? h('span', { class: 'sum-ex', title: 'exercícios feitos' }, `${feitosDo(c)}/${c.nex}`) : null);
}
function atualizarSumario() {
  if (!D) return;
  const lista = $('#sum-lista');
  lista.replaceChildren();
  lista.append(itemSumario({ id: 'inicio', titulo: 'Início' }), itemSumario({ id: 'oficina', titulo: 'Oficina (teste livre)' }));
  let parte = null;
  for (const c of D.capitulos) {
    if (c.id === 'inicio') continue;
    if (c.id === 'glossario') lista.append(h('div', { class: 'sum-parte' }, 'Consulta'));
    else if (c.parte && c.parte !== parte) { parte = c.parte; lista.append(h('div', { class: 'sum-parte' }, c.parte)); }
    lista.append(itemSumario(c));
  }
  marcarSumarioAtual();
}
function marcarSumarioAtual() {
  $$('.sum-item').forEach(a => {
    const atual = a.dataset.id === paginaAtual;
    a.classList.toggle('atual', atual);
    if (atual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

const dobrar = s => {
  let o = '';
  for (const ch of s) {
    let d = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (d.length !== ch.length) d = ch;
    o += d;
  }
  return o;
};
let indice = null;
function montarIndice() {
  const tpl = document.createElement('template');
  indice = D.capitulos.map(c => {
    tpl.innerHTML = c.html;
    $$('.cb, .quiz', tpl.content).forEach(e => e.remove());
    const texto = tpl.content.textContent.replace(/\s+/g, ' ');
    return { c, texto, dob: dobrar(texto), titulo: dobrar(c.titulo) };
  });
}
function buscar(q) {
  const ul = $('#resultados');
  const t = dobrar(q.trim());
  if (t.length < 2) { ul.replaceChildren(); return; }
  if (!indice) montarIndice();
  const itens = [];
  for (const it of indice) {
    let pos = it.dob.indexOf(t), k = 0;
    if (it.titulo.includes(t) && pos < 0) itens.push({ it, pos: -1, k: 0 });
    while (pos >= 0 && k < 3) { itens.push({ it, pos, k }); k++; pos = it.dob.indexOf(t, pos + t.length); }
    if (itens.length > 80) break;
  }
  if (!itens.length) { ul.replaceChildren(h('li', { class: 'nada' }, 'Nada encontrado. Tente outra palavra.')); return; }
  ul.replaceChildren(...itens.map(({ it, pos, k }) => {
    const c = it.c;
    let trecho;
    if (pos < 0) trecho = h('span', {}, 'Título do capítulo');
    else {
      const ini = Math.max(0, pos - 50), fimT = Math.min(it.texto.length, pos + t.length + 70);
      trecho = h('span', {}, (ini ? '…' : '') + it.texto.slice(ini, pos), h('mark', {}, it.texto.slice(pos, pos + t.length)), it.texto.slice(pos + t.length, fimT) + (fimT < it.texto.length ? '…' : ''));
    }
    return h('li', {}, h('a', {
      href: '#' + c.id,
      onclick: e => {
        e.preventDefault();
        realcePendente = pos < 0 ? null : { termo: t, k };
        fecharTudo();
        if (location.hash === '#' + c.id) { const r = realcePendente; realcePendente = null; if (r) realcar(r); else irPara(0); }
        else location.hash = c.id;
      },
    }, h('b', {}, c.n ? `Cap. ${c.n} — ${c.titulo}` : c.titulo), trecho));
  }));
}
function realcar({ termo, k }) {
  const corpo = $('#conteudo .corpo');
  if (!corpo) return;
  $$('mark.achado', corpo).forEach(m => m.replaceWith(...m.childNodes));
  const walker = document.createTreeWalker(corpo, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest('figure, .quiz, script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  let n, cont = 0, alvo = null, primeiro = null;
  while ((n = walker.nextNode())) {
    const d = dobrar(n.nodeValue);
    let p = d.indexOf(termo);
    while (p >= 0) {
      if (!primeiro) primeiro = [n, p];
      if (cont === k) { alvo = [n, p]; break; }
      cont++; p = d.indexOf(termo, p + termo.length);
    }
    if (alvo) break;
  }
  alvo = alvo || primeiro;
  if (!alvo) { irPara(0); return; }
  const [no, p] = alvo;
  const r = document.createRange();
  r.setStart(no, p); r.setEnd(no, p + termo.length);
  const m = h('mark', { class: 'achado' });
  r.surroundContents(m);
  m.scrollIntoView({ block: 'center' });
  setTimeout(atualizarBarraLeitura, 50);
}

// ===================================================================== rolagem
function atualizarBarraLeitura() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.prog-leitura i').style.width = (max > 0 ? Math.min(100, 100 * scrollY / max) : 0) + '%';
}
let tPos = 0;
addEventListener('scroll', () => {
  atualizarBarraLeitura();
  clearTimeout(tPos);
  tPos = setTimeout(() => {
    if (!paginaAtual || document.body.classList.contains('palco-aberto')) return;
    const pos = LS.get('pos', {}); pos[paginaAtual] = Math.round(scrollY); LS.set('pos', pos);
  }, 400);
}, { passive: true });

// ===================================================================== início
function ligarControles() {
  $('#b-sumario').addEventListener('click', () => abrir('#sumario'));
  $('#b-busca').addEventListener('click', () => abrir('#busca'));
  $('#b-ajustes').addEventListener('click', () => abrir('#ajustes'));
  $('#b-titulo').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  $('#veu').addEventListener('click', fecharTudo);
  $$('.fechar').forEach(b => b.addEventListener('click', fecharTudo));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#veu').hidden) fecharTudo(); });
  $$('[data-tam]').forEach(b => b.addEventListener('click', () => { cfg.tam += +b.dataset.tam; aplicarCfg(); }));
  let tBusca = 0;
  $('#busca-txt').addEventListener('input', e => { clearTimeout(tBusca); tBusca = setTimeout(() => buscar(e.target.value), 150); });
  $('#busca-txt').addEventListener('keydown', e => { if (e.key === 'Enter') { const a = $('#resultados a'); if (a) a.click(); } });
  $('#zerar').addEventListener('click', () => {
    if (!confirm('Apagar os capítulos lidos, os exercícios feitos, as respostas dos testes rápidos e os códigos que você escreveu?')) return;
    Object.keys(localStorage).filter(k => k.startsWith('jg.') && k !== 'jg.cfg').forEach(k => localStorage.removeItem(k));
    prog.feito.clear(); prog.lido.clear(); prog.quiz = {};
    atualizarSumario(); rota(); aviso('Progresso apagado');
  });
}

async function iniciar() {
  ligarControles();
  aplicarCfg();
  try {
    const r = await fetch('conteudo.json');
    if (!r.ok) throw new Error(r.status);
    D = await r.json();
  } catch (e) {
    $('#conteudo').innerHTML = '<p class="carregando">Não consegui carregar a apostila. Confira a internet e abra de novo.</p>';
    return;
  }
  D.capitulos.forEach((c, i) => { c.i = i; CAPS[c.id] = c; });
  atualizarSumario();
  if (!location.hash) {
    const u = LS.get('ultimo', null);
    if (u && u !== 'inicio' && (CAPS[u] || u === 'oficina')) { restaurarPos = true; history.replaceState(null, '', '#' + u); }
  } else restaurarPos = true;
  window.addEventListener('hashchange', rota);
  rota();
}
iniciar();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
