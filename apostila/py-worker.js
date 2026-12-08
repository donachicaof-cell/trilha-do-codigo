// Roda Python (Pyodide) fora da tela principal, para o app não travar.
// Na primeira vez baixa ~10 MB; depois o service worker guarda tudo no aparelho.
const BASE = new URLSearchParams(location.search).get('base') || 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let py = null;
let atual = 0;
let sqliteOk = false;

const AJUDANTE = String.raw`
import sys, json, re, builtins, linecache, traceback
from pyodide.code import eval_code_async

ARQ = "<seu código>"
_fila = []
_eco = True

def _input(prompt=""):
    if not _fila:
        raise EOFError("o programa pediu um valor com input(), mas a caixa Entradas está vazia (ou os valores acabaram)")
    valor = _fila.pop(0)
    if _eco:
        print(f"{prompt}{valor}")
    return valor

builtins.input = _input
CADERNO = {"__name__": "__main__"}

DICAS = {
    "NameError": "Esse nome não existe (ainda). Confira se está escrito igual, com as mesmas maiúsculas e minúsculas. Se ele foi criado num bloco anterior, execute aquele bloco primeiro.",
    "SyntaxError": "O Python não entendeu a escrita do código. Olhe a linha indicada e a de cima: faltou dois-pontos, parêntese, vírgula ou aspas?",
    "IndentationError": "Problema de recuo (indentação). Depois de uma linha que termina com dois-pontos, as linhas de dentro precisam de 4 espaços a mais, todas iguais.",
    "TabError": "O recuo mistura Tab e espaços. Use só espaços (4 por nível).",
    "TypeError": "Você misturou tipos que não combinam, como texto + número, ou chamou uma função com a quantidade errada de valores. Use int(), float() ou str() para converter.",
    "ValueError": "O valor não serve para essa operação, como int(\"abc\"). Confira o que foi escrito na caixa Entradas.",
    "ZeroDivisionError": "Divisão por zero. Confira o valor do divisor antes de dividir.",
    "IndexError": "Você pediu uma posição que não existe. As posições começam em 0 e vão até len(lista) - 1.",
    "KeyError": "Essa chave não existe no dicionário. Confira a grafia ou use .get(chave, valor_padrão).",
    "AttributeError": "Esse valor não tem esse atributo ou método. Confira a grafia e o tipo do valor com type().",
    "FileNotFoundError": "O arquivo não existe aqui. No app, um arquivo só existe se algum código o criou antes, nesta mesma sessão.",
    "ModuleNotFoundError": "Essa biblioteca não existe no app. Rode este código no computador (o capítulo 9 ensina a instalar bibliotecas com pip).",
    "ImportError": "Não deu para importar isso aqui no app. Rode este código no computador.",
    "EOFError": "Escreva os valores na caixa Entradas, um por linha, na ordem em que o programa vai pedir.",
    "RecursionError": "A função chamou a si mesma vezes demais. Falta uma condição de parada?",
    "UnboundLocalError": "A variável foi usada dentro da função antes de receber um valor. Se ela é de fora, passe como parâmetro.",
    "AssertionError": "Um assert falhou: o valor não era o esperado. É assim que os testes avisam de um problema.",
    "OSError": "O app não tem acesso a esse recurso do sistema (rede, câmera, programas). Rode este código no computador.",
}

def _dica(e):
    nome = type(e).__name__
    if nome in DICAS:
        return DICAS[nome]
    for classe in type(e).__mro__:
        if classe.__name__ in DICAS:
            return DICAS[classe.__name__]
    return "Leia a última linha da mensagem: ela diz o tipo do erro e o motivo. O capítulo 8 ensina a ler essas mensagens."

def _formatar(e):
    quadros = [q for q in traceback.extract_tb(e.__traceback__) if q.filename == ARQ]
    partes = []
    if quadros:
        partes.append("Traceback (most recent call last):\n")
        partes += traceback.format_list(quadros)
    partes += traceback.format_exception_only(type(e), e)
    return "".join(partes).rstrip()

def _preparar(pedido):
    global _fila, _eco
    _fila = [str(x) for x in pedido.get("entradas", [])]
    _eco = pedido.get("mostrar", True)

async def _rodar(pedido):
    _preparar(pedido)
    ns = {"__name__": "__main__"} if pedido.get("isolado") else CADERNO
    codigo = re.sub(r"\basyncio\.run\(", "await (", pedido["codigo"])
    linecache.cache[ARQ] = (len(codigo), None, codigo.splitlines(True), ARQ)
    resultado = {}
    try:
        await eval_code_async(codigo, ns, filename=ARQ, return_mode="none")
    except SystemExit:
        pass
    except BaseException as e:
        resultado = {"erro": _formatar(e), "dica": _dica(e)}
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
    return json.dumps(resultado)

# ------------------------------------------------------------------ SQL (SQLite)
EXEMPLO = """
CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cidade TEXT);
CREATE TABLE cameras (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, ip TEXT, online INTEGER DEFAULT 1,
                      cliente_id INTEGER REFERENCES clientes(id));
CREATE TABLE alarmes (id INTEGER PRIMARY KEY, camera_id INTEGER REFERENCES cameras(id), classe TEXT,
                      confianca REAL, criado_em TEXT);
INSERT INTO clientes (nome, cidade) VALUES
  ('Padaria Central', 'São Paulo'), ('Oficina Rápida', 'Campinas'), ('Mercado Bom Preço', 'Santos');
INSERT INTO cameras (nome, ip, online, cliente_id) VALUES
  ('Caixa', '192.168.1.20', 1, 1), ('Portão', '192.168.1.21', 1, 1), ('Estoque', '192.168.1.22', 0, 1),
  ('Entrada', '192.168.2.10', 1, 2), ('Pátio', '192.168.2.11', 0, 2),
  ('Corredor 1', '192.168.3.10', 1, 3), ('Corredor 2', '192.168.3.11', 1, 3), ('Garagem', '192.168.3.12', 1, 3);
INSERT INTO alarmes (camera_id, classe, confianca, criado_em) VALUES
  (2, 'pessoa', 0.91, '2025-12-20 22:14:05'), (5, 'carro', 0.64, '2025-12-28 03:40:11'),
  (1, 'pessoa', 0.88, '2026-11-03 08:02:44'), (2, 'pessoa', 0.95, '2026-11-03 23:15:09'),
  (2, 'carro', 0.72, '2026-11-05 19:47:30'), (4, 'pessoa', 0.81, '2026-11-08 02:11:58'),
  (4, 'moto', 0.58, '2026-11-08 02:13:20'), (5, 'pessoa', 0.93, '2026-11-12 22:41:07'),
  (8, 'carro', 0.87, '2026-11-15 07:55:31'), (8, 'carro', 0.79, '2026-11-15 18:20:02'),
  (6, 'pessoa', 0.67, '2026-11-18 14:05:45'), (2, 'pessoa', 0.97, '2026-11-21 23:58:12'),
  (1, 'pessoa', 0.55, '2026-11-22 12:30:00'), (4, 'pessoa', 0.90, '2026-11-25 22:07:19'),
  (3, 'pessoa', 0.84, '2026-11-27 03:12:48'), (8, 'moto', 0.76, '2026-11-29 22:33:01'),
  (2, 'carro', 0.69, '2026-12-01 06:45:27'), (5, 'carro', 0.82, '2026-12-02 22:52:10'),
  (6, 'pessoa', 0.73, '2026-12-04 15:10:36'), (2, 'pessoa', 0.89, '2026-12-06 23:04:55');
"""
_db = None

def _novo_banco(exemplo):
    import sqlite3
    con = sqlite3.connect(":memory:")
    if exemplo:
        con.executescript(EXEMPLO)
    return con

def _separar(codigo):
    import sqlite3
    comandos, atual = [], ""
    for linha in codigo.splitlines(True):
        atual += linha
        if sqlite3.complete_statement(atual):
            comandos.append(atual)
            atual = ""
    if re.sub(r"--[^\n]*", "", atual).strip():
        comandos.append(atual)
    return [c for c in comandos if re.sub(r"--[^\n]*|/\*.*?\*/", "", c, flags=re.S).strip(" \n\t;")]

def _tabela(nomes, linhas, total):
    vals = [["NULL" if v is None else str(v) for v in l] for l in linhas]
    larg = [max([len(n)] + [len(l[i]) for l in vals]) for i, n in enumerate(nomes)]
    print(" | ".join(n.ljust(larg[i]) for i, n in enumerate(nomes)))
    print("-+-".join("-" * w for w in larg))
    for l in vals:
        print(" | ".join(v.ljust(larg[i]) for i, v in enumerate(l)))
    extra = f", mostrando {len(linhas)}" if total > len(linhas) else ""
    print(f"({total} linha{'s' if total != 1 else ''}{extra})")

MSG = {"CREATE": "criado", "DROP": "apagado", "ALTER": "tabela alterada"}

def _dica_sql(msg):
    m = msg.lower()
    if "no such table" in m:
        return ("Essa tabela não existe neste banco. Execute antes o bloco com CREATE TABLE, ou use o banco de exemplo.", "exemplo")
    if "already exists" in m or "duplicate column" in m:
        return ("Isso já existe no banco (você executou este bloco duas vezes?). Para começar do zero, zere o banco.", "zerar")
    if "no such column" in m:
        return ("Essa coluna não existe na tabela. Confira o nome. Colunas criadas com ALTER TABLE só existem depois que ele roda.", None)
    if "syntax error" in m:
        return ("Erro de escrita no SQL: confira vírgulas, parênteses, aspas simples nos textos e o ponto e vírgula no fim.", None)
    if "unique constraint" in m or "not null" in m:
        return ("O valor quebrou uma regra da tabela (valor repetido num campo único, ou campo obrigatório vazio).", None)
    return ("Leia a mensagem: ela diz o que o banco não aceitou.", None)

async def _rodar_sql(pedido):
    import sqlite3
    global _db
    _preparar(pedido)
    acao = pedido.get("acao")
    if acao in ("exemplo", "zerar"):
        _db = _novo_banco(acao == "exemplo")
        print("✓ Banco de exemplo criado: tabelas clientes, cameras e alarmes." if acao == "exemplo" else "✓ Banco zerado: está vazio agora.")
        if not pedido["codigo"].strip():
            return json.dumps({})
    if pedido.get("isolado"):
        con = _novo_banco(True)
    else:
        if _db is None:
            _db = _novo_banco(False)
        con = _db
    for cmd in _separar(pedido["codigo"]):
        try:
            cur = con.execute(cmd)
            if cur.description:
                linhas = cur.fetchmany(200)
                total = len(linhas) + len(cur.fetchall())
                _tabela([d[0] for d in cur.description], linhas, total)
            else:
                limpo = re.sub(r"--[^\n]*|/\*.*?\*/", "", cmd, flags=re.S).strip()
                verbo = limpo.split(None, 1)[0].upper() if limpo else ""
                if verbo in ("INSERT", "UPDATE", "DELETE", "REPLACE"):
                    n = cur.rowcount
                    print(f"✓ {verbo}: {n} linha{'s' if n != 1 else ''} afetada{'s' if n != 1 else ''}")
                else:
                    print(f"✓ {verbo}: {MSG.get(verbo, 'comando executado')}")
            con.commit()
        except sqlite3.Error as e:
            dica, acao = _dica_sql(str(e))
            return json.dumps({"erro": f"Erro no comando:\n{cmd.strip()}\n\n{type(e).__name__}: {e}", "dica": dica, "acao": acao})
    return json.dumps({})
`;

function enviar(m) { self.postMessage(m); }

const iniciando = (async () => {
  enviar({ t: 'carregando', msg: 'Baixando o Python (só na primeira vez, uns 10 MB)…' });
  try {
    importScripts(BASE + 'pyodide.js');
  } catch (e) {
    throw new Error('Não consegui baixar o Python. Na primeira vez é preciso internet; depois ele fica guardado no aparelho.');
  }
  py = await loadPyodide({ indexURL: BASE });
  enviar({ t: 'carregando', msg: 'Preparando o Python…' });
  py.setStdout({ batched: s => enviar({ t: 'out', id: atual, s, err: false }) });
  py.setStderr({ batched: s => enviar({ t: 'out', id: atual, s, err: true }) });
  await py.runPythonAsync(AJUDANTE);
  enviar({ t: 'pronto' });
})().catch(e => { enviar({ t: 'falha', msg: String((e && e.message) || e) }); throw e; });

let fila = Promise.resolve();
self.onmessage = e => {
  const m = e.data;
  if (m.t !== 'run') return;
  fila = fila.then(() => rodar(m)).catch(() => {});
};

async function rodar(m) {
  try { await iniciando; } catch (e) { return; }
  atual = m.id;
  try {
    if (m.modo === 'sql') {
      if (!sqliteOk) {
        enviar({ t: 'status', id: m.id, msg: 'Preparando o SQLite…' });
        await py.loadPackage('sqlite3', { messageCallback: () => {}, errorCallback: () => {} });
        sqliteOk = true;
      }
    } else {
      await py.loadPackagesFromImports(m.codigo, {
        messageCallback: msg => { if (/^Loading/.test(msg)) enviar({ t: 'status', id: m.id, msg: 'Baixando biblioteca: ' + msg.replace(/^Loading /, '') }); },
        errorCallback: () => {},
      });
    }
  } catch (e) { /* se faltar biblioteca, o próprio Python mostra o erro */ }
  let res = {};
  try {
    py.globals.set('_pedido_json', JSON.stringify(m));
    const txt = await py.runPythonAsync(
      (m.modo === 'sql' ? 'await _rodar_sql' : 'await _rodar') + '(json.loads(_pedido_json))');
    res = JSON.parse(txt);
  } catch (e) {
    res = { erro: String((e && e.message) || e), dica: 'Erro interno do app ao rodar o código.' };
  }
  enviar({ t: 'fim', id: m.id, ok: !res.erro, erro: res.erro || '', dica: res.dica || '', acao: res.acao || null });
}
