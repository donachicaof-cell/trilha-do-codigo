"""Gera ../conteudo.json a partir dos capítulos em Markdown desta pasta.

Uso:  python3 build.py        (precisa de: pip install markdown pygments)

Marcações especiais nos .md:
  > [!OBJETIVOS] / [!DICA] / [!ATENCAO] / [!PONTE] / [!EDUCA] / [!RESUMO]   caixas coloridas
  [[Fixação]] [[Prática]] [[Desafio]]                                         nível do exercício
  ```js      JavaScript que roda no console do app
  ```jogo    página HTML completa que roda no palco (canvas, Three.js...)
  ```quiz    perguntas: "? pergunta", "+ certa", "- errada", "> explicação"
  Dentro de um exercício (**N.**):
  ```inicio-js / ```inicio-jogo   código inicial do editor "Praticar"
  ```teste                        testes automáticos (igual, perto, verdade)
  ~~~resposta ... ~~~             resposta (Markdown, pode ter blocos de código)
"""
import glob
import html as htmllib
import json
import re
from pathlib import Path

import markdown
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name

AQUI = Path(__file__).parent
DESTINO = AQUI.parent / "conteudo.json"

ROTULOS = {
    "js": ("JAVASCRIPT", "javascript"), "trecho": ("JAVASCRIPT · TRECHO", "javascript"),
    "jogo": ("JOGO · HTML + JAVASCRIPT", "html"), "html": ("HTML", "html"), "css": ("CSS", "css"),
    "python": ("PYTHON · PARA COMPARAR", "python"), "portugol": ("PORTUGOL · PARA COMPARAR", None),
    "gdscript": ("GDSCRIPT · GODOT", "gdscript"), "json": ("JSON", "json"),
    "terminal": ("TERMINAL", None), "saida": ("SAÍDA NO CONSOLE", None), "texto": ("", None),
    "prompt": ("PEDIDO PARA A IA", None),
}
fmt = HtmlFormatter(nowrap=True)
EXT = ["tables", "attr_list", "sane_lists"]
blocos, quizzes, guardados = [], [], []


def novo_bloco(lingua, codigo):
    rotulo, lexer = ROTULOS.get(lingua, ("", None))
    h = highlight(codigo, get_lexer_by_name(lexer), fmt).rstrip("\n") if lexer else htmllib.escape(codigo)
    blocos.append({"l": lingua, "r": rotulo, "c": codigo, "h": h})
    return len(blocos) - 1


def inline(md):
    h = markdown.markdown(md.strip(), extensions=EXT)
    return re.sub(r"^<p>(.*)</p>$", r"\1", h, flags=re.S)


def novo_quiz(texto):
    perguntas, atual = [], None
    for linha in texto.splitlines():
        if linha.startswith("? "):
            atual = {"p": inline(linha[2:]), "o": [], "c": -1, "e": ""}
            perguntas.append(atual)
        elif linha.startswith(("+ ", "- ")) and atual is not None:
            if linha[0] == "+":
                atual["c"] = len(atual["o"])
            atual["o"].append(inline(linha[2:]))
        elif linha.startswith("> ") and atual is not None:
            atual["e"] += (" " if atual["e"] else "") + linha[2:]
    for p in perguntas:
        assert p["c"] >= 0 and len(p["o"]) >= 2, f"quiz sem resposta certa: {p['p']}"
        p["e"] = inline(p["e"]) if p["e"] else ""
    quizzes.append(perguntas)
    return len(quizzes) - 1


def trocar_blocos(texto):
    """Troca blocos de código por marcadores @@X n@@."""
    def bloco(m):
        lingua, codigo = (m.group(1) or "texto"), m.group(2).rstrip("\n")
        if lingua == "quiz":
            return f"\n\n@@Q{novo_quiz(codigo)}@@\n\n"
        if lingua.startswith("inicio-"):
            guardados.append({"tipo": lingua[7:], "c": codigo})
            return f"\n\n@@I{len(guardados) - 1}@@\n\n"
        if lingua == "teste":
            guardados.append({"teste": codigo})
            return f"\n\n@@T{len(guardados) - 1}@@\n\n"
        return f"\n\n@@B{novo_bloco(lingua, codigo)}@@\n\n"
    return re.sub(r"^```([\w-]*)[ \t]*\n(.*?)^```[ \t]*$", bloco, texto, flags=re.M | re.S)


CAIXAS = {"OBJETIVOS": ("objetivos", "Neste capítulo você vai aprender"), "DICA": ("dica", "Dica"),
          "ATENCAO": ("atencao", "Atenção"), "PONTE": ("ponte", "Você já sabe"),
          "EDUCA": ("educa", "No jogo educativo"), "RESUMO": ("resumo", "Resumo do capítulo")}
NIVEIS = {"Fixação": "fixacao", "Prática": "pratica", "Desafio": "desafio"}
caixas = []


def trocar_caixas(texto):
    def caixa(m):
        classe, titulo = CAIXAS[m.group(1)]
        dentro = "\n".join(re.sub(r"^> ?", "", l) for l in m.group(2).split("\n"))
        caixas.append(f'<div class="caixa caixa-{classe}"><div class="caixa-rot">{titulo}</div>{para_html(dentro)}</div>')
        return f"\n\n@@C{len(caixas) - 1}@@\n\n"
    return re.sub(r"^> \[!(\w+)\]\n((?:^>.*(?:\n|$))*)", caixa, texto, flags=re.M)


def para_html(md):
    h = markdown.markdown(md, extensions=EXT)
    for _ in range(2):
        h = re.sub(r"<p>@@C(\d+)@@</p>", lambda m: caixas[int(m.group(1))], h)
    h = re.sub(r"<p>@@B(\d+)@@</p>", r'<div class="cb" data-b="\1"></div>', h)
    h = re.sub(r"<p>@@Q(\d+)@@</p>", r'<div class="quiz" data-q="\1"></div>', h)
    h = re.sub(r"\[\[(Fixação|Prática|Desafio)\]\]",
               lambda m: f'<span class="nivel nivel-{NIVEIS[m.group(1)]}">{m.group(1)}</span>', h)
    h = h.replace("<table>", '<div class="tab"><table>').replace("</table>", "</table></div>")
    # "capítulo 8" vira link (referências à outra apostila são escritas como links normais)
    h = re.sub(r">([^<]+)<", lambda m: ">" + re.sub(
        r"\b([Cc]apítulo) (\d{1,2})\b", lambda k: f'<a href="#cap-{k.group(2)}">{k.group(1)} {k.group(2)}</a>',
        m.group(1)) + "<", h)
    return h


texto = "\n\n".join(Path(f).read_text(encoding="utf-8") for f in sorted(glob.glob(str(AQUI / "*.md"))))
respostas_md = []
texto = re.sub(r"^~~~resposta[ \t]*\n(.*?)^~~~[ \t]*$",
               lambda m: (respostas_md.append(m.group(1)), f"\n\n@@R{len(respostas_md) - 1}@@\n\n")[1],
               texto, flags=re.M | re.S)
texto = trocar_blocos(texto)
texto = trocar_caixas(texto)
respostas_html = [para_html(trocar_caixas(trocar_blocos(r))) for r in respostas_md]

capitulos, parte, n = [], None, 0
pedacos = re.split(r"^# (.+)$", texto, flags=re.M)
for i in range(1, len(pedacos), 2):
    titulo, corpo = pedacos[i].strip(), pedacos[i + 1]
    attrs = re.search(r"\{(.*)\}\s*$", titulo)
    titulo = re.sub(r"\s*\{.*\}\s*$", "", titulo)
    if attrs and "part" in attrs.group(1):
        parte = titulo
        continue
    h = para_html(corpo)
    item = {"titulo": titulo, "parte": None}
    if attrs and "nonum" in attrs.group(1):
        item["id"] = "inicio" if titulo.startswith("Como usar") else "glossario"
    else:
        n += 1
        item.update(id=f"cap-{n}", n=n, parte=parte)
        m = re.search(r'<h2 id="exercicios">.*?</h2>|<h2 class="exercicios">.*?</h2>', h)
        if m:
            partes = re.split(r"(?=<p><strong>\d+\.</strong>)", h[m.end():])
            exs, html_ex = {}, ""
            for p in partes[1:]:
                k = int(re.match(r"<p><strong>(\d+)\.</strong>", p).group(1))
                p = re.sub(r"^<p><strong>\d+\.</strong>\s*", "", p)
                dados = {}
                for tipo, idx in re.findall(r"<p>@@([IRT])(\d+)@@</p>", p):
                    if tipo == "I":
                        dados["inicio"] = guardados[int(idx)]
                    elif tipo == "T":
                        dados["teste"] = guardados[int(idx)]["teste"]
                    else:
                        dados["resposta"] = respostas_html[int(idx)]
                p = re.sub(r"\s*<p>@@[IRT]\d+@@</p>", "", p)
                if "teste" in dados:
                    assert "inicio" in dados, f"cap {n} ex {k}: teste sem inicio"
                exs[str(k)] = dados
                html_ex += f'<div class="ex" data-n="{k}"><p class="ex-t"><span class="ex-num">{k}</span>{p}</div>'
            item["html"] = (h[:m.start()] + '<section class="exercicios"><h2>Exercícios do capítulo</h2>'
                            + partes[0] + html_ex + "</section>")
            item["nex"], item["exs"] = len(exs), exs
            capitulos.append(item)
            continue
    item["html"] = h
    assert "@@" not in h, f"marcador sobrando em {titulo}: {h[h.index('@@') - 40:h.index('@@') + 20]}"
    capitulos.append(item)

for c in capitulos:
    assert "@@" not in c["html"], f"marcador sobrando em {c['titulo']}"
saida = {"capitulos": capitulos, "blocos": blocos, "quizzes": quizzes}
DESTINO.write_text(json.dumps(saida, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"{len(capitulos)} páginas, {n} capítulos, {len(blocos)} blocos, {len(quizzes)} quizzes "
      f"({sum(len(q) for q in quizzes)} perguntas), {sum(c.get('nex', 0) for c in capitulos)} exercícios "
      f"({sum(1 for c in capitulos for e in c.get('exs', {}).values() if 'teste' in e)} com teste automático), "
      f"{DESTINO.stat().st_size // 1024} KB")
