/* Mini motor de SQL que roda no navegador (dialeto parecido com SQLite/MySQL).
   SQLX.run(sql, db) -> { results: [{cols, rows} | {msg}], error, db }
   Suporta: SELECT [DISTINCT] ... FROM ... [INNER|LEFT] JOIN ... ON ... WHERE ... GROUP BY ... HAVING ...
   ORDER BY ... LIMIT/OFFSET, subconsultas, COUNT/SUM/AVG/MIN/MAX, LIKE, IN, BETWEEN, IS NULL,
   INSERT, UPDATE, DELETE e CREATE TABLE. */
(function (G) {
  'use strict';
  class SErr extends Error { }
  const KW = new Set(('select distinct from where and or not as join inner left outer on group by having order asc desc ' +
    'limit offset null is in like between true false insert into values update set delete create table cross').split(' '));
  const AGG = new Set(['count', 'sum', 'avg', 'min', 'max']);
  const strip = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function lev(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const suggest = (w, pool) => { let best = null, bd = 3; for (const p of pool) { const d = lev(w, p); if (d < bd) { bd = d; best = p; } } return best && best !== w ? ` Você quis dizer "${best}"?` : ''; };

  /* ---------- léxico ---------- */
  function lex(src) {
    const t = []; let i = 0; const n = src.length;
    while (i < n) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === '-' && src[i + 1] === '-') { while (i < n && src[i] !== '\n') i++; continue; }
      if ("'‘’\"“”".includes(c)) {
        const close = "'‘’".includes(c) ? "'‘’" : '"“”'; let j = i + 1, s = '';
        while (j < n) { if (close.includes(src[j])) { if (src[j] === "'" && src[j + 1] === "'") { s += "'"; j += 2; continue; } break; } s += src[j]; j++; }
        if (j >= n) throw new SErr('Texto sem aspas de fechamento. Em SQL, textos ficam entre aspas simples: \'Recife\'');
        t.push({ k: 'str', v: s }); i = j + 1; continue;
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
        let j = i; while (j < n && /[0-9]/.test(src[j])) j++;
        if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) { j++; while (j < n && /[0-9]/.test(src[j])) j++; }
        t.push({ k: 'num', v: parseFloat(src.slice(i, j)) }); i = j; continue;
      }
      if (/[A-Za-zÀ-ÿ_]/.test(c)) {
        let j = i; while (j < n && /[A-Za-zÀ-ÿ0-9_]/.test(src[j])) j++;
        const raw = src.slice(i, j), w = strip(raw);
        t.push(KW.has(w) ? { k: 'kw', v: w, raw } : { k: 'id', v: w, raw }); i = j; continue;
      }
      const two = src.substr(i, 2);
      if (['<=', '>=', '<>', '!=', '||', '=='].includes(two)) { t.push({ k: 'op', v: two === '!=' ? '<>' : two === '==' ? '=' : two }); i += 2; continue; }
      if ('=<>+-*/%(),.;'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
      throw new SErr(`Símbolo inesperado "${c}"`);
    }
    t.push({ k: 'eof', v: '' });
    return t;
  }

  /* ---------- sintaxe ---------- */
  function parse(toks) {
    let p = 0;
    const peek = () => toks[p], next = () => toks[p++];
    const is = v => { const t = toks[p]; return (t.k === 'kw' || t.k === 'op') && t.v === v; };
    const show = t => t.k === 'eof' ? 'fim do comando' : t.k === 'str' ? "'" + t.v + "'" : (t.raw || String(t.v));
    const eat = (v, msg) => { if (is(v)) return next(); throw new SErr(msg || `Esperava "${v.toUpperCase()}" mas encontrei "${show(peek())}"`); };
    const ident = what => { const t = peek(); if (t.k === 'id') { next(); return t.v; } throw new SErr(`Esperava ${what} mas encontrei "${show(t)}"` + (t.k === 'kw' ? ' (palavra reservada)' : '')); };
    const text = (a, b) => toks.slice(a, b).map(t => t.k === 'str' ? "'" + t.v + "'" : t.k === 'kw' ? t.v.toUpperCase() : (t.raw || String(t.v))).join(' ')
      .replace(/\s*([(.])\s*/g, '$1').replace(/\s+\)/g, ')').replace(/\s*,\s*/g, ', ');

    function statement() {
      if (is('select')) return select();
      if (is('insert')) return insert();
      if (is('update')) return update();
      if (is('delete')) return del();
      if (is('create')) return create();
      throw new SErr(`Comando SQL desconhecido: "${show(peek())}". Comece com SELECT, INSERT, UPDATE, DELETE ou CREATE TABLE.`);
    }
    function tableRef() {
      const name = ident('o nome de uma tabela'); let alias = name;
      if (is('as')) { next(); alias = ident('um apelido'); } else if (peek().k === 'id') alias = next().v;
      return { name, alias };
    }
    function select() {
      eat('select'); let distinct = false; if (is('distinct')) { next(); distinct = true; }
      const cols = [];
      do {
        if (is('*')) { next(); cols.push({ star: true }); continue; }
        if (peek().k === 'id' && toks[p + 1].v === '.' && toks[p + 2].v === '*') { const tb = next().v; next(); next(); cols.push({ star: true, table: tb }); continue; }
        const a = p, e = expr(), b = p; let alias = null;
        if (is('as')) { next(); const t = next(); if (t.k !== 'id' && t.k !== 'str') throw new SErr('Esperava um nome depois de AS'); alias = t.k === 'str' ? t.v : t.raw; }
        else if (peek().k === 'id') alias = next().raw;
        cols.push({ e, alias, text: text(a, b) });
      } while (is(',') && next());
      if (!is('from')) throw new SErr(peek().k === 'eof' ? 'Faltou FROM: de qual tabela vêm os dados?' : `Esperava FROM ou vírgula, mas encontrei "${show(peek())}"`);
      next();
      const from = tableRef(), joins = [];
      for (; ;) {
        if (is(',')) { next(); joins.push({ type: 'cross', t: tableRef(), on: null }); continue; }
        let type = null;
        if (is('left')) { next(); if (is('outer')) next(); type = 'left'; }
        else if (is('inner')) { next(); type = 'inner'; }
        else if (is('cross')) { next(); type = 'cross'; }
        else if (is('join')) type = 'inner';
        if (!type) break;
        eat('join', 'Depois de LEFT/INNER vem JOIN');
        const t = tableRef(); let on = null;
        if (type !== 'cross') { eat('on', 'Faltou ON depois do JOIN. Ex: JOIN cursos c ON a.curso_id = c.id'); on = expr(); }
        joins.push({ type, t, on });
      }
      const q = { k: 'select', distinct, cols, from, joins, where: null, group: null, having: null, order: null, limit: null, offset: 0 };
      if (is('where')) { next(); q.where = expr(); }
      if (is('group')) { next(); eat('by', 'Escreva GROUP BY'); q.group = [expr()]; while (is(',')) { next(); q.group.push(expr()); } }
      if (is('having')) { next(); q.having = expr(); }
      if (is('order')) {
        next(); eat('by', 'Escreva ORDER BY'); q.order = [];
        do { const e = expr(); let desc = false; if (is('desc')) { next(); desc = true; } else if (is('asc')) next(); q.order.push({ e, desc }); } while (is(',') && next());
      }
      if (is('limit')) { next(); q.limit = numLit(); if (is('offset')) { next(); q.offset = numLit(); } else if (is(',')) { next(); q.offset = q.limit; q.limit = numLit(); } }
      return q;
    }
    function numLit() { const t = peek(); if (t.k !== 'num') throw new SErr('Esperava um número'); next(); return t.v; }
    function insert() {
      eat('insert'); eat('into', 'Escreva INSERT INTO tabela'); const table = ident('o nome da tabela'); let cols = null;
      if (is('(')) { next(); cols = [ident('uma coluna')]; while (is(',')) { next(); cols.push(ident('uma coluna')); } eat(')'); }
      eat('values', 'Faltou VALUES'); const rows = [];
      do { eat('('); const r = [expr()]; while (is(',')) { next(); r.push(expr()); } eat(')'); rows.push(r); } while (is(',') && next());
      return { k: 'insert', table, cols, rows };
    }
    function update() {
      eat('update'); const table = ident('o nome da tabela'); eat('set', 'Faltou SET. Ex: UPDATE notas SET nota = 10 WHERE ...'); const sets = [];
      do { const c = ident('uma coluna'); eat('=', 'No SET use coluna = valor'); sets.push({ c, e: expr() }); } while (is(',') && next());
      let where = null; if (is('where')) { next(); where = expr(); }
      return { k: 'update', table, sets, where };
    }
    function del() {
      eat('delete'); eat('from', 'Escreva DELETE FROM tabela'); const table = ident('o nome da tabela');
      let where = null; if (is('where')) { next(); where = expr(); }
      return { k: 'delete', table, where };
    }
    function create() {
      eat('create'); eat('table', 'Escreva CREATE TABLE'); const table = ident('o nome da tabela'); eat('('); const cols = [];
      for (; ;) {
        const t = peek();
        if (t.k === 'id' && !['primary', 'foreign', 'unique', 'check', 'constraint'].includes(t.v)) cols.push(next().v);
        let depth = 0;
        while (!(depth === 0 && (is(',') || is(')')))) { if (peek().k === 'eof') throw new SErr('Faltou fechar o parêntese do CREATE TABLE'); if (is('(')) depth++; if (is(')')) depth--; next(); }
        if (is(',')) { next(); continue; }
        next(); break;
      }
      if (!cols.length) throw new SErr('A tabela precisa de pelo menos uma coluna');
      return { k: 'create', table, cols };
    }
    // expressões
    function expr() { return orE(); }
    function orE() { let l = andE(); while (is('or')) { next(); l = { k: 'or', l, r: andE() }; } return l; }
    function andE() { let l = notE(); while (is('and')) { next(); l = { k: 'and', l, r: notE() }; } return l; }
    function notE() { if (is('not')) { next(); return { k: 'not', e: notE() }; } return cmp(); }
    function cmp() {
      const l = add();
      if (is('is')) { next(); let neg = false; if (is('not')) { next(); neg = true; } eat('null', 'Depois de IS use NULL ou NOT NULL'); return { k: 'isnull', e: l, neg }; }
      let neg = false;
      if (is('not') && ['like', 'in', 'between'].includes(toks[p + 1].v)) { next(); neg = true; }
      if (is('like')) { next(); return { k: 'like', l, r: add(), neg }; }
      if (is('in')) {
        next(); eat('(', 'Depois de IN abra parênteses: IN (1, 2, 3)');
        if (is('select')) { const q = select(); eat(')'); return { k: 'insub', l, q, neg }; }
        const list = [expr()]; while (is(',')) { next(); list.push(expr()); } eat(')'); return { k: 'in', l, list, neg };
      }
      if (is('between')) { next(); const a = add(); eat('and', 'Use BETWEEN x AND y'); return { k: 'between', l, a, b: add(), neg }; }
      for (const o of ['=', '<>', '<=', '>=', '<', '>']) if (is(o)) { next(); return { k: 'bin', o, l, r: add() }; }
      return l;
    }
    function add() { let l = mul(); while (is('+') || is('-') || is('||')) { const o = next().v; l = { k: 'bin', o, l, r: mul() }; } return l; }
    function mul() { let l = una(); while (is('*') || is('/') || is('%')) { const o = next().v; l = { k: 'bin', o, l, r: una() }; } return l; }
    function una() { if (is('-')) { next(); return { k: 'neg', e: una() }; } if (is('+')) { next(); return una(); } return prim(); }
    function prim() {
      const t = peek();
      if (t.k === 'num') { next(); return { k: 'lit', v: t.v }; }
      if (t.k === 'str') { next(); return { k: 'lit', v: t.v }; }
      if (is('null')) { next(); return { k: 'lit', v: null }; }
      if (is('true')) { next(); return { k: 'lit', v: 1 }; }
      if (is('false')) { next(); return { k: 'lit', v: 0 }; }
      if (is('(')) {
        next();
        if (is('select')) { const q = select(); eat(')', 'Faltou fechar o parêntese da subconsulta'); return { k: 'sub', q }; }
        const e = expr(); eat(')', 'Faltou fechar o parêntese ")"'); return e;
      }
      if (t.k === 'id') {
        next();
        if (is('(')) {
          next(); const fn = t.v; let star = false, distinct = false; const args = [];
          if (is('*')) { next(); star = true; }
          else if (!is(')')) { if (is('distinct')) { next(); distinct = true; } args.push(expr()); while (is(',')) { next(); args.push(expr()); } }
          eat(')', `Faltou fechar o parêntese de ${t.raw.toUpperCase()}(`);
          return { k: 'fn', fn, raw: t.raw, args, star, distinct };
        }
        if (is('.')) { next(); const c = ident('o nome de uma coluna'); return { k: 'col', t: t.v, c }; }
        return { k: 'col', t: null, c: t.v };
      }
      throw new SErr(`Não entendi "${show(t)}" aqui`);
    }

    const stmts = [];
    while (peek().k !== 'eof') {
      if (is(';')) { next(); continue; }
      stmts.push(statement());
      if (!is(';') && peek().k !== 'eof') throw new SErr(`Esperava ";" ou o fim do comando, mas encontrei "${show(peek())}"`);
    }
    return stmts;
  }

  /* ---------- execução ---------- */
  const isAgg = e => {
    if (!e || typeof e !== 'object') return false;
    if (e.k === 'fn' && AGG.has(e.fn)) return true;
    if (e.k === 'sub' || e.k === 'insub') return false;
    return Object.values(e).some(v => Array.isArray(v) ? v.some(isAgg) : (v && typeof v === 'object' && isAgg(v)));
  };
  const truth = v => v === null ? null : !!v;
  const cmpVals = (a, b) => {
    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (typeof a === 'string' && typeof b === 'string') return a.localeCompare(b, 'pt-BR');
    if (typeof a === 'number') { const n = Number(b); if (!isNaN(n) && b !== '') return a - n; }
    if (typeof b === 'number') { const n = Number(a); if (!isNaN(n) && a !== '') return n - b; }
    return String(a).localeCompare(String(b), 'pt-BR');
  };
  const likeRe = pat => new RegExp('^' + String(pat).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '[\\s\\S]*').replace(/_/g, '[\\s\\S]') + '$', 'i');

  function exec(db, src) {
    const results = [];
    let stmts;
    try { stmts = parse(lex(String(src))); } catch (e) { return { results, error: e instanceof SErr ? e.message : 'Erro: ' + e.message, db }; }
    if (!stmts.length) return { results, error: 'Nenhum comando para executar', db };
    try {
      for (const s of stmts) {
        if (s.k === 'select') results.push(runSelect(db, s, null));
        else if (s.k === 'insert') {
          const T = tbl(db, s.table), cols = s.cols || T.cols;
          cols.forEach(c => { if (!T.cols.includes(c)) throw new SErr(`A tabela "${s.table}" não tem a coluna "${c}".` + suggest(c, T.cols)); });
          for (const r of s.rows) {
            if (r.length !== cols.length) throw new SErr(`INSERT com ${cols.length} coluna(s) mas ${r.length} valor(es)`);
            const row = T.cols.map(() => null);
            r.forEach((e, i) => { row[T.cols.indexOf(cols[i])] = ev(e, emptyCtx(db)); });
            T.rows.push(row);
          }
          results.push({ msg: `${s.rows.length} linha(s) inserida(s) em ${s.table}` });
        } else if (s.k === 'update') {
          const T = tbl(db, s.table); let n = 0;
          s.sets.forEach(x => { if (!T.cols.includes(x.c)) throw new SErr(`A tabela "${s.table}" não tem a coluna "${x.c}".` + suggest(x.c, T.cols)); });
          const src = [{ alias: s.table, name: s.table, cols: T.cols }];
          T.rows = T.rows.map(r => {
            const ctx = { db, src, vals: [r], outer: null, group: null };
            if (s.where && truth(ev(s.where, ctx)) !== true) return r;
            n++; const nr = r.slice(); s.sets.forEach(x => { nr[T.cols.indexOf(x.c)] = ev(x.e, ctx); }); return nr;
          });
          results.push({ msg: `${n} linha(s) atualizada(s) em ${s.table}` });
        } else if (s.k === 'delete') {
          const T = tbl(db, s.table), src = [{ alias: s.table, name: s.table, cols: T.cols }], before = T.rows.length;
          T.rows = T.rows.filter(r => s.where && truth(ev(s.where, { db, src, vals: [r], outer: null, group: null })) !== true);
          results.push({ msg: `${before - T.rows.length} linha(s) apagada(s) de ${s.table}` });
        } else if (s.k === 'create') {
          if (db.tables[s.table]) throw new SErr(`A tabela "${s.table}" já existe`);
          db.tables[s.table] = { cols: s.cols, rows: [] };
          results.push({ msg: `Tabela ${s.table} criada com ${s.cols.length} coluna(s)` });
        }
      }
    } catch (e) {
      return { results, error: e instanceof SErr ? e.message : (e instanceof RangeError ? 'Consulta complexa demais' : 'Erro: ' + e.message), db };
    }
    return { results, error: null, db };
  }
  function tbl(db, name) {
    const T = db.tables[name];
    if (!T) throw new SErr(`A tabela "${name}" não existe.` + suggest(name, Object.keys(db.tables)) + ` Tabelas: ${Object.keys(db.tables).join(', ')}.`);
    return T;
  }
  const emptyCtx = db => ({ db, src: [], vals: [], outer: null, group: null });

  function lookup(ref, ctx) {
    for (let c = ctx; c; c = c.outer) {
      if (ref.t && !c.src.some(s => s.alias === ref.t)) continue;
      const hits = [];
      c.src.forEach((s, i) => { if ((!ref.t || s.alias === ref.t) && s.cols.includes(ref.c)) hits.push(i); });
      if (hits.length > 1) throw new SErr(`A coluna "${ref.c}" é ambígua (existe em ${hits.map(i => c.src[i].alias).join(' e ')}). Escreva ${hits.map(i => c.src[i].alias + '.' + ref.c).join(' ou ')}.`);
      if (hits.length === 1) { const i = hits[0], row = c.vals[i]; return row ? row[c.src[i].cols.indexOf(ref.c)] : null; }
      if (ref.t) {
        const s = c.src.find(s => s.alias === ref.t);
        throw new SErr(`A tabela "${s.name}"${s.alias !== s.name ? ` (apelido ${s.alias})` : ''} não tem a coluna "${ref.c}".` + suggest(ref.c, s.cols));
      }
    }
    if (ref.t) {
      const all = []; for (let c = ctx; c; c = c.outer) c.src.forEach(s => all.push(s.alias));
      throw new SErr(`Não existe tabela ou apelido "${ref.t}" nesta consulta.` + suggest(ref.t, all));
    }
    const allc = []; for (let c = ctx; c; c = c.outer) c.src.forEach(s => allc.push(...s.cols));
    throw new SErr(`A coluna "${ref.c}" não existe.` + suggest(ref.c, allc));
  }

  function ev(e, ctx) {
    switch (e.k) {
      case 'lit': return e.v;
      case 'col': return lookup(e, ctx);
      case 'neg': { const v = ev(e.e, ctx); return v === null ? null : -Number(v); }
      case 'not': { const v = truth(ev(e.e, ctx)); return v === null ? null : !v; }
      case 'and': { const a = truth(ev(e.l, ctx)); if (a === false) return false; const b = truth(ev(e.r, ctx)); if (b === false) return false; return a === null || b === null ? null : true; }
      case 'or': { const a = truth(ev(e.l, ctx)); if (a === true) return true; const b = truth(ev(e.r, ctx)); if (b === true) return true; return a === null || b === null ? null : false; }
      case 'isnull': { const v = ev(e.e, ctx); return e.neg ? v !== null : v === null; }
      case 'like': { const a = ev(e.l, ctx), b = ev(e.r, ctx); if (a === null || b === null) return null; const r = likeRe(b).test(String(a)); return e.neg ? !r : r; }
      case 'in': { const a = ev(e.l, ctx); if (a === null) return null; const r = e.list.some(x => { const v = ev(x, ctx); return v !== null && cmpVals(a, v) === 0; }); return e.neg ? !r : r; }
      case 'insub': {
        const a = ev(e.l, ctx); if (a === null) return null; const res = runSelect(ctx.db, e.q, ctx);
        if (res.cols.length !== 1) throw new SErr('A subconsulta do IN precisa devolver uma única coluna');
        const r = res.rows.some(row => row[0] !== null && cmpVals(a, row[0]) === 0); return e.neg ? !r : r;
      }
      case 'between': { const v = ev(e.l, ctx), a = ev(e.a, ctx), b = ev(e.b, ctx); if (v === null || a === null || b === null) return null; const r = cmpVals(v, a) >= 0 && cmpVals(v, b) <= 0; return e.neg ? !r : r; }
      case 'sub': {
        const res = runSelect(ctx.db, e.q, ctx);
        if (res.cols.length !== 1) throw new SErr('Uma subconsulta usada como valor precisa devolver uma única coluna');
        if (res.rows.length > 1) throw new SErr('A subconsulta devolveu mais de uma linha; use IN em vez de =');
        return res.rows.length ? res.rows[0][0] : null;
      }
      case 'bin': {
        const a = ev(e.l, ctx), b = ev(e.r, ctx);
        if (e.o === '||') return a === null || b === null ? null : String(a) + String(b);
        if (a === null || b === null) return null;
        switch (e.o) {
          case '+': return Number(a) + Number(b);
          case '-': return Number(a) - Number(b);
          case '*': return Number(a) * Number(b);
          case '/': return Number(b) === 0 ? null : Number(a) / Number(b);
          case '%': return Number(b) === 0 ? null : Number(a) % Number(b);
          case '=': return cmpVals(a, b) === 0;
          case '<>': return cmpVals(a, b) !== 0;
          case '<': return cmpVals(a, b) < 0;
          case '>': return cmpVals(a, b) > 0;
          case '<=': return cmpVals(a, b) <= 0;
          case '>=': return cmpVals(a, b) >= 0;
        }
        break;
      }
      case 'fn': {
        if (AGG.has(e.fn)) {
          if (!ctx.group) throw new SErr(`${e.raw.toUpperCase()}() é uma função de agregação: não pode ser usada no WHERE nem fora do SELECT/HAVING/ORDER BY. Para filtrar grupos, use HAVING.`);
          if (e.fn === 'count' && e.star) return ctx.group.length;
          if (e.args.length !== 1) throw new SErr(`${e.raw.toUpperCase()}() recebe uma coluna. Ex: ${e.raw.toUpperCase()}(nota)`);
          let vals = ctx.group.map(r => ev(e.args[0], Object.assign({}, r, { group: null }))).filter(v => v !== null);
          if (e.distinct) { const seen = new Set(); vals = vals.filter(v => { const k = typeof v + ':' + v; if (seen.has(k)) return false; seen.add(k); return true; }); }
          switch (e.fn) {
            case 'count': return vals.length;
            case 'sum': return vals.length ? vals.reduce((s, v) => s + Number(v), 0) : null;
            case 'avg': return vals.length ? vals.reduce((s, v) => s + Number(v), 0) / vals.length : null;
            case 'min': return vals.length ? vals.reduce((m, v) => cmpVals(v, m) < 0 ? v : m) : null;
            case 'max': return vals.length ? vals.reduce((m, v) => cmpVals(v, m) > 0 ? v : m) : null;
          }
        }
        const A = e.args.map(x => ev(x, ctx));
        const need = n => { if (A.length < n) throw new SErr(`${e.raw.toUpperCase()}() precisa de ${n} argumento(s)`); };
        switch (e.fn) {
          case 'upper': need(1); return A[0] === null ? null : String(A[0]).toUpperCase();
          case 'lower': need(1); return A[0] === null ? null : String(A[0]).toLowerCase();
          case 'length': case 'len': need(1); return A[0] === null ? null : String(A[0]).length;
          case 'round': need(1); { if (A[0] === null) return null; const d = A[1] == null ? 0 : A[1], f = Math.pow(10, d); return Math.round(Number(A[0]) * f + (Number(A[0]) >= 0 ? 1e-9 : -1e-9)) / f; }
          case 'abs': need(1); return A[0] === null ? null : Math.abs(Number(A[0]));
          case 'coalesce': case 'ifnull': need(1); { const v = A.find(x => x !== null); return v === undefined ? null : v; }
          case 'substr': case 'substring': need(2); return A[0] === null ? null : String(A[0]).substr(Number(A[1]) - 1, A[2] == null ? undefined : Number(A[2]));
          case 'concat': return A.map(v => v === null ? '' : String(v)).join('');
          case 'trim': need(1); return A[0] === null ? null : String(A[0]).trim();
        }
        throw new SErr(`Função "${e.raw}" não existe aqui.` + suggest(e.fn, ['count', 'sum', 'avg', 'min', 'max', 'upper', 'lower', 'length', 'round', 'abs', 'coalesce', 'substr', 'concat', 'trim']));
      }
    }
    throw new SErr('Expressão inválida');
  }

  function runSelect(db, q, outer) {
    const srcs = [q.from, ...q.joins.map(j => j.t)].map(r => { const T = tbl(db, r.name); return { alias: r.alias, name: r.name, cols: T.cols, rows: T.rows }; });
    const seen = new Set(); srcs.forEach(s => { if (seen.has(s.alias)) throw new SErr(`A tabela "${s.alias}" aparece duas vezes: dê um apelido diferente a cada uma (ex: alunos a1, alunos a2)`); seen.add(s.alias); });
    const src = srcs.map(s => ({ alias: s.alias, name: s.name, cols: s.cols }));
    // FROM + JOINs
    let rows = srcs[0].rows.map(r => [r]);
    q.joins.forEach((j, ji) => {
      const S = srcs[ji + 1], part = src.slice(0, ji + 2), out = [];
      for (const left of rows) {
        let matched = false;
        for (const r of S.rows) {
          const vals = left.concat([r]);
          if (j.type === 'cross' || truth(ev(j.on, { db, src: part, vals, outer, group: null })) === true) { out.push(vals); matched = true; }
        }
        if (!matched && j.type === 'left') out.push(left.concat([null]));
      }
      rows = out;
    });
    let ctxs = rows.map(vals => ({ db, src, vals, outer, group: null }));
    if (q.where) {
      if (isAgg(q.where)) throw new SErr('Funções como COUNT, SUM e AVG não podem ir no WHERE. Para filtrar grupos, use GROUP BY ... HAVING.');
      ctxs = ctxs.filter(c => truth(ev(q.where, c)) === true);
    }
    const aggQuery = !!q.group || q.cols.some(c => c.e && isAgg(c.e)) || (q.having && isAgg(q.having));
    let units;
    if (aggQuery) {
      const groups = new Map();
      if (q.group) for (const c of ctxs) { const key = JSON.stringify(q.group.map(g => ev(g, c))); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(c); }
      else groups.set('*', ctxs);
      units = [...groups.values()].map(g => Object.assign({}, g[0] || { db, src, vals: src.map(() => null), outer }, { group: g }));
      if (q.having) units = units.filter(u => truth(ev(q.having, u)) === true);
    } else {
      if (q.having) throw new SErr('HAVING só funciona junto com GROUP BY ou funções de agregação. Para filtrar linhas, use WHERE.');
      units = ctxs;
    }
    // colunas de saída
    const cols = [];
    q.cols.forEach(c => {
      if (c.star) {
        const list = c.table ? src.filter(s => s.alias === c.table) : src;
        if (c.table && !list.length) throw new SErr(`Não existe tabela ou apelido "${c.table}" nesta consulta`);
        list.forEach(s => s.cols.forEach(col => cols.push({ name: col, e: { k: 'col', t: s.alias, c: col } })));
      } else cols.push({ name: c.alias || (c.e.k === 'col' ? c.e.c : c.text), e: c.e });
    });
    let out = units.map(u => ({ u, vals: cols.map(c => { const v = ev(c.e, u); return typeof v === 'boolean' ? (v ? 1 : 0) : v; }) }));
    if (q.distinct) { const s = new Set(); out = out.filter(o => { const k = JSON.stringify(o.vals); if (s.has(k)) return false; s.add(k); return true; }); }
    if (q.order) {
      const keyOf = (o, ord) => {
        const e = ord.e;
        if (e.k === 'lit' && typeof e.v === 'number') { const i = e.v - 1; if (i < 0 || i >= cols.length) throw new SErr(`ORDER BY ${e.v}: não existe a coluna ${e.v} no resultado`); return o.vals[i]; }
        if (e.k === 'col' && !e.t) { const i = cols.findIndex(c => strip(c.name) === e.c); if (i >= 0) return o.vals[i]; }
        const v = ev(e, o.u); return typeof v === 'boolean' ? (v ? 1 : 0) : v;
      };
      const keyed = out.map((o, i) => ({ o, i, k: q.order.map(ord => keyOf(o, ord)) }));
      keyed.sort((A, B) => {
        for (let j = 0; j < q.order.length; j++) {
          const a = A.k[j], b = B.k[j]; let c;
          if (a === null && b === null) c = 0; else if (a === null) c = -1; else if (b === null) c = 1; else c = cmpVals(a, b);
          if (c) return q.order[j].desc ? -c : c;
        }
        return A.i - B.i;
      });
      out = keyed.map(x => x.o);
    }
    if (q.offset || q.limit !== null) out = out.slice(q.offset || 0, q.limit === null ? undefined : (q.offset || 0) + q.limit);
    return { cols: cols.map(c => c.name), rows: out.map(o => o.vals) };
  }

  /* ---------- banco de exemplo: escola ---------- */
  const ESCOLA = {
    tables: {
      cursos: { cols: ['id', 'nome', 'area'], rows: [[1, 'Matemática', 'Exatas'], [2, 'História', 'Humanas'], [3, 'Programação', 'Tecnologia'], [4, 'Música', 'Artes']] },
      alunos: {
        cols: ['id', 'nome', 'cidade', 'idade', 'curso_id'], rows: [
          [1, 'Ana Souza', 'Recife', 19, 3], [2, 'Bruno Lima', 'Fortaleza', 22, 1], [3, 'Carla Dias', 'Recife', 20, 3],
          [4, 'Davi Rocha', 'Natal', 25, 2], [5, 'Elisa Melo', 'Fortaleza', 18, 3], [6, 'Fábio Nunes', 'Salvador', 30, 1],
          [7, 'Gabi Torres', 'Natal', 21, 2], [8, 'Heitor Alves', 'Fortaleza', 24, 3], [9, 'Iara Costa', 'Salvador', 23, null],
          [10, 'João Pires', 'Recife', 27, 1]]
      },
      notas: {
        cols: ['aluno_id', 'disciplina', 'nota'], rows: [
          [1, 'Lógica', 9.5], [1, 'Banco de Dados', 8.0], [1, 'Português', 7.0], [2, 'Lógica', 6.0], [2, 'Banco de Dados', 5.5],
          [3, 'Lógica', 8.5], [3, 'Banco de Dados', 9.0], [3, 'Português', 8.0], [4, 'Lógica', 4.0], [4, 'Português', 6.5],
          [5, 'Lógica', 7.5], [5, 'Banco de Dados', 6.0], [6, 'Lógica', 5.0], [6, 'Banco de Dados', 4.5], [6, 'Português', 7.5],
          [7, 'Lógica', 10.0], [7, 'Português', 9.0], [8, 'Lógica', 3.5], [8, 'Banco de Dados', 7.0], [9, 'Português', 8.5],
          [10, 'Lógica', 6.5], [10, 'Banco de Dados', 7.5]]
      }
    }
  };
  const clone = db => JSON.parse(JSON.stringify(db));
  G.SQLX = { run: (sql, db) => exec(db || clone(ESCOLA), sql), ESCOLA, clone, KW, lex };
})(typeof window !== 'undefined' ? window : globalThis);
