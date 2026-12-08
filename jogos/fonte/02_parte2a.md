# Parte 2 — Jogos 2D no celular {.part}

# Canvas: desenhando na tela

> [!OBJETIVOS]
> - Criar uma página com um `<canvas>` que ocupa a tela toda
> - Desenhar retângulos, círculos, linhas, caminhos e textos
> - Usar cores, transparência, sombras e degradês
> - Mover, girar e aumentar desenhos com `translate`, `rotate` e `scale`

## A página mínima de um jogo

Todo jogo 2D desta apostila começa com a mesma "casca": um arquivo HTML com um `<canvas>` (uma tela de pintura) e um `<script>`. Leia com atenção, porque ela vai se repetir em todos os exemplos:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #dff3ff; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");      // o "pincel" do canvas
tela.width = innerWidth;                // largura da janela
tela.height = innerHeight;              // altura da janela

ctx.fillStyle = "#e17055";              // cor de preenchimento
ctx.fillRect(40, 40, 120, 80);          // x, y, largura, altura

ctx.fillStyle = "#1c2230";
ctx.font = "bold 22px sans-serif";
ctx.fillText("Olá, canvas!", 40, 160);
</script>
</body>
</html>
```

Peça por peça:

| Parte | Para que serve |
|---|---|
| `<meta name="viewport" ...>` | Faz o celular mostrar a página no tamanho certo, sem "zoom de computador" |
| `body { margin: 0; overflow: hidden }` | Tira a margem branca e as barras de rolagem |
| `canvas { display: block; touch-action: none }` | Tira um espaço extra embaixo e impede o navegador de rolar ou dar zoom quando o dedo arrasta no jogo |
| `getContext("2d")` | Pega o objeto que desenha (por tradição, chamado `ctx`) |
| `tela.width = innerWidth` | A tela de pintura fica do tamanho da janela |

> [!PONTE]
> Na [Trilha do Código](../) você jogou pelo navegador do celular. Cada fase dela também é HTML, CSS e JavaScript. Aqui você passa para o outro lado: o de quem constrói.

> [!ATENCAO]
> O tamanho do canvas tem que ser dado por `tela.width` e `tela.height` (em pixels), e **não** só pelo CSS. Se você mudar só o CSS, o desenho fica esticado e borrado.

## Formas básicas

O `ctx` tem dois jeitos de desenhar cada forma: **preencher** (`fill`) e **contornar** (`stroke`).

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #fff; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

// Retângulos
ctx.fillStyle = "#74b9ff";
ctx.fillRect(20, 20, 100, 60);            // cheio
ctx.strokeStyle = "#0984e3";
ctx.lineWidth = 4;
ctx.strokeRect(140, 20, 100, 60);         // só a borda

// Círculo: arc(x do centro, y do centro, raio, ângulo inicial, ângulo final)
ctx.fillStyle = "#fdcb6e";
ctx.beginPath();
ctx.arc(70, 150, 40, 0, Math.PI * 2);    // volta inteira
ctx.fill();

// Meia lua (só metade do círculo)
ctx.fillStyle = "#a29bfe";
ctx.beginPath();
ctx.arc(190, 150, 40, 0, Math.PI);       // meia volta
ctx.fill();

// Linha
ctx.strokeStyle = "#2d3436";
ctx.lineWidth = 6;
ctx.lineCap = "round";                   // ponta arredondada
ctx.beginPath();
ctx.moveTo(20, 230);                     // levanta o lápis e vai para cá
ctx.lineTo(240, 230);                    // risca até aqui
ctx.stroke();

// Triângulo: um caminho fechado
ctx.fillStyle = "#55efc4";
ctx.beginPath();
ctx.moveTo(70, 260);
ctx.lineTo(120, 340);
ctx.lineTo(20, 340);
ctx.closePath();                         // volta ao primeiro ponto
ctx.fill();

// Retângulo com cantos redondos (ótimo para botões)
ctx.fillStyle = "#e84393";
ctx.beginPath();
ctx.roundRect(140, 260, 100, 80, 16);
ctx.fill();
</script>
</body>
</html>
```

> [!DICA]
> Sempre comece uma forma nova com `ctx.beginPath()`. Sem ele, o canvas "emenda" a forma nova com as anteriores, e um `fill` pinta tudo de novo. É o erro mais comum de quem começa.

## Cores, transparência e degradês

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
const L = tela.width = innerWidth;
const A = tela.height = innerHeight;

// Céu com degradê vertical: createLinearGradient(x1, y1, x2, y2)
const ceu = ctx.createLinearGradient(0, 0, 0, A);
ceu.addColorStop(0, "#1e3799");
ceu.addColorStop(0.6, "#f8a5c2");
ceu.addColorStop(1, "#f7d794");
ctx.fillStyle = ceu;
ctx.fillRect(0, 0, L, A);

// Sol com brilho (sombra borrada da mesma cor)
ctx.shadowColor = "#ffeaa7";
ctx.shadowBlur = 40;
ctx.fillStyle = "#ffeaa7";
ctx.beginPath();
ctx.arc(L * 0.7, A * 0.55, 50, 0, Math.PI * 2);
ctx.fill();
ctx.shadowBlur = 0;                       // desliga a sombra para o resto

// Montanhas com transparência (rgba: o último número vai de 0 a 1)
ctx.fillStyle = "rgba(48, 51, 107, 0.85)";
ctx.beginPath();
ctx.moveTo(0, A);
ctx.lineTo(L * 0.25, A * 0.55);
ctx.lineTo(L * 0.5, A * 0.8);
ctx.lineTo(L * 0.8, A * 0.5);
ctx.lineTo(L, A * 0.75);
ctx.lineTo(L, A);
ctx.fill();

// Texto com contorno, centralizado
ctx.font = "bold 34px sans-serif";
ctx.textAlign = "center";
ctx.lineWidth = 6;
ctx.strokeStyle = "#30336b";
ctx.strokeText("Fim de tarde", L / 2, 60);
ctx.fillStyle = "#fff";
ctx.fillText("Fim de tarde", L / 2, 60);
</script>
</body>
</html>
```

Formas de escrever uma cor: nome (`"red"`), hexadecimal (`"#ff0000"`), `"rgb(255, 0, 0)"`, `"rgba(255, 0, 0, 0.5)"` (meio transparente) e `"hsl(0, 90%, 50%)"`. O **HSL** é ótimo para jogos: o primeiro número (de 0 a 360) é a cor no círculo cromático, então dá para sortear cores bonitas com `` `hsl(${Math.random() * 360}, 80%, 60%)` ``.

## Transformações: mover, girar e aumentar

Em vez de calcular onde fica cada ponta de uma forma girada, você **move a origem** do papel, gira o papel e desenha como se estivesse em `(0, 0)`:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #f5f6fa; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

function desenharNave() {          // sempre desenhada em volta de (0, 0), apontando para a direita
  ctx.fillStyle = "#6c5ce7";
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(-20, -18);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-20, 18);
  ctx.closePath();
  ctx.fill();
}

for (let i = 0; i < 6; i++) {
  ctx.save();                                   // guarda o estado do papel
  ctx.translate(60 + i * 55, 80);               // leva a origem para cá
  ctx.rotate((i * Math.PI) / 5);                // gira (em radianos)
  ctx.scale(0.6 + i * 0.15, 0.6 + i * 0.15);    // aumenta
  desenharNave();
  ctx.restore();                                // desfaz translate, rotate e scale
}

ctx.fillStyle = "#2d3436";
ctx.font = "16px sans-serif";
ctx.fillText("A mesma função desenhou as 6 naves.", 20, 160);
</script>
</body>
</html>
```

> [!ATENCAO]
> Todo `save()` precisa de um `restore()`. Se esquecer, as transformações se **acumulam** e o próximo desenho aparece num lugar estranho.

Este é o padrão de quase todo objeto de jogo: uma função que desenha **em volta de (0, 0)**, chamada entre `save/translate/rotate` e `restore`.

## Desenhando com emoji

Emoji são desenhos prontos, coloridos e gratuitos, que funcionam em todo celular. Para protótipos e jogos educativos, são perfeitos:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #c7ecee; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
const L = tela.width = innerWidth;
const A = tela.height = innerHeight;
ctx.fillStyle = "#6ab04c";
ctx.fillRect(0, A - 80, L, 80);                      // chão
ctx.textAlign = "center";
ctx.textBaseline = "middle";                         // o (x, y) vira o centro do emoji
ctx.font = "64px sans-serif";
ctx.fillText("🦊", 80, A - 115);
ctx.font = "48px sans-serif";
ctx.fillText("🌳", L - 60, A - 105);
ctx.fillText("☁️", L / 2, 60);
ctx.font = "32px sans-serif";
for (let i = 0; i < 5; i++) ctx.fillText("🪙", 150 + i * 40, A - 160);
</script>
</body>
</html>
```

> [!EDUCA]
> Em jogos educativos, o emoji ajuda até na acessibilidade: crianças que ainda não leem bem reconhecem 🍎, 🐶 e ⭐. Só tome cuidado: cada sistema (Android, iPhone) desenha o emoji de um jeito, então não dependa de um detalhe do desenho para a resposta certa.

```quiz
? O que faltou no código se dois círculos saíram ligados por uma linha estranha?
- `ctx.save()`
+ `ctx.beginPath()` antes do segundo círculo
- `ctx.closePath()` no fim
> Sem `beginPath()`, o canvas continua o mesmo caminho, e o `arc` do segundo círculo começa com uma linha vinda do primeiro.

? Para que serve `touch-action: none` no canvas?
- Desligar o toque no jogo
+ Impedir que arrastar o dedo role a página ou dê zoom
- Deixar o canvas transparente
> O toque continua funcionando para o seu código. O que some é o comportamento padrão do navegador.

? Qual é a ordem certa para desenhar um objeto girado?
+ `save`, `translate`, `rotate`, desenhar em volta de (0, 0), `restore`
- `rotate`, desenhar, `translate`
- `restore`, `translate`, `rotate`, desenhar, `save`
> Leve a origem até o objeto, gire, desenhe e desfaça tudo com `restore`.
```

> [!RESUMO]
> - Casca do jogo: `viewport`, `margin: 0`, `touch-action: none`, canvas do tamanho da janela.
> - `fillRect`, `strokeRect`, `arc`, `moveTo/lineTo`, `roundRect`, `fillText`. Sempre `beginPath()` antes.
> - Cores com nome, `#hex`, `rgba` e `hsl`. Degradê com `createLinearGradient`.
> - `save/translate/rotate/scale/restore` para desenhar objetos girados.
> - Emoji com `fillText` são sprites prontos.

## Exercícios {.exercicios}

**1.** [[Fixação]] Em `ctx.arc(100, 50, 30, 0, Math.PI * 2)`, o que significa cada número?

~~~resposta
`100` e `50` são o `x` e o `y` do **centro**; `30` é o **raio**; `0` é o ângulo onde o arco começa e `Math.PI * 2` (uma volta inteira, 360°) é onde ele termina. Por isso o resultado é um círculo completo.
~~~

**2.** [[Prática]] Desenhe uma casinha: um quadrado para a parede, um triângulo para o telhado e um retângulo para a porta. Depois, coloque um sol.

```inicio-jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #dff3ff; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

// parede

// telhado

// porta

// sol
</script>
</body>
</html>
```

~~~resposta
```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #dff3ff; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

ctx.fillStyle = "#fab1a0";               // parede
ctx.fillRect(60, 160, 160, 120);

ctx.fillStyle = "#d63031";               // telhado
ctx.beginPath();
ctx.moveTo(40, 160);
ctx.lineTo(140, 80);
ctx.lineTo(240, 160);
ctx.closePath();
ctx.fill();

ctx.fillStyle = "#6d4c41";               // porta
ctx.fillRect(120, 210, 40, 70);

ctx.fillStyle = "#fdcb6e";               // sol
ctx.beginPath();
ctx.arc(300, 60, 35, 0, Math.PI * 2);
ctx.fill();
</script>
</body>
</html>
```
~~~

**3.** [[Prática]] Escreva a função `corDaVida(vida)`, que devolve a cor da barra de vida: `"green"` com mais de 60, `"orange"` de 30 a 60 e `"red"` abaixo de 30.

```inicio-js
function corDaVida(vida) {

}
```

```teste
igual(corDaVida(100), "green", "100 é verde")
igual(corDaVida(61), "green", "61 é verde")
igual(corDaVida(60), "orange", "60 é laranja")
igual(corDaVida(30), "orange", "30 é laranja")
igual(corDaVida(29), "red", "29 é vermelho")
```

~~~resposta
```js
function corDaVida(vida) {
  if (vida > 60) return "green";
  if (vida >= 30) return "orange";
  return "red";
}
```
~~~

**4.** [[Prática]] Use um laço `for` para desenhar uma fileira de 8 círculos, cada um com uma cor diferente do arco-íris (use `hsl` com o primeiro número indo de 0 a 315, de 45 em 45).

```inicio-jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #fff; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

for (let i = 0; i < 8; i++) {

}
</script>
</body>
</html>
```

~~~resposta
```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #fff; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

for (let i = 0; i < 8; i++) {
  ctx.fillStyle = `hsl(${i * 45}, 85%, 55%)`;
  ctx.beginPath();
  ctx.arc(30 + i * 42, 60, 18, 0, Math.PI * 2);
  ctx.fill();
}
</script>
</body>
</html>
```
~~~

**5.** [[Desafio]] Escreva `desenharEstrela(ctx, x, y, raio)`, que desenha uma estrela de 5 pontas. Dica: são 10 pontos, alternando entre o raio cheio (pontas) e metade do raio (vãos), com ângulos de 36 em 36 graus. Use o `pontoNoCirculo` do capítulo 3 como inspiração.

~~~resposta
```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #2d3436; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

function desenharEstrela(ctx, x, y, raio) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? raio : raio / 2;          // ponta ou vão
    const a = -Math.PI / 2 + (i * Math.PI) / 5;        // começa para cima, 36° por passo
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

ctx.fillStyle = "#fdcb6e";
desenharEstrela(ctx, 80, 80, 50);
desenharEstrela(ctx, 190, 80, 30);
desenharEstrela(ctx, 260, 80, 18);
</script>
</body>
</html>
```
~~~

# O game loop: dando vida ao jogo

> [!OBJETIVOS]
> - Entender o ciclo **atualizar → desenhar** que todo jogo repete
> - Usar `requestAnimationFrame` para animar
> - Usar o tempo entre quadros (`dt`) para o jogo ter a mesma velocidade em qualquer celular
> - Medir os quadros por segundo (FPS)

## Um desenho que se repete

Um jogo é uma sequência de desenhos rápidos, como um desenho animado. O celular redesenha a tela cerca de **60 vezes por segundo** (alguns, 90 ou 120). A cada vez, o jogo faz sempre as mesmas três coisas:

1. **Ler a entrada**: o que o jogador fez (toque, tecla).
2. **Atualizar**: mover tudo, testar colisões, contar pontos.
3. **Desenhar**: apagar a tela e desenhar tudo de novo na posição nova.

Isso se chama **game loop** (laço do jogo). No navegador ele é feito com `requestAnimationFrame` ("peça um quadro de animação"): você passa uma função, e o navegador a chama logo antes de mostrar o próximo quadro.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #f5f6fa; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
tela.width = innerWidth;
tela.height = innerHeight;

const bola = { x: 30, y: 100, raio: 20 };

function atualizar() {
  bola.x += 2;                               // anda 2 pixels por quadro
  if (bola.x > tela.width + bola.raio) bola.x = -bola.raio;   // saiu? volta pelo outro lado
}

function desenhar() {
  ctx.clearRect(0, 0, tela.width, tela.height);   // apaga o quadro anterior
  ctx.fillStyle = "#0984e3";
  ctx.beginPath();
  ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
  ctx.fill();
}

function quadro() {
  atualizar();
  desenhar();
  requestAnimationFrame(quadro);             // pede o próximo quadro: isso cria o laço
}
requestAnimationFrame(quadro);
</script>
</body>
</html>
```

Experimente apagar a linha do `clearRect` (toque em **Editar**): a bola vira um "rastro", porque os quadros antigos não são apagados.

> [!ATENCAO]
> Nunca faça o laço do jogo com `while (true)`. Ele trava o navegador, porque a tela só é redesenhada quando o seu código **termina**. O `requestAnimationFrame` devolve o controle ao navegador a cada quadro.

## O problema da velocidade

No exemplo, a bola anda 2 pixels **por quadro**. Num celular de 60 quadros por segundo, isso dá 120 pixels por segundo. Num de 120 quadros por segundo, dá 240: o jogo fica **duas vezes mais rápido**! E se o celular ficar lento e cair para 30 quadros, o jogo fica em câmera lenta.

A solução é pensar em **pixels por segundo** e multiplicar pelo tempo que passou desde o último quadro, o **delta time** (`dt`):

```trecho
posição += velocidade × dt
```

O `requestAnimationFrame` entrega para a sua função o horário atual em milissegundos. A diferença entre dois quadros, dividida por 1000, é o `dt` em segundos.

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

const bola = { x: 100, y: 100, vx: 220, vy: 160, raio: 22 };   // velocidades em pixels por segundo
let antes = performance.now();
let fps = 60;

function atualizar(dt) {
  bola.x += bola.vx * dt;
  bola.y += bola.vy * dt;
  // bateu na parede? inverte a velocidade daquele eixo
  if (bola.x < bola.raio)     { bola.x = bola.raio;     bola.vx = Math.abs(bola.vx); }
  if (bola.x > L - bola.raio) { bola.x = L - bola.raio; bola.vx = -Math.abs(bola.vx); }
  if (bola.y < bola.raio)     { bola.y = bola.raio;     bola.vy = Math.abs(bola.vy); }
  if (bola.y > A - bola.raio) { bola.y = A - bola.raio; bola.vy = -Math.abs(bola.vy); }
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#e17055";
  ctx.beginPath();
  ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d3436";
  ctx.font = "16px sans-serif";
  ctx.fillText(`${fps.toFixed(0)} quadros por segundo`, 10, 22);
}

function quadro(agora) {
  let dt = (agora - antes) / 1000;      // segundos desde o último quadro
  antes = agora;
  dt = Math.min(dt, 0.05);              // trava: no máximo 1/20 de segundo
  fps = fps * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05;   // média suave
  atualizar(dt);
  desenhar();
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
</script>
</body>
</html>
```

Por que o `Math.min(dt, 0.05)`? Quando você troca de aba ou bloqueia a tela, o navegador **pausa** o `requestAnimationFrame`. Ao voltar, o `dt` seria de vários segundos, e a bola "teletransportaria" através das paredes. A trava impede isso.

> [!DICA]
> Use sempre a mesma estrutura: `atualizar(dt)` só mexe nos **números**; `desenhar()` só **pinta**. Separar as duas coisas deixa o código fácil de entender e de testar (dá para testar o `atualizar` sem tela nenhuma, como nos exercícios).

## Muitos objetos no mesmo laço

O jogo de verdade tem dezenas de objetos. Guarde-os num array e percorra com `for...of`, tanto para atualizar quanto para desenhar. Toque na tela para criar bolas novas:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #1e272e; font-family: sans-serif; } canvas { display: block; touch-action: none; } </style>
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

let bolas = [];
function criarBola(x, y) {
  const angulo = Math.random() * Math.PI * 2;
  const vel = 80 + Math.random() * 200;
  bolas.push({
    x, y,
    vx: Math.cos(angulo) * vel,
    vy: Math.sin(angulo) * vel,
    raio: 8 + Math.random() * 18,
    cor: `hsl(${Math.random() * 360}, 80%, 60%)`,
    vida: 6,                                    // some depois de 6 segundos
  });
}
for (let i = 0; i < 10; i++) criarBola(L / 2, A / 2);
tela.addEventListener("pointerdown", (e) => { for (let i = 0; i < 5; i++) criarBola(e.clientX, e.clientY); });

function atualizar(dt) {
  for (const b of bolas) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.x < b.raio || b.x > L - b.raio) b.vx *= -1;
    if (b.y < b.raio || b.y > A - b.raio) b.vy *= -1;
    b.x = Math.max(b.raio, Math.min(L - b.raio, b.x));
    b.y = Math.max(b.raio, Math.min(A - b.raio, b.y));
    b.vida -= dt;
  }
  bolas = bolas.filter((b) => b.vida > 0);      // remove as que acabaram
}

function desenhar() {
  ctx.fillStyle = "#1e272e";
  ctx.fillRect(0, 0, L, A);
  for (const b of bolas) {
    ctx.globalAlpha = Math.min(1, b.vida);      // vai sumindo no último segundo
    ctx.fillStyle = b.cor;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.raio, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "white";
  ctx.font = "16px sans-serif";
  ctx.fillText(`Bolas: ${bolas.length}  ·  toque para criar mais`, 10, 22);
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
> Esse padrão de "lista de coisas + `filter` para remover" é o mesmo do capítulo 2. Agora ele ganhou movimento.

## Relógios do jogo: cronômetro e "a cada X segundos"

Use o `dt` também para contar tempo: somando `dt` a cada quadro, você tem um cronômetro. Para fazer algo **a cada** 2 segundos, desconte o intervalo quando o tempo passar dele:

```js
// simulação: 300 quadros de 1/60 de segundo (5 segundos de jogo)
let tempoDeJogo = 0;
let ateOProximo = 2;     // cria um inimigo a cada 2 segundos
let criados = 0;
for (let q = 0; q < 300; q++) {
  const dt = 1 / 60;
  tempoDeJogo += dt;
  ateOProximo -= dt;
  if (ateOProximo <= 0) {
    criados++;
    ateOProximo += 2;    // soma (em vez de "= 2") para não acumular atraso
  }
}
console.log("Tempo:", tempoDeJogo.toFixed(2), "s · inimigos criados:", criados);
```

```quiz
? O que acontece se o seu jogo anda `x += 3` por quadro e roda num celular de 120 Hz?
- Fica igual a um celular de 60 Hz
+ Fica duas vezes mais rápido
- Fica duas vezes mais lento
> 120 quadros por segundo × 3 pixels = 360 pixels por segundo, o dobro do celular de 60 Hz. Use `x += velocidade * dt`.

? O que é o `dt`?
+ O tempo, em segundos, que passou desde o último quadro
- A distância que o personagem andou
- O número do quadro atual
> Multiplicando a velocidade (por segundo) pelo `dt`, o movimento fica igual em qualquer aparelho.

? Por que limitar o `dt` com `Math.min(dt, 0.05)`?
- Para o jogo ficar mais rápido
+ Para o jogo não dar um "salto" enorme depois de uma pausa
- Porque o celular não aceita números maiores
> Ao voltar de outra aba, o `dt` poderia ser de vários segundos.
```

> [!RESUMO]
> - Todo jogo repete: entrada → atualizar → desenhar.
> - `requestAnimationFrame(quadro)` dentro de `quadro` cria o laço.
> - Velocidades em pixels **por segundo**, multiplicadas por `dt`.
> - Limite o `dt` (por exemplo, 0,05 s).
> - Guarde objetos em arrays; remova com `filter`.

## Exercícios {.exercicios}

**1.** [[Fixação]] Um carro anda a 150 pixels por segundo. Quantos pixels ele anda em um quadro de um celular de 60 Hz (dt ≈ 0,0167 s)? E num de 30 Hz?

~~~resposta
Em 60 Hz: 150 × 0,0167 ≈ **2,5 pixels** por quadro. Em 30 Hz (dt ≈ 0,033 s): 150 × 0,033 ≈ **5 pixels** por quadro. Os quadros são diferentes, mas em 1 segundo os dois andam 150 pixels.
~~~

**2.** [[Prática]] Escreva `mover(obj, dt)`, que soma `obj.vx * dt` ao `x` e `obj.vy * dt` ao `y` do objeto (mudando o próprio objeto).

```inicio-js
function mover(obj, dt) {

}
```

```teste
const o = { x: 0, y: 0, vx: 100, vy: -50 }
mover(o, 0.5)
igual(o.x, 50, "x andou 50")
igual(o.y, -25, "y andou -25")
mover(o, 0.1)
perto(o.x, 60, "x somou mais 10")
```

~~~resposta
```js
function mover(obj, dt) {
  obj.x += obj.vx * dt;
  obj.y += obj.vy * dt;
}
```
~~~

**3.** [[Prática]] Escreva `quicarX(bola, largura)`: se a bola passou da borda esquerda (`x < raio`) ou da direita (`x > largura - raio`), coloque-a de volta no limite e inverta `vx` para apontar para dentro.

```inicio-js
function quicarX(bola, largura) {

}
```

```teste
const b1 = { x: -5, vx: -100, raio: 10 }
quicarX(b1, 300)
igual(b1.x, 10, "volta para a borda esquerda")
igual(b1.vx, 100, "passa a ir para a direita")
const b2 = { x: 295, vx: 80, raio: 10 }
quicarX(b2, 300)
igual(b2.x, 290, "volta para a borda direita")
igual(b2.vx, -80, "passa a ir para a esquerda")
const b3 = { x: 150, vx: 80, raio: 10 }
quicarX(b3, 300)
igual(b3, { x: 150, vx: 80, raio: 10 }, "no meio, nada muda")
```

~~~resposta
```js
function quicarX(bola, largura) {
  if (bola.x < bola.raio) {
    bola.x = bola.raio;
    bola.vx = Math.abs(bola.vx);
  } else if (bola.x > largura - bola.raio) {
    bola.x = largura - bola.raio;
    bola.vx = -Math.abs(bola.vx);
  }
}
```

Usar `Math.abs` em vez de só `bola.vx *= -1` evita um bug: se a bola ficar "presa" fora da borda por dois quadros, ela não fica trocando de direção sem parar.
~~~

**4.** [[Prática]] Escreva `Temporizador`: uma classe criada com `new Temporizador(intervalo)`, com o método `passar(dt)`, que devolve `true` quando completa um intervalo (e `false` nos outros quadros). Ela deve guardar o que sobrou, como no exemplo do capítulo.

```inicio-js
class Temporizador {
  constructor(intervalo) {

  }
  passar(dt) {

  }
}
```

```teste
const t = new Temporizador(1)
igual(t.passar(0.5), false, "meio segundo: ainda não")
igual(t.passar(0.4), false, "0,9 s: ainda não")
igual(t.passar(0.2), true, "1,1 s: dispara")
igual(t.passar(0.85), false, "sobrou 0,1 s; agora 0,95: ainda não")
igual(t.passar(0.1), true, "1,05: dispara de novo")
```

~~~resposta
```js
class Temporizador {
  constructor(intervalo) {
    this.intervalo = intervalo;
    this.falta = intervalo;
  }
  passar(dt) {
    this.falta -= dt;
    if (this.falta <= 0) {
      this.falta += this.intervalo;
      return true;
    }
    return false;
  }
}
```
~~~

**5.** [[Desafio]] Modifique o exemplo das bolas coloridas: faça cada bola ser puxada para baixo (some `400 * dt` ao `vy` a cada quadro) e perder um pouco de força ao quicar no chão (multiplique `vy` por `-0.8` em vez de `-1`). Você acabou de criar gravidade, assunto do capítulo 7.

~~~resposta
Dentro do `for (const b of bolas)` do `atualizar`, antes de mover:

```trecho
b.vy += 400 * dt;            // gravidade
```

E troque o teste do eixo y por:

```trecho
if (b.y > A - b.raio) { b.y = A - b.raio; b.vy *= -0.8; }   // chão: perde 20%
if (b.y < b.raio) { b.y = b.raio; b.vy = Math.abs(b.vy); }  // teto
```
~~~

# Toque, teclado e botões virtuais

> [!OBJETIVOS]
> - Receber toques com *pointer events* (funcionam com dedo, mouse e caneta)
> - Arrastar objetos e tratar vários dedos ao mesmo tempo
> - Ler o teclado (para testar no computador)
> - Criar um joystick e botões virtuais na tela

## Pointer events: um código para dedo e mouse

O navegador avisa seu código quando algo acontece, por meio de **eventos**. Você "escuta" um evento com `addEventListener` e passa uma função que será chamada quando ele ocorrer. Para toques, use os eventos **pointer**, que funcionam igual com dedo, mouse e caneta:

| Evento | Quando acontece |
|---|---|
| `pointerdown` | O dedo encostou (ou o botão do mouse foi apertado) |
| `pointermove` | O dedo (ou o mouse) se mexeu |
| `pointerup` | O dedo saiu da tela |
| `pointercancel` | O sistema "roubou" o toque (por exemplo, uma notificação) |

A função recebe um objeto `e` (de evento) com `e.clientX`, `e.clientY` (onde foi o toque) e `e.pointerId` (um número diferente para cada dedo).

Toque e arraste a bola. Repare que ela só se move se você começar o toque **em cima dela**:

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
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; desenhar(); }

const bola = { x: 150, y: 150, raio: 40 };
let arrastando = false;
let difX = 0, difY = 0;              // onde o dedo pegou a bola, em relação ao centro

tela.addEventListener("pointerdown", (e) => {
  const dist = Math.hypot(e.clientX - bola.x, e.clientY - bola.y);
  if (dist <= bola.raio) {           // tocou na bola?
    arrastando = true;
    difX = bola.x - e.clientX;
    difY = bola.y - e.clientY;
    tela.setPointerCapture(e.pointerId);   // continua recebendo o movimento mesmo fora do canvas
  }
});
tela.addEventListener("pointermove", (e) => {
  if (!arrastando) return;
  bola.x = e.clientX + difX;
  bola.y = e.clientY + difY;
  desenhar();
});
tela.addEventListener("pointerup", () => { arrastando = false; desenhar(); });
tela.addEventListener("pointercancel", () => { arrastando = false; desenhar(); });

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = arrastando ? "#e17055" : "#0984e3";
  ctx.beginPath();
  ctx.arc(bola.x, bola.y, bola.raio, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d3436";
  ctx.font = "16px sans-serif";
  ctx.fillText(arrastando ? "Arrastando!" : "Arraste a bola", 10, 22);
}
addEventListener("resize", ajustar);
ajustar();
</script>
</body>
</html>
```

> [!DICA]
> O `difX`/`difY` faz a bola não "pular" para o centro do dedo quando você a pega pela borda. Pequenos detalhes assim deixam o jogo gostoso de controlar.

## Vários dedos ao mesmo tempo

No celular é comum ter um dedo no joystick e outro no botão de pulo. Cada dedo tem seu `pointerId`. Guarde os toques ativos num `Map` (um dicionário em que a chave pode ser qualquer valor). Ponha **vários dedos** na tela:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #2d3436; font-family: sans-serif; } canvas { display: block; touch-action: none; } </style>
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

const dedos = new Map();             // pointerId -> { x, y, cor }
tela.addEventListener("pointerdown", (e) => {
  dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, cor: `hsl(${Math.random() * 360}, 80%, 60%)` });
});
tela.addEventListener("pointermove", (e) => {
  const d = dedos.get(e.pointerId);
  if (d) { d.x = e.clientX; d.y = e.clientY; }
});
const soltar = (e) => dedos.delete(e.pointerId);
tela.addEventListener("pointerup", soltar);
tela.addEventListener("pointercancel", soltar);

function quadro() {
  ctx.fillStyle = "rgba(45, 52, 54, 0.3)";   // apaga devagar: deixa rastro
  ctx.fillRect(0, 0, L, A);
  for (const [id, d] of dedos) {
    ctx.fillStyle = d.cor;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.font = "14px sans-serif";
    ctx.fillText("dedo " + id, d.x - 26, d.y - 44);
  }
  ctx.fillStyle = "white";
  ctx.fillText(`Dedos na tela: ${dedos.size}`, 10, 22);
  requestAnimationFrame(quadro);
}
quadro();
</script>
</body>
</html>
```

## Teclado (para testar no computador)

O teclado tem `keydown` (apertou) e `keyup` (soltou). Para jogos, o melhor é guardar **quais teclas estão apertadas agora** num `Set` e consultar no `atualizar`:

```trecho
const teclas = new Set();
addEventListener("keydown", (e) => teclas.add(e.key));
addEventListener("keyup", (e) => teclas.delete(e.key));

// no atualizar(dt):
if (teclas.has("ArrowRight") || teclas.has("d")) jogador.x += 200 * dt;
```

`e.key` é o nome da tecla: `"ArrowLeft"`, `"ArrowUp"`, `" "` (espaço), `"a"`, `"Enter"`. Num celular sem teclado, isso nunca dispara, por isso o jogo precisa de **controles na tela**.

## Um joystick virtual

O joystick é um círculo fixo (a base) e uma bolinha (o manche) que segue o dedo até um limite. A direção vai do centro da base até o manche, e a "força" é a distância dividida pelo raio da base. Use o joystick (canto esquerdo) e o botão (canto direito). No computador, as setas e o espaço também funcionam.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #dfe6e9; font-family: sans-serif; user-select: none; -webkit-user-select: none; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
const joy = { cx: 0, cy: 0, raio: 55, x: 0, y: 0, dedo: null };   // x, y: direção de -1 a 1
const botao = { x: 0, y: 0, raio: 40, apertado: false, dedo: null };
function ajustar() {
  L = tela.width = innerWidth; A = tela.height = innerHeight;
  joy.cx = 90; joy.cy = A - 90;
  botao.x = L - 80; botao.y = A - 90;
}
addEventListener("resize", ajustar);
ajustar();

const heroi = { x: 200, y: 150, vel: 220, giro: 0, cor: "#6c5ce7" };

function moverManche(e) {
  let dx = e.clientX - joy.cx, dy = e.clientY - joy.cy;
  const dist = Math.hypot(dx, dy);
  if (dist > joy.raio) { dx = (dx / dist) * joy.raio; dy = (dy / dist) * joy.raio; }  // limita ao círculo
  joy.x = dx / joy.raio;
  joy.y = dy / joy.raio;
}
tela.addEventListener("pointerdown", (e) => {
  if (Math.hypot(e.clientX - botao.x, e.clientY - botao.y) < botao.raio * 1.3) {
    botao.apertado = true; botao.dedo = e.pointerId;
    heroi.cor = `hsl(${Math.random() * 360}, 70%, 55%)`;     // ação do botão
  } else if (e.clientX < L / 2 && joy.dedo === null) {
    joy.dedo = e.pointerId;
    moverManche(e);
  }
});
tela.addEventListener("pointermove", (e) => { if (e.pointerId === joy.dedo) moverManche(e); });
function soltar(e) {
  if (e.pointerId === joy.dedo) { joy.dedo = null; joy.x = 0; joy.y = 0; }
  if (e.pointerId === botao.dedo) { botao.dedo = null; botao.apertado = false; }
}
tela.addEventListener("pointerup", soltar);
tela.addEventListener("pointercancel", soltar);

const teclas = new Set();
addEventListener("keydown", (e) => {
  teclas.add(e.key);
  if (e.key === " ") heroi.cor = `hsl(${Math.random() * 360}, 70%, 55%)`;
});
addEventListener("keyup", (e) => teclas.delete(e.key));

function atualizar(dt) {
  let dx = joy.x, dy = joy.y;
  if (teclas.has("ArrowLeft")) dx = -1;
  if (teclas.has("ArrowRight")) dx = 1;
  if (teclas.has("ArrowUp")) dy = -1;
  if (teclas.has("ArrowDown")) dy = 1;
  heroi.x = Math.max(20, Math.min(L - 20, heroi.x + dx * heroi.vel * dt));
  heroi.y = Math.max(20, Math.min(A - 20, heroi.y + dy * heroi.vel * dt));
  if (dx || dy) heroi.giro = Math.atan2(dy, dx);
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.save();                                   // herói
  ctx.translate(heroi.x, heroi.y);
  ctx.rotate(heroi.giro);
  ctx.fillStyle = heroi.cor;
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "white";
  ctx.beginPath(); ctx.arc(10, 0, 6, 0, Math.PI * 2); ctx.fill();   // "olho" mostra a direção
  ctx.restore();
  ctx.fillStyle = "rgba(0, 0, 0, 0.15)";        // base do joystick
  ctx.beginPath(); ctx.arc(joy.cx, joy.cy, joy.raio, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";        // manche
  ctx.beginPath(); ctx.arc(joy.cx + joy.x * joy.raio, joy.cy + joy.y * joy.raio, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = botao.apertado ? "rgba(225, 112, 85, 0.9)" : "rgba(225, 112, 85, 0.5)";
  ctx.beginPath(); ctx.arc(botao.x, botao.y, botao.raio, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "white";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("A", botao.x, botao.y + 6);
  ctx.textAlign = "left";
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

> [!DICA]
> Regras de ouro para controles na tela:
> - Botões com **pelo menos 44 pixels** (o tamanho de uma ponta de dedo), bem afastados entre si.
> - Joystick do lado esquerdo, ações do lado direito (o jeito de segurar o celular com as duas mãos).
> - Mostre quando o botão está apertado (mudança de cor).
> - Teste com o celular **na mão**, e não só no computador.

> [!EDUCA]
> Para crianças pequenas, prefira o mais simples: **tocar no objeto certo** ou **arrastar** algo até o lugar. Joystick e muitos botões ao mesmo tempo atrapalham quem está aprendendo o conteúdo, não o controle.

## Tocar em botões desenhados

Um botão no canvas é só um retângulo desenhado. Para saber se o toque caiu nele, teste se o ponto está dentro do retângulo (um teste que vai se repetir no capítulo 8):

```js
function dentro(px, py, r) {
  return px >= r.x && px <= r.x + r.largura && py >= r.y && py <= r.y + r.altura;
}
const botaoJogar = { x: 100, y: 200, largura: 160, altura: 50 };
console.log(dentro(150, 220, botaoJogar));   // true
console.log(dentro(50, 220, botaoJogar));    // false
```

```quiz
? Qual evento usar para que o mesmo código funcione com dedo e com mouse?
- `touchstart`
- `click`
+ `pointerdown`
> Os *pointer events* juntam dedo, mouse e caneta num evento só.

? Como saber qual dedo se mexeu, quando há dois na tela?
+ Pelo `e.pointerId`
- Pelo `e.clientX`
- Não tem como saber
> Cada dedo recebe um número diferente, que fica o mesmo do `pointerdown` até o `pointerup`.

? Por que guardar as teclas num `Set` em vez de mover o jogador dentro do `keydown`?
- Porque o `keydown` não funciona no computador
+ Para o movimento ser contínuo e suave, usando o `dt` no laço do jogo
- Porque o `Set` é mais bonito
> O `keydown` repete devagar e com atraso. Consultando o `Set` a cada quadro, o movimento fica no ritmo do jogo.
```

> [!RESUMO]
> - `pointerdown`, `pointermove`, `pointerup` e `pointercancel` servem para dedo, mouse e caneta.
> - `e.clientX/e.clientY` dão a posição; `e.pointerId` separa os dedos.
> - Teclas apertadas num `Set`; consulte no `atualizar`.
> - Joystick: direção = (dedo − centro) ÷ raio, limitada ao círculo.
> - Botões grandes, separados e com resposta visual.

## Exercícios {.exercicios}

**1.** [[Fixação]] Por que o exemplo do joystick usa `joy.dedo === null` antes de aceitar um novo toque no lado esquerdo?

~~~resposta
Para que o joystick fique "preso" ao primeiro dedo que o tocou. Se um segundo dedo encostar do lado esquerdo, ele é ignorado, e o manche não fica pulando entre os dois dedos.
~~~

**2.** [[Prática]] Escreva `dentro(px, py, r)`, que diz se o ponto está dentro do retângulo `{ x, y, largura, altura }` (as bordas contam como dentro).

```inicio-js
function dentro(px, py, r) {

}
```

```teste
const r = { x: 10, y: 20, largura: 100, altura: 50 }
igual(dentro(50, 40, r), true, "no meio")
igual(dentro(10, 20, r), true, "no canto de cima à esquerda")
igual(dentro(110, 70, r), true, "no canto de baixo à direita")
igual(dentro(5, 40, r), false, "à esquerda")
igual(dentro(50, 71, r), false, "abaixo")
```

~~~resposta
```js
function dentro(px, py, r) {
  return px >= r.x && px <= r.x + r.largura && py >= r.y && py <= r.y + r.altura;
}
```
~~~

**3.** [[Prática]] Escreva `direcaoJoystick(centro, dedo, raio)`, que devolve `{ x, y }` entre -1 e 1: a diferença entre o dedo e o centro dividida pelo raio. Se o dedo passar do raio, a direção deve ter tamanho 1 (normalizada).

```inicio-js
function direcaoJoystick(centro, dedo, raio) {

}
```

```teste
igual(direcaoJoystick({ x: 100, y: 100 }, { x: 125, y: 100 }, 50), { x: 0.5, y: 0 }, "metade para a direita")
igual(direcaoJoystick({ x: 100, y: 100 }, { x: 100, y: 100 }, 50), { x: 0, y: 0 }, "no centro: parado")
igual(direcaoJoystick({ x: 100, y: 100 }, { x: 100, y: 0 }, 50), { x: 0, y: -1 }, "longe para cima: tamanho 1")
const d = direcaoJoystick({ x: 0, y: 0 }, { x: 300, y: 400 }, 50)
perto(d.x, 0.6, "diagonal longe: x = 0,6")
perto(d.y, 0.8, "diagonal longe: y = 0,8")
```

~~~resposta
```js
function direcaoJoystick(centro, dedo, raio) {
  let dx = (dedo.x - centro.x) / raio;
  let dy = (dedo.y - centro.y) / raio;
  const tamanho = Math.hypot(dx, dy);
  if (tamanho > 1) {
    dx /= tamanho;
    dy /= tamanho;
  }
  return { x: dx, y: dy };
}
```
~~~

**4.** [[Prática]] Escreva `direcaoDasTeclas(teclas)`, que recebe um `Set` de teclas e devolve `{ x, y }`: `ArrowLeft` dá x = -1, `ArrowRight` dá x = 1, `ArrowUp` dá y = -1, `ArrowDown` dá y = 1. Se as duas de um eixo estiverem apertadas, elas se anulam (0).

```inicio-js
function direcaoDasTeclas(teclas) {

}
```

```teste
igual(direcaoDasTeclas(new Set()), { x: 0, y: 0 }, "nada apertado")
igual(direcaoDasTeclas(new Set(["ArrowLeft"])), { x: -1, y: 0 }, "esquerda")
igual(direcaoDasTeclas(new Set(["ArrowDown", "ArrowRight"])), { x: 1, y: 1 }, "baixo e direita")
igual(direcaoDasTeclas(new Set(["ArrowLeft", "ArrowRight", "ArrowUp"])), { x: 0, y: -1 }, "esquerda e direita se anulam")
```

~~~resposta
```js
function direcaoDasTeclas(teclas) {
  let x = 0, y = 0;
  if (teclas.has("ArrowLeft")) x -= 1;
  if (teclas.has("ArrowRight")) x += 1;
  if (teclas.has("ArrowUp")) y -= 1;
  if (teclas.has("ArrowDown")) y += 1;
  return { x, y };
}
```
~~~

**5.** [[Desafio]] No exemplo do joystick, o herói anda mais rápido na diagonal pelo teclado (x = 1 e y = 1 dão tamanho 1,41). Corrija normalizando a direção quando ela for maior que 1.

~~~resposta
No `atualizar`, depois de ler as teclas e antes de mover:

```trecho
const tam = Math.hypot(dx, dy);
if (tam > 1) { dx /= tam; dy /= tam; }
```

Esse é um bug clássico de jogos antigos, em que andar na diagonal era a forma mais rápida de se mover.
~~~

# Física simples: velocidade, gravidade e pulo

> [!OBJETIVOS]
> - Entender posição, velocidade e aceleração
> - Fazer a gravidade puxar o personagem e o chão segurá-lo
> - Criar um pulo que dá gosto de apertar
> - Usar atrito para frear e plataformas simples

## Três ideias que movem tudo

- **Posição** (`x`, `y`): onde o objeto está.
- **Velocidade** (`vx`, `vy`): quanto a posição muda por segundo.
- **Aceleração** (`ax`, `ay`): quanto a **velocidade** muda por segundo. A gravidade é uma aceleração para baixo.

A cada quadro, uma muda a outra:

```trecho
vy += gravidade * dt;     // a aceleração muda a velocidade
y  += vy * dt;            // a velocidade muda a posição
```

Teste no console. Um objeto parado, caindo durante 1 segundo:

```js
let y = 0, vy = 0;
const gravidade = 980;   // pixels por segundo, por segundo
const dt = 1 / 60;
for (let q = 1; q <= 60; q++) {
  vy += gravidade * dt;
  y += vy * dt;
  if (q % 15 === 0) console.log(`depois de ${(q / 60).toFixed(2)} s: y = ${y.toFixed(0)}, vy = ${vy.toFixed(0)}`);
}
```

Veja que a cada quarto de segundo ele cai **mais** que no anterior: está acelerando, como uma pedra de verdade.

## Gravidade, chão e pulo

Para pular, basta dar ao personagem uma velocidade **para cima** (negativa, já que o y cresce para baixo). A gravidade se encarrega de frear e trazer de volta. Toque na tela (ou aperte espaço) para pular:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #81ecec; font-family: sans-serif; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<label style="position:fixed;right:8px;top:8px;background:#fff;padding:4px 8px;border-radius:8px;font-size:14px">
  Gravidade <input id="g" type="range" min="300" max="3000" value="1800"></label>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A, chao;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; chao = A - 60; }
addEventListener("resize", ajustar);
ajustar();

const heroi = { x: 80, y: 0, vy: 0, largura: 36, altura: 44, noChao: false };
const FORCA_DO_PULO = 700;

function pular() {
  if (heroi.noChao) {                 // só pula se estiver no chão
    heroi.vy = -FORCA_DO_PULO;
    heroi.noChao = false;
  }
}
tela.addEventListener("pointerdown", pular);
addEventListener("keydown", (e) => { if (e.key === " " || e.key === "ArrowUp") pular(); });

function atualizar(dt) {
  const gravidade = Number(document.getElementById("g").value);
  heroi.vy += gravidade * dt;
  heroi.y += heroi.vy * dt;
  if (heroi.y + heroi.altura >= chao) {   // encostou no chão
    heroi.y = chao - heroi.altura;        // não deixa afundar
    heroi.vy = 0;
    heroi.noChao = true;
  }
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#00b894";
  ctx.fillRect(0, chao, L, A - chao);
  ctx.fillStyle = "#d63031";
  ctx.fillRect(heroi.x, heroi.y, heroi.largura, heroi.altura);
  ctx.fillStyle = "#2d3436";
  ctx.font = "16px sans-serif";
  ctx.fillText(`vy = ${heroi.vy.toFixed(0)}   ${heroi.noChao ? "no chão" : "no ar"}`, 10, 22);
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

Mexa no controle de gravidade: pouca gravidade parece a Lua; muita parece pesado e rápido.

## Um pulo gostoso de jogar

Pulos de jogos famosos **não** são fisicamente corretos: eles foram ajustados para **parecerem** bons. Três truques simples fazem muita diferença:

1. **Pulo variável**: se o jogador solta o botão cedo, o pulo fica mais baixo (corte a velocidade para cima pela metade).
2. **Queda mais pesada**: a gravidade é maior quando o personagem está caindo, o que deixa o pulo menos "flutuante".
3. **Tempo de tolerância** (*coyote time*): o jogador ainda pode pular por uns 0,1 segundo depois de sair da beirada. Sem isso, parece que o jogo "comeu" o pulo.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; background: #2d3436; font-family: sans-serif; user-select: none; -webkit-user-select: none; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; montarFase(); }

const G_SUBINDO = 1600, G_CAINDO = 2800, PULO = 720, VEL = 240, ATRITO = 10, TOLERANCIA = 0.1;
const heroi = { x: 40, y: 0, vx: 0, vy: 0, l: 28, a: 36, noChao: false, tempoFora: 0 };
let plataformas = [];
function montarFase() {
  plataformas = [
    { x: 0, y: A - 40, l: L, a: 40 },
    { x: L * 0.2, y: A - 140, l: 120, a: 16 },
    { x: L * 0.5, y: A - 220, l: 120, a: 16 },
    { x: L * 0.75, y: A - 130, l: 100, a: 16 },
  ];
}
addEventListener("resize", ajustar);
ajustar();

// controles: metade esquerda da tela = andar (esquerda/direita); metade direita = pular
const entrada = { esq: false, dir: false, pulo: false, puloNovo: false };
const toques = new Map();
function lerToques() {
  entrada.esq = entrada.dir = false;
  let pulo = false;
  for (const t of toques.values()) {
    if (t.x < L / 2) { if (t.x < L / 4) entrada.esq = true; else entrada.dir = true; }
    else pulo = true;
  }
  if (pulo && !entrada.pulo) entrada.puloNovo = true;
  entrada.pulo = pulo;
}
tela.addEventListener("pointerdown", (e) => { toques.set(e.pointerId, { x: e.clientX }); lerToques(); });
tela.addEventListener("pointermove", (e) => { if (toques.has(e.pointerId)) { toques.set(e.pointerId, { x: e.clientX }); lerToques(); } });
const fim = (e) => { toques.delete(e.pointerId); lerToques(); };
tela.addEventListener("pointerup", fim);
tela.addEventListener("pointercancel", fim);
addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") entrada.esq = true;
  if (e.key === "ArrowRight") entrada.dir = true;
  if (e.key === " " || e.key === "ArrowUp") { if (!entrada.pulo) entrada.puloNovo = true; entrada.pulo = true; }
});
addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft") entrada.esq = false;
  if (e.key === "ArrowRight") entrada.dir = false;
  if (e.key === " " || e.key === "ArrowUp") entrada.pulo = false;
});

function atualizar(dt) {
  // andar com aceleração e atrito
  const alvo = (entrada.dir ? VEL : 0) - (entrada.esq ? VEL : 0);
  heroi.vx += (alvo - heroi.vx) * Math.min(1, ATRITO * dt);
  // pulo, com tolerância depois de sair da beirada
  heroi.tempoFora = heroi.noChao ? 0 : heroi.tempoFora + dt;
  if (entrada.puloNovo && heroi.tempoFora < TOLERANCIA) { heroi.vy = -PULO; heroi.tempoFora = TOLERANCIA; }
  entrada.puloNovo = false;
  // pulo variável: soltou o botão subindo? corta a subida
  if (!entrada.pulo && heroi.vy < 0) heroi.vy *= 0.5;
  // gravidade mais forte na queda
  heroi.vy += (heroi.vy < 0 ? G_SUBINDO : G_CAINDO) * dt;
  heroi.vy = Math.min(heroi.vy, 1200);                  // velocidade máxima de queda

  heroi.x += heroi.vx * dt;
  heroi.x = Math.max(0, Math.min(L - heroi.l, heroi.x));
  const yAntes = heroi.y;
  heroi.y += heroi.vy * dt;
  heroi.noChao = false;
  for (const p of plataformas) {                        // só colide caindo, vindo de cima
    const sobre = heroi.x + heroi.l > p.x && heroi.x < p.x + p.l;
    if (sobre && heroi.vy >= 0 && yAntes + heroi.a <= p.y + 1 && heroi.y + heroi.a >= p.y) {
      heroi.y = p.y - heroi.a;
      heroi.vy = 0;
      heroi.noChao = true;
    }
  }
  if (heroi.y > A) { heroi.x = 40; heroi.y = 0; heroi.vy = 0; }   // caiu do mundo
}

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#55efc4";
  for (const p of plataformas) ctx.fillRect(p.x, p.y, p.l, p.a);
  ctx.fillStyle = "#fdcb6e";
  ctx.fillRect(heroi.x, heroi.y, heroi.l, heroi.a);
  ctx.fillStyle = "rgba(255,255,255,.12)";
  ctx.fillRect(0, 0, L / 4, A); ctx.fillRect(L / 2, 0, L / 2, A);
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.font = "15px sans-serif";
  ctx.fillText("◀ toque", 10, 22);
  ctx.fillText("toque ▶", L / 4 + 10, 22);
  ctx.fillText("PULAR (segure para ir mais alto)", L / 2 + 10, 22);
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

Leia o `atualizar` com calma: cada truque está numa ou duas linhas comentadas. Toque em **Editar** e mude as constantes do começo (`G_CAINDO`, `PULO`, `TOLERANCIA`) para sentir a diferença.

> [!DICA]
> Ajustar esses números se chama *game feel* ("sensação do jogo"). Grande parte do trabalho de quem faz jogos é testar, mudar um número e testar de novo. Coloque esses valores em **constantes no topo do código**, com nomes claros, para achá-los fácil.

## Atrito e "lerp" da velocidade

Repare na linha que faz o herói acelerar e frear:

```trecho
heroi.vx += (alvo - heroi.vx) * Math.min(1, ATRITO * dt);
```

É o `lerp` do capítulo 3: a velocidade anda uma fração do caminho até a velocidade desejada. Com `ATRITO` alto, o controle fica "seco" e preciso; com `ATRITO` baixo, o personagem escorrega, como no gelo.

## Plataformas de mão única

No exemplo, o herói atravessa as plataformas por baixo e só fica de pé quando chega **caindo e vindo de cima**. Para isso, o código guarda a posição de antes (`yAntes`) e só considera o pouso se os pés estavam acima da plataforma no quadro anterior. Esse tipo de colisão em que a posição é **corrigida** (o herói é colocado em cima) é o assunto do próximo capítulo.

```quiz
? O que a gravidade muda diretamente, a cada quadro?
- A posição
+ A velocidade
- O tamanho do personagem
> A gravidade é uma aceleração: muda a velocidade (`vy += g * dt`), e a velocidade muda a posição.

? Para o personagem pular, que valor se dá a `vy`?
+ Um valor negativo
- Um valor positivo
- Zero
> O y cresce para baixo, então ir para cima é velocidade negativa.

? O que é o "tempo de tolerância" (*coyote time*)?
- O tempo máximo que um pulo pode durar
+ Um tempinho depois de sair da beirada em que o jogador ainda pode pular
- O tempo que o personagem fica invencível
> Ele perdoa o jogador que apertou o pulo um instante atrasado.
```

> [!RESUMO]
> - Aceleração muda a velocidade; velocidade muda a posição (sempre com `dt`).
> - Pulo = velocidade negativa em `vy`; só pule com `noChao`.
> - Chão: se passou, corrija a posição e zere `vy`.
> - Pulo gostoso: pulo variável, queda mais pesada, tolerância e velocidade máxima de queda.
> - Atrito suave com `lerp` da velocidade.

## Exercícios {.exercicios}

**1.** [[Fixação]] O que aconteceria no primeiro exemplo de pulo se o teste `if (heroi.noChao)` fosse apagado?

~~~resposta
O herói poderia pular no ar quantas vezes quisesse (pulo infinito), "voando" a cada toque. Alguns jogos permitem de propósito um **pulo duplo**: para isso, conte os pulos e zere o contador ao tocar no chão.
~~~

**2.** [[Prática]] Escreva `passoDeFisica(corpo, dt, gravidade, chao)`: some `gravidade * dt` a `vy`, some `vy * dt` a `y`, e, se `y` passar do `chao`, coloque `y = chao`, `vy = 0` e `noChao = true` (senão, `noChao = false`).

```inicio-js
function passoDeFisica(corpo, dt, gravidade, chao) {

}
```

```teste
const c = { y: 0, vy: 0, noChao: false }
passoDeFisica(c, 0.1, 1000, 500)
igual(c.vy, 100, "a velocidade aumentou 100")
igual(c.y, 10, "a posição andou 10")
igual(c.noChao, false, "ainda no ar")
const d = { y: 495, vy: 300, noChao: false }
passoDeFisica(d, 0.1, 1000, 500)
igual(d, { y: 500, vy: 0, noChao: true }, "chegou ao chão")
```

~~~resposta
```js
function passoDeFisica(corpo, dt, gravidade, chao) {
  corpo.vy += gravidade * dt;
  corpo.y += corpo.vy * dt;
  if (corpo.y >= chao) {
    corpo.y = chao;
    corpo.vy = 0;
    corpo.noChao = true;
  } else {
    corpo.noChao = false;
  }
}
```
~~~

**3.** [[Prática]] Escreva `alturaMaxima(forcaDoPulo, gravidade)`, que calcula quantos pixels o personagem sobe (pela física: `v² ÷ (2 × g)`). Útil para saber se a plataforma está alcançável!

```inicio-js
function alturaMaxima(forcaDoPulo, gravidade) {

}
```

```teste
igual(alturaMaxima(600, 1800), 100, "600 com gravidade 1800 sobe 100")
igual(alturaMaxima(800, 1600), 200, "800 com gravidade 1600 sobe 200")
igual(alturaMaxima(0, 1000), 0, "sem pulo, não sobe")
```

~~~resposta
```js
function alturaMaxima(forcaDoPulo, gravidade) {
  return (forcaDoPulo * forcaDoPulo) / (2 * gravidade);
}
```

No jogo, a subida é calculada quadro a quadro, então a altura real fica **um pouco** diferente, mas a conta serve para planejar as fases.
~~~

**4.** [[Prática]] Escreva `frear(vx, atrito, dt)`, que diminui o tamanho da velocidade em `atrito * dt`, sem deixar ela trocar de sinal (se ia passar de zero, devolve 0).

```inicio-js
function frear(vx, atrito, dt) {

}
```

```teste
igual(frear(100, 200, 0.1), 80, "100 vai para 80")
igual(frear(-100, 200, 0.1), -80, "funciona andando para a esquerda")
igual(frear(10, 200, 0.1), 0, "não passa de zero")
igual(frear(-5, 200, 0.1), 0, "nem do outro lado")
```

~~~resposta
```js
function frear(vx, atrito, dt) {
  const reducao = atrito * dt;
  if (Math.abs(vx) <= reducao) return 0;
  return vx > 0 ? vx - reducao : vx + reducao;
}
```

Também dá para escrever com `Math.sign(vx)`, que devolve 1, -1 ou 0: `return Math.sign(vx) * (Math.abs(vx) - reducao);`.
~~~

**5.** [[Desafio]] Adicione um **pulo duplo** ao exemplo do pulo gostoso: o herói pode pular mais uma vez no ar, mas só uma. Dica: crie `heroi.pulosNoAr`, zere quando ele estiver no chão e permita o pulo se `tempoFora < TOLERANCIA` **ou** `pulosNoAr < 1`.

~~~resposta
Acrescente `pulosNoAr: 0` ao objeto `heroi`. No `atualizar`, troque a linha do pulo por:

```trecho
if (heroi.noChao) heroi.pulosNoAr = 0;
if (entrada.puloNovo) {
  if (heroi.tempoFora < TOLERANCIA) {
    heroi.vy = -PULO;
    heroi.tempoFora = TOLERANCIA;
  } else if (heroi.pulosNoAr < 1) {
    heroi.vy = -PULO * 0.85;          // o segundo pulo é um pouco mais fraco
    heroi.pulosNoAr++;
  }
}
```
~~~
