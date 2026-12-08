/* Interpretador de Portugol (dialeto VisuAlg) — roda 100% no navegador.
   Portugol.run(codigo, entradas[]) -> {out, outText, trace, error} */
(function (G) {
  'use strict';
  const KW = new Set(('algoritmo var inicio fimalgoritmo inteiro real caractere caracter literal logico vetor de ' +
    'escreva escreval leia se entao senao fimse enquanto faca fimenquanto para ate passo fimpara repita fimrepita ' +
    'escolha caso outrocaso fimescolha e ou nao xou mod div verdadeiro falso funcao fimfuncao procedimento ' +
    'fimprocedimento retorne interrompa limpatela').split(' '));
  const BASE = { inteiro: 'inteiro', real: 'real', caractere: 'caractere', caracter: 'caractere', literal: 'caractere', logico: 'logico' };
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  class PErr extends Error { constructor(m, line) { super(m); this.line = line; } }
  class Brk { }
  class Ret { constructor(v) { this.v = v; } }

  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function suggest(w, pool) {
    let best = null, bd = 3;
    for (const p of pool) { const d = lev(w, p); if (d < bd) { bd = d; best = p; } }
    return best && best !== w ? ` Você quis dizer "${best}"?` : '';
  }

  /* ---------- LÉXICO ---------- */
  function lex(src) {
    const t = []; let i = 0, line = 1; const n = src.length;
    const QO = '"“”„', QS = "'‘’";
    while (i < n) {
      const c = src[i];
      if (c === '\n') { line++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '{') { const L = line; while (i < n && src[i] !== '}') { if (src[i] === '\n') line++; i++; } if (i >= n) throw new PErr('Comentário com "{" nunca foi fechado com "}"', L); i++; continue; }
      if (QO.includes(c) || QS.includes(c)) {
        const set = QO.includes(c) ? QO : QS; let j = i + 1, s = '';
        while (j < n && !set.includes(src[j])) { if (src[j] === '\n') throw new PErr('Texto sem aspas de fechamento — feche com "', line); s += src[j]; j++; }
        if (j >= n) throw new PErr('Texto sem aspas de fechamento — feche com "', line);
        t.push({ k: 'str', v: s, line }); i = j + 1; continue;
      }
      if (/[0-9]/.test(c)) {
        let j = i; while (j < n && /[0-9]/.test(src[j])) j++;
        if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) { j++; while (j < n && /[0-9]/.test(src[j])) j++; }
        const raw = src.slice(i, j); t.push({ k: 'num', v: parseFloat(raw), real: raw.includes('.'), line }); i = j; continue;
      }
      if (/[A-Za-zÀ-ÿ_]/.test(c)) {
        let j = i; while (j < n && /[A-Za-zÀ-ÿ0-9_]/.test(src[j])) j++;
        const raw = src.slice(i, j), w = norm(raw);
        t.push({ k: KW.has(w) ? 'kw' : 'id', v: w, raw, line }); i = j; continue;
      }
      if (c === '←') { t.push({ k: 'op', v: '<-', line }); i++; continue; }
      if (c === '≠') { t.push({ k: 'op', v: '<>', line }); i++; continue; }
      if (c === '≤') { t.push({ k: 'op', v: '<=', line }); i++; continue; }
      if (c === '≥') { t.push({ k: 'op', v: '>=', line }); i++; continue; }
      const two = src.substr(i, 2);
      const TWO = { '<-': '<-', ':=': '<-', '<=': '<=', '>=': '>=', '<>': '<>', '..': '..', '==': '=', '!=': '<>' };
      if (TWO[two]) { t.push({ k: 'op', v: TWO[two], line }); i += 2; continue; }
      if ('+-*/\\^%()[],:;=<>'.includes(c)) { t.push({ k: 'op', v: c, line }); i++; continue; }
      throw new PErr(`Símbolo inesperado "${c}"`, line);
    }
    t.push({ k: 'eof', v: '', line });
    return t;
  }

  /* ---------- SINTAXE ---------- */
  function parse(toks) {
    let p = 0;
    const peek = () => toks[p], next = () => toks[p++];
    const is = v => { const t = toks[p]; return (t.k === 'kw' || t.k === 'op') && t.v === v; };
    const show = t => t.k === 'eof' ? 'fim do código' : t.k === 'str' ? '"' + t.v + '"' : (t.raw || t.v);
    const eat = (v, msg) => { if (is(v)) return next(); const t = peek(); throw new PErr(msg || `Esperava "${v}" mas encontrei "${show(t)}"`, t.line); };
    const ident = what => { const t = peek(); if (t.k === 'id') return next(); throw new PErr(`Esperava um nome de ${what} mas encontrei "${show(t)}"` + (t.k === 'kw' ? ' (essa é uma palavra reservada)' : ''), t.line); };
    const prog = { globals: [], subs: {}, body: [] };

    function baseType() {
      const t = peek();
      if (t.k === 'kw' && BASE[t.v]) { next(); return BASE[t.v]; }
      throw new PErr(`Tipo desconhecido "${show(t)}". Use inteiro, real, caractere ou logico.`, t.line);
    }
    function signed() { let s = 1; if (is('-')) { next(); s = -1; } const t = peek(); if (t.k !== 'num') throw new PErr('Esperava um número no tamanho do vetor', t.line); next(); return s * t.v; }
    function typeSpec() {
      if (is('vetor')) {
        next(); eat('['); const dims = [];
        do { const lo = signed(); eat('..', 'No vetor use o formato [1..10]'); const hi = signed(); if (hi < lo) throw new PErr('Vetor com limites invertidos', peek().line); dims.push([lo, hi]); } while (is(',') && next());
        eat(']'); eat('de', 'Depois de vetor[...] escreva "de" e o tipo. Ex: vetor[1..5] de inteiro');
        return { vet: true, dims, base: baseType() };
      }
      return baseType();
    }
    function decls(list) {
      while (peek().k === 'id') {
        const L = peek().line, names = [next().v];
        while (is(',')) { next(); names.push(ident('variável').v); }
        eat(':', 'Na declaração use "nome: tipo". Ex: idade: inteiro');
        list.push({ names, type: typeSpec(), L });
        if (is(';')) next();
      }
    }
    function sub() {
      const isF = next().v === 'funcao'; const nm = ident(isF ? 'função' : 'procedimento'); const params = [];
      if (is('(')) {
        next();
        while (!is(')')) {
          let ref = false; if (is('var')) { next(); ref = true; }
          const names = [ident('parâmetro').v]; while (is(',')) { next(); names.push(ident('parâmetro').v); }
          eat(':', 'Nos parâmetros use "nome: tipo"'); const type = typeSpec();
          names.forEach(n => params.push({ name: n, type, ref }));
          if (is(';') || is(',')) next(); else if (!is(')')) throw new PErr('Esperava ")" no fim dos parâmetros', peek().line);
        }
        next();
      }
      let rt = null; if (isF) { eat(':', `A função "${nm.raw}" precisa dizer o tipo do retorno. Ex: funcao ${nm.raw}(x: inteiro): inteiro`); rt = baseType(); }
      const locals = []; if (is('var')) { next(); decls(locals); }
      eat('inicio', `Faltou "inicio" na ${isF ? 'função' : 'procedimento'} "${nm.raw}"`);
      const end = isF ? 'fimfuncao' : 'fimprocedimento';
      const body = block([end]); eat(end, `Faltou "${end}"`);
      prog.subs[nm.v] = { name: nm.raw, isF, params, rt, locals, body, L: nm.line };
    }
    function block(enders) {
      const out = [];
      while (!enders.some(is)) {
        const t = peek();
        if (t.k === 'eof') throw new PErr(`Faltou "${enders[enders.length - 1]}" — o bloco não foi fechado`, t.line);
        if (t.k === 'kw' && /^(fim|senao$|outrocaso$|caso$)/.test(t.v) && enders[0] !== 'fimalgoritmo')
          throw new PErr(`Esperava "${enders[enders.length - 1]}" antes de "${t.v}" — algum bloco ficou aberto`, t.line);
        if (t.k === 'kw' && t.v === 'fimalgoritmo') throw new PErr(`Esperava "${enders[enders.length - 1]}" antes de "fimalgoritmo" — algum bloco ficou aberto`, t.line);
        out.push(stmt());
      }
      return out;
    }
    function args() { const a = []; eat('('); if (!is(')')) { do a.push(expr()); while (is(',') && next()); } eat(')', 'Faltou fechar o parêntese ")"'); return a; }
    function lval() {
      const t = ident('variável'); let idx = null;
      if (is('[')) { next(); idx = [expr()]; while (is(',')) { next(); idx.push(expr()); } eat(']'); }
      return { name: t.v, raw: t.raw, idx, L: t.line };
    }
    function stmt() {
      const t = peek(), L = t.line;
      if (is(';')) { next(); return { k: 'nop', L }; }
      if (t.k === 'kw') switch (t.v) {
        case 'escreva': case 'escreval': {
          next(); const a = [];
          if (is('(')) {
            next();
            if (!is(')')) do { const e = expr(); let w = null, d = null; if (is(':')) { next(); w = expr(); if (is(':')) { next(); d = expr(); } } a.push({ e, w, d }); } while (is(',') && next());
            eat(')', 'Faltou fechar o parêntese ")" do escreva');
          }
          return { k: 'out', nl: t.v === 'escreval', a, L };
        }
        case 'leia': { next(); eat('(', 'Use leia(variavel)'); const ts = [lval()]; while (is(',')) { next(); ts.push(lval()); } eat(')'); return { k: 'in', ts, L }; }
        case 'se': {
          next(); const c = expr(); eat('entao', 'Faltou "entao" depois da condição do "se"');
          const th = block(['senao', 'fimse']); let el = [];
          if (is('senao')) { next(); el = block(['fimse']); }
          eat('fimse', 'Faltou "fimse"'); return { k: 'if', c, th, el, L };
        }
        case 'enquanto': { next(); const c = expr(); eat('faca', 'Faltou "faca" depois da condição do "enquanto"'); const b = block(['fimenquanto']); eat('fimenquanto'); return { k: 'while', c, b, L }; }
        case 'para': {
          next(); const v = lval(); eat('de', 'Formato: para i de 1 ate 10 faca'); const a = expr();
          eat('ate', 'Formato: para i de 1 ate 10 faca'); const z = expr(); let st = null;
          if (is('passo')) { next(); st = expr(); }
          eat('faca', 'Faltou "faca" no "para"'); const b = block(['fimpara']); eat('fimpara'); return { k: 'for', v, a, z, st, b, L };
        }
        case 'repita': { next(); const b = block(['ate', 'fimrepita']); let c = null; if (is('ate')) { next(); c = expr(); } else next(); return { k: 'rep', b, c, L }; }
        case 'escolha': {
          next(); const e = expr(); const cs = []; let df = null;
          while (is('caso')) {
            next(); const vals = [];
            do { const a = expr(); if (is('..')) { next(); vals.push({ a, b: expr() }); } else vals.push({ a }); } while (is(',') && next());
            cs.push({ vals, b: block(['caso', 'outrocaso', 'fimescolha']) });
          }
          if (is('outrocaso')) { next(); df = block(['fimescolha']); }
          eat('fimescolha', 'Faltou "fimescolha"'); return { k: 'sw', e, cs, df, L };
        }
        case 'retorne': { next(); const n2 = peek(); let e = null; if (n2.line === L && n2.k !== 'eof' && !(n2.k === 'kw' && /^fim/.test(n2.v))) e = expr(); return { k: 'ret', e, L }; }
        case 'interrompa': next(); return { k: 'brk', L };
        case 'limpatela': next(); return { k: 'nop', L };
        default: {
          const fims = { fimse: 'se', fimenquanto: 'enquanto', fimpara: 'para', senao: 'se', fimescolha: 'escolha', ate: 'repita', fimalgoritmo: 'algoritmo' };
          if (fims[t.v]) throw new PErr(`"${t.v}" sem "${fims[t.v]}" correspondente (ou um bloco foi fechado antes da hora)`, L);
          throw new PErr(`Comando inesperado "${show(t)}"`, L);
        }
      }
      if (t.k === 'id') {
        const n2 = toks[p + 1];
        if (n2.k === 'op' && (n2.v === '<-' || n2.v === '[')) { const lv = lval(); eat('<-', 'Para guardar um valor use <- (ex: x <- 5)'); return { k: 'set', lv, e: expr(), L }; }
        if (n2.k === 'op' && n2.v === '=') throw new PErr(`Para guardar um valor em "${t.raw}" use <- (ex: ${t.raw} <- 5). O "=" serve para comparar.`, L);
        next(); const a = is('(') ? args() : [];
        return { k: 'call', name: t.v, raw: t.raw, a, L };
      }
      throw new PErr(`Não entendi "${show(t)}" aqui`, L);
    }
    // expressões
    function expr() { let l = andE(); while (is('ou') || is('xou')) { const o = next(); l = { k: 'bin', o: o.v, l, r: andE(), L: o.line }; } return l; }
    function andE() { let l = notE(); while (is('e')) { const o = next(); l = { k: 'bin', o: 'e', l, r: notE(), L: o.line }; } return l; }
    function notE() { if (is('nao')) { const o = next(); return { k: 'un', o: 'nao', e: notE(), L: o.line }; } return rel(); }
    function rel() { let l = add(); for (const o of ['=', '<>', '<', '>', '<=', '>=']) if (is(o)) { const t = next(); return { k: 'bin', o, l, r: add(), L: t.line }; } return l; }
    function add() { let l = mul(); while (is('+') || is('-')) { const o = next(); l = { k: 'bin', o: o.v, l, r: mul(), L: o.line }; } return l; }
    function mul() { let l = pow(); while (['*', '/', 'div', 'mod', '\\', '%'].some(is)) { const o = next(); l = { k: 'bin', o: o.v, l, r: pow(), L: o.line }; } return l; }
    function pow() { let l = una(); while (is('^')) { const o = next(); l = { k: 'bin', o: '^', l, r: una(), L: o.line }; } return l; }
    function una() { if (is('-')) { const o = next(); return { k: 'un', o: '-', e: una(), L: o.line }; } if (is('+')) { next(); return una(); } return prim(); }
    function prim() {
      const t = peek(), L = t.line;
      if (t.k === 'num') { next(); return { k: 'lit', v: t.v, L }; }
      if (t.k === 'str') { next(); return { k: 'lit', v: t.v, L }; }
      if (is('verdadeiro')) { next(); return { k: 'lit', v: true, L }; }
      if (is('falso')) { next(); return { k: 'lit', v: false, L }; }
      if (is('(')) { next(); const e = expr(); eat(')', 'Faltou fechar o parêntese ")"'); return e; }
      if (t.k === 'id') {
        next();
        if (is('(')) return { k: 'call', name: t.v, raw: t.raw, a: args(), L };
        if (is('[')) { next(); const idx = [expr()]; while (is(',')) { next(); idx.push(expr()); } eat(']'); return { k: 'idx', name: t.v, raw: t.raw, idx, L }; }
        return { k: 'var', name: t.v, raw: t.raw, L };
      }
      throw new PErr(`Esperava um valor ou variável mas encontrei "${show(t)}"`, L);
    }

    if (is('algoritmo')) { next(); if (peek().k === 'str' || peek().k === 'id') next(); }
    while (!is('inicio')) {
      if (is('var')) { next(); decls(prog.globals); }
      else if (is('funcao') || is('procedimento')) sub();
      else if (peek().k === 'eof') throw new PErr('Faltou "inicio" — todo algoritmo tem var ... inicio ... fimalgoritmo', peek().line);
      else throw new PErr(`Esperava "inicio" (ou "var") mas encontrei "${show(peek())}"`, peek().line);
    }
    next();
    prog.body = block(['fimalgoritmo']); next();
    return prog;
  }

  /* ---------- EXECUÇÃO ---------- */
  const fmtNum = x => Number.isInteger(x) ? String(x) : String(+x.toFixed(10));
  function fmtV(v, w, d) {
    let s;
    if (typeof v === 'boolean') s = v ? 'VERDADEIRO' : 'FALSO';
    else if (typeof v === 'number') s = d != null ? v.toFixed(Math.max(0, d | 0)) : fmtNum(v);
    else s = String(v);
    if (w != null) s = s.padStart(w | 0);
    return s;
  }
  const tname = v => typeof v === 'number' ? (Number.isInteger(v) ? 'o número ' + v : 'o número real ' + fmtNum(v)) : typeof v === 'boolean' ? 'um valor lógico' : `o texto "${v}"`;
  const defv = t => t === 'caractere' ? '' : t === 'logico' ? false : 0;

  const BUILT = {
    compr: [1, s => String(s).length], copia: [3, (s, i, n) => String(s).substr(i - 1, n)], maiusc: [1, s => String(s).toUpperCase()],
    minusc: [1, s => String(s).toLowerCase()], pos: [2, (a, s) => String(s).indexOf(a) + 1], int: [1, x => Math.trunc(x)],
    abs: [1, Math.abs], raizq: [1, Math.sqrt], quad: [1, x => x * x], exp: [2, Math.pow], arredonda: [1, Math.round],
    asc: [1, s => String(s).charCodeAt(0) || 0], carac: [1, n => String.fromCharCode(n)], numpcarac: [1, n => fmtNum(n)],
    caracpnum: [1, s => { const v = parseFloat(String(s).replace(',', '.')); return isNaN(v) ? 0 : v; }],
    log: [1, Math.log10], logn: [1, Math.log], sen: [1, Math.sin], cos: [1, Math.cos], tan: [1, Math.tan], pi: [0, () => Math.PI]
  };
  const ALLNAMES = [...KW, ...Object.keys(BUILT)];

  function run(src, inputs, opts) {
    opts = opts || {};
    const out = [], trace = []; let steps = 0, outLen = 0; const MAX = opts.max || 400000; const inQ = (inputs || []).map(String);
    const res = { out, trace, outText: '', error: null };
    let prog;
    try { prog = parse(lex(String(src).replace(/\r/g, ''))); }
    catch (e) { res.error = { msg: e.message, line: e.line, phase: 'sintaxe' }; return res; }
    const Gm = new Map(); let frame = null, depth = 0;
    const tick = L => { if (++steps > MAX) throw new PErr('O programa executou passos demais — provavelmente um laço infinito. Confira se a variável da condição muda dentro do laço.', L); };
    const mk = type => type.vet ? { vet: true, dims: type.dims, base: type.base, data: new Array(type.dims.reduce((a, [lo, hi]) => a * (hi - lo + 1), 1)).fill(defv(type.base)) } : { type, val: defv(type) };
    function declare(map, list) { for (const d of list) for (const n of d.names) { if (map.has(n)) throw new PErr(`Variável "${n}" declarada duas vezes`, d.L); map.set(n, mk(d.type)); } }
    function vars() { const s = new Set(Gm.keys()); if (frame) for (const k of frame.keys()) s.add(k); return [...s]; }
    function find(name, L, raw) {
      if (frame && frame.has(name)) return frame.get(name);
      if (Gm.has(name)) return Gm.get(name);
      throw new PErr(`A variável "${raw || name}" não foi declarada. Declare na seção var (ex: ${raw || name}: inteiro).` + suggest(name, vars()), L);
    }
    function cell(v, idx, L, nm) {
      if (idx.length !== v.dims.length) throw new PErr(`"${nm}" precisa de ${v.dims.length} índice(s)`, L);
      let off = 0;
      idx.forEach((i, k) => { const [lo, hi] = v.dims[k]; if (typeof i !== 'number' || !Number.isInteger(i)) throw new PErr(`Índice de "${nm}" precisa ser inteiro`, L); if (i < lo || i > hi) throw new PErr(`Índice ${i} fora dos limites de "${nm}" [${lo}..${hi}]`, L); off = off * (hi - lo + 1) + (i - lo); });
      return off;
    }
    function coerce(type, val, nm, L) {
      if (type === 'inteiro') {
        if (typeof val !== 'number') throw new PErr(`"${nm}" é inteiro, mas recebeu ${tname(val)}`, L);
        if (!Number.isInteger(val)) throw new PErr(`"${nm}" é inteiro e não pode guardar ${fmtNum(val)}. Use uma variável real, ou int(), ou div para divisão inteira.`, L);
        return val;
      }
      if (type === 'real') { if (typeof val !== 'number') throw new PErr(`"${nm}" é real, mas recebeu ${tname(val)}`, L); return val; }
      if (type === 'caractere') { if (typeof val !== 'string') throw new PErr(`"${nm}" é caractere (texto), mas recebeu ${tname(val)}`, L); return val; }
      if (typeof val !== 'boolean') throw new PErr(`"${nm}" é logico (VERDADEIRO/FALSO), mas recebeu ${tname(val)}`, L);
      return val;
    }
    const rec = (L, n, v) => { if (trace.length < 800) trace.push({ L, n, v: typeof v === 'string' ? '"' + v + '"' : fmtV(v) }); };
    function assign(lv, val, L) {
      const v = find(lv.name, L, lv.raw);
      if (v.vet) {
        if (!lv.idx) throw new PErr(`"${lv.raw}" é um vetor: use ${lv.raw}[índice]`, L);
        const idx = lv.idx.map(ev), nm = `${lv.raw}[${idx.join(',')}]`;
        v.data[cell(v, idx, L, lv.raw)] = coerce(v.base, val, nm, L); rec(L, nm, val);
      } else {
        if (lv.idx) throw new PErr(`"${lv.raw}" não é um vetor`, L);
        v.val = coerce(v.type, val, lv.raw, L); rec(L, lv.raw, v.val);
      }
    }
    const typeOf = lv => { const v = find(lv.name, lv.L, lv.raw); return v.vet ? v.base : v.type; };
    function read(lv, L) {
      if (!inQ.length) throw new PErr('O programa pediu uma entrada (leia), mas não há mais valores no campo "Entradas".', L);
      const raw = inQ.shift().trim(), t = typeOf(lv); let val;
      if (t === 'inteiro') { val = Number(raw); if (raw === '' || !Number.isInteger(val)) throw new PErr(`A entrada "${raw}" não é um número inteiro`, L); }
      else if (t === 'real') { val = Number(raw.replace(',', '.')); if (raw === '' || isNaN(val)) throw new PErr(`A entrada "${raw}" não é um número`, L); }
      else if (t === 'logico') val = /^(v|verdadeiro|true|sim|s|1)$/i.test(raw);
      else val = raw;
      out.push({ t: 'in', s: raw + '\n' });
      assign(lv, val, L);
    }
    const bool = (v, L, ctx) => { if (typeof v !== 'boolean') throw new PErr(`A condição ${ctx} precisa dar VERDADEIRO ou FALSO (ex: x > 5), mas deu ${tname(v)}`, L); return v; };
    const num = (v, L, op) => { if (typeof v !== 'number') throw new PErr(`O operador "${op}" só funciona com números, mas recebeu ${tname(v)}`, L); return v; };
    function loopBody(b) { try { execList(b); } catch (e) { if (e instanceof Brk) return true; throw e; } return false; }

    function execList(list) { for (const s of list) exec(s); }
    function exec(s) {
      tick(s.L);
      switch (s.k) {
        case 'nop': return;
        case 'out': {
          const txt = s.a.map(a => fmtV(ev(a.e), a.w ? ev(a.w) : null, a.d ? ev(a.d) : null)).join('') + (s.nl ? '\n' : '');
          outLen += txt.length; if (outLen > 20000) throw new PErr('O programa escreveu texto demais na tela — provavelmente um laço infinito. Confira se a variável da condição muda dentro do laço.', s.L);
          out.push({ t: 'o', s: txt }); return;
        }
        case 'in': s.ts.forEach(lv => read(lv, s.L)); return;
        case 'if': execList(bool(ev(s.c), s.L, 'do "se"') ? s.th : s.el); return;
        case 'while': while (bool(ev(s.c), s.L, 'do "enquanto"')) { tick(s.L); if (loopBody(s.b)) break; } return;
        case 'for': {
          const t = typeOf(s.v); if (t !== 'inteiro' && t !== 'real') throw new PErr('A variável do "para" precisa ser numérica', s.L);
          const a = num(ev(s.a), s.L, 'para'), z = num(ev(s.z), s.L, 'para'), st = s.st ? num(ev(s.st), s.L, 'passo') : 1;
          if (st === 0) throw new PErr('O passo do "para" não pode ser 0', s.L);
          assign(s.v, a, s.L);
          const get = () => s.v.idx ? ev({ k: 'idx', name: s.v.name, raw: s.v.raw, idx: s.v.idx, L: s.L }) : find(s.v.name, s.L).val;
          while (st > 0 ? get() <= z : get() >= z) { tick(s.L); if (loopBody(s.b)) return; assign(s.v, get() + st, s.L); }
          return;
        }
        case 'rep': do { tick(s.L); if (loopBody(s.b)) break; } while (!(s.c ? bool(ev(s.c), s.L, 'do "repita...ate"') : false)); return;
        case 'sw': {
          const v = ev(s.e);
          for (const c of s.cs) if (c.vals.some(x => x.b ? (v >= ev(x.a) && v <= ev(x.b)) : v === ev(x.a))) { execList(c.b); return; }
          if (s.df) execList(s.df); return;
        }
        case 'set': assign(s.lv, ev(s.e), s.L); return;
        case 'call': call(s, false); return;
        case 'ret': throw new Ret(s.e ? ev(s.e) : undefined);
        case 'brk': throw new Brk();
      }
    }
    function call(c, needVal) {
      const sub = prog.subs[c.name];
      if (!sub) {
        const b = BUILT[c.name];
        if (b) {
          if (c.a.length !== b[0]) throw new PErr(`${c.raw}() espera ${b[0]} valor(es), recebeu ${c.a.length}`, c.L);
          const r = b[1](...c.a.map(ev)); if (typeof r === 'number' && isNaN(r)) throw new PErr(`Resultado inválido em ${c.raw}()`, c.L); return r;
        }
        throw new PErr(`"${c.raw}" não é um comando, função ou procedimento conhecido.` + suggest(c.name, [...ALLNAMES, ...Object.keys(prog.subs)]), c.L);
      }
      if (needVal && !sub.isF) throw new PErr(`"${sub.name}" é um procedimento: ele não devolve valor. Use uma funcao se precisar de retorno.`, c.L);
      if (c.a.length !== sub.params.length) throw new PErr(`"${sub.name}" espera ${sub.params.length} parâmetro(s), recebeu ${c.a.length}`, c.L);
      const fr = new Map();
      sub.params.forEach((p, i) => {
        const ae = c.a[i];
        if ((p.ref || p.type.vet) && ae.k === 'var') { fr.set(p.name, find(ae.name, c.L, ae.raw)); return; }
        if (p.type.vet) throw new PErr(`O parâmetro "${p.name}" é um vetor: passe o nome de um vetor`, c.L);
        const v = mk(p.type); v.val = coerce(p.type, ev(ae), p.name, c.L); fr.set(p.name, v);
      });
      for (const d of sub.locals) for (const n of d.names) fr.set(n, mk(d.type));
      if (++depth > 350) throw new PErr(`Recursão profunda demais em "${sub.name}" — faltou um caso base que pare a recursão?`, c.L);
      const save = frame; frame = fr; let rv;
      try { execList(sub.body); } catch (e) { if (e instanceof Ret) rv = e.v; else if (e instanceof Brk) { } else throw e; } finally { frame = save; depth--; }
      if (sub.isF) { if (rv === undefined) throw new PErr(`A função "${sub.name}" terminou sem "retorne"`, sub.L); return coerce(sub.rt, rv, 'retorno de ' + sub.name, c.L); }
    }
    function ev(e) {
      switch (e.k) {
        case 'lit': return e.v;
        case 'var': {
          if (e.name === 'pi' && !(frame && frame.has('pi')) && !Gm.has('pi')) return Math.PI;
          const v = find(e.name, e.L, e.raw); if (v.vet) throw new PErr(`"${e.raw}" é um vetor: use ${e.raw}[índice]`, e.L); return v.val;
        }
        case 'idx': { const v = find(e.name, e.L, e.raw); if (!v.vet) throw new PErr(`"${e.raw}" não é um vetor`, e.L); return v.data[cell(v, e.idx.map(ev), e.L, e.raw)]; }
        case 'call': return call(e, true);
        case 'un': { const v = ev(e.e); if (e.o === '-') return -num(v, e.L, '-'); return !bool(v, e.L, 'do "nao"'); }
        case 'bin': {
          const o = e.o;
          if (o === 'e') return bool(ev(e.l), e.L, 'do "e"') ? bool(ev(e.r), e.L, 'do "e"') : false;
          if (o === 'ou') return bool(ev(e.l), e.L, 'do "ou"') ? true : bool(ev(e.r), e.L, 'do "ou"');
          const a = ev(e.l), b = ev(e.r);
          switch (o) {
            case 'xou': return bool(a, e.L, 'do "xou"') !== bool(b, e.L, 'do "xou"');
            case '+': if (typeof a === 'string' || typeof b === 'string') return fmtV(a) + fmtV(b); return num(a, e.L, '+') + num(b, e.L, '+');
            case '-': return num(a, e.L, o) - num(b, e.L, o);
            case '*': return num(a, e.L, o) * num(b, e.L, o);
            case '/': if (num(b, e.L, o) === 0) throw new PErr('Divisão por zero!', e.L); return num(a, e.L, o) / b;
            case 'div': case '\\': if (num(b, e.L, o) === 0) throw new PErr('Divisão por zero!', e.L); return Math.trunc(num(a, e.L, o) / b);
            case 'mod': case '%': if (num(b, e.L, o) === 0) throw new PErr('Resto de divisão por zero!', e.L); return num(a, e.L, o) % b;
            case '^': return Math.pow(num(a, e.L, o), num(b, e.L, o));
          }
          if (typeof a !== typeof b) throw new PErr(`Não dá para comparar ${tname(a)} com ${tname(b)}`, e.L);
          switch (o) { case '=': return a === b; case '<>': return a !== b; case '<': return a < b; case '>': return a > b; case '<=': return a <= b; case '>=': return a >= b; }
        }
      }
      throw new PErr('Expressão inválida', e.L);
    }
    try { declare(Gm, prog.globals); execList(prog.body); }
    catch (e) {
      if (e instanceof PErr) res.error = { msg: e.message, line: e.line, phase: 'execução' };
      else if (e instanceof RangeError) res.error = { msg: 'Recursão profunda demais — faltou um caso base?', line: null, phase: 'execução' };
      else if (e instanceof Brk) res.error = { msg: '"interrompa" usado fora de um laço', line: null, phase: 'execução' };
      else if (e instanceof Ret) res.error = { msg: '"retorne" usado fora de uma função', line: null, phase: 'execução' };
      else res.error = { msg: 'Erro interno: ' + e.message, line: null, phase: 'execução' };
    }
    res.outText = out.filter(o => o.t === 'o').map(o => o.s).join('');
    res.steps = steps;
    return res;
  }

  G.Portugol = { run, lex, parse, KW };
})(typeof window !== 'undefined' ? window : globalThis);
