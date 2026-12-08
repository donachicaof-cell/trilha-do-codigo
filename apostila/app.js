'use strict';
/* Apostila de Programação — app de leitura com código executável.
   Conteúdo: conteudo.json (gerado a partir da apostila). Python roda em py-worker.js (Pyodide). */

// ===================================================================== utilidades
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('ap.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ap.' + k, JSON.stringify(v)); } catch (e) { /* cheio ou bloqueado */ } },
  del(k) { try { localStorage.removeItem('ap.' + k); } catch (e) { /* nada */ } },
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
  clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ver'), 2200);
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
  if (meta) meta.content = getComputedStyle(r).getPropertyValue('--barra').trim() || '#2643a8';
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

// ===================================================================== progresso
const prog = { feito: new Set(LS.get('feito', [])), lido: new Set(LS.get('lido', [])) };
function salvarProg() { LS.set('feito', [...prog.feito]); LS.set('lido', [...prog.lido]); }
const feitosDo = cap => { let n = 0; for (let i = 1; i <= (cap.nex || 0); i++) if (prog.feito.has(cap.id + ':' + i)) n++; return n; };

// ===================================================================== Python (Pyodide num worker)
const Py = (() => {
  let w = null, pronto = null, seq = 0, fila = Promise.resolve();
  const tarefas = new Map();
  const ouvintes = new Set();
  let estado = 'parado', statusAtual = null;
  function mudar(e, msg) { estado = e; ouvintes.forEach(f => f(e, msg)); }
  function iniciar() {
    if (pronto) return pronto;
    const base = LS.get('pyurl', null);
    w = new Worker('py-worker.js' + (base ? '?base=' + encodeURIComponent(base) : ''));
    mudar('carregando', 'Baixando o Python…');
    pronto = new Promise((ok, falha) => {
      w.onmessage = e => {
        const m = e.data;
        if (m.t === 'carregando') { mudar('carregando', m.msg); if (statusAtual) statusAtual(m.msg); }
        else if (m.t === 'pronto') { mudar('pronto'); ok(); }
        else if (m.t === 'falha') { const err = new Error(m.msg); desligar(); mudar('falha', m.msg); falha(err); }
        else { const t = tarefas.get(m.id); if (t) t(m); }
      };
      w.onerror = e => { e.preventDefault && e.preventDefault(); const msg = 'Não consegui iniciar o Python. ' + (e.message || ''); desligar(); mudar('falha', msg); falha(new Error(msg)); };
    });
    pronto.catch(() => {});
    return pronto;
  }
  function desligar() {
    if (w) w.terminate();
    w = null; pronto = null; fila = Promise.resolve();
    const pend = [...tarefas.values()]; tarefas.clear();
    pend.forEach(t => t({ t: 'cancelado' }));
  }
  function rodar(pedido, ui) {
    const p = fila.then(() => rodarAgora(pedido, ui));
    fila = p.catch(() => {});
    return p;
  }
  async function rodarAgora(pedido, ui) {
    statusAtual = ui.status;
    const carregar = estado !== 'pronto';
    if (carregar) ui.status('Carregando o Python… (a primeira vez demora um pouco)');
    try { await iniciar(); }
    catch (e) { statusAtual = null; return { ok: false, falha: true, erro: e.message, saida: '' }; }
    statusAtual = null;
    if (carregar) ui.status('Rodando…');
    const id = ++seq;
    return new Promise(fim => {
      let saida = '', linhas = 0;
      tarefas.set(id, m => {
        if (m.t === 'out') {
          saida += m.s + '\n'; linhas++;
          ui.escrever(m.s + '\n', m.err);
          if (linhas > 4000 || saida.length > 300000) {
            tarefas.delete(id); desligar(); mudar('parado');
            fim({ ok: false, parado: true, saida, motivo: 'Saída grande demais (repetição infinita?). Parei e reiniciei o Python.' });
          }
        } else if (m.t === 'status') ui.status(m.msg);
        else if (m.t === 'fim') { tarefas.delete(id); fim({ ok: m.ok, saida, erro: m.erro, dica: m.dica, acao: m.acao }); }
        else if (m.t === 'cancelado') fim({ ok: false, parado: true, saida });
      });
      w.postMessage(Object.assign({ t: 'run', id }, pedido));
    });
  }
  function parar() { desligar(); mudar('parado'); }
  return { rodar, parar, iniciar, ouvir: f => ouvintes.add(f), get estado() { return estado; } };
})();

// ===================================================================== JavaScript, HTML e CSS
const DEMO_HTML = `<div class="painel">
  <aside class="lateral"><strong>Menu</strong><br>Câmeras<br>Alarmes</aside>
  <main class="conteudo">
    <div class="barra-topo"><h1>Minhas câmeras</h1><button id="tema" class="botao">Tema</button></div>
    <p class="alerta">Câmera Garagem sem sinal</p>
    <p>Agora: <span id="relogio">--:--</span></p>
    <div id="grade-cameras" class="grade-cameras">
      <div class="camera"><h3>Portão</h3><span class="status">Online</span></div>
      <div class="camera offline"><h3>Garagem</h3><span class="status">Offline</span></div>
      <div class="camera"><h3>Fundos</h3><span class="status">Online</span></div>
      <div class="camera"><h3>Caixa</h3><span class="status">Online</span></div>
    </div>
    <p><button id="botao-gravar" class="botao">Gravar agora</button></p>
    <form id="nova-camera">
      <label for="nome">Nome</label> <input id="nome" name="nome" value="Entrada">
      <label for="ip">IP</label> <input id="ip" name="ip" value="192.168.1.30">
      <button type="submit">Salvar</button>
    </form>
  </main>
</div>`;
const CSS_BASE = `:root{--cor-principal:#1a3c6e;--cor-alerta:#c0392b;--fundo:#f5f6f8}
body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;margin:12px;color:#1d2330;background:#fff;line-height:1.4}`;

// Código que vai junto com o do usuário: captura console.log e erros e manda para o app.
const PRELUDIO = `var __mudo = false;
function __fmt(v, d) {
  d = d || 0;
  if (typeof v === 'string') return d ? JSON.stringify(v) : v;
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : '') + ']';
  if (typeof v !== 'object') return String(v);
  if (v instanceof Error) return v.name + ': ' + v.message;
  if (d > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
  try {
    if (Array.isArray(v)) return '[ ' + v.map(function (x) { return __fmt(x, d + 1); }).join(', ') + ' ]';
    if (v instanceof Map) return 'Map(' + v.size + ') { ' + Array.from(v).map(function (p) { return __fmt(p[0], d + 1) + ' => ' + __fmt(p[1], d + 1); }).join(', ') + ' }';
    if (v instanceof Set) return 'Set(' + v.size + ') { ' + Array.from(v).map(function (x) { return __fmt(x, d + 1); }).join(', ') + ' }';
    if (v instanceof Date) return v.toString();
    if (typeof Element !== 'undefined' && v instanceof Element) return '<' + v.tagName.toLowerCase() + (v.id ? '#' + v.id : '') + (typeof v.className === 'string' && v.className.trim() ? '.' + v.className.trim().split(/\\s+/).join('.') : '') + '>';
    if (typeof NodeList !== 'undefined' && v instanceof NodeList) return 'NodeList(' + v.length + ') [ ' + Array.from(v).map(function (x) { return __fmt(x, d + 1); }).join(', ') + ' ]';
    if (typeof FormData !== 'undefined' && v instanceof FormData) return 'FormData { ' + Array.from(v.entries()).map(function (p) { return p[0] + ': ' + __fmt(p[1], d + 1); }).join(', ') + ' }';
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
function __rodar(anteriores, codigo) {
  __mudo = true;
  anteriores.forEach(function (a) { try { (0, eval)(a); } catch (e) {} });
  __mudo = false;
  try { (0, eval)(codigo); __post({ t: 'fim', ok: true }); }
  catch (e) {
    var l = __linha(e);
    __post({ t: 'fim', ok: false, erro: (e && e.name ? e.name + ': ' + e.message : 'Erro: ' + e) + (l ? '   (linha ' + l + ')' : '') });
  }
}
`;
const PRELUDIO_QUADRO = `var __post = function (m) { parent.postMessage(m, '*'); };
${PRELUDIO}
(function () {
  try { window.localStorage.getItem('x'); } catch (e) {
    var dados = {};
    var falso = { getItem: function (k) { return k in dados ? dados[k] : null; }, setItem: function (k, v) { dados[k] = String(v); },
      removeItem: function (k) { delete dados[k]; }, clear: function () { dados = {}; } };
    try { Object.defineProperty(window, 'localStorage', { value: falso, configurable: true }); } catch (e2) {}
  }
})();
window.alert = function (m) { __saida(false, ['[alerta] ' + m]); };
window.confirm = function (m) { __saida(false, ['[confirmação] ' + m + ' → OK']); return true; };
window.prompt = function (m, d) { __saida(false, ['[pergunta] ' + m]); return d || ''; };
window.addEventListener('error', function (e) { __post({ t: 'out', err: true, s: e.message + (e.lineno && e.lineno > __OFFSET ? '   (linha ' + (e.lineno - __OFFSET) + ')' : '') }); });
window.addEventListener('unhandledrejection', function (e) { __post({ t: 'out', err: true, s: 'Erro numa promise: ' + __fmt(e.reason) }); });
function __altura() { __post({ t: 'altura', h: Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0) }); }
window.addEventListener('load', function () { __altura(); setTimeout(__altura, 300); });
if (window.ResizeObserver) new ResizeObserver(__altura).observe(document.documentElement);
`;
const JSR = (() => {
  const quadros = new WeakMap();
  window.addEventListener('message', e => { const f = quadros.get(e.source); if (f) f(e.data); });
  // const/let/class no começo da linha viram var: assim um bloco enxerga o que o anterior criou
  const preparar = c => c.replace(/^(const|let)(\s)/gm, 'var$2').replace(/^class\s+([A-Za-z_$][\w$]*)/gm, 'var $1 = class $1');
  const json = x => JSON.stringify(x).replace(/</g, '\\u003c');
  const usaDom = c => /\b(document|window|alert|confirm|prompt|localStorage|sessionStorage|location)\b/.test(c);

  function noWorker(codigo, anteriores, ui) {
    return new Promise(fim => {
      const src = 'var __post = function (m) { postMessage(m); };\n' + PRELUDIO +
        'self.addEventListener("unhandledrejection", function (e) { __post({ t: "out", err: true, s: "Erro numa promise: " + __fmt(e.reason) }); });\n' +
        '__rodar(' + json(anteriores.map(preparar)) + ', ' + json(preparar(codigo)) + ');\n';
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
          tVida = setTimeout(encerrar, 4000); // dá tempo para setTimeout e promises terminarem
        }
      };
      w.onerror = e => { e.preventDefault(); encerrar(); responder({ ok: false, erro: e.message || 'Erro de JavaScript' }); };
      tLimite = setTimeout(() => { encerrar(); responder({ ok: false, parado: true, motivo: 'Passou de 8 segundos sem terminar (repetição infinita?). Parei a execução.' }); }, 8000);
    });
  }

  function documento(tipo, codigo, anteriores) {
    const cabeca = '<!DOCTYPE html><meta charset="utf-8"><script>var __OFFSET = @@OFF@@;\n' + PRELUDIO_QUADRO + '<\/script>\n';
    if (tipo === 'html') {
      const off = cabeca.split('\n').length - 1;
      return cabeca.replace('@@OFF@@', off) + codigo;
    }
    const estilo = '<style>' + CSS_BASE + '</style>' + (tipo === 'css' ? '<style>' + codigo.replace(/<\/style/gi, '<\\/style') + '</style>' : '');
    const script = tipo === 'js' ? '<script>__rodar(' + json(anteriores.map(preparar)) + ', ' + json(preparar(codigo)) + ');<\/script>' : '';
    return cabeca.replace('@@OFF@@', 0) + estilo + DEMO_HTML + script;
  }

  function noQuadro(tipo, codigo, anteriores, ui, lugar) {
    return new Promise(fim => {
      const ifr = h('iframe', { class: 'previa', sandbox: 'allow-scripts allow-forms', title: 'Prévia da página' });
      let saida = '', resolvido = false;
      const responder = r => { if (!resolvido) { resolvido = true; fim(Object.assign({ saida }, r)); } };
      lugar.replaceChildren(ifr);
      quadros.set(ifr.contentWindow, m => {
        if (m.t === 'out') { saida += m.s + '\n'; ui.escrever(m.s + '\n', m.err); }
        else if (m.t === 'altura') ifr.style.height = Math.min(640, Math.max(90, m.h + 4)) + 'px';
        else if (m.t === 'fim') setTimeout(() => responder({ ok: m.ok, erro: m.erro }), 300);
      });
      ifr.addEventListener('load', () => setTimeout(() => responder({ ok: true }), 500));
      ui.parar = () => { ifr.remove(); responder({ ok: false, parado: true }); };
      ifr.srcdoc = documento(tipo, codigo, anteriores);
    });
  }
  return { noWorker, noQuadro, usaDom };
})();

// ===================================================================== saída de um bloco
class Saida {
  constructor() {
    this.st = h('span', { class: 'st' });
    this.btParar = h('button', { class: 'bt bt-parar', hidden: true }, '■ Parar');
    this.btFechar = h('button', { class: 'bt', 'aria-label': 'Fechar a saída', onclick: () => { this.el.hidden = true; } }, '✕');
    this.txt = h('pre', { class: 'saida-txt' });
    this.quadro = h('div');
    this.extra = h('div');
    this.el = h('div', { class: 'saida', hidden: true }, h('div', { class: 'saida-cab' }, this.st, this.btParar, this.btFechar), this.quadro, this.txt, this.extra);
    this.fila = []; this.agendado = false; this.n = 0;
  }
  abrir(manterQuadro) {
    this.el.hidden = false; this.txt.replaceChildren(); this.extra.replaceChildren(); this.n = 0; this.fila = [];
    if (!manterQuadro) this.quadro.replaceChildren();
  }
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
  dica(texto, botoes) {
    if (!texto && !(botoes && botoes.length)) return;
    this.extra.append(h('div', { class: 'saida-dica' }, h('strong', {}, '💡 Dica: '), texto || '', botoes && botoes.length ? h('div', {}, botoes) : null));
  }
  comparar(sua, ref) {
    this.extra.append(h('div', { class: 'comparar' },
      h('div', {}, h('b', {}, 'Sua saída'), h('pre', {}, sua.trimEnd() || '(nada)')),
      h('div', {}, h('b', {}, 'Saída da resposta'), h('pre', {}, ref.trimEnd()))));
  }
}

// ===================================================================== editor e execução
const TECLAS = {
  py: ['⇥', ':', '(', ')', '"', "'", '=', '[', ']', '{', '}', '#', '<', '>', '+', '-', '*', '/', '%', '_', ',', '.', '↶'],
  js: ['⇥', ';', '(', ')', '{', '}', '"', "'", '`', '=', '>', '[', ']', '.', ',', '+', '-', '*', '/', '!', '&', '|', '$', '↶'],
  sql: ['⇥', ';', '(', ')', "'", '*', ',', '=', '<', '>', '%', '_', '.', '-', '↶'],
  html: ['⇥', '<', '>', '/', '=', '"', '{', '}', ':', ';', '#', '.', '-', '(', ')', "'", '↶'],
};
TECLAS.css = TECLAS.html;
const NOMES = { py: 'Python', js: 'JavaScript', sql: 'SQL', html: 'HTML', css: 'CSS' };

function inserir(ta, txt) {
  ta.focus();
  let ok = false;
  try { ok = document.execCommand('insertText', false, txt); } catch (e) { ok = false; }
  if (!ok) {
    ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
function criarAreaEdicao(tipo, valor, aoMudar) {
  const recuo = tipo === 'py' ? '    ' : '  ';
  const ta = h('textarea', { class: 'ed-txt', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', autocomplete: 'off', wrap: 'off', 'aria-label': 'Código ' + NOMES[tipo] });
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
  const ajustar = () => { ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight + 4, 120) + 'px'; };
  ta.addEventListener('input', () => { ajustar(); aoMudar(ta.value); });
  ta.addEventListener('focus', () => { teclas.hidden = false; });
  ta.addEventListener('blur', () => { setTimeout(() => { if (document.activeElement !== ta) teclas.hidden = true; }, 150); });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      if (e.shiftKey) {
        const ini = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
        const linha = ta.value.slice(ini);
        const n = linha.startsWith(recuo) ? recuo.length : (linha.match(/^ */)[0].length);
        if (n) { ta.setSelectionRange(ini, ini + n); inserir(ta, ''); }
      } else inserir(ta, recuo);
    } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      const ini = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
      const antes = ta.value.slice(ini, ta.selectionStart);
      let ind = antes.match(/^[ \t]*/)[0];
      if ((tipo === 'py' && /:\s*(#.*)?$/.test(antes)) || (tipo !== 'py' && /[{[(]\s*$/.test(antes))) ind += recuo;
      e.preventDefault();
      inserir(ta, '\n' + ind);
    } else if (e.key === 'Escape') ta.blur();
  });
  requestAnimationFrame(ajustar);
  return { ta, teclas, ajustar };
}

// Um "executor" cuida de um código: mostra, edita, roda e (nos exercícios) verifica.
class Executor {
  constructor(o) {
    // o: { fig, acoes, pre, tipo, original, chave, cap, bloco, isolado, resposta, lugarTa, entradasChave }
    Object.assign(this, o);
    this.saida = new Saida();
    this.area = null; this.caixaEnt = null;
    this.btRodar = h('button', { class: 'bt bt-pri', onclick: () => this.rodar() }, '▶ Executar');
    if (this.pre) {
      this.btEditar = h('button', { class: 'bt', onclick: () => this.editar(this.codigo(), true) }, '✎ Editar');
      this.btRestaurar = h('button', { class: 'bt', hidden: true, onclick: () => this.restaurar() }, '↺ Restaurar');
      this.acoes.append(this.btEditar, this.btRestaurar);
    }
    if (this.resposta) this.btVerificar = h('button', { class: 'bt', onclick: () => this.verificar() }, '✓ Verificar');
    this.acoes.append(this.btRodar);
    if (this.btVerificar) this.acoes.append(this.btVerificar);
    this.fig.append(this.saida.el);
    const salvo = this.chave ? LS.get(this.chave, null) : null;
    if (!this.pre) this.editar(salvo != null ? salvo : this.original, false);
    else if (salvo != null && salvo !== this.original) this.editar(salvo, false);
    this.checarEntradas();
  }
  codigo() { return this.area ? this.area.ta.value : this.original; }
  editar(txt, focar) {
    if (!this.area) {
      this.area = criarAreaEdicao(this.tipo, txt, v => {
        if (this.chave) { if (this.pre && v === this.original) LS.del(this.chave); else LS.set(this.chave, v); }
        if (this.btRestaurar) this.btRestaurar.hidden = v === this.original;
        this.checarEntradas();
      });
      const antes = this.pre || this.lugarTa;
      if (this.pre) { this.pre.hidden = true; this.pre.after(this.area.teclas, this.area.ta); }
      else antes.append(this.area.teclas, this.area.ta);
    }
    if (this.btEditar) this.btEditar.hidden = true;
    if (this.btRestaurar) this.btRestaurar.hidden = this.area.ta.value === this.original;
    if (focar) this.area.ta.focus();
  }
  restaurar() {
    if (!this.area) return;
    this.area.ta.remove(); this.area.teclas.remove(); this.area = null;
    this.pre.hidden = false; LS.del(this.chave);
    this.btEditar.hidden = false; this.btRestaurar.hidden = true;
    this.checarEntradas();
  }
  checarEntradas(forcar) {
    const precisa = this.tipo === 'py' && (forcar || /\binput\s*\(/.test(this.codigo()) || (this.resposta && /\binput\s*\(/.test(this.resposta)));
    if (precisa && !this.caixaEnt) {
      const ta = h('textarea', { rows: '3', spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', placeholder: 'Um valor por linha, na ordem em que o programa pede.\nEx.: 12' });
      if (this.entradasChave) {
        ta.value = LS.get(this.entradasChave, '');
        ta.addEventListener('input', () => LS.set(this.entradasChave, ta.value));
      }
      this.caixaEnt = h('label', { class: 'entradas' }, h('b', {}, 'Entradas ', h('small', {}, '(respostas para o input)')), ta);
      this.caixaEnt.ta = ta;
      this.saida.el.before(this.caixaEnt);
    }
    if (this.caixaEnt) this.caixaEnt.hidden = !precisa;
  }
  lerEntradas() {
    if (!this.caixaEnt || this.caixaEnt.hidden) return [];
    const v = this.caixaEnt.ta.value.replace(/\r/g, '');
    if (!v.trim()) return [];
    return v.replace(/\n$/, '').split('\n');
  }
  ocupado(sim) {
    this.btRodar.disabled = sim;
    if (this.btVerificar) this.btVerificar.disabled = sim;
    this.saida.btParar.hidden = !sim;
  }
  async rodar(extra) {
    const s = this.saida, codigo = this.codigo();
    s.abrir(); s.status('Rodando…', 'rodando'); this.ocupado(true);
    const t0 = performance.now();
    const ui = { escrever: (x, e) => s.escrever(x, e), status: m => s.status(m, 'rodando') };
    let r;
    try {
      if (this.tipo === 'py' || this.tipo === 'sql') {
        s.btParar.onclick = () => Py.parar();
        r = await Py.rodar(Object.assign({ modo: this.tipo, codigo, entradas: this.lerEntradas(), isolado: !!this.isolado, mostrar: true }, extra || {}), ui);
      } else {
        s.btParar.onclick = () => ui.parar && ui.parar();
        const ant = this.tipo === 'js' && !this.isolado ? anterioresJS(this) : [];
        if (this.tipo === 'js' && !JSR.usaDom(codigo) && !ant.some(JSR.usaDom)) r = await JSR.noWorker(codigo, ant, ui);
        else r = await JSR.noQuadro(this.tipo, codigo, ant, ui, s.quadro);
        if (this.tipo === 'js' && !this.isolado) lembrarJS(this, codigo);
      }
    } finally { this.ocupado(false); }
    this.mostrarResultado(r, t0);
    return r;
  }
  mostrarResultado(r, t0) {
    const s = this.saida;
    if (r.parado) { s.status(r.motivo || (this.tipo === 'py' || this.tipo === 'sql' ? 'Parado. O Python foi reiniciado: rode de novo os blocos de que este depende.' : 'Parado.'), 'erro'); return; }
    if (r.falha) { s.status('O Python não carregou', 'erro'); s.escrever(r.erro + '\n', true); return; }
    if (r.erro) {
      s.escrever(r.erro + '\n', true);
      const botoes = [];
      if (r.acao === 'exemplo' && !this.isolado) botoes.push(h('button', { class: 'bt bt-pri', onclick: () => this.rodar({ acao: 'exemplo' }) }, 'Criar banco de exemplo e rodar de novo'));
      if (r.acao === 'zerar' && !this.isolado) botoes.push(h('button', { class: 'bt', onclick: () => this.rodar({ acao: 'zerar' }) }, 'Zerar o banco e rodar de novo'));
      if (/NameError|ReferenceError/.test(r.erro) && !this.isolado && !r.dica) r.dica = 'Se esse nome foi criado num bloco anterior, execute aquele bloco primeiro.';
      s.dica(r.dica, botoes);
      s.status('Deu erro (leia a mensagem em vermelho)', 'erro');
      return;
    }
    if (!s.n && (this.tipo === 'py' || this.tipo === 'sql' || (this.tipo === 'js' && !s.quadro.childElementCount)))
      s.vazio('(o código rodou, mas não mostrou nada na tela)');
    s.status('✓ Concluído em ' + segundos(t0), 'ok');
  }
  async rodarQuieto(codigo, entradas) {
    if (this.tipo === 'js') {
      const ui = { escrever: () => {}, status: () => {} };
      this.saida.btParar.onclick = () => ui.parar && ui.parar();
      return JSR.noWorker(codigo, [], ui);
    }
    this.saida.btParar.onclick = () => Py.parar();
    return Py.rodar({ modo: this.tipo, codigo, entradas, isolado: true, mostrar: false },
      { escrever: () => {}, status: m => this.saida.status(m, 'rodando') });
  }
  async verificar() {
    const s = this.saida, ent = this.lerEntradas(), codigo = this.codigo();
    s.abrir();
    if (!codigo.trim() || codigo.trim() === this.original.trim()) {
      s.status('Escreva a sua solução primeiro', 'erro');
      s.vazio('Escreva o seu código no editor acima e toque em Verificar de novo.');
      return;
    }
    if (this.tipo === 'py' && /\binput\s*\(/.test(this.resposta + codigo) && !ent.length) {
      this.checarEntradas(true);
      s.status('Faltam valores de teste', 'erro');
      s.vazio('Este exercício usa input(). Escreva valores de teste na caixa Entradas (um por linha) e toque em Verificar de novo.');
      this.caixaEnt.ta.focus();
      return;
    }
    this.ocupado(true);
    try {
      s.status('Rodando a resposta da apostila…', 'rodando');
      const ref = await this.rodarQuieto(this.resposta, ent);
      if (ref.parado) { s.status(ref.motivo || 'Parado.', 'erro'); return; }
      if (ref.falha) { s.status('O Python não carregou', 'erro'); s.escrever(ref.erro + '\n', true); return; }
      if (!ref.ok) {
        s.status('Não deu para comparar', 'erro');
        s.vazio('A resposta da apostila não rodou com essas entradas. Talvez ela espere outros valores, ou mais linhas em Entradas.');
        return;
      }
      if (!ref.saida.trim()) {
        s.status('Sem saída para comparar');
        s.vazio('A resposta não mostra nada na tela, então não dá para comparar automaticamente. Compare lendo a resposta.');
        return;
      }
      s.status('Rodando o seu código…', 'rodando');
      const sua = await this.rodarQuieto(codigo, ent);
      if (sua.parado) { s.status(sua.motivo || 'Parado.', 'erro'); return; }
      if (!sua.ok) {
        s.status('Seu código deu erro', 'erro');
        if (sua.saida) s.escrever(sua.saida);
        s.escrever((sua.erro || '') + '\n', true);
        s.dica(sua.dica);
        return;
      }
      const c = compararSaidas(sua.saida, ref.saida);
      if (c === 'igual' || c === 'numeros') {
        s.status(c === 'igual' ? '✓ Perfeito! A saída é igual à da resposta.' : '✓ Os números batem com a resposta.', 'ok');
        s.escrever(sua.saida);
        if (c === 'numeros') s.dica('O texto está um pouco diferente do da resposta, e tudo bem: o que importa é o resultado.');
        if (this.aoAcertar) this.aoAcertar();
      } else {
        s.status('As saídas são diferentes', 'erro');
        s.comparar(sua.saida, ref.saida);
        s.dica('Pode ser só o jeito de escrever o texto. Compare as duas e veja se o resultado está certo.' +
          (ent.length ? ' Os dois códigos receberam as mesmas Entradas.' : ''));
      }
    } finally { this.ocupado(false); }
  }
}
function compararSaidas(a, b) {
  const norm = s => s.split('\n').map(l => l.trimEnd()).filter(Boolean).join('\n');
  if (norm(a) === norm(b)) return 'igual';
  const nums = s => (s.match(/-?\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(',', '.')));
  const x = nums(a), y = nums(b);
  if (y.length && x.length === y.length && x.every((v, i) => Math.abs(v - y[i]) <= Math.max(0.011, Math.abs(y[i]) * 0.005))) return 'numeros';
  return 'diferente';
}
// blocos de JavaScript de um capítulo enxergam o que os anteriores criaram (como um caderno)
const historicoJS = {};
function anterioresJS(ex) { const m = historicoJS[ex.cap.id]; return m ? [...m].filter(([k]) => k !== ex.bloco).map(([, v]) => v) : []; }
function lembrarJS(ex, codigo) { const m = historicoJS[ex.cap.id] || (historicoJS[ex.cap.id] = new Map()); m.delete(ex.bloco); m.set(ex.bloco, codigo); }

// ===================================================================== blocos de código da apostila
function tipoExec(b) {
  if (['python', 'pytrecho', 'erro'].includes(b.l)) return b.pc ? null : 'py';
  if (b.l === 'javascript') return 'js';
  if (b.l === 'sql') return 'sql';
  if (b.l === 'css') return 'css';
  if (b.l === 'html') return /^\s*(<link\b[^>]*>|<script\b[^>]*\bsrc=[^>]*>\s*<\/script>)\s*$/i.test(b.c) ? null : 'html';
  return null;
}
function criarBloco(i, cap) {
  const b = D.blocos[i], tipo = tipoExec(b);
  const fig = h('figure', { class: 'cod cod-' + b.l });
  const acoes = h('div', { class: 'cod-acoes' });
  const temCab = b.r || tipo || !['saida', 'texto'].includes(b.l);
  if (temCab) fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, b.r || 'TEXTO'), acoes));
  const pre = h('pre', {}, h('code', { html: b.h }));
  fig.append(pre);
  if (b.pc) fig.append(h('div', { class: 'cod-pc', html: `💻 <strong>Rode no computador:</strong> este exemplo usa ${esc(b.pc)}, que não funciona dentro do app. Toque em Copiar e rode no VS Code.` }));
  if (!['saida', 'texto'].includes(b.l)) acoes.append(h('button', { class: 'bt', onclick: () => copiar(fig.querySelector('textarea.ed-txt')?.value ?? b.c) }, 'Copiar'));
  if (tipo) new Executor({ fig, acoes, pre, tipo, original: b.c, chave: 'ed.' + i, cap, bloco: i, isolado: false, entradasChave: 'ent.' + i });
  return fig;
}
function montarBlocos(raiz, cap) {
  $$('.cb[data-b]', raiz).forEach(el => el.replaceWith(criarBloco(+el.dataset.b, cap)));
}

// ===================================================================== exercícios
const MODO_LINGUA = { python: 'py', javascript: 'js', sql: 'sql', html: 'html', css: 'css' };
const MODELOS = {
  py: '# Escreva a sua solução aqui\n',
  js: '// Escreva a sua solução aqui\n',
  sql: '-- Escreva a sua consulta aqui.\n-- Ela roda no banco de exemplo: clientes, cameras e alarmes.\n',
  html: '<!-- Escreva o seu HTML aqui -->\n',
  css: '/* Escreva o seu CSS aqui. Ele é aplicado numa página de exemplo com\n   .camera, .grade-cameras, .barra-topo, .alerta, h1, button... */\n',
};
function codigoResposta(htmlResp, modo) {
  for (const m of htmlResp.matchAll(/data-b="(\d+)"/g)) {
    const b = D.blocos[+m[1]];
    if (tipoExec(b) === modo && !(modo === 'js' && JSR.usaDom(b.c))) return b.c;
  }
  return null;
}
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
  const resp = cap.n && D.respostas[String(cap.n)] ? D.respostas[String(cap.n)][n] : null;
  const modo = MODO_LINGUA[cap.lingua] || null;
  const acoes = h('div', { class: 'ex-acoes' });
  const painel = h('div', { class: 'ex-painel', hidden: true });
  const caixaResp = h('div', { class: 'ex-resp', hidden: true });
  const btFeito = h('button', { class: 'bt bt-ok', 'aria-pressed': 'false' }, '✓ Feito');
  const marcar = sim => {
    if (sim) prog.feito.add(chave); else prog.feito.delete(chave);
    salvarProg();
    btFeito.setAttribute('aria-pressed', String(sim));
    ex.classList.toggle('feito', sim);
    atualizar(); atualizarSumario();
  };
  btFeito.addEventListener('click', () => marcar(!prog.feito.has(chave)));
  if (modo) {
    const bt = h('button', { class: 'bt', 'aria-expanded': 'false' }, '✎ Praticar');
    let ed = null;
    bt.addEventListener('click', () => {
      if (!ed) {
        const fig = h('figure', { class: 'cod' });
        const acoesEd = h('div', { class: 'cod-acoes' });
        const lugarTa = h('div');
        fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, 'SUA SOLUÇÃO · ' + NOMES[modo].toUpperCase()), acoesEd), lugarTa);
        painel.append(fig);
        ed = new Executor({ fig, acoes: acoesEd, lugarTa, tipo: modo, original: MODELOS[modo], chave: 'pr.' + chave, entradasChave: 'pre.' + chave,
          cap, bloco: 'pr' + n, isolado: true, resposta: resp ? codigoResposta(resp, modo) : null, aoAcertar: () => marcar(true) });
      }
      painel.hidden = !painel.hidden;
      bt.setAttribute('aria-expanded', String(!painel.hidden));
    });
    acoes.append(bt);
  }
  if (resp) {
    const bt = h('button', { class: 'bt', 'aria-expanded': 'false' }, 'Ver resposta');
    bt.addEventListener('click', () => {
      if (!caixaResp.childElementCount) {
        caixaResp.innerHTML = '<div class="caixa-rot">Resposta</div>' + resp;
        montarBlocos(caixaResp, cap);
      }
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
  if (id === 'lab') mostrarLab();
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
function irPara(pos) {
  requestAnimationFrame(() => { window.scrollTo(0, pos || 0); atualizarBarraLeitura(); });
}
function mostrarCap(cap) {
  const main = prepararPagina(cap.id, cap.n ? `${cap.n}. ${cap.titulo}` : cap.id === 'inicio' ? 'Apostila de Programação' : cap.titulo,
    (cap.n ? `Cap. ${cap.n} — ` : '') + cap.titulo + ' · Apostila');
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
    bt.addEventListener('click', () => {
      if (prog.lido.has(cap.id)) prog.lido.delete(cap.id); else prog.lido.add(cap.id);
      salvarProg(); pintar(); atualizarSumario();
    });
    pintar();
    fim.append(bt);
    if ('IntersectionObserver' in window) {
      observador = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting) && window.scrollY > 300 && !prog.lido.has(cap.id)) {
          prog.lido.add(cap.id); salvarProg(); pintar(); atualizarSumario();
        }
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
function montarInicio() {
  const caps = D.capitulos.filter(c => c.n);
  const totalEx = caps.reduce((s, c) => s + (c.nex || 0), 0);
  const lidos = caps.filter(c => prog.lido.has(c.id)).length;
  const feitos = caps.reduce((s, c) => s + feitosDo(c), 0);
  const ult = CAPS[LS.get('ultimoCap', '')];
  const pct = (a, b) => Math.round(100 * a / Math.max(1, b));
  const continuar = h('a', { class: 'bt bt-pri bt-grande', href: '#' + (ult ? ult.id : 'cap-1') },
    ult ? `Continuar: ${ult.n ? 'Cap. ' + ult.n + ' — ' : ''}${ult.titulo}` : 'Começar pelo capítulo 1');
  continuar.addEventListener('click', () => { restaurarPos = !!ult; });
  const sec = h('section', { class: 'inicio-topo' },
    h('p', { class: 'sobre' }, 'Do zero até mexer num sistema de câmeras com IA'),
    h('h1', {}, 'Apostila de Programação'),
    h('div', { class: 'painel-prog' },
      h('div', { class: 'linha' }, h('span', {}, 'Capítulos lidos'), h('strong', {}, `${lidos} de ${caps.length}`)),
      h('div', { class: 'medidor', role: 'progressbar', 'aria-valuenow': String(pct(lidos, caps.length)), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Capítulos lidos' },
        h('i', { style: `width:${pct(lidos, caps.length)}%` })),
      h('div', { class: 'linha' }, h('span', {}, 'Exercícios feitos'), h('strong', {}, `${feitos} de ${totalEx}`)),
      h('div', { class: 'medidor', role: 'progressbar', 'aria-valuenow': String(pct(feitos, totalEx)), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Exercícios feitos' },
        h('i', { style: `width:${pct(feitos, totalEx)}%` })),
      continuar),
    h('div', { class: 'atalhos' },
      h('button', { class: 'bt', onclick: () => abrir('#sumario') }, 'Sumário'),
      h('a', { class: 'bt', href: '#lab' }, 'Laboratório'),
      h('a', { class: 'bt', href: '#glossario' }, 'Glossário')));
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

const LAB_MODOS = { py: 'Python', js: 'JavaScript', html: 'HTML e CSS', sql: 'SQL' };
const LAB_MODELOS = {
  py: 'nome = input("Qual é o seu nome? ")\nprint(f"Olá, {nome}!")\n\nfor i in range(1, 6):\n    print(f"7 × {i} = {7 * i}")\n',
  js: 'const cameras = ["Portão", "Garagem", "Fundos"];\n\nfor (const nome of cameras) {\n  console.log("Câmera:", nome);\n}\n\nconsole.log(cameras.length, "câmeras");\n',
  html: '<h1>Olá!</h1>\n<p>Edite este código e toque em Executar.</p>\n<button id="botao">Clique aqui</button>\n\n<style>\n  body { font-family: sans-serif; }\n  h1 { color: #2643a8; }\n</style>\n\n<script>\n  document.querySelector("#botao").addEventListener("click", () => {\n    console.log("Você clicou!");\n  });\n</script>\n',
  sql: '-- Cada execução começa com o banco de exemplo:\n-- tabelas clientes, cameras e alarmes.\nSELECT * FROM clientes;\n\nSELECT nome, ip, online FROM cameras;\n',
};
function mostrarLab() {
  const main = prepararPagina('lab', 'Laboratório', 'Laboratório · Apostila');
  let modo = LS.get('labModo', 'py');
  if (!LAB_MODOS[modo]) modo = 'py';
  const area = h('div');
  const abas = h('div', { class: 'lab-abas', role: 'tablist' });
  const desenhar = () => {
    abas.replaceChildren(...Object.entries(LAB_MODOS).map(([k, nome]) =>
      h('button', { class: 'chip', role: 'tab', 'aria-pressed': String(k === modo), 'aria-selected': String(k === modo),
        onclick: () => { modo = k; LS.set('labModo', k); desenhar(); } }, nome)));
    const fig = h('figure', { class: 'cod' });
    const acoes = h('div', { class: 'cod-acoes' });
    const lugarTa = h('div');
    fig.append(h('div', { class: 'cod-cab' }, h('span', { class: 'cod-rot' }, LAB_MODOS[modo].toUpperCase()), acoes), lugarTa);
    const ex = new Executor({ fig, acoes, lugarTa, tipo: modo, original: LAB_MODELOS[modo], chave: 'lab.' + modo, entradasChave: 'labent.' + modo,
      cap: { id: 'lab' }, bloco: 'lab', isolado: true });
    acoes.prepend(h('button', { class: 'bt', onclick: () => { if (confirm('Voltar ao exemplo inicial? O seu código será apagado.')) { LS.del('lab.' + modo); desenhar(); } } }, '↺ Exemplo'));
    if (modo === 'py' && ex.caixaEnt && LS.get('labent.py', null) === null) ex.caixaEnt.ta.value = 'Maria';
    area.replaceChildren(fig);
  };
  main.append(
    h('header', { class: 'cap-cab' }, h('div', { class: 'cap-parte' }, 'Teste livre'), h('h1', {}, 'Laboratório')),
    h('p', {}, 'Escreva qualquer código e toque em ', h('strong', {}, 'Executar'), '. Cada linguagem guarda o seu rascunho no aparelho. Cada execução começa do zero, como rodar um arquivo novo.'),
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
  const n = c.n ? String(c.n) : c.id === 'glossario' ? 'G' : c.id === 'lab' ? '▶' : 'i';
  return h('a', { class: 'sum-item' + (prog.lido.has(c.id) ? ' lido' : ''), href: '#' + c.id, 'data-id': c.id, onclick: () => setTimeout(fecharTudo, 0) },
    h('span', { class: 'sum-n', 'aria-hidden': 'true' }, prog.lido.has(c.id) ? '✓' : n),
    h('span', { class: 'sum-t' }, c.titulo),
    c.nex ? h('span', { class: 'sum-ex', title: 'exercícios feitos' }, `${feitosDo(c)}/${c.nex}`) : null);
}
function atualizarSumario() {
  if (!D) return;
  const lista = $('#sum-lista');
  lista.replaceChildren();
  lista.append(itemSumario({ id: 'inicio', titulo: 'Início' }), itemSumario({ id: 'lab', titulo: 'Laboratório (teste livre)' }));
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
    $$('.cb', tpl.content).forEach(e => e.remove());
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
    while (pos >= 0 && k < 3) {
      itens.push({ it, pos, k });
      k++; pos = it.dob.indexOf(t, pos + t.length);
    }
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
    acceptNode: n => n.parentElement.closest('figure, script, style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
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

// ===================================================================== rolagem e posição de leitura
function atualizarBarraLeitura() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.prog-leitura i').style.width = (max > 0 ? Math.min(100, 100 * scrollY / max) : 0) + '%';
}
let tPos = 0;
addEventListener('scroll', () => {
  atualizarBarraLeitura();
  clearTimeout(tPos);
  tPos = setTimeout(() => {
    if (!paginaAtual) return;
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
    if (!confirm('Apagar os capítulos lidos, os exercícios feitos e os códigos que você escreveu?')) return;
    Object.keys(localStorage).filter(k => k.startsWith('ap.') && k !== 'ap.cfg').forEach(k => localStorage.removeItem(k));
    prog.feito.clear(); prog.lido.clear();
    atualizarSumario(); rota(); aviso('Progresso apagado');
  });
  $('#py-baixar').addEventListener('click', async () => {
    const bt = $('#py-baixar'); bt.disabled = true;
    const r = await Py.rodar({ modo: 'py', codigo: 'import sqlite3, numpy', entradas: [], isolado: true, mostrar: false },
      { escrever: () => {}, status: m => { $('#py-estado').textContent = m; } });
    bt.disabled = false;
    if (r.ok) { $('#py-estado').textContent = 'Python pronto. Ele fica guardado no aparelho e funciona sem internet.'; aviso('Python pronto!'); }
    else descreverPy(Py.estado, r.erro);
  });
  $('#py-reiniciar').addEventListener('click', () => { Py.parar(); for (const k in historicoJS) delete historicoJS[k]; aviso('Python e banco reiniciados'); });
  Py.ouvir(descreverPy);
}
function descreverPy(estado, msg) {
  const el = $('#py-estado');
  el.textContent = {
    parado: 'O Python não está carregado. Ele carrega sozinho quando você toca em Executar.',
    carregando: msg || 'Carregando o Python…',
    pronto: 'Python pronto para usar.',
    falha: msg || 'O Python não carregou. Confira a internet.',
  }[estado] || '';
}

async function iniciar() {
  ligarControles();
  aplicarCfg();
  descreverPy('parado');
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
    if (u && u !== 'inicio' && (CAPS[u] || u === 'lab')) { restaurarPos = true; history.replaceState(null, '', '#' + u); }
  } else restaurarPos = true;
  window.addEventListener('hashchange', rota);
  rota();
}
iniciar();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
