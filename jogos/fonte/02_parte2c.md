# Projeto: Caça-Números, um jogo educativo 2D

> [!OBJETIVOS]
> - Planejar um jogo educativo antes de programar
> - Guardar as regras do conteúdo como dados
> - Gerar desafios sorteados, com chance controlada de acerto
> - Dar retorno que **ensina**, e não só pune
> - Juntar tudo da Parte 2 num jogo completo

## 1. O plano, antes do código

Todo projeto começa com perguntas, não com código. Responda por escrito (num caderno ou no bloco de notas do celular):

| Pergunta | Resposta para o Caça-Números |
|---|---|
| O que o aluno deve aprender? | Reconhecer pares, múltiplos de 3 e de 5, e comparar números |
| Para quem? | Alunos do 3º ao 5º ano |
| Qual a ação principal? | Tocar nas bolhas com números que obedecem à regra |
| Como ele sabe se acertou? | Som, cor verde e "+10" no acerto; no erro, a bolha treme e aparece **o porquê** |
| O que deixa mais difícil? | Bolhas mais rápidas e regras novas a cada fase |
| Quando termina? | Quando as 3 vidas acabam ou quando completa a última fase |

> [!EDUCA]
> Repare na linha do erro: o jogo não diz só "errado". Ele diz "**14 não é múltiplo de 3: 14 = 3 × 4 + 2**". O erro vira uma pequena aula. Esse é o segredo de um jogo educativo que **ensina**: o retorno explica.

## 2. As regras como dados

Cada fase tem uma regra. Em vez de espalhar `if`s pelo código, cada regra vira um objeto com um **texto** para mostrar, uma função **vale(n)**, que diz se o número obedece, e uma função **porque(n)**, que explica o erro:

```js
const regras = [
  {
    texto: "Toque nos números PARES",
    vale: (n) => n % 2 === 0,
    porque: (n) => `${n} é ímpar: termina em ${n % 10}`,
  },
  {
    texto: "Toque nos MÚLTIPLOS DE 3",
    vale: (n) => n % 3 === 0,
    porque: (n) => `${n} não é múltiplo de 3: ${n} = 3 × ${Math.floor(n / 3)} + ${n % 3}`,
  },
  {
    texto: "Toque nos MÚLTIPLOS DE 5",
    vale: (n) => n % 5 === 0,
    porque: (n) => `${n} não termina em 0 nem em 5`,
  },
  {
    texto: "Toque nos MAIORES QUE 50",
    vale: (n) => n > 50,
    porque: (n) => `${n} é menor ou igual a 50`,
  },
];
for (const r of regras) {
  console.log(r.texto, "· 15 vale?", r.vale(15), r.vale(15) ? "" : "· " + r.porque(15));
}
```

Para criar uma fase nova (múltiplos de 4, números com 7 nas dezenas...) basta acrescentar um objeto. Nenhuma outra linha do jogo muda.

## 3. Sortear com chance controlada

Se os números fossem totalmente sorteados, numa fase de "múltiplos de 5" só 1 em cada 5 bolhas seria certa: o aluno passaria a maior parte do tempo esperando. Por isso o jogo decide **primeiro** se a próxima bolha vai ser certa (com 45% de chance) e depois sorteia até achar um número desse tipo:

```js
const sortear = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
function gerarNumero(regra, chanceCerta) {
  const querCerto = Math.random() < chanceCerta;
  for (let tentativa = 0; tentativa < 200; tentativa++) {
    const n = sortear(1, 99);
    if (regra.vale(n) === querCerto) return n;
  }
  return sortear(1, 99);            // segurança: nunca trava
}
const regra = { vale: (n) => n % 5 === 0 };
const amostra = Array.from({ length: 20 }, () => gerarNumero(regra, 0.45));
console.log(amostra.join(" "));
console.log("Certos:", amostra.filter((n) => regra.vale(n)).length, "de 20");
```

> [!ATENCAO]
> Laços do tipo "sorteie até achar" sempre precisam de um **limite de tentativas**. Se a regra for impossível (por exemplo, "maiores que 200" com números até 99), um `while` sem limite trava o jogo para sempre.

## 4. O jogo completo

Agora juntamos: estados (capítulo 9), game loop com `dt` (capítulo 5), toque com área generosa (capítulos 6 e 8), sons e partículas (capítulo 10), recorde salvo, e as regras como dados. Use **Tela cheia** e jogue algumas fases:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Caça-Números</title>
<style>
  body { margin: 0; overflow: hidden; background: #0b3d5c; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
// =============== CONFIGURAÇÃO (mude à vontade) ===============
const ACERTOS_POR_FASE = 6;
const VIDAS = 3;
const CHANCE_CERTA = 0.45;
const regras = [
  { texto: "PARES", vale: (n) => n % 2 === 0, porque: (n) => `${n} é ímpar: termina em ${n % 10}` },
  { texto: "MÚLTIPLOS DE 5", vale: (n) => n % 5 === 0, porque: (n) => `${n} não termina em 0 nem em 5` },
  { texto: "MÚLTIPLOS DE 3", vale: (n) => n % 3 === 0, porque: (n) => `${n} = 3 × ${Math.floor(n / 3)} + ${n % 3} (sobra ${n % 3})` },
  { texto: "MAIORES QUE 50", vale: (n) => n > 50, porque: (n) => `${n} não é maior que 50` },
  { texto: "MÚLTIPLOS DE 4", vale: (n) => n % 4 === 0, porque: (n) => `${n} = 4 × ${Math.floor(n / 4)} + ${n % 4} (sobra ${n % 4})` },
];

// =============== TELA ===============
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

// =============== SOM ===============
let audio = null;
function bip(f, d, tipo = "sine", vol = 0.18, depois = 0) {
  if (!audio) return;
  const t = audio.currentTime + depois, o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
}
const somAcerto = () => { bip(660, 0.1); bip(990, 0.18, "sine", 0.18, 0.08); };
const somErro = () => { bip(300, 0.15); bip(240, 0.3, "sine", 0.16, 0.12); };
const somFase = () => [523, 659, 784, 1047].forEach((f, i) => bip(f, 0.2, "triangle", 0.2, i * 0.1));

// =============== DADOS DA PARTIDA ===============
let estado = "menu", fase = 0, vidas = VIDAS, pontos = 0, acertosNaFase = 0;
let bolhas = [], particulas = [], textos = [], mensagem = null, ateOProximo = 0, tempoNoEstado = 0;
let recorde = 0;
try { recorde = Number(localStorage.getItem("cacanumeros.recorde")) || 0; } catch (e) {}

const sortear = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
function gerarNumero(regra) {
  const querCerto = Math.random() < CHANCE_CERTA;
  for (let i = 0; i < 200; i++) { const n = sortear(1, 99); if (regra.vale(n) === querCerto) return n; }
  return sortear(1, 99);
}
function mudarEstado(novo) { estado = novo; tempoNoEstado = 0; }
function novaPartida() {
  fase = 0; vidas = VIDAS; pontos = 0;
  iniciarFase();
}
function iniciarFase() {
  acertosNaFase = 0; bolhas = []; particulas = []; textos = []; mensagem = null; ateOProximo = 0.3;
  mudarEstado("aviso");                         // mostra a regra antes de começar
}
const regraAtual = () => regras[fase];
const velocidade = () => 55 + fase * 12;        // fica mais rápido a cada fase

// =============== EFEITOS ===============
function explodir(x, y, cor, qtd = 14) {
  for (let i = 0; i < qtd; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 160;
    particulas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 0.7, cor });
  }
}

// =============== TOQUE ===============
tela.addEventListener("pointerdown", (e) => {
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
  const x = e.clientX, y = e.clientY;
  if (estado === "menu") { novaPartida(); return; }
  if (estado === "aviso") { if (tempoNoEstado > 0.6) mudarEstado("jogando"); return; }
  if (estado === "fim" || estado === "vitoria") { if (tempoNoEstado > 1) mudarEstado("menu"); return; }
  if (estado !== "jogando") return;
  for (let i = bolhas.length - 1; i >= 0; i--) {
    const b = bolhas[i];
    if (b.saindo || Math.hypot(x - b.x, y - b.y) > b.r + 14) continue;   // área de toque generosa
    if (regraAtual().vale(b.n)) {
      b.saindo = true;
      pontos += 10 + fase * 5;
      acertosNaFase++;
      somAcerto();
      explodir(b.x, b.y, "#55efc4");
      textos.push({ x: b.x, y: b.y, t: "+" + (10 + fase * 5), vida: 1, cor: "#55efc4" });
      if (acertosNaFase >= ACERTOS_POR_FASE) {
        fase++;
        somFase();
        if (fase >= regras.length) terminar("vitoria"); else iniciarFase();
      }
    } else {
      vidas--;
      b.tremendo = 0.5;
      somErro();
      navigator.vibrate?.(60);
      mensagem = { t: regraAtual().porque(b.n), vida: 3 };     // o erro explica
      if (vidas <= 0) terminar("fim");
    }
    return;
  }
});
function terminar(como) {
  if (pontos > recorde) { recorde = pontos; try { localStorage.setItem("cacanumeros.recorde", String(recorde)); } catch (e) {} }
  mudarEstado(como);
}

// =============== ATUALIZAR ===============
function atualizar(dt) {
  tempoNoEstado += dt;
  if (estado === "jogando") {
    ateOProximo -= dt;
    if (ateOProximo <= 0) {
      ateOProximo = Math.max(0.55, 1.1 - fase * 0.1);
      const r = Math.min(38, L / 9);
      bolhas.push({ n: gerarNumero(regraAtual()), x: r + Math.random() * (L - 2 * r), y: A + r, r, oscila: Math.random() * 6, tremendo: 0, saindo: false, escala: 1 });
    }
    for (const b of bolhas) {
      b.y -= velocidade() * dt;
      b.oscila += dt * 1.5;
      b.tremendo = Math.max(0, b.tremendo - dt);
      if (b.saindo) b.escala -= dt * 6;
    }
    bolhas = bolhas.filter((b) => b.y > -b.r && b.escala > 0);
  }
  for (const p of particulas) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.vida -= dt; }
  particulas = particulas.filter((p) => p.vida > 0);
  for (const t of textos) { t.y -= 50 * dt; t.vida -= dt; }
  textos = textos.filter((t) => t.vida > 0);
  if (mensagem) { mensagem.vida -= dt; if (mensagem.vida <= 0) mensagem = null; }
}

// =============== DESENHAR ===============
function escrever(t, x, y, tam, cor = "white", alinhar = "center") {
  ctx.fillStyle = cor;
  ctx.font = `bold ${tam}px system-ui, sans-serif`;
  ctx.textAlign = alinhar;
  ctx.fillText(t, x, y);
}
function caixa(y, altura) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
  ctx.beginPath(); ctx.roundRect(16, y, L - 32, altura, 18); ctx.fill();
}
function desenhar() {
  const fundo = ctx.createLinearGradient(0, 0, 0, A);
  fundo.addColorStop(0, "#0b3d5c"); fundo.addColorStop(1, "#1e7a8c");
  ctx.fillStyle = fundo;
  ctx.fillRect(0, 0, L, A);

  if (estado === "menu") {
    escrever("🫧 Caça-Números", L / 2, A * 0.3, 32);
    escrever("Toque nas bolhas que seguem a regra", L / 2, A * 0.3 + 40, 16, "#dff9fb");
    escrever(`${regras.length} fases · ${VIDAS} vidas`, L / 2, A * 0.3 + 66, 15, "#c7ecee");
    escrever("Toque para começar", L / 2, A * 0.62, 22, "#ffeaa7");
    if (recorde) escrever(`🏆 Recorde: ${recorde}`, L / 2, A * 0.62 + 36, 16, "#ffeaa7");
    return;
  }
  for (const b of bolhas) {
    const tremor = b.tremendo > 0 ? Math.sin(b.tremendo * 60) * 6 : 0;
    const x = b.x + Math.sin(b.oscila) * 8 + tremor;
    ctx.save();
    ctx.translate(x, b.y);
    ctx.scale(Math.max(0, b.escala), Math.max(0, b.escala));
    ctx.fillStyle = b.tremendo > 0 ? "rgba(255, 118, 117, 0.85)" : "rgba(255, 255, 255, 0.22)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.beginPath(); ctx.arc(-b.r * 0.35, -b.r * 0.4, b.r * 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.textBaseline = "middle";
    escrever(String(b.n), 0, 2, b.r * 0.85);
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  }
  for (const p of particulas) { ctx.globalAlpha = Math.max(0, p.vida); ctx.fillStyle = p.cor; ctx.fillRect(p.x - 3, p.y - 3, 6, 6); }
  ctx.globalAlpha = 1;
  for (const t of textos) { ctx.globalAlpha = Math.max(0, t.vida); escrever(t.t, t.x, t.y, 22, t.cor); }
  ctx.globalAlpha = 1;

  // HUD: regra sempre visível, vidas, pontos e progresso da fase
  caixa(10, 58);
  escrever(`Fase ${fase + 1}: ${regraAtual() ? regraAtual().texto : ""}`, L / 2, 36, 18, "#ffeaa7");
  escrever("❤️".repeat(Math.max(0, vidas)), 30, 58, 13, "white", "left");
  escrever(`${pontos} pts`, L - 30, 58, 14, "white", "right");
  const prog = Math.min(1, acertosNaFase / ACERTOS_POR_FASE);
  ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(L / 2 - 60, 50, 120, 8);
  ctx.fillStyle = "#55efc4"; ctx.fillRect(L / 2 - 60, 50, 120 * prog, 8);

  if (mensagem) {
    ctx.globalAlpha = Math.min(1, mensagem.vida);
    caixa(A - 84, 60);
    escrever("💡 " + mensagem.t, L / 2, A - 48, Math.min(17, L / 26), "#ffeaa7");
    ctx.globalAlpha = 1;
  }
  if (estado === "aviso") {
    caixa(A * 0.3, 170);
    escrever(`Fase ${fase + 1} de ${regras.length}`, L / 2, A * 0.3 + 40, 18, "#c7ecee");
    escrever("Toque nos", L / 2, A * 0.3 + 76, 18);
    escrever(regraAtual().texto, L / 2, A * 0.3 + 112, Math.min(28, L / 14), "#ffeaa7");
    if (tempoNoEstado > 0.6) escrever("Toque para começar", L / 2, A * 0.3 + 150, 15, "#dff9fb");
  }
  if (estado === "fim" || estado === "vitoria") {
    caixa(A * 0.28, 190);
    escrever(estado === "vitoria" ? "🎉 Você completou tudo!" : "Fim de jogo", L / 2, A * 0.28 + 46, 24);
    escrever(`${pontos} pontos · chegou à fase ${Math.min(fase + 1, regras.length)}`, L / 2, A * 0.28 + 86, 16, "#dff9fb");
    escrever(pontos >= recorde && pontos > 0 ? "🏆 Novo recorde!" : `Recorde: ${recorde}`, L / 2, A * 0.28 + 118, 16, "#ffeaa7");
    if (tempoNoEstado > 1) escrever("Toque para voltar", L / 2, A * 0.28 + 160, 15, "#c7ecee");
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

## 5. Lendo o código como um profissional

O código tem uns 200 linhas, mas está organizado em blocos com títulos. Toque em **Ver o código** e percorra cada bloco:

1. **CONFIGURAÇÃO**: tudo que você vai querer ajustar está no topo. Mude `ACERTOS_POR_FASE` para 3 e teste as fases rapidamente.
2. **SOM**: os efeitos do capítulo 10, com nomes que dizem o que são (`somAcerto`, `somErro`).
3. **DADOS DA PARTIDA**: `novaPartida` e `iniciarFase` deixam claro o que zera a cada partida e a cada fase.
4. **TOQUE**: cada estado responde de um jeito. No estado `aviso` e no `fim`, há um tempinho antes de aceitar o toque, para o aluno **ler**.
5. **ATUALIZAR** e **DESENHAR**: separados, como sempre.

> [!DICA]
> Para descobrir como algo funciona, **quebre de propósito**: apague uma linha, mude um número, e veja o que acontece. Se o jogo parar de funcionar, toque em **Restaurar**. É assim que se aprende a ler código dos outros.

## 6. Testando com alunos de verdade

O jogo só está pronto depois de testado com quem vai jogar. Observe **sem ajudar** e anote:

- O aluno entendeu a regra sem você explicar? Se não, a tela de aviso precisa melhorar.
- Ele leu a explicação do erro? Se a mensagem some antes, aumente o tempo.
- As bolhas são rápidas demais para ler o número? Diminua `velocidade()`.
- Ele está **pensando no conteúdo** ou só tocando rápido em tudo? Se for o segundo, o erro precisa custar algo (como a vida, aqui).

> [!PONTE]
> A [Trilha do Código](../) foi feita para você aprender jogando. Agora você está do outro lado: lembre-se do que você achou fácil, difícil, chato e divertido nela, e use isso no seu jogo.

```quiz
? Por que o jogo decide primeiro se a bolha vai ser certa e só depois sorteia o número?
+ Para controlar quantas bolhas certas aparecem, em qualquer regra
- Porque é mais rápido
- Para as bolhas terem cores diferentes
> Sem isso, regras "raras" (como múltiplos de 5) teriam poucas bolhas certas.

? O que há de mais importante na mensagem de erro de um jogo educativo?
- Ser engraçada
+ Explicar por que a resposta está errada
- Aparecer em vermelho bem grande
> O erro com explicação é uma chance de aprender.

? Para criar uma fase de "múltiplos de 10", o que você precisa mudar?
- O game loop
- A função de toque
+ Só acrescentar um objeto no array `regras`
> As regras são dados. O resto do jogo funciona com qualquer regra.
```

> [!RESUMO]
> - Planeje: o que ensinar, para quem, ação principal, retorno, dificuldade e fim.
> - Regras do conteúdo como dados: `texto`, `vale(n)` e `porque(n)`.
> - Sorteie com chance controlada e sempre com limite de tentativas.
> - O erro deve explicar. Dê tempo para ler.
> - Configuração no topo; teste com alunos de verdade.

## Exercícios {.exercicios}

**1.** [[Fixação]] No Caça-Números, o que acontece se você trocar `CHANCE_CERTA` para `0.9`? E para `0.1`? Qual valor você escolheria para crianças de 8 anos?

~~~resposta
Com `0.9`, quase todas as bolhas são certas: o aluno toca em tudo sem pensar (o jogo fica fácil e ensina pouco). Com `0.1`, quase nenhuma é certa: o aluno passa o tempo esperando e se frustra. Algo entre **0,4 e 0,5** costuma funcionar bem: metade das vezes ele precisa decidir "não toco".
~~~

**2.** [[Prática]] Escreva a regra dos **múltiplos de 10**, no mesmo formato do jogo: um objeto com `texto`, `vale(n)` e `porque(n)` (a explicação deve dizer que o número não termina em 0).

```inicio-js
const multiplosDe10 = {
  texto: "MÚLTIPLOS DE 10",
  vale: (n) => false,
  porque: (n) => "",
};
```

```teste
igual(multiplosDe10.vale(30), true, "30 vale")
igual(multiplosDe10.vale(35), false, "35 não vale")
igual(multiplosDe10.vale(100), true, "100 vale")
verdade(multiplosDe10.porque(35).includes("35"), "a explicação cita o número")
verdade(multiplosDe10.porque(35).includes("0"), "a explicação fala do zero no final")
```

~~~resposta
```js
const multiplosDe10 = {
  texto: "MÚLTIPLOS DE 10",
  vale: (n) => n % 10 === 0,
  porque: (n) => `${n} não termina em 0`,
};
```
~~~

**3.** [[Prática]] Escreva `explicarDivisao(n, d)`, que devolve o texto da conta com resto, no formato `"14 = 3 × 4 + 2"`.

```inicio-js
function explicarDivisao(n, d) {

}
```

```teste
igual(explicarDivisao(14, 3), "14 = 3 × 4 + 2", "14 por 3")
igual(explicarDivisao(20, 5), "20 = 5 × 4 + 0", "divisão exata")
igual(explicarDivisao(7, 9), "7 = 9 × 0 + 7", "número menor que o divisor")
```

~~~resposta
```js
function explicarDivisao(n, d) {
  return `${n} = ${d} × ${Math.floor(n / d)} + ${n % d}`;
}
```
~~~

**4.** [[Prática]] Escreva `gerarNumero(regra, chanceCerta, min, max)`, igual à do capítulo, mas com a faixa de números como parâmetro. Os testes conferem que a chance de vir um número certo fica perto da pedida.

```inicio-js
function gerarNumero(regra, chanceCerta, min, max) {

}
```

```teste
const par = { vale: (n) => n % 2 === 0 }
const ns = Array.from({ length: 2000 }, () => gerarNumero(par, 0.3, 1, 20))
verdade(ns.every((n) => Number.isInteger(n) && n >= 1 && n <= 20), "todos inteiros entre 1 e 20")
const certos = ns.filter((n) => n % 2 === 0).length / ns.length
verdade(certos > 0.25 && certos < 0.35, "cerca de 30% são pares")
const imp = { vale: (n) => n > 1000 }
verdade(Number.isInteger(gerarNumero(imp, 1, 1, 20)), "regra impossível não trava")
```

~~~resposta
```js
function gerarNumero(regra, chanceCerta, min, max) {
  const sortear = () => Math.floor(Math.random() * (max - min + 1)) + min;
  const querCerto = Math.random() < chanceCerta;
  for (let i = 0; i < 200; i++) {
    const n = sortear();
    if (regra.vale(n) === querCerto) return n;
  }
  return sortear();
}
```
~~~

**5.** [[Desafio]] Transforme o Caça-Números num jogo de **tabuada**: a regra de cada fase é "Toque nos resultados da tabuada do N" (N de 2 a 6). Escreva as regras com um laço, em vez de uma por uma. A explicação do erro deve mostrar entre quais resultados da tabuada o número está (por exemplo, "26 está entre 4 × 6 = 24 e 4 × 7 = 28").

~~~resposta
Troque o array `regras` por:

```trecho
const regras = [];
for (let t = 2; t <= 6; t++) {
  regras.push({
    texto: `TABUADA DO ${t}`,
    vale: (n) => n % t === 0 && n / t <= 10,
    porque: (n) => {
      const q = Math.floor(n / t);
      if (n / t > 10) return `${n} passa de ${t} × 10 = ${t * 10}`;
      return `${n} está entre ${t} × ${q} = ${t * q} e ${t} × ${q + 1} = ${t * (q + 1)}`;
    },
  });
}
```

E, em `gerarNumero`, sorteie números de 1 a 70 (`sortear(1, 70)`), para os resultados possíveis aparecerem com frequência.
~~~

# Celular de verdade: tela, nitidez e orientação

> [!OBJETIVOS]
> - Deixar o canvas nítido em telas de alta densidade (`devicePixelRatio`)
> - Usar uma resolução fixa para o jogo e escalar para qualquer tela
> - Converter o toque da tela para as coordenadas do jogo
> - Lidar com orientação, entalhe (*notch*) e gestos do sistema
> - Testar e achar erros direto no celular

## Por que meu jogo está borrado?

As telas de celular têm **muito mais pixels físicos** do que o navegador mostra. Um iPhone comum informa 390 pixels de largura (`innerWidth`), mas a tela tem 1170: são **3 pixels físicos** para cada pixel "de CSS". Esse número é o `devicePixelRatio`.

Se o canvas tem 390 pixels e é esticado para 1170, tudo fica borrado. A solução: criar o canvas com `largura × dpr` pixels, deixá-lo com a largura normal no CSS e desenhar com `ctx.scale(dpr, dpr)`, para continuar usando as medidas de sempre.

Compare, à esquerda, o canvas comum e, à direita, o ajustado (a diferença aparece em celulares e telas de alta densidade; num computador comum, os dois podem parecer iguais):

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; background: #fff; font-family: system-ui, sans-serif; display: flex; gap: 8px; padding: 8px; }
  canvas { width: 46vw; height: 46vw; border: 1px solid #ccc; touch-action: none; }
  p { position: fixed; bottom: 4px; left: 8px; margin: 0; }
</style>
</head>
<body>
<canvas id="comum"></canvas>
<canvas id="nitido"></canvas>
<p id="info"></p>
<script>
function desenhar(ctx, tamanho) {
  ctx.fillStyle = "#2d3436";
  ctx.font = `${tamanho * 0.09}px system-ui, sans-serif`;
  ctx.fillText("Texto pequeno", 8, tamanho * 0.15);
  ctx.strokeStyle = "#e17055";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(tamanho / 2, tamanho * 0.6, tamanho * 0.3, 0, Math.PI * 2); ctx.stroke();
  ctx.fillText("🦊", tamanho * 0.4, tamanho * 0.65);
}
const tamanho = innerWidth * 0.46;
const dpr = window.devicePixelRatio || 1;

const c1 = document.getElementById("comum");
c1.width = tamanho;                              // só pixels de CSS: borra em telas densas
c1.height = tamanho;
desenhar(c1.getContext("2d"), tamanho);

const c2 = document.getElementById("nitido");
c2.width = Math.round(tamanho * dpr);            // pixels físicos de verdade
c2.height = Math.round(tamanho * dpr);
const ctx2 = c2.getContext("2d");
ctx2.scale(dpr, dpr);                            // continua desenhando nas medidas de CSS
desenhar(ctx2, tamanho);

document.getElementById("info").textContent = `devicePixelRatio deste aparelho: ${dpr}`;
</script>
</body>
</html>
```

> [!ATENCAO]
> Mais pixels também significam mais trabalho. Com `dpr` 3, o canvas tem **9 vezes** mais pixels. Em jogos pesados, limite: `const dpr = Math.min(devicePixelRatio, 2)`. A diferença entre 2 e 3 quase não se vê, mas a bateria sente.

## Resolução fixa: o jogo igual em qualquer tela

Até aqui, o jogo usava o tamanho da janela. Mas isso cria problemas: num celular largo, o jogador vê mais do mundo; num estreito, os botões ficam espremidos. Muitos jogos usam uma **resolução lógica fixa** (por exemplo, 360 × 640, em pé) e **escalam** para caber na tela, deixando faixas nas bordas se a proporção for diferente (o *letterbox*).

A conta da escala é: o menor entre "quanto cabe na largura" e "quanto cabe na altura".

```js
function escalaParaCaber(telaL, telaA, jogoL, jogoA) {
  return Math.min(telaL / jogoL, telaA / jogoA);
}
console.log(escalaParaCaber(390, 844, 360, 640));    // celular em pé
console.log(escalaParaCaber(844, 390, 360, 640));    // o mesmo celular deitado
console.log(escalaParaCaber(1280, 720, 360, 640));   // computador
```

E o toque precisa fazer a conta **ao contrário**: tirar a margem e dividir pela escala. Toque no palco: o jogo sempre tem 360 × 640, centralizado, e o círculo vai exatamente onde você tocou. Gire o celular (ou mude o tamanho da janela) para ver as faixas:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style> body { margin: 0; overflow: hidden; background: #111; font-family: system-ui, sans-serif; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const JOGO_L = 360, JOGO_A = 640;                 // resolução lógica fixa
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let escala = 1, margemX = 0, margemY = 0, dpr = 1;

function ajustar() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  tela.width = innerWidth * dpr;
  tela.height = innerHeight * dpr;
  tela.style.width = innerWidth + "px";
  tela.style.height = innerHeight + "px";
  escala = Math.min(innerWidth / JOGO_L, innerHeight / JOGO_A);
  margemX = (innerWidth - JOGO_L * escala) / 2;
  margemY = (innerHeight - JOGO_A * escala) / 2;
}
addEventListener("resize", ajustar);
ajustar();

// tela -> jogo: tira a margem e divide pela escala
function paraJogo(e) {
  return { x: (e.clientX - margemX) / escala, y: (e.clientY - margemY) / escala };
}
let toque = { x: 180, y: 320 };
tela.addEventListener("pointerdown", (e) => (toque = paraJogo(e)));
tela.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") toque = paraJogo(e); });

function quadro() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);            // zera transformações
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, tela.width, tela.height);
  // daqui para baixo, tudo em coordenadas do JOGO (0..360, 0..640)
  ctx.setTransform(dpr * escala, 0, 0, dpr * escala, dpr * margemX, dpr * margemY);
  ctx.fillStyle = "#74b9ff";
  ctx.fillRect(0, 0, JOGO_L, JOGO_A);
  ctx.fillStyle = "#0984e3";
  for (let x = 0; x <= JOGO_L; x += 60) ctx.fillRect(x, 0, 1, JOGO_A);
  for (let y = 0; y <= JOGO_A; y += 60) ctx.fillRect(0, y, JOGO_L, 1);
  ctx.fillStyle = "#d63031";
  ctx.beginPath(); ctx.arc(toque.x, toque.y, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2d3436";
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.fillText(`jogo: ${toque.x.toFixed(0)}, ${toque.y.toFixed(0)}`, 12, 30);
  ctx.font = "14px system-ui, sans-serif";
  ctx.fillText(`escala ${escala.toFixed(2)} · dpr ${dpr}`, 12, 52);
  ctx.fillText("Este retângulo é sempre 360 × 640", 12, 620);
  requestAnimationFrame(quadro);
}
quadro();
</script>
</body>
</html>
```

`setTransform(a, b, c, d, e, f)` define de uma vez a escala (`a` e `d`) e o deslocamento (`e` e `f`), em vez de acumular `scale` e `translate`. Por isso ele é usado no começo de cada quadro.

> [!DICA]
> Quando usar cada um? Resolução **fixa** é melhor para jogos de quebra-cabeça, cartas e perguntas, em que tudo precisa caber e ficar no mesmo lugar. Resolução **da janela** é boa para jogos de mundo aberto, em que ver mais do mapa não atrapalha.

## Em pé ou deitado?

Na web, você **não consegue** travar a orientação no iPhone (só em tela cheia no Android, com `screen.orientation.lock`). O jeito mais confiável é: projete o jogo para uma orientação e, se o celular estiver na outra, mostre um aviso pedindo para girar.

```trecho
const deitado = () => innerWidth > innerHeight;

// no desenhar:
if (deitado()) {
  desenharAviso("📱↻ Gire o celular para ficar em pé");
  return;
}
```

Quando o jogo for instalado como app (capítulo 27), o `manifest.json` pode pedir a orientação com `"orientation": "portrait"`.

## Entalhe, barras e gestos do sistema

- **Entalhe e cantos arredondados**: com `viewport-fit=cover` na meta tag `viewport`, o jogo ocupa a tela toda, inclusive atrás do entalhe. Para não pôr botões lá, use no CSS as margens seguras: `padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);`.
- **Gesto de voltar**: no Android e no iPhone, arrastar a partir da borda da tela pode voltar a página. Não coloque controles **colados** nas bordas laterais.
- **Toque longo e seleção**: no CSS do `body`, `user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;` evita que segurar o dedo selecione texto ou abra menus.
- **Zoom com dois toques**: o `touch-action: none` no canvas já resolve.

## Tela cheia

```trecho
function telaCheia() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
}
botaoTelaCheia.addEventListener("click", telaCheia);
```

Funciona no Android e no computador, sempre a partir de um toque. No **iPhone**, o Safari não deixa páginas entrarem em tela cheia; a saída é **instalar o jogo na tela de início** (como você fez com esta apostila): aberto pelo ícone, ele já aparece sem a barra do navegador.

## Achando erros no celular

No computador, o console do navegador mostra os erros. No celular, ele não aparece. Algumas saídas:

1. **Teste aqui na apostila**: os palcos mostram os erros e o `console.log` logo abaixo do jogo, com o número da linha.
2. **Mostre os erros na própria tela** do seu jogo, enquanto desenvolve:

```trecho
addEventListener("error", (e) => {
  const caixa = document.createElement("pre");
  caixa.style.cssText = "position:fixed;left:0;right:0;bottom:0;margin:0;background:#c0392b;color:#fff;padding:8px;font-size:12px;white-space:pre-wrap;z-index:99";
  caixa.textContent = `Erro: ${e.message} (linha ${e.lineno})`;
  document.body.append(caixa);
});
```

3. **Depuração remota**: ligando o celular no computador por cabo, o Chrome (com Android) e o Safari (com iPhone, a partir de um Mac) mostram o console do celular no computador.

```quiz
? Num celular com `devicePixelRatio` 3, quantos pixels de largura deve ter o canvas que ocupa 400 pixels de CSS, para ficar nítido?
- 400
+ 1200
- 133
> Largura em CSS × dpr. E no CSS ele continua com 400px.

? Na resolução fixa, o toque chegou em `clientX = 100`, a margem é 20 e a escala é 2. Qual o x no jogo?
+ 40
- 60
- 220
> (100 − 20) ÷ 2 = 40.

? Como travar o jogo "em pé" no Safari do iPhone, numa página comum?
- Com `screen.orientation.lock("portrait")`
+ Não dá; mostre um aviso pedindo para girar (ou use o manifest quando instalado)
- Com `touch-action: none`
> O Safari não permite travar a orientação de páginas comuns.
```

> [!RESUMO]
> - Canvas nítido: tamanho × `devicePixelRatio` e `ctx.scale(dpr, dpr)`. Limite a 2.
> - Resolução fixa: escala = menor entre `telaL/jogoL` e `telaA/jogoA`; centralize com margens.
> - Toque para o jogo: `(clientX − margem) ÷ escala`.
> - Orientação: aviso para girar; `manifest` quando instalado.
> - Cuidado com entalhe, bordas e gestos do sistema. Mostre erros na tela enquanto desenvolve.

## Exercícios {.exercicios}

**1.** [[Fixação]] Um jogo com resolução fixa 360 × 640 roda num celular deitado com tela de 800 × 360. Qual será a escala? Onde aparecem as faixas?

~~~resposta
Escala = menor entre 800 ÷ 360 ≈ 2,22 e 360 ÷ 640 ≈ 0,56. Então **0,56**: o jogo fica com 202 × 360 pixels, bem pequeno, com faixas **grandes dos lados**. Por isso jogos "em pé" devem pedir para girar o celular quando ele está deitado.
~~~

**2.** [[Prática]] Escreva `escalaParaCaber(telaL, telaA, jogoL, jogoA)`.

```inicio-js
function escalaParaCaber(telaL, telaA, jogoL, jogoA) {

}
```

```teste
igual(escalaParaCaber(720, 1280, 360, 640), 2, "o dobro, exato")
igual(escalaParaCaber(720, 2000, 360, 640), 2, "tela mais comprida: limita pela largura")
igual(escalaParaCaber(1000, 640, 360, 640), 1, "tela larga: limita pela altura")
```

~~~resposta
```js
function escalaParaCaber(telaL, telaA, jogoL, jogoA) {
  return Math.min(telaL / jogoL, telaA / jogoA);
}
```
~~~

**3.** [[Prática]] Escreva `telaParaJogo(px, py, escala, margemX, margemY)`, que converte um toque da tela para coordenadas do jogo e devolve `{ x, y }`.

```inicio-js
function telaParaJogo(px, py, escala, margemX, margemY) {

}
```

```teste
igual(telaParaJogo(100, 50, 2, 20, 10), { x: 40, y: 20 }, "tira a margem e divide pela escala")
igual(telaParaJogo(0, 0, 1, 0, 0), { x: 0, y: 0 }, "sem escala nem margem")
igual(telaParaJogo(10, 10, 2, 20, 20), { x: -5, y: -5 }, "na faixa: fica negativo (fora do jogo)")
```

~~~resposta
```js
function telaParaJogo(px, py, escala, margemX, margemY) {
  return { x: (px - margemX) / escala, y: (py - margemY) / escala };
}
```

Um toque nas faixas pretas dá coordenadas fora de 0 a 360 (ou 0 a 640). Teste isso e ignore esses toques, se for o caso.
~~~

**4.** [[Prática]] Escreva `tamanhoDoCanvas(larguraCSS, alturaCSS, dpr, dprMaximo)`, que devolve `{ largura, altura }` em pixels físicos, arredondados, usando o menor entre `dpr` e `dprMaximo`.

```inicio-js
function tamanhoDoCanvas(larguraCSS, alturaCSS, dpr, dprMaximo) {

}
```

```teste
igual(tamanhoDoCanvas(390, 844, 3, 2), { largura: 780, altura: 1688 }, "limita o dpr a 2")
igual(tamanhoDoCanvas(400, 300, 1.5, 2), { largura: 600, altura: 450 }, "dpr 1,5")
igual(tamanhoDoCanvas(333, 333, 1.5, 2), { largura: 500, altura: 500 }, "arredonda")
```

~~~resposta
```js
function tamanhoDoCanvas(larguraCSS, alturaCSS, dpr, dprMaximo) {
  const d = Math.min(dpr, dprMaximo);
  return { largura: Math.round(larguraCSS * d), altura: Math.round(alturaCSS * d) };
}
```
~~~

**5.** [[Desafio]] Pegue o exemplo da resolução fixa e acrescente: se a tela estiver deitada, em vez do jogo, mostre um fundo escuro com a mensagem "Gire o celular" e um ícone de celular desenhado (um retângulo de cantos redondos) girando devagar.

~~~resposta
No começo do `quadro()`, depois de pintar o fundo:

```trecho
if (innerWidth > innerHeight) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);           // coordenadas de CSS
  ctx.save();
  ctx.translate(innerWidth / 2, innerHeight / 2 - 30);
  ctx.rotate(Math.sin(performance.now() / 600) * 0.8);   // balança de um lado para o outro
  ctx.strokeStyle = "white";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-22, -38, 44, 76, 8); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "white";
  ctx.font = "bold 20px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Gire o celular", innerWidth / 2, innerHeight / 2 + 50);
  ctx.textAlign = "left";
  requestAnimationFrame(quadro);
  return;
}
```
~~~
