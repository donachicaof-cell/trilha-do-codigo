# Colisões: quando as coisas se encostam

> [!OBJETIVOS]
> - Testar se um ponto está dentro de um retângulo ou círculo
> - Testar colisão entre retângulos (AABB), entre círculos e entre círculo e retângulo
> - Empurrar o personagem para fora de uma parede (resolver a colisão)
> - Escolher caixas de colisão justas para o jogador

## Por que formas simples?

O desenho do personagem pode ser complicado, mas para testar colisões o jogo finge que ele é uma forma simples: um **retângulo** ou um **círculo**. Essa forma invisível é a **caixa de colisão** (*hitbox*). Os testes com formas simples são rápidos e fáceis, e o jogador quase nunca percebe a diferença.

## Retângulo com retângulo (AABB)

Dois retângulos alinhados com a tela (sem girar) se tocam quando se sobrepõem **no eixo x e no eixo y ao mesmo tempo**. O nome técnico é AABB (*axis-aligned bounding box*, caixa alinhada aos eixos).

```js
function colidemRetangulos(a, b) {
  return a.x < b.x + b.l &&   // a começa antes de b terminar (em x)
         a.x + a.l > b.x &&   // a termina depois de b começar (em x)
         a.y < b.y + b.a &&   // o mesmo em y
         a.y + a.a > b.y;
}
const heroi = { x: 10, y: 10, l: 30, a: 30 };
const caixa = { x: 35, y: 20, l: 40, a: 40 };
const longe = { x: 100, y: 10, l: 20, a: 20 };
console.log("herói e caixa:", colidemRetangulos(heroi, caixa));
console.log("herói e longe:", colidemRetangulos(heroi, longe));
```

## Círculo com círculo

Dois círculos se tocam quando a distância entre os centros é **menor que a soma dos raios**:

```js
function colidemCirculos(a, b) {
  const dist = Math.hypot(b.x - a.x, b.y - a.y);
  return dist < a.r + b.r;
}
console.log(colidemCirculos({ x: 0, y: 0, r: 10 }, { x: 15, y: 0, r: 10 }));   // true: 15 < 20
console.log(colidemCirculos({ x: 0, y: 0, r: 10 }, { x: 25, y: 0, r: 10 }));   // false
```

## Círculo com retângulo

O truque: ache o ponto do retângulo **mais perto** do centro do círculo, prendendo (com `clamp`) o centro dentro do retângulo. Se esse ponto estiver a menos de um raio do centro, eles se tocam.

Arraste as formas no palco. Elas ficam vermelhas quando colidem, e o ponto amarelo mostra o "ponto mais perto":

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #f5f6fa; font-family: sans-serif; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const formas = [
  { tipo: "ret", x: 60, y: 60, l: 120, a: 70 },
  { tipo: "ret", x: 220, y: 200, l: 80, a: 110 },
  { tipo: "circ", x: 120, y: 260, r: 40 },
  { tipo: "circ", x: 300, y: 90, r: 30 },
];

function colide(a, b) {
  if (a.tipo === "ret" && b.tipo === "ret")
    return a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.a && a.y + a.a > b.y;
  if (a.tipo === "circ" && b.tipo === "circ")
    return Math.hypot(b.x - a.x, b.y - a.y) < a.r + b.r;
  const c = a.tipo === "circ" ? a : b;
  const r = a.tipo === "ret" ? a : b;
  const px = clamp(c.x, r.x, r.x + r.l);       // ponto do retângulo mais perto do círculo
  const py = clamp(c.y, r.y, r.y + r.a);
  return Math.hypot(c.x - px, c.y - py) < c.r;
}

function contem(f, x, y) {
  return f.tipo === "ret" ? x >= f.x && x <= f.x + f.l && y >= f.y && y <= f.y + f.a
                          : Math.hypot(x - f.x, y - f.y) <= f.r;
}

let pega = null, dx = 0, dy = 0;
tela.addEventListener("pointerdown", (e) => {
  for (let i = formas.length - 1; i >= 0; i--) {       // de cima para baixo
    if (contem(formas[i], e.clientX, e.clientY)) {
      pega = formas[i]; dx = pega.x - e.clientX; dy = pega.y - e.clientY;
      tela.setPointerCapture(e.pointerId);
      return;
    }
  }
});
tela.addEventListener("pointermove", (e) => { if (pega) { pega.x = e.clientX + dx; pega.y = e.clientY + dy; } });
tela.addEventListener("pointerup", () => (pega = null));

function quadro() {
  ctx.clearRect(0, 0, L, A);
  for (const f of formas) {
    const bateu = formas.some((g) => g !== f && colide(f, g));
    ctx.fillStyle = bateu ? "rgba(214, 48, 49, 0.7)" : "rgba(9, 132, 227, 0.6)";
    ctx.beginPath();
    if (f.tipo === "ret") ctx.rect(f.x, f.y, f.l, f.a);
    else ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#fdcb6e";                            // pontos mais próximos
  for (const c of formas.filter((f) => f.tipo === "circ"))
    for (const r of formas.filter((f) => f.tipo === "ret")) {
      ctx.beginPath();
      ctx.arc(clamp(c.x, r.x, r.x + r.l), clamp(c.y, r.y, r.y + r.a), 4, 0, Math.PI * 2);
      ctx.fill();
    }
  ctx.fillStyle = "#2d3436";
  ctx.font = "16px sans-serif";
  ctx.fillText("Arraste as formas", 10, 22);
  requestAnimationFrame(quadro);
}
quadro();
</script>
</body>
</html>
```

## Detectar é metade: agora, resolver

Saber que o herói encostou numa moeda basta: some com a moeda e conte o ponto. Mas, com uma **parede**, não basta saber; é preciso **empurrar o herói para fora**, senão ele a atravessa.

O jeito mais simples para jogos vistos de cima: mova **um eixo de cada vez**. Primeiro mova em x e, se bater, volte para a borda da parede; depois faça o mesmo em y. Assim o herói "desliza" encostado na parede, em vez de grudar nela.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #ffeaa7; font-family: sans-serif; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

const paredes = [
  { x: 120, y: 60, l: 30, a: 200 },
  { x: 150, y: 230, l: 160, a: 30 },
  { x: 260, y: 40, l: 120, a: 30 },
];
const moedas = [{ x: 200, y: 150, pega: false }, { x: 330, y: 150, pega: false }, { x: 60, y: 300, pega: false }];
const heroi = { x: 40, y: 40, l: 28, a: 28, vel: 180 };
let pontos = 0;
let alvo = null;                                       // anda até onde o dedo está
tela.addEventListener("pointerdown", (e) => (alvo = { x: e.clientX, y: e.clientY }));
tela.addEventListener("pointermove", (e) => { if (alvo) alvo = { x: e.clientX, y: e.clientY }; });
tela.addEventListener("pointerup", () => (alvo = null));

const colide = (a, b) => a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.a && a.y + a.a > b.y;

function moverEixo(eixo, quanto) {
  heroi[eixo] += quanto;
  for (const p of paredes) {
    if (!colide(heroi, p)) continue;
    if (eixo === "x") heroi.x = quanto > 0 ? p.x - heroi.l : p.x + p.l;   // encosta na borda certa
    else heroi.y = quanto > 0 ? p.y - heroi.a : p.y + p.a;
  }
}

function atualizar(dt) {
  if (alvo) {
    const dx = alvo.x - (heroi.x + heroi.l / 2), dy = alvo.y - (heroi.y + heroi.a / 2);
    const d = Math.hypot(dx, dy);
    if (d > 4) {
      moverEixo("x", (dx / d) * heroi.vel * dt);       // um eixo de cada vez
      moverEixo("y", (dy / d) * heroi.vel * dt);
    }
  }
  for (const m of moedas) {
    if (!m.pega && colide(heroi, { x: m.x - 10, y: m.y - 10, l: 20, a: 20 })) { m.pega = true; pontos++; }
  }
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#6d4c41";
  for (const p of paredes) ctx.fillRect(p.x, p.y, p.l, p.a);
  ctx.font = "22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const m of moedas) if (!m.pega) ctx.fillText("🪙", m.x, m.y);
  ctx.fillStyle = "#0984e3";
  ctx.fillRect(heroi.x, heroi.y, heroi.l, heroi.a);
  ctx.textAlign = "left";
  ctx.fillStyle = "#2d3436";
  ctx.font = "16px sans-serif";
  ctx.fillText(`Moedas: ${pontos}/3 · segure o dedo onde quer ir`, 10, 16);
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

Toque do outro lado da parede: o herói vai até ela e desliza, sem atravessar.

> [!ATENCAO]
> Objetos muito rápidos podem **atravessar** paredes finas: num quadro estão antes, no seguinte já estão depois, e em nenhum dos dois se sobrepõem. Soluções simples: paredes mais grossas, limite de velocidade, ou dividir o movimento em passos menores quando a velocidade for alta.

## Muitos objetos: cuidado com a conta

Testar cada objeto contra todos os outros custa muito: com 100 objetos são quase 5.000 testes por quadro. Na maioria dos jogos você só precisa testar **grupos que interessam**: tiros contra inimigos, herói contra moedas, herói contra paredes. Tiros não precisam ser testados contra moedas. Se mesmo assim ficar pesado, divida a tela em uma **grade** e só teste objetos que estão na mesma célula ou em células vizinhas.

## Caixas justas para o jogador

> [!DICA]
> Faça a caixa de colisão do herói **um pouco menor** que o desenho, e a dos itens bons (moedas, vidas) **um pouco maior**. Assim, quando o jogador "quase" encostou num inimigo, ele escapa; e quando "quase" pegou a moeda, ele pega. O jogador sente que o jogo é justo, mesmo sendo, na verdade, generoso.

> [!EDUCA]
> Em jogos educativos de "tocar na resposta certa", a área de toque deve ser **bem maior** que o desenho, principalmente para crianças. Errar a resposta porque o dedo pegou do lado ensina a coisa errada: que o jogo é injusto.

```quiz
? Dois círculos de raio 10 estão com os centros a 18 pixels de distância. Eles colidem?
+ Sim
- Não
> A soma dos raios é 20, e 18 é menor que 20.

? No teste AABB, quantas comparações precisam ser verdadeiras para haver colisão?
- Uma
- Duas
+ Quatro
> Sobreposição em x (duas comparações) **e** em y (mais duas).

? Por que mover um eixo de cada vez ao bater em paredes?
- Porque o JavaScript não move os dois ao mesmo tempo
+ Para saber de que lado o herói bateu e deixá-lo deslizar pela parede
- Para o jogo ficar mais rápido
> Sabendo o eixo, dá para encostar o herói na borda certa da parede.
```

> [!RESUMO]
> - Use formas simples (retângulos e círculos) como caixas de colisão.
> - AABB: sobreposição em x **e** em y. Círculos: distância < soma dos raios.
> - Círculo e retângulo: `clamp` acha o ponto mais perto.
> - Paredes: mova um eixo de cada vez e encoste na borda.
> - Teste só os grupos que interessam; seja generoso com o jogador.

## Exercícios {.exercicios}

**1.** [[Fixação]] Um herói `{ x: 0, y: 0, l: 20, a: 20 }` e uma caixa `{ x: 20, y: 0, l: 20, a: 20 }` estão encostados lado a lado. A função `colidemRetangulos` do capítulo diz que eles colidem? Por quê?

~~~resposta
**Não.** O teste `a.x + a.l > b.x` vira `20 > 20`, que é falso. Encostar exatamente na borda não conta como sobreposição. Isso é bom: um herói parado ao lado de uma parede não fica "colidindo" o tempo todo.
~~~

**2.** [[Prática]] Escreva `colidemRetangulos(a, b)` para retângulos `{ x, y, l, a }`.

```inicio-js
function colidemRetangulos(a, b) {

}
```

```teste
igual(colidemRetangulos({ x: 0, y: 0, l: 10, a: 10 }, { x: 5, y: 5, l: 10, a: 10 }), true, "sobrepostos")
igual(colidemRetangulos({ x: 0, y: 0, l: 10, a: 10 }, { x: 20, y: 0, l: 10, a: 10 }), false, "separados em x")
igual(colidemRetangulos({ x: 0, y: 0, l: 10, a: 10 }, { x: 0, y: 30, l: 10, a: 10 }), false, "separados em y")
igual(colidemRetangulos({ x: 0, y: 0, l: 100, a: 100 }, { x: 40, y: 40, l: 5, a: 5 }), true, "um dentro do outro")
igual(colidemRetangulos({ x: 0, y: 0, l: 10, a: 10 }, { x: 10, y: 0, l: 10, a: 10 }), false, "só encostando")
```

~~~resposta
```js
function colidemRetangulos(a, b) {
  return a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.a && a.y + a.a > b.y;
}
```
~~~

**3.** [[Prática]] Escreva `colidemCirculos(a, b)` para círculos `{ x, y, r }`.

```inicio-js
function colidemCirculos(a, b) {

}
```

```teste
igual(colidemCirculos({ x: 0, y: 0, r: 10 }, { x: 15, y: 0, r: 10 }), true, "próximos")
igual(colidemCirculos({ x: 0, y: 0, r: 10 }, { x: 30, y: 0, r: 10 }), false, "longe")
igual(colidemCirculos({ x: 0, y: 0, r: 5 }, { x: 6, y: 8, r: 6 }), true, "na diagonal: distância 10, raios somam 11")
```

~~~resposta
```js
function colidemCirculos(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y) < a.r + b.r;
}
```
~~~

**4.** [[Prática]] Escreva `circuloERetangulo(c, r)`, usando o truque do ponto mais perto.

```inicio-js
function circuloERetangulo(c, r) {

}
```

```teste
const ret = { x: 10, y: 10, l: 40, a: 20 }
igual(circuloERetangulo({ x: 30, y: 20, r: 5 }, ret), true, "centro dentro do retângulo")
igual(circuloERetangulo({ x: 5, y: 20, r: 6 }, ret), true, "encostando pela esquerda")
igual(circuloERetangulo({ x: 0, y: 20, r: 6 }, ret), false, "longe pela esquerda")
igual(circuloERetangulo({ x: 55, y: 35, r: 6 }, ret), false, "perto da quina, mas sem tocar (distância 7,07)")
igual(circuloERetangulo({ x: 54, y: 34, r: 6 }, ret), true, "na quina (distância 5,66)")
```

~~~resposta
```js
function circuloERetangulo(c, r) {
  const px = Math.max(r.x, Math.min(r.x + r.l, c.x));
  const py = Math.max(r.y, Math.min(r.y + r.a, c.y));
  return Math.hypot(c.x - px, c.y - py) < c.r;
}
```
~~~

**5.** [[Desafio]] Escreva `pegarMoedas(heroi, moedas)`: recebe o herói (círculo `{ x, y, r }`) e um array de moedas (círculos), e devolve `{ restantes, pegas }`, em que `restantes` são as moedas que não encostam no herói e `pegas` é quantas encostaram.

```inicio-js
function pegarMoedas(heroi, moedas) {

}
```

```teste
const h = { x: 0, y: 0, r: 10 }
const ms = [{ x: 5, y: 0, r: 4 }, { x: 100, y: 0, r: 4 }, { x: 0, y: -12, r: 4 }]
const res = pegarMoedas(h, ms)
igual(res.pegas, 2, "pegou duas")
igual(res.restantes, [{ x: 100, y: 0, r: 4 }], "sobrou a de longe")
igual(pegarMoedas(h, []), { restantes: [], pegas: 0 }, "sem moedas")
```

~~~resposta
```js
function pegarMoedas(heroi, moedas) {
  const encosta = (m) => Math.hypot(m.x - heroi.x, m.y - heroi.y) < m.r + heroi.r;
  const restantes = moedas.filter((m) => !encosta(m));
  return { restantes, pegas: moedas.length - restantes.length };
}
```
~~~

# Cenas, estados e fases

> [!OBJETIVOS]
> - Organizar o jogo em estados: menu, jogando, pausa e fim
> - Trocar de estado com segurança (máquina de estados)
> - Descrever fases com dados, e não com código repetido
> - Aumentar a dificuldade aos poucos
> - Pausar sozinho quando o jogador sai do app

## O jogo não é só a parte de jogar

Um jogo de verdade tem uma tela de início, a partida, a pausa, a tela de "fim de jogo" e, às vezes, a escolha de fases. Cada uma dessas telas é um **estado**: o jogo está em **um** estado por vez, e cada estado tem seu jeito de atualizar, desenhar e responder ao toque.

```trecho
         tocar             sair do app / tocar ⏸
 [menu] ───────▶ [jogando] ─────────────────▶ [pausa]
    ▲               │   ▲────────tocar─────────┘
    │          perdeu│
    │               ▼
    └───tocar─── [fim]
```

Esse desenho é uma **máquina de estados**: cada seta diz qual evento leva de um estado para outro. Escrever isso antes de programar evita muitos bugs, como "dá para pausar na tela de fim".

Em código, a forma mais simples é uma variável `estado` e um `if` (ou `switch`) em cada parte do laço:

```js
const transicoes = {
  menu:    { tocar: "jogando" },
  jogando: { pausar: "pausa", perder: "fim" },
  pausa:   { tocar: "jogando" },
  fim:     { tocar: "menu" },
};
function proximo(estado, evento) {
  return transicoes[estado][evento] || estado;   // evento sem seta? continua onde está
}
let estado = "menu";
for (const ev of ["pausar", "tocar", "pausar", "tocar", "perder", "pausar", "tocar"]) {
  const novo = proximo(estado, ev);
  console.log(`${estado} --${ev}--> ${novo}`);
  estado = novo;
}
```

Repare: `pausar` no menu e na tela de fim não faz nada, porque não existe a seta.

## Um jogo completo: Chuva de Meteoros

Agora tudo junto: estados, game loop com `dt`, toque, colisão e dificuldade crescente. Deslize o dedo para mover a nave e desviar dos meteoros. O botão ⏸ pausa; e se você trocar de app ou de aba, o jogo pausa sozinho.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #0c0f24; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

// ---------- estado do jogo ----------
let estado = "menu";
let nave, meteoros, tempo, ateOProximo, recorde = 0, ultimoTempo = 0;
const estrelas = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), v: 0.2 + Math.random() }));

function novaPartida() {
  nave = { x: L / 2, y: A - 70, r: 16 };
  meteoros = [];
  tempo = 0;
  ateOProximo = 0;
  estado = "jogando";
}

// dificuldade: o intervalo entre meteoros diminui com o tempo, até um mínimo
const intervalo = (t) => Math.max(0.18, 0.9 - t * 0.02);
const velocidadeMeteoro = (t) => 160 + t * 6;

// ---------- entrada ----------
const botaoPausa = { x: () => L - 52, y: 10, l: 42, a: 42 };
const noBotaoPausa = (x, y) => x > botaoPausa.x() && y < botaoPausa.y + botaoPausa.a + 10;
tela.addEventListener("pointerdown", (e) => {
  if (estado === "menu") novaPartida();
  else if (estado === "jogando" && noBotaoPausa(e.clientX, e.clientY)) estado = "pausa";
  else if (estado === "pausa") estado = "jogando";
  else if (estado === "fim" && tempo > 0.8) estado = "menu";
});
tela.addEventListener("pointermove", (e) => {
  if (estado === "jogando" && (e.buttons || e.pointerType === "touch")) nave.x = e.clientX;
});
document.addEventListener("visibilitychange", () => {   // saiu do app? pausa
  if (document.hidden && estado === "jogando") estado = "pausa";
});

// ---------- atualizar ----------
function atualizar(dt) {
  for (const s of estrelas) { s.y += s.v * dt * 0.1; if (s.y > 1) s.y = 0; }
  if (estado === "fim") { tempo += dt; return; }      // conta tempo para evitar toque sem querer
  if (estado !== "jogando") return;
  tempo += dt;
  ateOProximo -= dt;
  if (ateOProximo <= 0) {
    ateOProximo += intervalo(tempo);
    const r = 10 + Math.random() * 18;
    meteoros.push({ x: Math.random() * L, y: -r, r, vy: velocidadeMeteoro(tempo) * (0.7 + Math.random() * 0.6), giro: Math.random() * 6 });
  }
  for (const m of meteoros) { m.y += m.vy * dt; m.giro += dt * 2; }
  meteoros = meteoros.filter((m) => m.y < A + m.r);
  nave.x = Math.max(nave.r, Math.min(L - nave.r, nave.x));
  // colisão um pouco generosa: 80% do raio da nave
  if (meteoros.some((m) => Math.hypot(m.x - nave.x, m.y - nave.y) < m.r + nave.r * 0.8)) {
    if (tempo > recorde) recorde = tempo;
    estado = "fim";
    tempo = 0;
  } else ultimoTempo = tempo;
}

// ---------- desenhar ----------
function texto(t, x, y, tam, cor = "white") {
  ctx.fillStyle = cor;
  ctx.font = `bold ${tam}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(t, x, y);
}
function desenhar() {
  ctx.fillStyle = "#0c0f24";
  ctx.fillRect(0, 0, L, A);
  ctx.fillStyle = "rgba(255,255,255,.6)";
  for (const s of estrelas) ctx.fillRect(s.x * L, s.y * A, 2, 2);

  if (estado === "menu") {
    texto("☄️ Chuva de Meteoros", L / 2, A * 0.35, 28);
    texto("Deslize o dedo para desviar", L / 2, A * 0.35 + 40, 17, "#b2bec3");
    texto("Toque para começar", L / 2, A * 0.6, 22, "#ffeaa7");
    if (recorde) texto(`Recorde: ${recorde.toFixed(1)} s`, L / 2, A * 0.6 + 36, 16, "#81ecec");
    return;
  }
  for (const m of meteoros) {
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.giro);
    ctx.fillStyle = "#a1887f";
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {                       // pedra irregular
      const a = (i / 7) * Math.PI * 2, rr = m.r * (i % 2 ? 0.8 : 1);
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.fill();
    ctx.restore();
  }
  if (estado !== "fim") {
    ctx.fillStyle = "#74b9ff";
    ctx.beginPath();
    ctx.moveTo(nave.x, nave.y - nave.r * 1.3);
    ctx.lineTo(nave.x - nave.r, nave.y + nave.r);
    ctx.lineTo(nave.x + nave.r, nave.y + nave.r);
    ctx.fill();
  }
  ctx.textAlign = "left";
  ctx.fillStyle = "white";
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.fillText(`⏱ ${ultimoTempo.toFixed(1)} s`, 12, 32);
  ctx.fillStyle = "rgba(255,255,255,.2)";
  ctx.fillRect(botaoPausa.x(), botaoPausa.y, botaoPausa.l, botaoPausa.a);
  texto("⏸", botaoPausa.x() + 21, 39, 20);

  if (estado === "pausa") {
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fillRect(0, 0, L, A);
    texto("Pausado", L / 2, A / 2, 32);
    texto("Toque para continuar", L / 2, A / 2 + 36, 17, "#b2bec3");
  }
  if (estado === "fim") {
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fillRect(0, 0, L, A);
    texto("💥 Fim de jogo", L / 2, A * 0.4, 30);
    texto(`Você resistiu ${ultimoTempo.toFixed(1)} s`, L / 2, A * 0.4 + 40, 19);
    texto(ultimoTempo >= recorde ? "🏆 Novo recorde!" : `Recorde: ${recorde.toFixed(1)} s`, L / 2, A * 0.4 + 72, 17, "#ffeaa7");
    texto("Toque para voltar ao menu", L / 2, A * 0.7, 17, "#b2bec3");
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

Use **Tela cheia** para jogar melhor. Depois, toque em **Ver o código** e encontre no código:

- o lugar onde cada estado responde ao toque (no `pointerdown`);
- as duas funções de dificuldade (`intervalo` e `velocidadeMeteoro`);
- a colisão generosa (80% do raio);
- a pausa automática com `visibilitychange`;
- o "tempo de carência" na tela de fim (`tempo > 0.8`), que evita que um toque atrasado pule a tela sem o jogador ler.

## Fases como dados

Quando o jogo tem fases, **não** copie o código de cada uma. Descreva as fases como **dados**, num array de objetos, e deixe um único código ler esses dados:

```js
const fases = [
  { nome: "Campo",   inimigos: 3,  velocidade: 80,  tempoLimite: 60, fundo: "#a3e4a1" },
  { nome: "Caverna", inimigos: 6,  velocidade: 110, tempoLimite: 50, fundo: "#576574" },
  { nome: "Vulcão",  inimigos: 10, velocidade: 150, tempoLimite: 45, fundo: "#e17055" },
];
function iniciarFase(n) {
  const f = fases[n];
  console.log(`Fase ${n + 1}: ${f.nome} · ${f.inimigos} inimigos a ${f.velocidade} px/s · ${f.tempoLimite} s`);
}
fases.forEach((_, i) => iniciarFase(i));
```

Para criar uma fase nova, você só acrescenta uma linha no array. Fases desenhadas com "mapas de texto" (uma letra por bloco) também são dados; você vai usá-las no labirinto 3D do capítulo 19.

> [!PONTE]
> Na [Trilha do Código](../), cada fase tem seu conteúdo e sua dificuldade, mas o "motor" que mostra a fase, confere a resposta e dá as estrelas é o mesmo. É exatamente essa ideia: **dados** (o conteúdo de cada fase) separados do **código** (as regras do jogo).

## Curva de dificuldade

Um bom jogo começa fácil, para o jogador aprender, e fica mais difícil aos poucos. Algumas formas:

- **Pelo tempo**: como na Chuva de Meteoros (`0.9 - t * 0.02`, com um mínimo).
- **Pela fase**: cada fase do array tem números maiores.
- **Em ondas**: aperta, dá um respiro, aperta mais. Ondas cansam menos que uma subida sem fim.
- **Adaptativa**: o jogo observa como o jogador está indo e ajusta (ótimo para jogos educativos, capítulo 23).

> [!ATENCAO]
> Sempre coloque um **limite** na dificuldade (`Math.max(0.18, ...)`). Sem limite, a conta continua até ficar impossível, ou até dar números negativos e quebrar o jogo.

```quiz
? O jogo está no estado "fim" e o jogador toca no botão de pausa. O que deve acontecer, pela máquina de estados?
- O jogo pausa
+ Nada: não existe seta de "fim" com o evento "pausar"
- O jogo trava
> Desenhar a máquina de estados deixa claro o que cada estado aceita, e evita esse tipo de bug.

? Qual a vantagem de descrever fases como dados num array?
+ Criar ou ajustar fases sem repetir nem mexer no código do jogo
- O jogo fica mais bonito
- O navegador carrega mais rápido
> O código lê os dados; a fase nova é só mais um objeto no array.

? Para que serve o evento `visibilitychange` no jogo?
- Mudar as cores quando escurece
+ Pausar quando o jogador sai do app ou troca de aba
- Mostrar o jogo em tela cheia
> Ninguém gosta de perder porque atendeu uma ligação.
```

> [!RESUMO]
> - O jogo tem estados (menu, jogando, pausa, fim); desenhe a máquina de estados antes.
> - Cada estado tem seu jeito de atualizar, desenhar e responder à entrada.
> - Fases são dados (array de objetos); um só código as lê.
> - A dificuldade cresce aos poucos, e sempre com limite.
> - `visibilitychange` pausa o jogo quando o app sai da tela.

## Exercícios {.exercicios}

**1.** [[Fixação]] Desenhe (em papel) a máquina de estados de um jogo de perguntas: menu → pergunta → (acertou ou errou) → próxima pergunta, até 10 perguntas, e então a tela de resultado.

~~~resposta
Uma possibilidade:

```trecho
[menu] --tocar--> [pergunta] --respondeu--> [mostrando resposta]
[mostrando resposta] --tocar (e ainda há perguntas)--> [pergunta]
[mostrando resposta] --tocar (era a 10ª)--> [resultado]
[resultado] --tocar--> [menu]
```

O estado "mostrando resposta" é importante: ele dá tempo para o aluno ver se acertou e ler a explicação antes da próxima pergunta.
~~~

**2.** [[Prática]] Escreva `proximoEstado(estado, evento)` usando o objeto `transicoes` do capítulo (ele já está no código inicial).

```inicio-js
const transicoes = {
  menu:    { tocar: "jogando" },
  jogando: { pausar: "pausa", perder: "fim" },
  pausa:   { tocar: "jogando" },
  fim:     { tocar: "menu" },
};
function proximoEstado(estado, evento) {

}
```

```teste
igual(proximoEstado("menu", "tocar"), "jogando", "menu + tocar = jogando")
igual(proximoEstado("jogando", "perder"), "fim", "jogando + perder = fim")
igual(proximoEstado("fim", "pausar"), "fim", "fim + pausar: continua em fim")
igual(proximoEstado("pausa", "tocar"), "jogando", "pausa + tocar = jogando")
igual(proximoEstado("menu", "perder"), "menu", "menu + perder: continua em menu")
```

~~~resposta
```js
const transicoes = {
  menu:    { tocar: "jogando" },
  jogando: { pausar: "pausa", perder: "fim" },
  pausa:   { tocar: "jogando" },
  fim:     { tocar: "menu" },
};
function proximoEstado(estado, evento) {
  return transicoes[estado][evento] || estado;
}
```
~~~

**3.** [[Prática]] Escreva `intervaloDeMeteoros(tempo)`: começa em 1 segundo, diminui 0,05 por segundo de jogo e nunca fica abaixo de 0,25.

```inicio-js
function intervaloDeMeteoros(tempo) {

}
```

```teste
perto(intervaloDeMeteoros(0), 1, "no começo: 1 s")
perto(intervaloDeMeteoros(10), 0.5, "aos 10 s: 0,5 s")
perto(intervaloDeMeteoros(15), 0.25, "aos 15 s: 0,25 s")
perto(intervaloDeMeteoros(100), 0.25, "nunca abaixo de 0,25")
```

~~~resposta
```js
function intervaloDeMeteoros(tempo) {
  return Math.max(0.25, 1 - tempo * 0.05);
}
```
~~~

**4.** [[Prática]] Escreva `configDaFase(n)`, que **gera** a configuração da fase `n` (começando em 1) em vez de usar uma lista: `inimigos` = 2 + n, `velocidade` = 60 + 15 × n (no máximo 200) e `tempo` = 60 − 3 × n (no mínimo 30).

```inicio-js
function configDaFase(n) {

}
```

```teste
igual(configDaFase(1), { inimigos: 3, velocidade: 75, tempo: 57 }, "fase 1")
igual(configDaFase(5), { inimigos: 7, velocidade: 135, tempo: 45 }, "fase 5")
igual(configDaFase(20), { inimigos: 22, velocidade: 200, tempo: 30 }, "fase 20: com limites")
```

~~~resposta
```js
function configDaFase(n) {
  return {
    inimigos: 2 + n,
    velocidade: Math.min(200, 60 + 15 * n),
    tempo: Math.max(30, 60 - 3 * n),
  };
}
```

Assim o jogo tem fases infinitas. Muitos jogos misturam as duas ideias: as primeiras fases feitas à mão, para ensinar, e depois fases geradas.
~~~

**5.** [[Desafio]] Na Chuva de Meteoros, acrescente vidas: o jogador começa com 3; ao bater, perde uma vida, o meteoro some e a nave fica invencível (piscando) por 1,5 segundo. O jogo só acaba quando as vidas chegam a zero.

~~~resposta
Ideia do que mudar:

```trecho
// em novaPartida():
nave = { x: L / 2, y: A - 70, r: 16, vidas: 3, invencivel: 0 };

// no atualizar, troque o teste de colisão por:
nave.invencivel = Math.max(0, nave.invencivel - dt);
const bateu = meteoros.find((m) => Math.hypot(m.x - nave.x, m.y - nave.y) < m.r + nave.r * 0.8);
if (bateu && nave.invencivel === 0) {
  nave.vidas--;
  nave.invencivel = 1.5;
  meteoros = meteoros.filter((m) => m !== bateu);
  if (nave.vidas === 0) { /* ... o mesmo código de fim de antes ... */ }
}

// no desenhar, antes de desenhar a nave:
const piscando = nave.invencivel > 0 && Math.floor(nave.invencivel * 10) % 2 === 0;
if (estado !== "fim" && !piscando) { /* desenha a nave */ }
// e mostre os corações:
ctx.fillText("❤️".repeat(nave.vidas), 12, 60);
```
~~~

# Som, vibração, partículas e recorde

> [!OBJETIVOS]
> - Criar efeitos sonoros com a Web Audio API, sem arquivos
> - Tocar arquivos de som e saber onde achar sons livres
> - Usar vibração onde o celular permitir
> - Dar "suco" ao jogo: partículas, tremor de tela e textos flutuantes
> - Salvar o recorde no aparelho com `localStorage`

## Por que isso importa tanto

Compare dois jogos iguais: num, ao pegar a moeda, ela simplesmente some. No outro, ela faz "plim!", solta brilhos e mostra "+10" subindo. O segundo **parece** muito melhor, mesmo com as mesmas regras. Esse retorno caprichado se chama *juice* ("suco") ou *game feel*. É o que faz o jogador sentir que suas ações importam.

> [!EDUCA]
> Em jogos educativos, o retorno é ainda mais importante: ele diz **na hora** se o aluno acertou. Use um som e uma cor para acerto e outros, diferentes e **gentis**, para erro. Nunca use um som humilhante. E sempre mostre a informação também de forma visual, porque muitos alunos jogam sem som.

## Sons sem arquivo: Web Audio

O navegador tem um sintetizador embutido. Um **oscilador** gera uma onda numa frequência (agudo ou grave), e um **ganho** controla o volume. Juntando os dois, dá para fazer bips, moedas, pulos e explosões simples:

```trecho
let audio = null;
function iniciarAudio() {                       // chame no primeiro toque do jogador
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
}

function bip(freq, duracao = 0.12, tipo = "square", volume = 0.15) {
  if (!audio) return;
  const t = audio.currentTime;
  const osc = audio.createOscillator();
  const ganho = audio.createGain();
  osc.type = tipo;                              // "sine", "square", "triangle" ou "sawtooth"
  osc.frequency.setValueAtTime(freq, t);
  ganho.gain.setValueAtTime(volume, t);
  ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);   // some suavemente
  osc.connect(ganho).connect(audio.destination);
  osc.start(t);
  osc.stop(t + duracao);
}
```

> [!ATENCAO]
> Os navegadores **não deixam** um site tocar som antes de a pessoa tocar na tela (para ninguém levar susto). Por isso o `AudioContext` deve ser criado (ou "acordado" com `resume`) **dentro** de um `pointerdown`. No iPhone, a chave de silencioso também pode deixar o som mudo.

Toque nos botões do palco para ouvir os efeitos:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; padding: 14px; background: #2d3436; font-family: system-ui, sans-serif; color: white; }
  button { font-size: 18px; padding: 14px 18px; margin: 6px; border-radius: 12px; border: 0; background: #6c5ce7; color: white; min-width: 130px; }
  button:active { transform: scale(0.95); }
</style>
</head>
<body>
<p>Toque para ouvir (confira o volume e, no iPhone, a chave de silencioso):</p>
<button id="moeda">🪙 Moeda</button>
<button id="pulo">⬆️ Pulo</button>
<button id="dano">💥 Dano</button>
<button id="acerto">✅ Acerto</button>
<button id="erro">🙁 Erro</button>
<button id="explosao">🧨 Explosão</button>
<script>
let audio = null;
function iniciarAudio() {
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
}
function bip(freq, duracao = 0.12, tipo = "square", volume = 0.15, quando = 0) {
  const t = audio.currentTime + quando;
  const osc = audio.createOscillator();
  const ganho = audio.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  ganho.gain.setValueAtTime(volume, t);
  ganho.gain.exponentialRampToValueAtTime(0.001, t + duracao);
  osc.connect(ganho).connect(audio.destination);
  osc.start(t);
  osc.stop(t + duracao);
  return osc;
}
const sons = {
  moeda: () => { bip(988, 0.08); bip(1319, 0.25, "square", 0.15, 0.08); },
  pulo: () => {
    const o = bip(300, 0.25, "triangle", 0.25);
    o.frequency.exponentialRampToValueAtTime(800, audio.currentTime + 0.2);   // sobe: "uiiip"
  },
  dano: () => {
    const o = bip(220, 0.3, "sawtooth", 0.15);
    o.frequency.exponentialRampToValueAtTime(60, audio.currentTime + 0.3);    // desce
  },
  acerto: () => { [523, 659, 784].forEach((f, i) => bip(f, 0.18, "sine", 0.25, i * 0.09)); },   // dó, mi, sol
  erro: () => { bip(330, 0.2, "sine", 0.2); bip(262, 0.35, "sine", 0.2, 0.18); },              // suave, descendo
  explosao: () => {                                                              // ruído branco
    const n = audio.sampleRate * 0.5;
    const buf = audio.createBuffer(1, n, audio.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = audio.createBufferSource();
    const g = audio.createGain();
    g.gain.value = 0.3;
    src.buffer = buf;
    src.connect(g).connect(audio.destination);
    src.start();
  },
};
for (const nome in sons) {
  document.getElementById(nome).addEventListener("pointerdown", () => { iniciarAudio(); sons[nome](); });
}
</script>
</body>
</html>
```

## Sons de arquivos

Para músicas e sons gravados, use arquivos `.mp3` ou `.ogg`:

```trecho
const somMoeda = new Audio("sons/moeda.mp3");
function tocarMoeda() {
  somMoeda.currentTime = 0;     // volta ao começo, para tocar de novo mesmo se já estava tocando
  somMoeda.play();
}
const musica = new Audio("sons/musica.mp3");
musica.loop = true;
musica.volume = 0.4;
// musica.play() só depois do primeiro toque do jogador!
```

Onde achar sons e músicas livres (sempre confira a licença de **cada** arquivo):

- **Kenney** (kenney.nl): pacotes de sons e imagens em domínio público (CC0).
- **Freesound** (freesound.org): milhares de sons; prefira os CC0 ou CC-BY (CC-BY exige dar o crédito ao autor).
- **OpenGameArt** (opengameart.org): sons, músicas e imagens para jogos, com licenças variadas.
- **jsfxr / sfxr**: geradores de efeitos "de videogame" no navegador.

> [!DICA]
> Sempre ofereça um botão de **som ligado/desligado** e guarde a escolha. Muita gente joga em lugares onde não pode fazer barulho.

## Vibração

```trecho
if ("vibrate" in navigator) navigator.vibrate(40);       // 40 milissegundos
navigator.vibrate?.([30, 50, 30]);                         // vibra, pausa, vibra
```

A vibração funciona no Chrome do **Android**. O Safari do **iPhone não permite** que sites vibrem. Por isso o teste `"vibrate" in navigator` (ou o `?.`, que só chama a função se ela existir): o jogo funciona nos dois, e vibra onde puder. Use vibração curtinha e com moderação: ao bater ou pegar algo importante.

## Partículas, tremor e textos flutuantes

**Partículas** são muitos pontinhos com posição, velocidade e tempo de vida. Nascem juntos, se espalham, caem e somem. **Tremor de tela** é deslocar o desenho todo por alguns quadros. **Textos flutuantes** ("+10") sobem e somem. Juntando tudo, com som e recorde, temos o jogo de estourar balões abaixo:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #74b9ff; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

// ---- som ----
let audio = null;
function bip(freq, dur, tipo = "square", vol = 0.12, depois = 0) {
  if (!audio) return;
  const t = audio.currentTime + depois, o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
}

// ---- recorde salvo no aparelho ----
function lerRecorde() {
  try { return Number(localStorage.getItem("baloes.recorde")) || 0; } catch (e) { return 0; }
}
function salvarRecorde(v) {
  try { localStorage.setItem("baloes.recorde", String(v)); } catch (e) { /* modo privado: ignora */ }
}
let recorde = lerRecorde();

// ---- estado ----
let baloes = [], particulas = [], textos = [], pontos = 0, tempo = 30, tremor = 0, ateOProximo = 0, acabou = false;
function reiniciar() { baloes = []; pontos = 0; tempo = 30; acabou = false; }

function estourar(b) {
  b.estourou = true;
  pontos += b.valor;
  for (let i = 0; i < 18; i++) {                          // partículas
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 220;
    particulas.push({ x: b.x, y: b.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 0.6 + Math.random() * 0.4, cor: b.cor });
  }
  textos.push({ x: b.x, y: b.y, t: "+" + b.valor, vida: 1 });
  if (b.valor > 1) { tremor = 0.25; bip(1319, 0.2, "square", 0.12); navigator.vibrate?.(40); }
  else bip(880 + Math.random() * 200, 0.1);
}

tela.addEventListener("pointerdown", (e) => {
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
  if (acabou) { if (tempo < -1) reiniciar(); return; }
  for (let i = baloes.length - 1; i >= 0; i--) {
    const b = baloes[i];
    if (!b.estourou && Math.hypot(e.clientX - b.x, e.clientY - b.y) < b.r * 1.25) { estourar(b); return; }  // área de toque generosa
  }
});

function atualizar(dt) {
  tempo -= dt;
  if (!acabou && tempo <= 0) {
    acabou = true;
    if (pontos > recorde) { recorde = pontos; salvarRecorde(recorde); bip(523, 0.15, "sine", 0.2); bip(784, 0.3, "sine", 0.2, 0.15); }
  }
  if (!acabou) {
    ateOProximo -= dt;
    if (ateOProximo <= 0) {
      ateOProximo = 0.45;
      const dourado = Math.random() < 0.12;
      baloes.push({ x: 30 + Math.random() * (L - 60), y: A + 40, r: dourado ? 22 : 28 + Math.random() * 10,
                    vy: -(70 + Math.random() * 80 + (30 - tempo) * 3), valor: dourado ? 5 : 1,
                    cor: dourado ? "#fdcb6e" : `hsl(${Math.random() * 360}, 75%, 60%)`, fase: Math.random() * 6 });
    }
  }
  for (const b of baloes) { b.y += b.vy * dt; b.fase += dt * 2; }
  baloes = baloes.filter((b) => !b.estourou && b.y > -60);
  for (const p of particulas) { p.vy += 500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vida -= dt; }
  particulas = particulas.filter((p) => p.vida > 0);
  for (const t of textos) { t.y -= 60 * dt; t.vida -= dt; }
  textos = textos.filter((t) => t.vida > 0);
  tremor = Math.max(0, tremor - dt);
}

function desenhar() {
  ctx.save();
  if (tremor > 0) ctx.translate((Math.random() - 0.5) * 16 * tremor * 4, (Math.random() - 0.5) * 16 * tremor * 4);
  ctx.fillStyle = "#74b9ff";
  ctx.fillRect(-20, -20, L + 40, A + 40);
  for (const b of baloes) {
    const x = b.x + Math.sin(b.fase) * 6;                 // balança
    ctx.strokeStyle = "rgba(0,0,0,.3)";
    ctx.beginPath(); ctx.moveTo(x, b.y + b.r); ctx.lineTo(x, b.y + b.r + 30); ctx.stroke();
    ctx.fillStyle = b.cor;
    ctx.beginPath(); ctx.ellipse(x, b.y, b.r * 0.85, b.r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.beginPath(); ctx.ellipse(x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.18, b.r * 0.3, -0.5, 0, Math.PI * 2); ctx.fill();
    if (b.valor > 1) { ctx.fillStyle = "#6d4c41"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center"; ctx.fillText("5", x, b.y + 6); }
  }
  for (const p of particulas) {
    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.cor;
    ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "center";
  for (const t of textos) {
    ctx.globalAlpha = Math.max(0, t.vida);
    ctx.fillStyle = "white";
    ctx.font = "bold 24px system-ui, sans-serif";
    ctx.fillText(t.t, t.x, t.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.fillStyle = "white";
  ctx.font = "bold 20px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`🎈 ${pontos}`, 12, 30);
  ctx.textAlign = "right";
  ctx.fillText(`⏱ ${Math.max(0, Math.ceil(tempo))}`, L - 12, 30);
  ctx.textAlign = "center";
  ctx.font = "15px system-ui, sans-serif";
  ctx.fillText(`Recorde: ${recorde}`, L / 2, 28);
  if (acabou) {
    ctx.fillStyle = "rgba(0,0,0,.55)";
    ctx.fillRect(0, 0, L, A);
    ctx.fillStyle = "white";
    ctx.font = "bold 30px system-ui, sans-serif";
    ctx.fillText(`${pontos} pontos!`, L / 2, A / 2 - 10);
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillText(pontos >= recorde && pontos > 0 ? "🏆 Novo recorde!" : `Recorde: ${recorde}`, L / 2, A / 2 + 24);
    if (tempo < -1) ctx.fillText("Toque para jogar de novo", L / 2, A / 2 + 60);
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

Os balões dourados valem 5, tremem a tela e vibram (no Android). Jogue duas vezes: o recorde **fica salvo**, mesmo se você sair do app.

## Salvando no aparelho: `localStorage`

O `localStorage` é uma pequena "gaveta" do navegador, separada para cada site, que guarda **textos** com um nome (chave). Os dados continuam lá depois de fechar o app.

```js
// salvar
localStorage.setItem("meujogo.recorde", "120");
// ler (devolve texto, ou null se não existir)
const r = Number(localStorage.getItem("meujogo.recorde")) || 0;
console.log("Recorde salvo:", r);

// objetos: transforme em texto com JSON
const progresso = { fase: 4, estrelas: [3, 2, 3], som: true };
localStorage.setItem("meujogo.progresso", JSON.stringify(progresso));
const lido = JSON.parse(localStorage.getItem("meujogo.progresso"));
console.log("Fase salva:", lido.fase, "· estrelas:", lido.estrelas);
```

> [!ATENCAO]
> - Comece as chaves com o nome do jogo (`"meujogo."`): vários jogos no mesmo site dividem a mesma gaveta.
> - Envolva em `try/catch`: em alguns modos privados, salvar dá erro.
> - Limpar os dados do navegador apaga tudo. Para progresso importante, ofereça "exportar progresso".
> - Nunca guarde senhas nem dados pessoais de alunos ali.

> [!PONTE]
> Esta apostila e a [Trilha do Código](../) salvam seu progresso exatamente assim, no `localStorage` do seu celular.

```quiz
? Por que o som do jogo precisa ser iniciado dentro de um toque do jogador?
+ Os navegadores bloqueiam som antes de a pessoa interagir com a página
- Porque o `AudioContext` só funciona com o dedo na tela
- Para economizar bateria
> É uma regra de segurança e boa educação dos navegadores: nada de som de surpresa.

? `navigator.vibrate?.(40)` num iPhone:
- Vibra por 40 milissegundos
- Dá erro e trava o jogo
+ Não faz nada, e o jogo continua normal
> O Safari não tem `vibrate`; o `?.` só chama a função se ela existir.

? `localStorage.getItem("x")` devolve o quê, se nada foi salvo com essa chave?
- `0`
- `""`
+ `null`
> Por isso o `Number(...) || 0`: transforma `null` em 0.
```

> [!RESUMO]
> - Web Audio: oscilador + ganho = efeitos sem arquivo. Inicie no primeiro toque.
> - Arquivos com `new Audio(...)`; confira licenças (Kenney, Freesound, OpenGameArt).
> - `navigator.vibrate?.(ms)`: Android sim, iPhone não.
> - Suco: partículas, tremor e textos flutuantes deixam o jogo vivo.
> - `localStorage` guarda textos; use `JSON` para objetos e `try/catch` sempre.

## Exercícios {.exercicios}

**1.** [[Fixação]] Cite três "sucos" que você poderia acrescentar quando o jogador perde uma vida.

~~~resposta
Algumas ideias: tremor de tela curto; a tela piscar em vermelho por um instante; um som grave descendo; partículas saindo do personagem; vibração curta (Android); o coração do placar "quebrando" com animação; câmera lenta por meio segundo. Use dois ou três, não todos.
~~~

**2.** [[Prática]] Escreva `novoRecorde(recordeAtual, pontos)`, que devolve `{ recorde, bateu }`: o maior valor entre os dois e se o recorde foi batido (empate não conta).

```inicio-js
function novoRecorde(recordeAtual, pontos) {

}
```

```teste
igual(novoRecorde(100, 150), { recorde: 150, bateu: true }, "bateu")
igual(novoRecorde(100, 80), { recorde: 100, bateu: false }, "não bateu")
igual(novoRecorde(100, 100), { recorde: 100, bateu: false }, "empate não conta")
igual(novoRecorde(0, 5), { recorde: 5, bateu: true }, "primeira partida")
```

~~~resposta
```js
function novoRecorde(recordeAtual, pontos) {
  const bateu = pontos > recordeAtual;
  return { recorde: bateu ? pontos : recordeAtual, bateu };
}
```
~~~

**3.** [[Prática]] Escreva `atualizarParticulas(lista, dt, gravidade)`: para cada partícula, some `gravidade * dt` em `vy`, mova (`x += vx * dt`, `y += vy * dt`) e diminua `vida` em `dt`. Devolva um array só com as que ainda têm vida maior que zero.

```inicio-js
function atualizarParticulas(lista, dt, gravidade) {

}
```

```teste
const ps = [{ x: 0, y: 0, vx: 10, vy: 0, vida: 1 }, { x: 0, y: 0, vx: 0, vy: 0, vida: 0.05 }]
const r = atualizarParticulas(ps, 0.1, 100)
igual(r.length, 1, "a de vida curta sumiu")
perto(r[0].vy, 10, "a gravidade somou 10 em vy")
perto(r[0].x, 1, "x andou 1")
perto(r[0].y, 1, "y andou 1 (já com a velocidade nova)")
perto(r[0].vida, 0.9, "a vida diminuiu")
```

~~~resposta
```js
function atualizarParticulas(lista, dt, gravidade) {
  for (const p of lista) {
    p.vy += gravidade * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt;
  }
  return lista.filter((p) => p.vida > 0);
}
```
~~~

**4.** [[Prática]] Na música, cada nota acima do lá (440 Hz) multiplica a frequência pela raiz duodécima de 2. A fórmula é `440 × 2^(n / 12)`, onde `n` é quantos semitons acima (ou abaixo, se negativo). Escreva `frequenciaDaNota(n)`, arredondada com `Math.round`. (Em JavaScript, potência é `**`: `2 ** 3` é 8.)

```inicio-js
function frequenciaDaNota(n) {

}
```

```teste
igual(frequenciaDaNota(0), 440, "lá")
igual(frequenciaDaNota(12), 880, "lá uma oitava acima")
igual(frequenciaDaNota(-12), 220, "lá uma oitava abaixo")
igual(frequenciaDaNota(3), 523, "dó (3 semitons acima)")
igual(frequenciaDaNota(7), 659, "mi")
```

~~~resposta
```js
function frequenciaDaNota(n) {
  return Math.round(440 * 2 ** (n / 12));
}
```

Com isso, dá para tocar melodias: `[3, 7, 10, 15].forEach((n, i) => bip(frequenciaDaNota(n), 0.2, "sine", 0.2, i * 0.15))`.
~~~

**5.** [[Desafio]] Escreva `salvarProgresso(chave, dados)` e `carregarProgresso(chave, padrao)`. A primeira guarda um objeto com JSON; a segunda devolve o objeto salvo ou, se não houver nada (ou se o texto estiver estragado), o `padrao`. Use `try/catch`.

```inicio-js
function salvarProgresso(chave, dados) {

}
function carregarProgresso(chave, padrao) {

}
```

```teste
salvarProgresso("teste.prog", { fase: 3, estrelas: [3, 1] })
igual(carregarProgresso("teste.prog", null), { fase: 3, estrelas: [3, 1] }, "lê o que salvou")
igual(carregarProgresso("teste.nada", { fase: 1 }), { fase: 1 }, "sem nada salvo, devolve o padrão")
localStorage.setItem("teste.ruim", "{isso não é json")
igual(carregarProgresso("teste.ruim", { fase: 1 }), { fase: 1 }, "texto estragado: devolve o padrão")
```

~~~resposta
```js
function salvarProgresso(chave, dados) {
  try {
    localStorage.setItem(chave, JSON.stringify(dados));
  } catch (e) {
    console.warn("Não deu para salvar:", e.message);
  }
}
function carregarProgresso(chave, padrao) {
  try {
    const texto = localStorage.getItem(chave);
    return texto === null ? padrao : JSON.parse(texto);
  } catch (e) {
    return padrao;
  }
}
```
~~~

# Sprites, animação e câmera

> [!OBJETIVOS]
> - Desenhar imagens no canvas com `drawImage`
> - Criar *pixel art* direto no código e animar quadro a quadro
> - Virar o personagem para a esquerda e para a direita
> - Fazer uma câmera seguir o jogador num mundo maior que a tela
> - Dar profundidade com *parallax*

## Imagens no canvas

Um **sprite** é a imagem de um personagem ou objeto do jogo. Para usar uma imagem, carregue-a e espere ela ficar pronta antes de desenhar:

```trecho
const img = new Image();
img.src = "imagens/heroi.png";
img.onload = () => {
  ctx.drawImage(img, 100, 50);              // na posição (100, 50), no tamanho original
  ctx.drawImage(img, 200, 50, 64, 64);      // forçando 64 × 64
};
```

Muitos jogos usam uma **folha de sprites** (*sprite sheet*): uma imagem só, com todos os quadros da animação lado a lado. A versão de 9 números do `drawImage` recorta um pedaço:

```trecho
// drawImage(imagem, recorteX, recorteY, recorteL, recorteA, destinoX, destinoY, destinoL, destinoA)
const quadro = 2;                                  // terceiro quadro (começa em 0)
ctx.drawImage(folha, quadro * 32, 0, 32, 32, heroi.x, heroi.y, 64, 64);
```

## Pixel art feita com código

Para não depender de arquivos, dá para **desenhar o sprite com texto**: cada letra é a cor de um pixel. É divertido, fácil de editar no celular e ótimo para aprender:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #dfe6e9; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

const cores = { k: "#2d3436", p: "#ffeaa7", r: "#d63031", b: "#0984e3", m: "#6d4c41", w: "#ffffff" };
const gato = [
  "..k.....k..",
  ".kpk...kpk.",
  ".kppkkkppk.",
  "kpppppppppk",
  "kpwkpppwkpk",
  "kpkkpppkkpk",
  "kpppprppppk",
  ".kpppppppk.",
  "..kkkkkkk..",
];

// transforma o texto num canvas pequeno, que depois pode ser desenhado como uma imagem
function criarSprite(linhas, cores) {
  const c = document.createElement("canvas");
  c.width = linhas[0].length;
  c.height = linhas.length;
  const g = c.getContext("2d");
  linhas.forEach((linha, y) => {
    [...linha].forEach((letra, x) => {
      if (cores[letra]) { g.fillStyle = cores[letra]; g.fillRect(x, y, 1, 1); }
    });
  });
  return c;
}

const sprite = criarSprite(gato, cores);
ctx.imageSmoothingEnabled = false;          // sem isso, a pixel art ampliada fica borrada
ctx.drawImage(sprite, 20, 20, sprite.width * 3, sprite.height * 3);
ctx.drawImage(sprite, 80, 20, sprite.width * 8, sprite.height * 8);
ctx.drawImage(sprite, 190, 20, sprite.width * 14, sprite.height * 14);
</script>
</body>
</html>
```

Toque em **Editar** e mude as letras do `gato` (por exemplo, troque um `w` por `b` para o olho ficar azul).

> [!DICA]
> O canvas criado com `document.createElement("canvas")` e nunca colocado na página é um canvas **fora da tela**. Desenhar nele uma vez e depois copiá-lo com `drawImage` é muito mais rápido que redesenhar tudo pixel por pixel a cada quadro.

## Animação quadro a quadro

Animar é trocar o desenho de tempos em tempos. Com uma lista de quadros e um relógio, o quadro atual é:

```js
function quadroAtual(tempo, quadrosPorSegundo, total) {
  return Math.floor(tempo * quadrosPorSegundo) % total;
}
for (let t = 0; t <= 1; t += 0.125) {
  console.log(`tempo ${t.toFixed(3)} s → quadro ${quadroAtual(t, 8, 4)}`);
}
```

O `%` (resto da divisão) faz a animação voltar ao começo: 0, 1, 2, 3, 0, 1, 2, 3...

## Câmera: um mundo maior que a tela

Até aqui, o mundo era do tamanho da tela. Para fases longas, o mundo é maior, e a **câmera** mostra só um pedaço. O truque é simples: antes de desenhar o mundo, mova tudo **ao contrário** da câmera com `translate(-camera.x, -camera.y)`. Depois do `restore`, desenhe o placar (HUD), que fica parado na tela.

```trecho
camera.x = heroi.x - L / 2;                            // centraliza o herói
camera.x = Math.max(0, Math.min(MUNDO - L, camera.x)); // não mostra fora do mundo
ctx.save();
ctx.translate(-camera.x, 0);
desenharMundo();                                       // em coordenadas do mundo
ctx.restore();
desenharPlacar();                                      // em coordenadas da tela
```

**Parallax** é desenhar o fundo andando mais devagar que o mundo (por exemplo, `translate(-camera.x * 0.3, 0)` para as montanhas). Isso cria a ilusão de profundidade.

Tudo junto: um gatinho em pixel art, com duas animações (parado e andando), virando para os lados, numa fase 4 vezes maior que a tela, com câmera suave e montanhas em parallax. Toque e segure no lado esquerdo ou direito da tela para andar; toque no meio de cima para pular.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #a29bfe; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A, CHAO;
const MUNDO = 2400;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; CHAO = A - 70; }
addEventListener("resize", ajustar);
ajustar();

// ---- sprites em texto ----
const cores = { k: "#2d3436", p: "#fab1a0", w: "#fff", r: "#d63031" };
const corpo = [
  "..k.....k..",
  ".kpk...kpk.",
  ".kppkkkppk.",
  "kpppppppppk",
  "kppwkpppwkk",
  "kpppprppppk",
  ".kpppppppk.",
];
const pernas = [
  ["..kk...kk..", "..kk...kk.."],   // parado
  [".kk.....kk.", "kk.......kk"],   // andando, quadro 1
  ["..kk...kk..", "..kk...kk.."],   // andando, quadro 2
  ["...kk.kk...", "....kkk...."],   // andando, quadro 3
];
function criarSprite(linhas) {
  const c = document.createElement("canvas");
  c.width = linhas[0].length; c.height = linhas.length;
  const g = c.getContext("2d");
  linhas.forEach((l, y) => [...l].forEach((ch, x) => { if (cores[ch]) { g.fillStyle = cores[ch]; g.fillRect(x, y, 1, 1); } }));
  return c;
}
const quadros = pernas.map((p) => criarSprite([...corpo, ...p]));
const ESCALA = 4;

// ---- mundo ----
const moedas = Array.from({ length: 14 }, (_, i) => ({ x: 300 + i * 150, y: 0, pega: false, alto: i % 3 === 1 }));
const heroi = { x: 60, y: 0, vx: 0, vy: 0, l: 11 * ESCALA, a: 9 * ESCALA, noChao: false, olhando: 1, tempo: 0 };
const camera = { x: 0 };
let pontos = 0;

// ---- entrada: esquerda/direita da tela andam; parte de cima no meio pula ----
const toques = new Map();
tela.addEventListener("pointerdown", (e) => {
  toques.set(e.pointerId, e.clientX);
  if (e.clientX > L * 0.3 && e.clientX < L * 0.7 && heroi.noChao) heroi.vy = -620;
});
tela.addEventListener("pointermove", (e) => { if (toques.has(e.pointerId)) toques.set(e.pointerId, e.clientX); });
const soltar = (e) => toques.delete(e.pointerId);
tela.addEventListener("pointerup", soltar);
tela.addEventListener("pointercancel", soltar);
const teclas = new Set();
addEventListener("keydown", (e) => { teclas.add(e.key); if ((e.key === " " || e.key === "ArrowUp") && heroi.noChao) heroi.vy = -620; });
addEventListener("keyup", (e) => teclas.delete(e.key));

function atualizar(dt) {
  let dir = 0;
  for (const x of toques.values()) { if (x < L * 0.3) dir = -1; if (x > L * 0.7) dir = 1; }
  if (teclas.has("ArrowLeft")) dir = -1;
  if (teclas.has("ArrowRight")) dir = 1;
  heroi.vx += (dir * 260 - heroi.vx) * Math.min(1, 12 * dt);
  if (dir) heroi.olhando = dir;
  heroi.vy += 1800 * dt;
  heroi.x = Math.max(0, Math.min(MUNDO - heroi.l, heroi.x + heroi.vx * dt));
  heroi.y += heroi.vy * dt;
  heroi.noChao = heroi.y + heroi.a >= CHAO;
  if (heroi.noChao) { heroi.y = CHAO - heroi.a; heroi.vy = 0; }
  heroi.tempo += dt;
  for (const m of moedas) {
    const my = CHAO - (m.alto ? 150 : 30);
    if (!m.pega && Math.abs(heroi.x + heroi.l / 2 - m.x) < 30 && Math.abs(heroi.y + heroi.a / 2 - my) < 40) { m.pega = true; pontos++; }
  }
  // câmera: persegue o herói com lerp e não sai do mundo
  const alvo = Math.max(0, Math.min(MUNDO - L, heroi.x + heroi.l / 2 - L / 2));
  camera.x += (alvo - camera.x) * Math.min(1, 6 * dt);
}

function desenhar() {
  ctx.fillStyle = "#a29bfe";
  ctx.fillRect(0, 0, L, A);
  // parallax: montanhas andam a 30% da velocidade da câmera
  ctx.save();
  ctx.translate(-camera.x * 0.3, 0);
  ctx.fillStyle = "#6c5ce7";
  for (let i = 0; i < 12; i++) {
    ctx.beginPath(); ctx.moveTo(i * 260 - 100, CHAO); ctx.lineTo(i * 260 + 30, CHAO - 180 - (i % 3) * 40); ctx.lineTo(i * 260 + 160, CHAO); ctx.fill();
  }
  ctx.restore();
  // mundo
  ctx.save();
  ctx.translate(-Math.round(camera.x), 0);
  ctx.fillStyle = "#00b894";
  ctx.fillRect(0, CHAO, MUNDO, A - CHAO);
  ctx.fillStyle = "#55efc4";
  for (let x = 0; x < MUNDO; x += 40) ctx.fillRect(x, CHAO, 20, 6);   // listras: mostram o movimento
  ctx.font = "26px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const m of moedas) if (!m.pega) ctx.fillText("🪙", m.x, CHAO - (m.alto ? 150 : 30));
  ctx.fillText("🏁", MUNDO - 40, CHAO - 24);
  // herói: escolhe o quadro e vira com scale(-1, 1)
  const q = Math.abs(heroi.vx) > 20 && heroi.noChao ? 1 + (Math.floor(heroi.tempo * 10) % 3) : 0;
  ctx.imageSmoothingEnabled = false;
  ctx.save();
  ctx.translate(heroi.x + heroi.l / 2, heroi.y);
  ctx.scale(heroi.olhando, 1);                      // -1 espelha na horizontal
  ctx.drawImage(quadros[q], -heroi.l / 2, 0, heroi.l, heroi.a);
  ctx.restore();
  ctx.restore();
  // HUD, fixo na tela
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "white";
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.fillText(`🪙 ${pontos}/${moedas.length}`, 12, 28);
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText(`mundo: x = ${heroi.x.toFixed(0)} · câmera: ${camera.x.toFixed(0)}`, 12, 48);
  ctx.fillStyle = "rgba(255,255,255,.18)";
  ctx.fillRect(0, A - 50, L * 0.3, 50);
  ctx.fillRect(L * 0.7, A - 50, L * 0.3, 50);
  ctx.fillRect(L * 0.3, 0, L * 0.4, 60);
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.font = "bold 16px system-ui, sans-serif";
  ctx.fillText("◀", L * 0.15, A - 20);
  ctx.fillText("▶", L * 0.85, A - 20);
  ctx.fillText("PULAR", L / 2, 36);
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

> [!PONTE]
> Repare como o código desta apostila reaproveita tudo dos capítulos anteriores: `lerp` (capítulo 3), game loop com `dt` (capítulo 5), toques com `Map` (capítulo 6), gravidade (capítulo 7) e colisão simples (capítulo 8). Jogos são feitos de poucas ideias, combinadas muitas vezes.

## Onde achar sprites prontos

- **Kenney** (kenney.nl): milhares de sprites em domínio público, ótimos para começar.
- **OpenGameArt** (opengameart.org): confira a licença de cada um.
- **Itch.io** (itch.io, seção *game assets*): muitos pacotes gratuitos e pagos; leia a licença.
- **Ferramentas para desenhar**: Piskel (piskelapp.com, no navegador, ótimo para pixel art) e, no celular, Pixel Studio ou Resprite.

> [!ATENCAO]
> Nunca use personagens ou imagens de jogos e desenhos famosos no seu jogo, nem "redesenhados". Eles têm dono. Crie os seus, use pacotes com licença livre ou peça para quem desenha.

```quiz
? Qual linha evita que a pixel art fique borrada quando ampliada?
- `ctx.globalAlpha = 1`
+ `ctx.imageSmoothingEnabled = false`
- `ctx.scale(2, 2)`
> Sem suavização, cada pixel vira um quadrado nítido.

? Com `quadroAtual(tempo, 10, 4)`, que quadro aparece em `tempo = 0.55`?
- 5
+ 1
- 2
> `Math.floor(0.55 × 10)` = 5, e `5 % 4` = 1.

? Por que o placar é desenhado **depois** do `restore` da câmera?
+ Para ficar parado na tela, sem andar com o mundo
- Para ficar por trás do mundo
- Porque o texto não funciona com `translate`
> Tudo que é desenhado entre o `translate` da câmera e o `restore` anda com o mundo.
```

> [!RESUMO]
> - `drawImage` desenha imagens; a versão de 9 números recorta uma folha de sprites.
> - Sprites em texto + canvas fora da tela = pixel art sem arquivos.
> - `imageSmoothingEnabled = false` para pixel art nítida.
> - Animação: `Math.floor(tempo * fps) % total`. Espelhar: `scale(-1, 1)`.
> - Câmera: `translate(-camera.x, -camera.y)`, limitada ao mundo e suavizada com `lerp`; HUD depois do `restore`.

## Exercícios {.exercicios}

**1.** [[Fixação]] Num mundo de 3000 pixels e tela de 400, qual o maior valor possível para `camera.x`? Por quê?

~~~resposta
**2600** (3000 − 400). Com a câmera em 2600, a tela mostra do 2600 ao 3000, que é o fim do mundo. Um valor maior mostraria um pedaço "fora" do mundo.
~~~

**2.** [[Prática]] Escreva `quadroAtual(tempo, fps, total)`.

```inicio-js
function quadroAtual(tempo, fps, total) {

}
```

```teste
igual(quadroAtual(0, 8, 4), 0, "começa no quadro 0")
igual(quadroAtual(0.125, 8, 4), 1, "depois de 1/8 s: quadro 1")
igual(quadroAtual(0.5, 8, 4), 0, "depois de 4 quadros, volta ao 0")
igual(quadroAtual(0.55, 10, 4), 1, "0,55 s a 10 quadros por segundo")
igual(quadroAtual(3.3, 2, 3), 0, "6 quadros, 3 no total: 0")
```

~~~resposta
```js
function quadroAtual(tempo, fps, total) {
  return Math.floor(tempo * fps) % total;
}
```
~~~

**3.** [[Prática]] Escreva `posicaoDaCamera(alvoX, larguraTela, larguraMundo)`: centraliza o alvo, mas sem mostrar nada fora do mundo (entre 0 e `larguraMundo - larguraTela`).

```inicio-js
function posicaoDaCamera(alvoX, larguraTela, larguraMundo) {

}
```

```teste
igual(posicaoDaCamera(1000, 400, 3000), 800, "no meio do mundo: centraliza")
igual(posicaoDaCamera(50, 400, 3000), 0, "perto do começo: não passa de 0")
igual(posicaoDaCamera(2950, 400, 3000), 2600, "perto do fim: não passa de 2600")
```

~~~resposta
```js
function posicaoDaCamera(alvoX, larguraTela, larguraMundo) {
  const centralizada = alvoX - larguraTela / 2;
  return Math.max(0, Math.min(larguraMundo - larguraTela, centralizada));
}
```
~~~

**4.** [[Prática]] Escreva `contarPixels(sprite, letra)`, que conta quantas vezes uma letra aparece num sprite em texto (array de strings). Útil, por exemplo, para saber quanta tinta de cada cor o desenho usa.

```inicio-js
function contarPixels(sprite, letra) {

}
```

```teste
igual(contarPixels(["ab", "ba", "aa"], "a"), 4, "quatro letras a")
igual(contarPixels(["...", ".k."], "k"), 1, "um k")
igual(contarPixels([], "k"), 0, "sprite vazio")
```

~~~resposta
```js
function contarPixels(sprite, letra) {
  let total = 0;
  for (const linha of sprite) {
    for (const ch of linha) {
      if (ch === letra) total++;
    }
  }
  return total;
}
```
~~~

**5.** [[Desafio]] Escreva `espelharSprite(sprite)`, que devolve o sprite em texto virado na horizontal (cada linha de trás para frente), sem mudar o original. Dica: `[...linha].reverse().join("")`.

```inicio-js
function espelharSprite(sprite) {

}
```

```teste
igual(espelharSprite(["ab.", ".cd"]), [".ba", "dc."], "vira cada linha")
const s = ["xy"]
espelharSprite(s)
igual(s, ["xy"], "não muda o original")
```

~~~resposta
```js
function espelharSprite(sprite) {
  return sprite.map((linha) => [...linha].reverse().join(""));
}
```

No jogo, `ctx.scale(-1, 1)` faz o mesmo na hora de desenhar, sem criar outro sprite.
~~~
