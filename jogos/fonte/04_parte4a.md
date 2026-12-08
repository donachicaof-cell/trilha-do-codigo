# Parte 4 — Jogos educativos {.part}

# Design de jogos educativos

> [!OBJETIVOS]
> - Escrever um objetivo de aprendizagem claro e testável
> - Fazer a **mecânica** do jogo ser o próprio conteúdo
> - Planejar retorno (*feedback*), dicas e dificuldade
> - Pensar no público, na sala de aula e na privacidade
> - Preencher uma ficha de design de uma página

## Jogo educativo bom não é "prova com pontinhos"

Existem dois jeitos de fazer um jogo educativo:

1. **A pergunta interrompe o jogo**: o jogador está correndo, aparece uma pergunta de matemática, ele responde e volta a correr. O jogo e o conteúdo não têm nada a ver um com o outro. O aluno aprende que a matemática é o "pedágio" chato para chegar à parte boa.
2. **A ação do jogo é o conteúdo**: para jogar bem, o jogador precisa **usar** o que está aprendendo. No Caça-Números (capítulo 12), tocar nas bolhas **é** classificar números. No jogo dos sólidos (capítulo 18), tocar **é** reconhecer as formas.

O segundo jeito ensina muito mais. Ele tem até nome: **integração intrínseca**. A pergunta-chave do design é:

> Qual **ação** o jogador vai repetir muitas vezes, e como essa ação pode **ser** a habilidade que quero ensinar?

| Conteúdo | Mecânica "pedágio" | Mecânica integrada |
|---|---|---|
| Frações | Responder "quanto é 3/4?" para abrir a porta | Encher o copo **até 3/4** para a planta crescer |
| Ângulos | Pergunta sobre ângulos entre fases | **Mirar** o canhão digitando o ângulo |
| Ortografia | Quiz no fim da fase | **Montar** a palavra pegando as letras certas no caminho |
| Geografia | "Qual a capital?" com 4 botões | **Arrastar** o avião até o estado certo no mapa |
| Cadeia alimentar | Perguntas de múltipla escolha | **Equilibrar** um ecossistema: se houver muitas raposas, os coelhos somem |

## Exemplo: Encha até a fração

Aqui, a ação (segurar para encher e soltar no ponto certo) **é** estimar frações. Repare também nas **marcas de ajuda**: nas três primeiras rodadas, o copo mostra as divisões; depois, elas somem. Essa ajuda que vai sendo retirada se chama **andaime** (*scaffolding*), como o andaime de uma obra, que é tirado quando a parede já se sustenta.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #e8f6fb; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #botoes { position: fixed; bottom: 14px; left: 0; right: 0; display: flex; gap: 12px; justify-content: center; }
  button { font-size: 19px; font-weight: bold; padding: 14px 20px; border: 0; border-radius: 14px; color: white; touch-action: none; }
  #encher { background: #0984e3; }
  #pronto { background: #00b894; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<div id="botoes"><button id="encher">💧 Segure para encher</button><button id="pronto">Pronto!</button></div>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

const FRACOES = [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8]];
let alvo, nivel = 0, enchendo = false, rodada = 0, resultado = null, totalEstrelas = 0;
function novaRodada() {
  alvo = FRACOES[Math.floor(Math.random() * FRACOES.length)];
  nivel = 0;
  resultado = null;
  rodada++;
}
novaRodada();
const comMarcas = () => rodada <= 3;      // andaime: ajuda só no começo

function estrelas(erro) {                 // erro: diferença entre o nível e a fração (0 a 1)
  if (erro <= 0.03) return 3;
  if (erro <= 0.08) return 2;
  if (erro <= 0.15) return 1;
  return 0;
}

const encher = document.getElementById("encher");
encher.addEventListener("pointerdown", () => { if (!resultado) enchendo = true; });
addEventListener("pointerup", () => (enchendo = false));
addEventListener("pointercancel", () => (enchendo = false));
document.getElementById("pronto").addEventListener("click", () => {
  if (resultado) { novaRodada(); return; }
  if (nivel === 0) return;
  const erro = Math.abs(nivel - alvo[0] / alvo[1]);
  const e = estrelas(erro);
  totalEstrelas += e;
  resultado = { erro, e };
});

function atualizar(dt) {
  if (enchendo && !resultado) nivel = Math.min(1, nivel + 0.22 * dt);
  document.getElementById("pronto").textContent = resultado ? "Próximo ▶" : "Pronto!";
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  const cl = Math.min(170, L * 0.4), ca = Math.min(300, A * 0.5);
  const cx = L / 2 - cl / 2, cy = A * 0.2;
  ctx.fillStyle = "#2d3436";
  ctx.textAlign = "center";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.fillText(`Encha até ${alvo[0]}/${alvo[1]} do copo`, L / 2, 44);
  ctx.font = "15px system-ui, sans-serif";
  ctx.fillText(`Rodada ${rodada} · ⭐ ${totalEstrelas}` + (comMarcas() ? " · com marcas de ajuda" : " · sem marcas!"), L / 2, 70);

  ctx.fillStyle = "#4fc3f7";                                      // água
  ctx.fillRect(cx, cy + ca * (1 - nivel), cl, ca * nivel);
  if (comMarcas()) {                                              // marcas: as partes do denominador
    ctx.strokeStyle = "rgba(0,0,0,.35)";
    ctx.setLineDash([6, 5]);
    for (let i = 1; i < alvo[1]; i++) {
      const y = cy + ca * (1 - i / alvo[1]);
      ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx + cl, y); ctx.stroke();
    }
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = "#2d3436";                                    // o copo
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + ca); ctx.lineTo(cx + cl, cy + ca); ctx.lineTo(cx + cl, cy - 10); ctx.stroke();

  if (resultado) {                                                // retorno que ensina
    const yAlvo = cy + ca * (1 - alvo[0] / alvo[1]);
    ctx.strokeStyle = "#d63031";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 20, yAlvo); ctx.lineTo(cx + cl + 20, yAlvo); ctx.stroke();
    ctx.fillStyle = "#d63031";
    ctx.textAlign = "left";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.fillText(`${alvo[0]}/${alvo[1]}`, cx + cl + 24, yAlvo + 5);
    ctx.textAlign = "center";
    ctx.fillStyle = "#2d3436";
    ctx.font = "bold 24px system-ui, sans-serif";
    ctx.fillText(resultado.e ? "⭐".repeat(resultado.e) : "Quase!", L / 2, cy + ca + 40);
    ctx.font = "16px system-ui, sans-serif";
    const voce = Math.round(nivel * 100), certo = Math.round((alvo[0] / alvo[1]) * 100);
    ctx.fillText(`Você encheu ${voce}% · ${alvo[0]}/${alvo[1]} é ${certo}% (a linha vermelha)`, L / 2, cy + ca + 66);
    ctx.fillText(`É dividir o copo em ${alvo[1]} partes iguais e encher ${alvo[0]}.`, L / 2, cy + ca + 88);
  }
}

let antes = performance.now();
function quadro(agora) {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  atualizar(dt);
  desenhar();
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
</script>
</body>
</html>
```

## O ciclo de aprendizagem dentro do jogo

Todo bom jogo educativo repete um ciclo curto, muitas vezes:

```trecho
desafio  →  ação do jogador  →  retorno imediato  →  ajuste (dica ou dificuldade)  →  novo desafio
```

Cada parte tem regras de ouro:

**Desafio**
- Um objetivo de cada vez, dito em poucas palavras ("Encha até 3/4").
- Começa fácil. O primeiro minuto deve dar certo.

**Retorno (*feedback*)**
- **Imediato**: logo depois da ação, não no fim da fase.
- **Explicativo**: mostra **por que** estava certo ou errado (a linha vermelha do copo, a conta com resto do capítulo 12).
- **Gentil no erro**: "Quase!" em vez de "ERRADO!". Errar faz parte de aprender.
- **Proporcional**: 3 estrelas para quase perfeito, 1 para "chegou perto". Não é só certo ou errado.

**Ajuste**
- **Dicas em degraus**: no primeiro erro, só "tente de novo"; no segundo, uma dica; no terceiro, mostre a resposta e explique. Nunca deixe o aluno travado.
- **Andaime que some**: ajuda no começo, retirada aos poucos (as marcas do copo).
- **Dificuldade que acompanha o aluno**: nem fácil demais (tédio) nem difícil demais (frustração). O capítulo 23 mostra como fazer isso automaticamente.

> [!EDUCA]
> O ponto ideal de dificuldade é aquele em que o aluno **acerta a maior parte das vezes, mas precisa se esforçar**. Uma referência prática: entre **70% e 85%** de acertos. Abaixo disso, ele se frustra; acima, se entedia.

## Motivação: cuidado com os pontos

Pontos, estrelas e medalhas ajudam, mas podem virar o foco: o aluno passa a querer **os pontos**, não aprender. Algumas regras:

- Dê pontos pelo que importa: **acertar pensando**, e não tocar rápido em tudo.
- Mostre **progresso** ("você já domina a tabuada do 2 ao 5") mais do que rankings. Rankings motivam os primeiros colocados e desanimam todos os outros.
- Dê **escolhas** (qual fase, qual personagem): elas aumentam o envolvimento.
- Sessões **curtas**: um jogo educativo para sala de aula deve funcionar bem em 5 a 10 minutos.

> [!PONTE]
> Pense na [Trilha do Código](../) e nesta apostila: o XP e o nível mostram o seu **progresso**, mas o que dá XP é **fazer** os exercícios e **ler** os capítulos. É o mesmo princípio.

## Conheça o seu público e o lugar onde ele joga

| Pergunta | Por que importa |
|---|---|
| Que idade? Já lê com fluência? | Define o tamanho dos textos, o uso de ícones e de leitura em voz alta |
| Que celular? | Aparelhos simples pedem jogos leves (capítulo 21) |
| Tem internet? | Na escola, muitas vezes não. Faça o jogo funcionar offline (capítulo 27) |
| O celular é compartilhado? | Vários alunos no mesmo aparelho: perfis simples, sem senha |
| Quanto tempo de jogo? | Uma aula tem pouco tempo: partidas curtas, que podem parar a qualquer momento |
| Joga sozinho ou em grupo? | Jogos para duplas, revezando, funcionam muito bem em sala |

## Ética e privacidade

> [!ATENCAO]
> Jogos para crianças e adolescentes exigem cuidado extra (no Brasil, a **LGPD** protege especialmente os dados de crianças e adolescentes):
> - **Não colete dados pessoais** (nome completo, foto, localização, contatos). Guarde o progresso só no próprio aparelho (`localStorage`).
> - Sem **anúncios**, sem **compras dentro do jogo**, sem **links** para fora sem aviso.
> - Sem **chat** com desconhecidos.
> - Se a escola precisar de relatórios, mostre o resultado **na tela** para o professor anotar, ou exporte um arquivo que o próprio professor guarda.

## A ficha de design de uma página

Antes de programar, preencha esta ficha. Ela cabe numa página e evita semanas de retrabalho:

```texto
NOME DO JOGO:
PÚBLICO: (idade, ano escolar, contexto)
OBJETIVO DE APRENDIZAGEM: Ao jogar, o aluno será capaz de ______ (um verbo: identificar, calcular, classificar, ordenar...)
AÇÃO PRINCIPAL: (o que o jogador faz repetidas vezes, e por que isso É o conteúdo)
RETORNO: (acerto: ___ / erro: ___ e como explica)
DICAS: (1º erro: ___ / 2º erro: ___ / 3º erro: ___)
DIFICULDADE: (o que muda: velocidade, números maiores, menos ajuda...)
SESSÃO: (quanto dura uma partida; o que acontece se parar no meio)
COMO SEI QUE ENSINOU: (pergunta antes e depois; observar alunos jogando)
ACESSIBILIDADE: (sem som, sem cor, leitura em voz alta, tamanho do toque)
FORA DO ESCOPO: (o que NÃO vou fazer na primeira versão)
```

A última linha é a mais importante para quem está começando: decida **o que fica de fora**. Um jogo pequeno e terminado ensina mais do que um jogo enorme pela metade.

```quiz
? Qual destes jogos tem a mecânica mais integrada ao conteúdo "ângulos"?
- Um jogo de corrida que para a cada fase para perguntar quanto mede um ângulo
+ Um jogo de mirar um canhão em que o jogador escolhe o ângulo do tiro
- Um quiz de ângulos com efeitos sonoros
> No canhão, acertar o alvo **é** saber estimar ângulos.

? Nas marcas do copo que somem depois da 3ª rodada, qual princípio está em uso?
- Ranking
+ Andaime (ajuda retirada aos poucos)
- Retorno proporcional
> O andaime sustenta no começo e é retirado quando o aluno já consegue sozinho.

? O aluno errou a mesma pergunta pela terceira vez. O que fazer?
- Mostrar "ERRADO" em vermelho e passar para a próxima
- Deixar tentar até acertar, sem ajuda
+ Mostrar a resposta com a explicação e voltar a essa pergunta mais tarde
> Ninguém deve ficar travado. E rever depois ajuda a fixar (capítulo 23).
```

> [!RESUMO]
> - A ação principal do jogo deve **ser** o conteúdo (integração intrínseca).
> - Ciclo: desafio → ação → retorno imediato e explicativo → ajuste → novo desafio.
> - Dicas em degraus, andaime que some, dificuldade em torno de 70% a 85% de acertos.
> - Pontos pelo que importa; progresso mais que ranking; sessões curtas.
> - Não colete dados de alunos; sem anúncios, compras ou chat.
> - Preencha a ficha de design e decida o que fica de fora.

## Exercícios {.exercicios}

**1.** [[Fixação]] Pense num conteúdo que você domina (de qualquer matéria). Descreva uma mecânica "pedágio" e uma mecânica integrada para ele.

~~~resposta
Exemplo com **verbos no passado (inglês)**:
- **Pedágio**: um jogo de plataforma em que, a cada checkpoint, aparece "Qual o passado de *go*?" com 4 opções.
- **Integrada**: o jogador é um carteiro que precisa entregar cartas às casas certas; cada casa tem um verbo no presente (*go*, *eat*, *see*) e cada carta tem a forma no passado (*went*, *ate*, *saw*). Entregar certo **é** saber o passado.
~~~

**2.** [[Prática]] Escreva `estrelas(erro)`, igual à do exemplo do copo: erro até 0,03 dá 3, até 0,08 dá 2, até 0,15 dá 1, e mais que isso dá 0.

```inicio-js
function estrelas(erro) {

}
```

```teste
igual(estrelas(0), 3, "perfeito")
igual(estrelas(0.03), 3, "no limite das 3")
igual(estrelas(0.05), 2, "duas")
igual(estrelas(0.15), 1, "no limite de 1")
igual(estrelas(0.4), 0, "longe")
```

~~~resposta
```js
function estrelas(erro) {
  if (erro <= 0.03) return 3;
  if (erro <= 0.08) return 2;
  if (erro <= 0.15) return 1;
  return 0;
}
```
~~~

**3.** [[Prática]] Escreva `dicaPara(errosSeguidos)`, que devolve o tipo de ajuda: `"nenhuma"` com 0 erros, `"tente de novo"` com 1, `"dica"` com 2, e `"mostrar resposta"` com 3 ou mais.

```inicio-js
function dicaPara(errosSeguidos) {

}
```

```teste
igual(dicaPara(0), "nenhuma", "sem erros")
igual(dicaPara(1), "tente de novo", "primeiro erro")
igual(dicaPara(2), "dica", "segundo erro")
igual(dicaPara(3), "mostrar resposta", "terceiro erro")
igual(dicaPara(7), "mostrar resposta", "muitos erros")
```

~~~resposta
```js
function dicaPara(errosSeguidos) {
  const degraus = ["nenhuma", "tente de novo", "dica", "mostrar resposta"];
  return degraus[Math.min(errosSeguidos, 3)];
}
```

Usar um array com os degraus deixa fácil acrescentar mais um no meio.
~~~

**4.** [[Prática]] No jogo do copo, seria bom aceitar respostas como "2/4" para o alvo "1/2". Escreva `simplificar(n, d)`, que devolve `[n, d]` simplificados pelo maior divisor comum (MDC). Dica: o MDC pelo algoritmo de Euclides é `mdc(a, b) = b === 0 ? a : mdc(b, a % b)`.

```inicio-js
function simplificar(n, d) {

}
```

```teste
igual(simplificar(2, 4), [1, 2], "2/4 = 1/2")
igual(simplificar(6, 9), [2, 3], "6/9 = 2/3")
igual(simplificar(3, 5), [3, 5], "já simplificada")
igual(simplificar(10, 5), [2, 1], "10/5 = 2/1")
```

~~~resposta
```js
function simplificar(n, d) {
  const mdc = (a, b) => (b === 0 ? a : mdc(b, a % b));
  const m = mdc(n, d);
  return [n / m, d / m];
}
```

O algoritmo de Euclides tem mais de 2.000 anos e continua sendo o jeito mais rápido de achar o MDC.
~~~

**5.** [[Desafio]] Preencha a ficha de design para um jogo que ensine **horas no relógio de ponteiros** para crianças de 7 a 8 anos. Capriche na ação principal e no retorno.

~~~resposta
Uma possibilidade:

```texto
NOME DO JOGO: Que horas são, Coruja?
PÚBLICO: 2º ano, 7 a 8 anos; em duplas, no celular da turma
OBJETIVO: Ao jogar, o aluno será capaz de ACERTAR os ponteiros de um relógio para uma hora dada (horas cheias, meias e quartos)
AÇÃO PRINCIPAL: arrastar os ponteiros do relógio até a hora que a coruja pede ("A coruja acorda às 7 e meia")
RETORNO: acerto: a coruja faz a atividade da hora (acorda, almoça...) com som; erro: um relógio digital pequeno mostra a hora que o aluno marcou, e o ponteiro errado pisca
DICAS: 1º erro: "olhe o ponteiro pequeno"; 2º: os números das horas brilham; 3º: o ponteiro vai sozinho, devagar, para o lugar certo
DIFICULDADE: horas cheias → meias → quartos → minutos de 5 em 5; depois, sem os números no mostrador
SESSÃO: 8 horas por partida (um "dia da coruja"), cerca de 5 minutos; pode parar a qualquer momento
COMO SEI QUE ENSINOU: 5 relógios no papel antes e depois de uma semana de uso
ACESSIBILIDADE: todas as falas da coruja com leitura em voz alta e texto; ponteiros grossos e de cores bem diferentes, também com formatos diferentes
FORA DO ESCOPO: segundos, relógio de 24 horas, fusos horários, personalização da coruja
```
~~~

# Banco de perguntas, sorteio e dificuldade adaptativa

> [!OBJETIVOS]
> - Guardar perguntas como dados (JSON) e embaralhar as alternativas
> - Sortear sem repetir, com o algoritmo Fisher-Yates e o "saco de sorteio"
> - Gerar perguntas e alternativas erradas plausíveis pelo código
> - Ajustar a dificuldade ao desempenho do aluno
> - Usar repetição espaçada (caixas de Leitner) e salvar o progresso

## Perguntas são dados

Um banco de perguntas é um array de objetos. Cada pergunta guarda tudo que o jogo precisa:

```js
const banco = [
  {
    id: "geo-01",
    tema: "geografia",
    nivel: 1,
    pergunta: "Qual é o maior bioma do Brasil?",
    certa: "Amazônia",
    erradas: ["Cerrado", "Caatinga", "Pampa"],
    explicacao: "A Amazônia ocupa cerca de metade do território brasileiro.",
  },
  {
    id: "geo-02",
    tema: "geografia",
    nivel: 2,
    pergunta: "Qual bioma brasileiro é uma das maiores planícies alagáveis do mundo?",
    certa: "Pantanal",
    erradas: ["Cerrado", "Mata Atlântica", "Pampa"],
    explicacao: "O Pantanal fica principalmente em Mato Grosso e Mato Grosso do Sul e passa parte do ano alagado.",
  },
];
console.log(banco.length, "perguntas · temas:", [...new Set(banco.map((p) => p.tema))]);
console.log(JSON.stringify(banco[0]).slice(0, 80) + "...");
```

Repare: a resposta certa fica separada das erradas (`certa` e `erradas`). Isso evita o erro clássico de guardar "a resposta é a letra B" e depois embaralhar as alternativas.

> [!DICA]
> Com o banco num arquivo `perguntas.json` separado, um professor pode criar perguntas novas **sem mexer no código**. O jogo carrega com `const banco = await (await fetch("perguntas.json")).json();`.

## Embaralhar direito: Fisher-Yates

Você já fez o `embaralhar` no capítulo 2. Agora ele ganha uso: embaralhar as alternativas a cada vez que a pergunta aparece, para o aluno não decorar a **posição** da resposta.

```js
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function montarAlternativas(p) {
  const opcoes = embaralhar([p.certa, ...p.erradas]);
  return { opcoes, indiceCerto: opcoes.indexOf(p.certa) };
}
const p = { certa: "Amazônia", erradas: ["Cerrado", "Caatinga", "Pampa"] };
for (let i = 0; i < 3; i++) {
  const m = montarAlternativas(p);
  console.log(m.opcoes.join(" | "), "→ certa na posição", m.indiceCerto);
}
```

> [!ATENCAO]
> Um atalho muito comum na internet, `lista.sort(() => Math.random() - 0.5)`, **não** embaralha de forma justa: algumas ordens saem bem mais que outras. Use Fisher-Yates.

## Sortear sem repetir: o saco de sorteio

Sortear uma pergunta qualquer a cada rodada faz algumas repetirem logo e outras quase nunca aparecerem. O jeito justo é o **saco**: embaralhe todas, tire uma por uma e, quando acabar, embaralhe de novo:

```js
class Saco {
  constructor(itens) { this.itens = itens; this.restantes = []; }
  tirar() {
    if (this.restantes.length === 0) this.restantes = embaralhar(this.itens);
    return this.restantes.pop();
  }
}
const saco = new Saco(["A", "B", "C", "D"]);
console.log(Array.from({ length: 12 }, () => saco.tirar()).join(" "));
```

Em cada grupo de 4 sorteios, cada letra aparece exatamente uma vez.

## Gerar perguntas pelo código

Para matemática, não precisa escrever as perguntas: o código gera infinitas. O segredo é criar **alternativas erradas plausíveis**, baseadas nos **erros comuns** dos alunos. Para `7 × 8`:

- somar em vez de multiplicar: 7 + 8 = 15;
- errar a tabuada por uma linha: 7 × 7 = 49 ou 7 × 9 = 63;
- trocar a ordem dos algarismos: 56 → 65.

```js
function gerarTabuada(a, b) {
  const certa = a * b;
  const candidatas = [a + b, a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b, Number(String(certa).split("").reverse().join(""))];
  const erradas = [];
  for (const c of candidatas) {
    if (c > 0 && c !== certa && !erradas.includes(c)) erradas.push(c);
    if (erradas.length === 3) break;
  }
  while (erradas.length < 3) {                      // segurança: completa com vizinhos
    const c = certa + erradas.length + 1;
    if (!erradas.includes(c)) erradas.push(c);
  }
  return { pergunta: `${a} × ${b}`, certa, erradas, explicacao: `${a} × ${b} é somar ${b} vezes o ${a}: ${certa}` };
}
console.log(gerarTabuada(7, 8));
console.log(gerarTabuada(2, 3));
```

> [!EDUCA]
> Alternativas erradas que vêm de erros reais fazem a pergunta **diagnosticar**: se o aluno marca 15 em 7 × 8, você sabe que ele confundiu multiplicação com adição, e pode dar uma explicação específica para isso.

## Dificuldade adaptativa: a escada

O jeito mais simples e eficiente: **sobe um degrau depois de 2 acertos seguidos; desce um degrau a cada erro**. Matematicamente, isso faz o aluno ficar no nível em que acerta cerca de 70% das vezes, a faixa ideal do capítulo 22.

```js
function ajustarNivel(estado, acertou, min = 1, max = 5) {
  if (acertou) {
    estado.seguidos++;
    if (estado.seguidos >= 2) { estado.nivel = Math.min(max, estado.nivel + 1); estado.seguidos = 0; }
  } else {
    estado.nivel = Math.max(min, estado.nivel - 1);
    estado.seguidos = 0;
  }
  return estado;
}
const e = { nivel: 1, seguidos: 0 };
for (const r of [true, true, true, true, false, true, true, true]) {
  ajustarNivel(e, r);
  console.log(r ? "✓" : "✗", "→ nível", e.nivel);
}
```

## Repetição espaçada: as caixas de Leitner

Para **memorizar** (tabuada, vocabulário, capitais), o mais eficiente é rever cada item **pouco antes de esquecer**. As **caixas de Leitner** fazem isso com uma regra simples:

- Todo item começa na **caixa 1**.
- Acertou: o item **sobe uma caixa**. Errou: **volta para a caixa 1**.
- A caixa 1 aparece sempre; a caixa 2, com menos frequência; a caixa 3, menos ainda...

Assim, o aluno treina muito o que não sabe e pouco o que já domina.

## Jogo: Tabuada Inteligente

Junta tudo: perguntas geradas, alternativas plausíveis embaralhadas, escada de dificuldade (o nível decide quais tabuadas entram), caixas de Leitner por fato (cada "7 × 8") e progresso salvo no aparelho. Embaixo, o painel mostra quantos fatos estão em cada caixa: é o **mapa do que o aluno sabe**.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; background: #f6f1ff; font-family: system-ui, sans-serif; color: #2d3436; display: flex; flex-direction: column; align-items: center; padding: 14px; user-select: none; -webkit-user-select: none; }
  #topo { width: 100%; max-width: 460px; display: flex; justify-content: space-between; font-size: 15px; }
  #pergunta { font-size: clamp(44px, 14vw, 72px); font-weight: 800; margin: 18px 0 10px; }
  #opcoes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 460px; }
  #opcoes button { font-size: 30px; font-weight: bold; padding: 18px 0; border: 0; border-radius: 16px; background: white; color: #2d3436; box-shadow: 0 3px 0 #d6ccef; }
  #opcoes button.certa { background: #1e7e4f; color: white; }   /* contraste de 5 : 1 com o branco */
  #opcoes button.errada { background: #b3261e; color: white; }
  #retorno { min-height: 50px; margin: 14px 0 6px; font-size: 17px; text-align: center; max-width: 460px; }
  #proxima { font-size: 18px; padding: 12px 26px; border: 0; border-radius: 12px; background: #6c5ce7; color: white; visibility: hidden; }
  #caixas { display: flex; gap: 6px; margin-top: 18px; width: 100%; max-width: 460px; }
  .caixa { flex: 1; background: white; border-radius: 10px; padding: 6px 2px; text-align: center; font-size: 12px; }
  .caixa b { display: block; font-size: 20px; }
  #zerar { margin-top: 12px; font-size: 13px; background: none; border: 0; color: #6c5ce7; text-decoration: underline; }
</style>
</head>
<body>
<div id="topo"><span id="nivel"></span><span id="placar"></span></div>
<div id="pergunta">?</div>
<div id="opcoes"></div>
<div id="retorno" aria-live="polite"></div>
<button id="proxima">Próxima ▶</button>
<div id="caixas"></div>
<button id="zerar">Apagar meu progresso</button>
<script>
// ---------- utilidades ----------
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const CHAVE = "tabuada.progresso";
function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || null; } catch (e) { return null; }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
}

// ---------- níveis: quais tabuadas entram em cada um ----------
const NIVEIS = { 1: [2, 5, 10], 2: [2, 3, 4, 5, 10], 3: [2, 3, 4, 5, 6, 9, 10], 4: [2, 3, 4, 5, 6, 7, 8, 9], 5: [3, 4, 6, 7, 8, 9] };
const CAIXAS = 5;
const PESO_DA_CAIXA = [0, 16, 8, 4, 2, 1];             // caixa 1 aparece muito mais que a caixa 5

let estado = carregar() || { nivel: 1, seguidos: 0, acertos: 0, total: 0, caixas: {} };   // caixas: { "7x8": 1..5 }
const caixaDe = (fato) => estado.caixas[fato] || 1;

// ---------- escolher o próximo fato (Leitner + nível) ----------
let ultimo = null;
function escolherFato() {
  const fatos = [];
  for (const a of NIVEIS[estado.nivel]) for (let b = 2; b <= 9; b++) fatos.push(`${a}x${b}`);
  const candidatos = fatos.filter((f) => f !== ultimo);
  const total = candidatos.reduce((s, f) => s + PESO_DA_CAIXA[caixaDe(f)], 0);
  let sorteio = Math.random() * total;                  // sorteio com pesos
  for (const f of candidatos) { sorteio -= PESO_DA_CAIXA[caixaDe(f)]; if (sorteio <= 0) return f; }
  return candidatos[0];
}

function alternativas(a, b) {
  const certa = a * b;
  const erradas = [];
  for (const c of embaralhar([a + b, a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b, certa + 10, certa - 10])) {
    if (c > 0 && c !== certa && !erradas.includes(c)) erradas.push(c);
    if (erradas.length === 3) break;
  }
  return embaralhar([certa, ...erradas]);
}

// ---------- tela ----------
const $ = (id) => document.getElementById(id);
let atual = null, respondida = false;
function mostrar() {
  const fato = escolherFato();
  ultimo = fato;
  const [a, b] = fato.split("x").map(Number);
  atual = { fato, a, b, certa: a * b };
  respondida = false;
  $("pergunta").textContent = `${a} × ${b}`;
  $("retorno").textContent = "";
  $("proxima").style.visibility = "hidden";
  $("opcoes").replaceChildren(...alternativas(a, b).map((v) => {
    const bt = document.createElement("button");
    bt.textContent = v;
    bt.onclick = () => responder(v, bt);
    return bt;
  }));
  atualizarPainel();
}
function responder(valor, botao) {
  if (respondida) return;
  respondida = true;
  const acertou = valor === atual.certa;
  estado.total++;
  // Leitner
  estado.caixas[atual.fato] = acertou ? Math.min(CAIXAS, caixaDe(atual.fato) + 1) : 1;
  // escada de dificuldade
  if (acertou) {
    estado.acertos++;
    estado.seguidos++;
    if (estado.seguidos >= 2) { estado.nivel = Math.min(5, estado.nivel + 1); estado.seguidos = 0; }
  } else {
    estado.nivel = Math.max(1, estado.nivel - 1);
    estado.seguidos = 0;
  }
  salvar();
  // retorno
  for (const bt of $("opcoes").children) {
    if (Number(bt.textContent) === atual.certa) bt.classList.add("certa");
  }
  if (acertou) {
    $("retorno").textContent = ["Isso!", "Muito bem!", "Certinho!", "Mandou bem!"][Math.floor(Math.random() * 4)];
  } else {
    botao.classList.add("errada");
    const { a, b } = atual;
    let porque = `${a} × ${b} = ${a * b}.`;
    if (valor === a + b) porque += ` Você somou (${a} + ${b} = ${valor}); na multiplicação, somamos o ${a}, ${b} vezes.`;
    else if (valor === a * (b - 1) || valor === a * (b + 1)) porque += ` ${valor} é ${a} × ${valor / a}: faltou ou sobrou um ${a}.`;
    else porque += ` Dica: ${a} × ${b} = ${a} × ${b - 1} + ${a} = ${a * (b - 1)} + ${a}.`;
    $("retorno").textContent = porque;
  }
  $("proxima").style.visibility = "visible";
  atualizarPainel();
}
function atualizarPainel() {
  $("nivel").textContent = `Nível ${estado.nivel} (tabuadas ${NIVEIS[estado.nivel].join(", ")})`;
  $("placar").textContent = estado.total ? `${Math.round((estado.acertos / estado.total) * 100)}% de ${estado.total}` : "";
  const contagem = Array(CAIXAS + 1).fill(0);
  for (const a of [2, 3, 4, 5, 6, 7, 8, 9, 10]) for (let b = 2; b <= 9; b++) contagem[caixaDe(`${a}x${b}`)]++;
  $("caixas").replaceChildren(...[1, 2, 3, 4, 5].map((c) => {
    const d = document.createElement("div");
    d.className = "caixa";
    d.innerHTML = `<b>${contagem[c]}</b>${c === 1 ? "treinar" : c === 5 ? "domina" : "caixa " + c}`;
    return d;
  }));
}
$("proxima").onclick = mostrar;
$("zerar").onclick = () => {
  if (!confirm("Apagar todo o progresso da tabuada neste aparelho?")) return;
  estado = { nivel: 1, seguidos: 0, acertos: 0, total: 0, caixas: {} };
  salvar();
  mostrar();
};
mostrar();
</script>
</body>
</html>
```

Repare no `escolherFato`: é um **sorteio com pesos**. Cada fato entra com o peso da sua caixa (16 na caixa 1, 1 na caixa 5). Some todos os pesos, sorteie um número até esse total e vá descontando: quem tem mais peso tem mais chance de ser escolhido.

> [!PONTE]
> Esta apostila guarda o seu progresso de forma parecida, no `localStorage`, como um objeto transformado em texto com `JSON.stringify`.

```quiz
? Por que guardar `certa` e `erradas` separados, em vez de "a resposta é a opção 2"?
+ Porque as alternativas vão ser embaralhadas, e a posição muda
- Porque ocupa menos memória
- Porque o JSON não aceita números
> Sabendo **qual** é a certa (e não **onde** está), o embaralhamento não estraga nada.

? Na escada "2 acertos sobem, 1 erro desce", o aluno acertou, acertou, errou. Partindo do nível 3, onde ele termina?
- Nível 5
+ Nível 3
- Nível 2
> Dois acertos levam ao 4; o erro volta para o 3.

? Nas caixas de Leitner, o que acontece com um item que o aluno errou?
- Sobe uma caixa
- Desce uma caixa
+ Volta para a caixa 1
> Volta a ser treinado com frequência até ser dominado de novo.
```

> [!RESUMO]
> - Perguntas como dados: `certa`, `erradas`, `explicacao`, `nivel`, `tema`; de preferência num JSON separado.
> - Fisher-Yates para embaralhar; o saco de sorteio evita repetições.
> - Gere perguntas pelo código, com alternativas erradas baseadas em erros comuns.
> - Escada: 2 acertos sobem, 1 erro desce (≈ 70% de acertos).
> - Leitner: acertou sobe de caixa, errou volta à 1; sorteio com pesos.
> - Salve o progresso com `JSON` no `localStorage`.

## Exercícios {.exercicios}

**1.** [[Fixação]] Num saco com 5 perguntas, quantos sorteios, no máximo, podem acontecer até a mesma pergunta aparecer duas vezes?

~~~resposta
Até **6** sorteios... e às vezes menos! Nos primeiros 5, todas aparecem uma vez. No 6º, o saco é embaralhado de novo, e a primeira tirada pode ser justamente a última que saiu. (Para evitar isso, ao reembaralhar, confira se o primeiro item é igual ao último sorteado e, se for, troque-o de lugar.)
~~~

**2.** [[Prática]] Escreva `montarAlternativas(p)`, que devolve `{ opcoes, indiceCerto }` com as alternativas embaralhadas.

```inicio-js
function montarAlternativas(p) {

}
```

```teste
const p = { certa: "Sol", erradas: ["Lua", "Marte", "Vênus"] }
const m = montarAlternativas(p)
igual([...m.opcoes].sort(), ["Lua", "Marte", "Sol", "Vênus"], "tem as 4 alternativas")
igual(m.opcoes[m.indiceCerto], "Sol", "o índice aponta para a certa")
const posicoes = new Set(Array.from({ length: 200 }, () => montarAlternativas(p).indiceCerto))
igual(posicoes.size, 4, "a certa aparece em todas as posições")
```

~~~resposta
```js
function montarAlternativas(p) {
  const opcoes = [p.certa, ...p.erradas];
  for (let i = opcoes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opcoes[i], opcoes[j]] = [opcoes[j], opcoes[i]];
  }
  return { opcoes, indiceCerto: opcoes.indexOf(p.certa) };
}
```
~~~

**3.** [[Prática]] Escreva `ajustarNivel(estado, acertou)`, com a escada do capítulo (níveis de 1 a 5). Ela muda e devolve o próprio `estado`.

```inicio-js
function ajustarNivel(estado, acertou) {

}
```

```teste
igual(ajustarNivel({ nivel: 1, seguidos: 0 }, true), { nivel: 1, seguidos: 1 }, "um acerto ainda não sobe")
igual(ajustarNivel({ nivel: 1, seguidos: 1 }, true), { nivel: 2, seguidos: 0 }, "dois acertos sobem")
igual(ajustarNivel({ nivel: 3, seguidos: 1 }, false), { nivel: 2, seguidos: 0 }, "erro desce e zera")
igual(ajustarNivel({ nivel: 1, seguidos: 0 }, false), { nivel: 1, seguidos: 0 }, "não desce de 1")
igual(ajustarNivel({ nivel: 5, seguidos: 1 }, true), { nivel: 5, seguidos: 0 }, "não passa de 5")
```

~~~resposta
```js
function ajustarNivel(estado, acertou) {
  if (acertou) {
    estado.seguidos++;
    if (estado.seguidos >= 2) {
      estado.nivel = Math.min(5, estado.nivel + 1);
      estado.seguidos = 0;
    }
  } else {
    estado.nivel = Math.max(1, estado.nivel - 1);
    estado.seguidos = 0;
  }
  return estado;
}
```
~~~

**4.** [[Prática]] Escreva `novaCaixa(caixa, acertou, maximo)`, com a regra de Leitner.

```inicio-js
function novaCaixa(caixa, acertou, maximo) {

}
```

```teste
igual(novaCaixa(1, true, 5), 2, "acertou: sobe")
igual(novaCaixa(5, true, 5), 5, "não passa do máximo")
igual(novaCaixa(4, false, 5), 1, "errou: volta à 1")
igual(novaCaixa(1, false, 5), 1, "na 1, errando, continua na 1")
```

~~~resposta
```js
function novaCaixa(caixa, acertou, maximo) {
  return acertou ? Math.min(maximo, caixa + 1) : 1;
}
```
~~~

**5.** [[Desafio]] Escreva `gerarErradas(a, b)`, que devolve **3** alternativas erradas para `a × b`: todas diferentes entre si, diferentes da certa e maiores que zero. Use as ideias do capítulo (somar, uma linha a mais ou a menos na tabuada) e complete com vizinhos se faltar.

```inicio-js
function gerarErradas(a, b) {

}
```

```teste
for (const [a, b] of [[7, 8], [2, 2], [1, 1], [9, 9], [2, 1], [10, 10]]) { const e = gerarErradas(a, b); verdade(e.length === 3 && new Set(e).size === 3 && !e.includes(a * b) && e.every((x) => Number.isInteger(x) && x > 0), `${a} × ${b}: ${e}`) }
verdade(gerarErradas(7, 8).includes(15), "7 × 8 inclui o erro de somar (15)")
```

~~~resposta
```js
function gerarErradas(a, b) {
  const certa = a * b;
  const erradas = [];
  const tentar = (c) => {
    if (erradas.length < 3 && Number.isInteger(c) && c > 0 && c !== certa && !erradas.includes(c)) erradas.push(c);
  };
  [a + b, a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b].forEach(tentar);
  for (let d = 1; erradas.length < 3; d++) {     // vizinhos: certa+1, certa-1, certa+2...
    tentar(certa + d);
    tentar(certa - d);
  }
  return erradas;
}
```

O laço final garante 3 alternativas mesmo nos casos difíceis, como `1 × 1`, em que quase todas as ideias dão números repetidos ou zero.
~~~

# Interface, HUD e acessibilidade

> [!OBJETIVOS]
> - Montar o HUD (placar, vidas, botões) em HTML por cima do jogo
> - Escolher tamanhos, contrastes e textos que todos conseguem ler
> - Não depender só de cor nem só de som
> - Ler textos em voz alta com a síntese de fala do navegador
> - Respeitar quem prefere menos movimento e guardar as preferências

## O HUD: tudo que fica "por cima"

O **HUD** (*heads-up display*) é a camada de informações e controles que fica por cima do jogo: pontos, vidas, tempo, pausa, a pergunta atual. Você já viu as duas formas de fazê-lo:

| Forma | Vantagens | Quando usar |
|---|---|---|
| Desenhado no **canvas** (capítulos 9 a 12) | Tudo num lugar só; fácil de animar junto com o jogo | Números que mudam muito, efeitos |
| **HTML + CSS** por cima (capítulos 17 a 19, 23) | Botões de verdade, texto nítido, leitores de tela entendem, fácil de estilizar | Botões, perguntas, menus, textos longos |

Para jogos educativos, o HTML costuma ser a melhor escolha para **perguntas, alternativas e explicações**: o texto fica nítido em qualquer tela, aceita o tamanho de fonte do sistema e pode ser lido por leitores de tela.

```trecho
<div id="hud">
  <span id="vidas" aria-label="3 vidas">❤️❤️❤️</span>
  <span id="pontos">0</span>
  <button id="pausa" aria-label="Pausar">⏸</button>
</div>
<div id="aviso" aria-live="polite"></div>   <!-- leitores de tela anunciam mudanças aqui -->
```

`aria-label` dá um nome falado a botões que só têm ícone. `aria-live="polite"` faz o leitor de tela anunciar o texto quando ele muda (por exemplo, "Correto! 7 × 8 = 56").

## Regras de leitura e toque

- **Texto**: no mínimo 16 px no celular; perguntas e números importantes, bem maiores (24 a 40 px).
- **Contraste**: a cor do texto e a do fundo precisam ter uma **razão de contraste de pelo menos 4,5 : 1** (regra das diretrizes de acessibilidade WCAG). Branco no amarelo claro, por exemplo, quase some.
- **Áreas de toque**: pelo menos 44 × 44 pixels, com espaço entre elas.
- **Frases curtas**, palavras do dia a dia, uma instrução de cada vez.
- **Ícone + palavra**: "⏸ Pausar" é mais claro que só "⏸".

A razão de contraste é calculada a partir da **luminância** (o quanto cada cor é clara). Experimente:

```js
function luminancia(hex) {
  const canal = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5);
}
function contraste(cor1, cor2) {
  const [a, b] = [luminancia(cor1), luminancia(cor2)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}
for (const [t, f] of [["#000000", "#ffffff"], ["#ffffff", "#ffeaa7"], ["#2d3436", "#f6f1ff"], ["#ffffff", "#00b894"], ["#ffffff", "#1e7e4f"], ["#ffffff", "#6c5ce7"]]) {
  const r = contraste(t, f);
  console.log(`${t} sobre ${f}: ${r.toFixed(2)} : 1 ${r >= 4.5 ? "✓" : "✗ pouco contraste"}`);
}
```

Repare: o branco sobre o verde `#00b894` (bonito, e muito usado em botões de "certo") dá só **2,5 : 1**. Não passa nem na regra mais branda para texto grande e em negrito (3 : 1). Um verde mais escuro, como `#1e7e4f`, dá cerca de 5 : 1 com o branco, e continua parecendo "verde de acerto". O vermelho-claro `#ff7675` tem o mesmo problema; `#b3261e` resolve.

## Não dependa só da cor, nem só do som

Cerca de **1 em cada 12 homens** tem algum tipo de daltonismo, e o mais comum confunde **vermelho e verde**, justamente as cores de "errado" e "certo". E muita gente joga **sem som**.

- Junte cor com **forma ou símbolo**: ✓ e ✗, além do verde e do vermelho.
- Todo som importante precisa de um **sinal visual** (o "+10" flutuando, a bolha tremendo).
- Toda fala precisa de **texto** (legenda).
- A vibração é sempre um **extra**, nunca a única informação.

## Ler em voz alta: síntese de fala

O navegador consegue **falar** um texto, com a voz do próprio celular. Para crianças que ainda estão aprendendo a ler, ou para alunos com dificuldade de leitura, isso muda tudo:

```trecho
function falar(texto) {
  if (!("speechSynthesis" in window)) return;     // nem todo navegador tem
  speechSynthesis.cancel();                        // para a fala anterior
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 0.95;                                // um pouco mais devagar
  speechSynthesis.speak(fala);
}
```

Como o som, a fala só funciona **depois de um toque** do jogador. Um botão 🔊 ao lado de cada pergunta é a forma mais simples.

## Movimento, tempo e preferências

- **Menos movimento**: algumas pessoas sentem enjoo ou tontura com tremores de tela, zoom e muitas partículas. O sistema avisa quem pediu menos movimento: `matchMedia("(prefers-reduced-motion: reduce)").matches`. Respeite e ofereça a opção nas configurações.
- **Tempo**: cronômetros criam pressão. Ofereça um modo **sem tempo**, principalmente para quem lê devagar.
- **Pausa** sempre disponível.
- **Guarde as preferências** no `localStorage`: ninguém quer configurar de novo a cada vez.

## Exemplo: um jogo com painel de acessibilidade

Uma pergunta de leitura com: botão de ouvir, texto grande, alto contraste, menos movimento, retorno com símbolo + cor + texto, e preferências salvas. Toque em ⚙️ para abrir as opções:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  * { box-sizing: border-box; }
  :root { --fundo: #fffaf0; --texto: #2d3436; --cartao: #ffffff; --borda: #e0d7c6; --certo: #1e7e4f; --errado: #b3261e; --destaque: #5b3cc4; --tam: 1; }
  body.contraste { --fundo: #000000; --texto: #ffffff; --cartao: #000000; --borda: #ffffff; --certo: #7dffb0; --errado: #ff9c94; --destaque: #ffe14d; }
  body { margin: 0; padding: 14px; background: var(--fundo); color: var(--texto); font-family: system-ui, sans-serif; font-size: calc(18px * var(--tam)); line-height: 1.4; }
  body.grande { --tam: 1.35; }
  button { font: inherit; color: inherit; cursor: pointer; }
  #topo { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  #cfg-bt { min-width: 48px; min-height: 48px; border-radius: 12px; border: 2px solid var(--borda); background: var(--cartao); }
  #pergunta { font-size: 1.35em; font-weight: 700; margin: 14px 0; display: flex; gap: 10px; align-items: flex-start; }
  #ouvir { min-width: 48px; min-height: 48px; border-radius: 50%; border: 2px solid var(--destaque); background: var(--cartao); flex-shrink: 0; }
  .op { display: block; width: 100%; text-align: left; margin: 10px 0; min-height: 56px; padding: 12px 14px; border-radius: 14px; border: 3px solid var(--borda); background: var(--cartao); }
  .op.certo { border-color: var(--certo); color: var(--certo); font-weight: 700; }
  .op.errado { border-color: var(--errado); color: var(--errado); font-weight: 700; }
  .op.certo::before { content: "✓ "; }
  .op.errado::before { content: "✗ "; }
  #retorno { min-height: 2.8em; margin-top: 8px; }
  .anima { animation: pulo .4s; }
  body.calmo .anima { animation: none; }
  @keyframes pulo { 50% { transform: scale(1.06); } }
  #cfg { display: none; margin-top: 12px; border: 2px solid var(--borda); background: var(--cartao); border-radius: 14px; padding: 6px 12px; }
  #cfg.aberto { display: block; }
  #cfg label { display: flex; align-items: center; gap: 10px; min-height: 48px; }
  #cfg input { width: 24px; height: 24px; }
  #proxima { margin-top: 6px; min-height: 52px; padding: 0 22px; border-radius: 14px; border: 0; background: var(--destaque); color: var(--fundo); font-weight: 700; }
</style>
</head>
<body>
<div id="topo">
  <span id="placar">Pergunta 1</span>
  <button id="cfg-bt" aria-label="Opções de acessibilidade" aria-expanded="false">⚙️</button>
</div>
<div id="cfg">
  <label><input type="checkbox" data-op="grande"> Texto grande</label>
  <label><input type="checkbox" data-op="contraste"> Alto contraste</label>
  <label><input type="checkbox" data-op="calmo"> Menos movimento</label>
  <label><input type="checkbox" data-op="lerSozinho"> Ler as perguntas sozinho</label>
</div>
<div id="pergunta"><button id="ouvir" aria-label="Ouvir a pergunta">🔊</button><span id="texto"></span></div>
<div id="opcoes"></div>
<div id="retorno" aria-live="polite"></div>
<button id="proxima" hidden>Próxima ▶</button>
<script>
const PERGUNTAS = [
  { p: "Qual palavra rima com PÃO?", certa: "MÃO", erradas: ["PÉ", "PATO"], porque: "PÃO e MÃO terminam com o mesmo som: ÃO." },
  { p: "Quantas sílabas tem a palavra BORBOLETA?", certa: "4", erradas: ["3", "5"], porque: "BOR - BO - LE - TA: quatro sílabas." },
  { p: "Qual palavra começa com o mesmo som de GATO?", certa: "GALO", erradas: ["JATO", "RATO"], porque: "GA-TO e GA-LO começam com GA." },
  { p: "Qual é o contrário de ALTO?", certa: "BAIXO", erradas: ["GRANDE", "LONGE"], porque: "Alto e baixo são opostos, como cheio e vazio." },
];
const $ = (id) => document.getElementById(id);

// ---------- preferências (salvas no aparelho) ----------
const PADRAO = { grande: false, contraste: false, calmo: matchMedia("(prefers-reduced-motion: reduce)").matches, lerSozinho: false };
let pref = PADRAO;
try { pref = Object.assign({}, PADRAO, JSON.parse(localStorage.getItem("leitura.pref")) || {}); } catch (e) {}
function aplicarPref() {
  for (const k of ["grande", "contraste", "calmo"]) document.body.classList.toggle(k, pref[k]);
  document.querySelectorAll("#cfg input").forEach((c) => (c.checked = pref[c.dataset.op]));
}
document.querySelectorAll("#cfg input").forEach((c) => c.addEventListener("change", () => {
  pref[c.dataset.op] = c.checked;
  try { localStorage.setItem("leitura.pref", JSON.stringify(pref)); } catch (e) {}
  aplicarPref();
}));
$("cfg-bt").onclick = () => {
  const aberto = $("cfg").classList.toggle("aberto");
  $("cfg-bt").setAttribute("aria-expanded", String(aberto));
};
aplicarPref();

// ---------- fala ----------
function falar(texto) {
  if (!("speechSynthesis" in window)) { $("retorno").textContent = "Este navegador não tem leitura em voz alta."; return; }
  speechSynthesis.cancel();
  const f = new SpeechSynthesisUtterance(texto);
  f.lang = "pt-BR";
  f.rate = 0.9;
  speechSynthesis.speak(f);
}

// ---------- jogo ----------
let i = 0, acertos = 0, respondeu = false;
function embaralhar(a) { a = [...a]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
function mostrar() {
  const q = PERGUNTAS[i];
  respondeu = false;
  $("placar").textContent = `Pergunta ${i + 1} de ${PERGUNTAS.length} · ✓ ${acertos}`;
  $("texto").textContent = q.p;
  $("retorno").textContent = "";
  $("proxima").hidden = true;
  $("opcoes").replaceChildren(...embaralhar([q.certa, ...q.erradas]).map((op) => {
    const b = document.createElement("button");
    b.className = "op";
    b.textContent = op;
    b.onclick = () => responder(op, b);
    return b;
  }));
  if (pref.lerSozinho) falar(q.p + ". " + [...$("opcoes").children].map((b) => b.textContent).join(", ou "));
}
function responder(op, botao) {
  if (respondeu) return;
  respondeu = true;
  const q = PERGUNTAS[i];
  const certo = op === q.certa;
  if (certo) acertos++;
  for (const b of $("opcoes").children) {
    if (b.textContent === q.certa) b.classList.add("certo", "anima");
    b.setAttribute("aria-disabled", "true");
  }
  if (!certo) botao.classList.add("errado");
  const msg = (certo ? "Isso! " : `Quase. A resposta é ${q.certa}. `) + q.porque;
  $("retorno").textContent = msg;               // aria-live anuncia para leitores de tela
  if (pref.lerSozinho) falar(msg);
  $("proxima").hidden = false;
  $("proxima").textContent = i + 1 < PERGUNTAS.length ? "Próxima ▶" : "Recomeçar ↺";
}
$("ouvir").onclick = () => falar($("texto").textContent);
$("proxima").onclick = () => { i = (i + 1) % PERGUNTAS.length; if (i === 0) acertos = 0; mostrar(); };
mostrar();
</script>
</body>
</html>
```

Repare nas técnicas do código:

- **Variáveis CSS** (`--fundo`, `--texto`...): o alto contraste só troca os valores, e todas as partes mudam juntas.
- **Escala do texto** com `--tam`: um só número aumenta tudo, inclusive os botões (que usam `em`).
- **✓ e ✗ pelo CSS** (`::before`): o símbolo aparece sempre junto com a cor.
- **Retorno com o porquê**, em texto, lido em voz alta quando a opção está ligada.
- O padrão do "menos movimento" vem do **próprio sistema** do celular.

> [!PONTE]
> Esta apostila usa as mesmas técnicas: variáveis CSS para os temas (claro, sépia, escuro), tamanho da letra ajustável e preferências salvas no aparelho. Abra os ajustes (Aa) e compare.

```quiz
? O retorno de acerto é só a alternativa ficar verde. Qual o problema?
- Nenhum
+ Pessoas com daltonismo podem não perceber; falta um símbolo ou texto
- O verde gasta mais bateria
> Junte cor, símbolo (✓) e texto ("Isso!").

? Para que serve `aria-live="polite"` na área de retorno?
+ Fazer o leitor de tela anunciar o texto quando ele muda
- Deixar o texto piscando
- Ler o texto em voz alta para todos
> É para quem usa leitor de tela. A leitura para todos é a síntese de fala (`speechSynthesis`).

? Qual a razão mínima de contraste para texto comum, pelas diretrizes WCAG?
- 2 : 1
+ 4,5 : 1
- 10 : 1
> Para texto grande e em negrito, 3 : 1.
```

> [!RESUMO]
> - HUD em HTML para perguntas, botões e textos; no canvas para efeitos e números que mudam muito.
> - Texto de 16 px ou mais, contraste ≥ 4,5 : 1, toque ≥ 44 px, frases curtas, ícone + palavra.
> - Nunca só cor, nunca só som: símbolos, legendas e sinais visuais.
> - `speechSynthesis` com `lang = "pt-BR"` lê textos em voz alta (depois de um toque).
> - Respeite `prefers-reduced-motion`, ofereça modo sem tempo e salve as preferências.

## Exercícios {.exercicios}

**1.** [[Fixação]] Liste três mudanças que tornariam a Chuva de Meteoros (capítulo 9) mais acessível.

~~~resposta
Algumas possibilidades:
1. Uma opção de **velocidade reduzida** (meteoros mais lentos) para quem tem dificuldade motora.
2. Desligar o **tremor de tela** quando `prefers-reduced-motion` estiver ativo.
3. Placar e botões em **HTML**, com `aria-label` no botão de pausa e contraste verificado.
4. Um **contorno** claro nos meteoros, para não depender só da cor contra o fundo escuro.
5. Um som diferente quando um meteoro passa **muito perto**, com um sinal visual equivalente.
~~~

**2.** [[Prática]] Escreva `contraste(cor1, cor2)` usando a fórmula do capítulo (a função `luminancia` já está no código inicial). Devolva o número arredondado com **duas casas** (use `Math.round(x * 100) / 100`).

```inicio-js
function luminancia(hex) {
  const canal = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5);
}
function contraste(cor1, cor2) {

}
```

```teste
igual(contraste("#000000", "#ffffff"), 21, "preto e branco: 21")
igual(contraste("#ffffff", "#000000"), 21, "a ordem não importa")
igual(contraste("#777777", "#ffffff"), 4.48, "cinza médio quase passa")
igual(contraste("#ffffff", "#ffffff"), 1, "mesma cor: 1")
```

~~~resposta
```js
function luminancia(hex) {
  const canal = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(1) + 0.7152 * canal(3) + 0.0722 * canal(5);
}
function contraste(cor1, cor2) {
  const l1 = luminancia(cor1), l2 = luminancia(cor2);
  const clara = Math.max(l1, l2), escura = Math.min(l1, l2);
  return Math.round(((clara + 0.05) / (escura + 0.05)) * 100) / 100;
}
```
~~~

**3.** [[Prática]] Escreva `tempoDeLeitura(texto, palavrasPorMinuto)`, que devolve quantos **segundos** a mensagem deve ficar na tela: o tempo de leitura das palavras, mais 1 segundo de folga, e no mínimo 2 segundos. Use-o para não sumir com explicações antes do aluno terminar de ler.

```inicio-js
function tempoDeLeitura(texto, palavrasPorMinuto) {

}
```

```teste
perto(tempoDeLeitura("uma duas três quatro cinco seis sete oito nove dez", 60), 11, "10 palavras a 60 por minuto: 10 s + 1")
perto(tempoDeLeitura("Isso!", 120), 2, "texto curto: mínimo de 2 s")
perto(tempoDeLeitura("  sete   vezes   oito  ", 60), 4, "espaços extras não contam como palavras")
```

~~~resposta
```js
function tempoDeLeitura(texto, palavrasPorMinuto) {
  const palavras = texto.split(" ").filter((p) => p.length > 0).length;
  const segundos = (palavras / palavrasPorMinuto) * 60 + 1;
  return Math.max(2, segundos);
}
```

Crianças em alfabetização leem algo como 30 a 60 palavras por minuto; adultos, 200 ou mais. Na dúvida, use um valor baixo, ou deixe a mensagem até o jogador tocar em "Próxima".
~~~

**4.** [[Prática]] Escreva `rotuloDasVidas(n)`, que devolve o texto para o `aria-label` do contador de vidas: `"nenhuma vida"`, `"1 vida"` ou `"N vidas"`.

```inicio-js
function rotuloDasVidas(n) {

}
```

```teste
igual(rotuloDasVidas(0), "nenhuma vida", "zero")
igual(rotuloDasVidas(1), "1 vida", "singular")
igual(rotuloDasVidas(3), "3 vidas", "plural")
```

~~~resposta
```js
function rotuloDasVidas(n) {
  if (n === 0) return "nenhuma vida";
  return n === 1 ? "1 vida" : `${n} vidas`;
}
```

Sem o `aria-label`, um leitor de tela leria "coração vermelho, coração vermelho, coração vermelho".
~~~

**5.** [[Desafio]] Acrescente ao jogo do capítulo um modo **"sem leitura"**: as alternativas também ganham um botão 🔊 cada uma, e tocar **duas vezes** numa alternativa é que responde (o primeiro toque só lê em voz alta). Assim, uma criança que ainda não lê pode jogar sozinha.

~~~resposta
No `mostrar()`, troque o `onclick` de cada alternativa:

```trecho
let tocadaAntes = null;          // fora de mostrar()

b.onclick = () => {
  if (pref.semLeitura && tocadaAntes !== b) {
    tocadaAntes = b;
    falar(op);                   // 1º toque: só lê
    for (const x of $("opcoes").children) x.style.outline = x === b ? "4px solid var(--destaque)" : "";
    return;
  }
  tocadaAntes = null;
  responder(op, b);              // 2º toque na mesma: responde
};
```

E acrescente a opção no painel:

```trecho
<label><input type="checkbox" data-op="semLeitura"> Modo sem leitura (toque 2 vezes para responder)</label>
```

Lembre de pôr `semLeitura: false` no objeto `PADRAO`.
~~~
