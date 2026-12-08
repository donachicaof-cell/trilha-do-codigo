# Tocar em objetos 3D: o raio invisível

> [!OBJETIVOS]
> - Descobrir em que objeto 3D o dedo tocou, com o `Raycaster`
> - Guardar informações nos objetos com `userData`
> - Achar o ponto do chão onde o dedo tocou (para mover e arrastar)
> - Criar um jogo educativo de "toque na resposta certa" em 3D

## Como saber o que o dedo tocou?

No 2D, você comparava a posição do toque com a posição do objeto. No 3D isso não funciona direto: o objeto está num lugar do mundo, a câmera tem perspectiva, e um objeto pode estar na frente de outro.

A solução é imaginar um **raio** (como um laser) que sai da câmera, passa pelo ponto da tela onde o dedo encostou e segue para dentro do mundo. O primeiro objeto que o raio atravessar é o tocado. Isso se chama *raycasting*, e o Three.js tem o `THREE.Raycaster` para isso.

O raio precisa da posição do toque num formato especial, as **coordenadas normalizadas** (NDC): de **−1 a 1** nos dois eixos, com o **y para cima**:

```js
function paraNDC(x, y, largura, altura) {
  return {
    x: (x / largura) * 2 - 1,       // 0 → -1, largura → 1
    y: -(y / altura) * 2 + 1,       // 0 → 1 (em cima), altura → -1 (embaixo)
  };
}
console.log(paraNDC(0, 0, 400, 800));      // canto de cima à esquerda
console.log(paraNDC(200, 400, 400, 800));  // centro
console.log(paraNDC(400, 800, 400, 800));  // canto de baixo à direita
```

Com isso, o código para descobrir o que foi tocado é sempre este:

```trecho
const raio = new THREE.Raycaster();
const ponteiro = new THREE.Vector2();

renderizador.domElement.addEventListener("pointerdown", (e) => {
  const r = renderizador.domElement.getBoundingClientRect();
  ponteiro.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  ponteiro.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raio.setFromCamera(ponteiro, camera);
  const acertos = raio.intersectObjects(tocaveis, true);   // lista de objetos que podem ser tocados
  if (acertos.length > 0) {
    const tocado = acertos[0].object;                     // o mais perto da câmera
    // faça algo com "tocado"
  }
});
```

Cada item de `acertos` tem: `object` (a malha atravessada), `point` (o ponto exato, no mundo, onde o raio bateu) e `distance` (a distância até a câmera). A lista vem **ordenada do mais perto para o mais longe**, então o `[0]` é o que está na frente.

## Guardando informações nos objetos: `userData`

Todo objeto do Three.js tem um objeto vazio chamado `userData`, onde você pode guardar o que quiser: nome, se é a resposta certa, quantos pontos vale...

```trecho
cubo.userData = { nome: "Cubo", faces: 6, certo: true };
// depois, ao tocar:
console.log(tocado.userData.nome);
```

> [!ATENCAO]
> Se o objeto tocado for parte de um **grupo** (por exemplo, a copa de uma árvore), o `acertos[0].object` é a **peça** (a copa), e não o grupo. Guarde o `userData` no grupo e, ao tocar, suba pelos pais (`objeto.parent`) até achar quem tem os dados.

## Jogo: Sólidos Geométricos

Um jogo educativo completo, para reconhecer sólidos geométricos. O jogo pede um sólido; toque nele. Se errar, ele explica que sólido você tocou e como reconhecê-lo. Você também pode girar a cena arrastando.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #pedido { position: fixed; top: 10px; left: 10px; right: 10px; text-align: center; background: rgba(255,255,255,.92); border-radius: 14px; padding: 10px; font-size: 20px; font-weight: bold; color: #2d3436; }
  #dica { position: fixed; bottom: 12px; left: 10px; right: 10px; text-align: center; background: rgba(45,52,54,.88); color: white; border-radius: 14px; padding: 10px; font-size: 16px; min-height: 22px; transition: opacity .3s; }
</style>
</head>
<body>
<div id="pedido"></div>
<div id="dica">Toque no sólido pedido. Arraste para girar.</div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#f1f2f6");
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
renderizador.shadowMap.enabled = true;
document.body.prepend(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;
controles.enablePan = false;
controles.minDistance = 6;
controles.maxDistance = 16;
controles.maxPolarAngle = 1.35;
cena.add(new THREE.HemisphereLight("#ffffff", "#99a", 1.4));
const sol = new THREE.DirectionalLight("#ffffff", 2);
sol.position.set(4, 8, 5);
sol.castShadow = true;
cena.add(sol);
const mesa = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 0.3, 48), new THREE.MeshLambertMaterial({ color: "#dcdde1" }));
mesa.position.y = -0.15;
mesa.receiveShadow = true;
cena.add(mesa);

// os sólidos: geometria + dados para o jogo (userData)
const solidos = [
  { nome: "CUBO", geo: new THREE.BoxGeometry(1.3, 1.3, 1.3), y: 0.65, dica: "o cubo tem 6 faces quadradas, todas iguais" },
  { nome: "ESFERA", geo: new THREE.SphereGeometry(0.75, 32, 16), y: 0.75, dica: "a esfera é toda redonda, sem faces planas" },
  { nome: "CILINDRO", geo: new THREE.CylinderGeometry(0.6, 0.6, 1.5, 32), y: 0.75, dica: "o cilindro tem 2 faces circulares e uma superfície curva" },
  { nome: "CONE", geo: new THREE.ConeGeometry(0.75, 1.5, 32), y: 0.75, dica: "o cone tem 1 face circular e uma ponta (vértice)" },
  { nome: "PIRÂMIDE", geo: new THREE.ConeGeometry(0.9, 1.5, 4), y: 0.75, dica: "a pirâmide de base quadrada tem 5 faces: 4 triângulos e 1 quadrado" },
  { nome: "PRISMA TRIANGULAR", geo: new THREE.CylinderGeometry(0.8, 0.8, 1.4, 3), y: 0.7, dica: "o prisma triangular tem 2 faces triangulares e 3 retangulares" },
];
const cores = ["#e17055", "#0984e3", "#00b894", "#fdcb6e", "#a29bfe", "#fd79a8"];
const tocaveis = solidos.map((s, i) => {
  const m = new THREE.Mesh(s.geo, new THREE.MeshLambertMaterial({ color: cores[i], flatShading: s.nome !== "ESFERA" }));
  const a = (i / solidos.length) * Math.PI * 2;
  m.position.set(Math.cos(a) * 3, s.y, Math.sin(a) * 3);
  m.castShadow = true;
  m.userData = { nome: s.nome, dica: s.dica, baseY: s.y, pulo: 0, tremor: 0 };
  cena.add(m);
  return m;
});

// som simples
let audio = null;
function bip(f, d, depois = 0) {
  if (!audio) return;
  const t = audio.currentTime + depois, o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = f; g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
}

// rodada: sorteia um pedido diferente do anterior
const pedido = document.getElementById("pedido"), dica = document.getElementById("dica");
let alvo = null, acertos = 0, erros = 0;
function novaRodada() {
  const opcoes = solidos.filter((s) => s.nome !== alvo);
  alvo = opcoes[Math.floor(Math.random() * opcoes.length)].nome;
  pedido.textContent = `Toque no ${alvo}  ·  ✅ ${acertos}  ❌ ${erros}`;
}
novaRodada();

// toque: distingue "toque" de "arrastar para girar" pela distância percorrida
const raio = new THREE.Raycaster();
const ponteiro = new THREE.Vector2();
let inicio = null;
renderizador.domElement.addEventListener("pointerdown", (e) => {
  inicio = { x: e.clientX, y: e.clientY };
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
});
renderizador.domElement.addEventListener("pointerup", (e) => {
  if (!inicio || Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 10) return;   // foi arrasto
  const r = renderizador.domElement.getBoundingClientRect();
  ponteiro.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  ponteiro.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raio.setFromCamera(ponteiro, camera);
  const achados = raio.intersectObjects(tocaveis);
  if (!achados.length) return;
  const tocado = achados[0].object;
  if (tocado.userData.nome === alvo) {
    acertos++;
    tocado.userData.pulo = 1;
    bip(660, 0.1); bip(990, 0.2, 0.09);
    dica.textContent = `Isso! ${tocado.userData.dica[0].toUpperCase() + tocado.userData.dica.slice(1)}.`;
    novaRodada();
  } else {
    erros++;
    tocado.userData.tremor = 0.5;
    bip(300, 0.15); bip(240, 0.3, 0.12);
    dica.textContent = `Esse é o ${tocado.userData.nome}: ${tocado.userData.dica}.`;
    pedido.textContent = `Toque no ${alvo}  ·  ✅ ${acertos}  ❌ ${erros}`;
  }
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
  camera.position.set(0, 7, innerWidth < innerHeight ? 12 : 8);
});
dispatchEvent(new Event("resize"));

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  for (const m of tocaveis) {
    const u = m.userData;
    u.pulo = Math.max(0, u.pulo - dt * 2);
    u.tremor = Math.max(0, u.tremor - dt);
    m.position.y = u.baseY + Math.sin(u.pulo * Math.PI) * 0.8;     // pulinho de alegria
    m.rotation.y += dt * (0.4 + u.pulo * 8);
    m.rotation.z = Math.sin(u.tremor * 40) * u.tremor * 0.6;      // "não" balançando
  }
  controles.update();
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

Repare em três ideias que você vai reaproveitar:

1. **Toque ou arrasto?** O mesmo dedo serve para girar a câmera e para tocar. O código guarda onde o dedo encostou e, ao soltar, só conta como toque se ele andou menos de 10 pixels.
2. **O erro ensina**: tocar no sólido errado diz qual sólido foi tocado e como reconhecê-lo.
3. **Pedido diferente do anterior**: o sorteio tira da lista o último pedido, para não repetir.

> [!EDUCA]
> Este é um dos tipos mais úteis de jogo educativo 3D: **identificar no modelo**. Troque os sólidos por partes de uma planta, órgãos do corpo, peças de um motor ou continentes num globo, e a mecânica continua a mesma: um pedido, um toque, um retorno que explica.

## Tocando no chão: andar até onde o dedo mandou

Às vezes você não quer saber **que objeto** foi tocado, mas **que ponto do chão**. Para isso, o raio pode atravessar um **plano matemático** infinito (que nem precisa estar desenhado):

```trecho
const planoDoChao = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);   // o plano y = 0
const ponto = new THREE.Vector3();
raio.setFromCamera(ponteiro, camera);
if (raio.ray.intersectPlane(planoDoChao, ponto)) {
  destino.copy(ponto);      // o personagem anda até "ponto"
}
```

Isso é o "toque para andar" de muitos jogos de celular: o personagem caminha até onde você tocou. Combine com o `lerp` ou com o "passo até o alvo" do capítulo 3.

```quiz
? Para o raio, qual é a coordenada do centro da tela?
- (0,5; 0,5)
+ (0, 0)
- Depende do tamanho da tela
> Nas coordenadas normalizadas, o centro é (0, 0) e as bordas são −1 e 1.

? Por que se usa `acertos[0]`?
+ Porque a lista vem ordenada do mais perto para o mais longe, e o primeiro é o que está na frente
- Porque só existe um acerto
- Por acaso
> O raio pode atravessar vários objetos; o da frente é o que o jogador vê.

? Onde guardar o nome e se o objeto é a resposta certa?
- Numa variável global para cada objeto
+ No `userData` do objeto
- No material
> O `userData` viaja junto com o objeto e volta no resultado do raio.
```

> [!RESUMO]
> - O `Raycaster` lança um raio da câmera pelo ponto tocado; o primeiro objeto atravessado é o tocado.
> - Converta o toque para NDC: x de −1 a 1, y de 1 (em cima) a −1 (embaixo).
> - `intersectObjects(lista)` devolve `{ object, point, distance }`, do mais perto ao mais longe.
> - Guarde dados no `userData`; em grupos, suba pelo `parent`.
> - `ray.intersectPlane` acha o ponto do chão tocado.

## Exercícios {.exercicios}

**1.** [[Fixação]] No jogo dos sólidos, por que o toque é tratado no `pointerup`, e não no `pointerdown`?

~~~resposta
Porque, no `pointerdown`, ainda não se sabe se o jogador vai **tocar** ou **arrastar** (para girar a câmera). Só no `pointerup` dá para medir quanto o dedo andou e decidir. Se o toque fosse tratado no `pointerdown`, todo giro de câmera começaria "tocando" num sólido sem querer.
~~~

**2.** [[Prática]] Escreva `paraNDC(x, y, largura, altura)`.

```inicio-js
function paraNDC(x, y, largura, altura) {

}
```

```teste
igual(paraNDC(200, 400, 400, 800), { x: 0, y: 0 }, "centro")
igual(paraNDC(0, 0, 400, 800), { x: -1, y: 1 }, "canto de cima à esquerda")
igual(paraNDC(400, 800, 400, 800), { x: 1, y: -1 }, "canto de baixo à direita")
igual(paraNDC(100, 600, 400, 800), { x: -0.5, y: -0.5 }, "um quarto")
```

~~~resposta
```js
function paraNDC(x, y, largura, altura) {
  return { x: (x / largura) * 2 - 1, y: -(y / altura) * 2 + 1 };
}
```
~~~

**3.** [[Prática]] Escreva `acharComDados(objeto)`: sobe pelos pais (`objeto.parent`) até achar um objeto cujo `userData` tenha a propriedade `nome`, e devolve esse objeto (ou `null`, se não achar). Os testes usam objetos simples imitando os do Three.js.

```inicio-js
function acharComDados(objeto) {

}
```

```teste
const arvore = { userData: { nome: "Árvore" }, parent: null }
const copa = { userData: {}, parent: arvore }
const folha = { userData: {}, parent: copa }
igual(acharComDados(folha).userData.nome, "Árvore", "sobe dois níveis")
igual(acharComDados(arvore).userData.nome, "Árvore", "o próprio objeto já tem")
igual(acharComDados({ userData: {}, parent: null }), null, "ninguém tem: null")
```

~~~resposta
```js
function acharComDados(objeto) {
  let atual = objeto;
  while (atual) {
    if (atual.userData && "nome" in atual.userData) return atual;
    atual = atual.parent;
  }
  return null;
}
```
~~~

**4.** [[Prática]] Escreva `foiToque(inicio, fim, limite)`, que diz se o gesto foi um toque (o dedo andou no máximo `limite` pixels) ou um arrasto.

```inicio-js
function foiToque(inicio, fim, limite) {

}
```

```teste
igual(foiToque({ x: 10, y: 10 }, { x: 13, y: 14 }, 10), true, "andou 5 pixels: toque")
igual(foiToque({ x: 10, y: 10 }, { x: 40, y: 10 }, 10), false, "andou 30: arrasto")
igual(foiToque({ x: 0, y: 0 }, { x: 6, y: 8 }, 10), true, "exatamente 10: ainda é toque")
```

~~~resposta
```js
function foiToque(inicio, fim, limite) {
  return Math.hypot(fim.x - inicio.x, fim.y - inicio.y) <= limite;
}
```
~~~

**5.** [[Desafio]] Mude o jogo dos sólidos para pedir por **propriedade**, e não por nome: "Toque num sólido com faces curvas", "Toque num sólido com exatamente 5 faces", "Toque num sólido que tem ponta (vértice)". Aceite qualquer sólido que satisfaça a regra.

~~~resposta
Guarde as propriedades no `userData` de cada sólido e use regras como dados (como no capítulo 12):

```trecho
// nos dados dos sólidos, acrescente:
{ nome: "CUBO", ..., curvo: false, faces: 6, ponta: false },
{ nome: "ESFERA", ..., curvo: true, faces: 0, ponta: false },
{ nome: "CILINDRO", ..., curvo: true, faces: 2, ponta: false },
{ nome: "CONE", ..., curvo: true, faces: 1, ponta: true },
{ nome: "PIRÂMIDE", ..., curvo: false, faces: 5, ponta: true },
{ nome: "PRISMA TRIANGULAR", ..., curvo: false, faces: 5, ponta: false },
// (copie curvo, faces e ponta para o userData de cada malha)

const regras = [
  { texto: "um sólido com superfície curva", vale: (u) => u.curvo },
  { texto: "um sólido com exatamente 5 faces planas", vale: (u) => u.faces === 5 },
  { texto: "um sólido que tem ponta (vértice)", vale: (u) => u.ponta },
  { texto: "um sólido sem nenhuma superfície curva", vale: (u) => !u.curvo },
];
// novaRodada sorteia uma regra; no toque, troque a comparação por:
if (regraAtual.vale(tocado.userData)) { /* acertou */ }
```
~~~

# Um mundo 3D: labirinto, colisões e mapa

> [!OBJETIVOS]
> - Construir um mundo 3D a partir de um mapa em texto
> - Fazer colisão com paredes usando a grade do mapa
> - Coletar itens e chegar a uma saída
> - Desenhar um minimapa 2D por cima do jogo 3D

## O mapa é texto

No capítulo 11 você desenhou um sprite com letras. A mesma ideia monta uma **fase inteira**: cada letra é um bloco do mundo.

```js
const mapa = [
  "##########",
  "#S..#....#",
  "#.#.#.##.#",
  "#.#...#o.#",
  "#.###.#.##",
  "#o..#...F#",
  "##########",
];
// # = parede, . = chão, S = início, o = moeda, F = fim
for (let lin = 0; lin < mapa.length; lin++) {
  for (let col = 0; col < mapa[lin].length; col++) {
    const letra = mapa[lin][col];
    if (letra === "S") console.log(`início na coluna ${col}, linha ${lin}`);
    if (letra === "F") console.log(`fim na coluna ${col}, linha ${lin}`);
  }
}
console.log("moedas:", mapa.join("").split("o").length - 1);
```

Cada letra vira uma **célula** quadrada de tamanho `T` (por exemplo, 2 metros). A coluna vira o **x**, e a linha vira o **z** (o chão do 3D é o plano x–z):

```trecho
// do mapa para o mundo: o centro da célula
x = col * T + T / 2
z = lin * T + T / 2
// do mundo para o mapa: em que célula estou?
col = Math.floor(x / T)
lin = Math.floor(z / T)
```

## Colisão com a grade

Num mundo feito de células, a colisão fica fácil: para saber se o jogador pode ficar num lugar, veja se **algum dos cantos** do quadrado que ele ocupa cai numa célula de parede. E, como no capítulo 8, mova **um eixo de cada vez**, para ele deslizar pelas paredes:

```trecho
function ehParede(x, z) {
  const col = Math.floor(x / T), lin = Math.floor(z / T);
  return (mapa[lin]?.[col] ?? "#") === "#";        // fora do mapa conta como parede
}
function podeFicar(x, z, r) {
  return !ehParede(x - r, z - r) && !ehParede(x + r, z - r) &&
         !ehParede(x - r, z + r) && !ehParede(x + r, z + r);
}
// mover:
if (podeFicar(novoX, heroi.z, R)) heroi.x = novoX;
if (podeFicar(heroi.x, novoZ, R)) heroi.z = novoZ;
```

O `?.` e o `??` evitam erro quando a posição sai do mapa: `mapa[lin]?.[col]` dá `undefined` se a linha não existir, e `?? "#"` troca o `undefined` por parede.

## O jogo: Labirinto das Moedas

Joystick à esquerda (ou setas). Pegue todas as moedas 🪙 e vá até a bandeira. O minimapa, no canto, é um **canvas 2D** desenhado por cima do 3D, usando as mesmas letras do mapa:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #mini { position: fixed; right: 10px; top: 10px; border-radius: 8px; background: rgba(0,0,0,.45); }
  #placar { position: fixed; left: 10px; top: 10px; color: white; font-size: 18px; font-weight: bold; text-shadow: 0 1px 3px #000; }
  #joy { position: fixed; left: 24px; bottom: 24px; width: 120px; height: 120px; border-radius: 50%; background: rgba(255,255,255,.2); border: 2px solid rgba(255,255,255,.5); touch-action: none; }
  #manche { position: absolute; left: 35px; top: 35px; width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,.8); pointer-events: none; }
</style>
</head>
<body>
<div id="placar"></div>
<canvas id="mini"></canvas>
<div id="joy"><div id="manche"></div></div>
<script type="module">
import * as THREE from "three";

// ================= MAPA =================
const mapa = [
  "###############",
  "#S....#.......#",
  "#.###.#.#####.#",
  "#.#o..#.#o..#.#",
  "#.#.###.#.#.#.#",
  "#...#...#.#...#",
  "###.#.###.###.#",
  "#o..#...#...#o#",
  "#.#####.#.#.#.#",
  "#.......#.#..F#",
  "###############",
];
const T = 2;                              // cada célula tem 2 metros
const R = 0.45;                           // "raio" do jogador para colisão
const centro = (col, lin) => ({ x: col * T + T / 2, z: lin * T + T / 2 });
const letra = (x, z) => mapa[Math.floor(z / T)]?.[Math.floor(x / T)] ?? "#";
const podeFicar = (x, z) => [[-R, -R], [R, -R], [-R, R], [R, R]].every(([dx, dz]) => letra(x + dx, z + dz) !== "#");

// ================= CENA =================
const cena = new THREE.Scene();
cena.background = new THREE.Color("#1e272e");
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
cena.add(new THREE.HemisphereLight("#ffffff", "#334", 1.6));
const sol = new THREE.DirectionalLight("#ffffff", 1.6);
sol.position.set(5, 10, 3);
cena.add(sol);

const largura = mapa[0].length * T, profundidade = mapa.length * T;
const chao = new THREE.Mesh(new THREE.PlaneGeometry(largura, profundidade), new THREE.MeshLambertMaterial({ color: "#b8a88a" }));
chao.rotation.x = -Math.PI / 2;
chao.position.set(largura / 2, 0, profundidade / 2);
cena.add(chao);

// uma só geometria e um só material para todas as paredes (economiza memória)
const geoParede = new THREE.BoxGeometry(T, 1.2, T);
const matParede = new THREE.MeshLambertMaterial({ color: "#6c5ce7" });
const moedas = [];
let inicio = { x: 0, z: 0 }, fim = null;
mapa.forEach((linha, lin) => {
  [...linha].forEach((ch, col) => {
    const p = centro(col, lin);
    if (ch === "#") {
      const parede = new THREE.Mesh(geoParede, matParede);
      parede.position.set(p.x, 0.6, p.z);
      cena.add(parede);
    } else if (ch === "o") {
      const moeda = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.08, 20), new THREE.MeshLambertMaterial({ color: "#f9ca24" }));
      moeda.rotation.x = Math.PI / 2;
      const suporte = new THREE.Group();
      suporte.position.set(p.x, 0.8, p.z);
      suporte.add(moeda);
      suporte.userData = { col, lin };
      cena.add(suporte);
      moedas.push(suporte);
    } else if (ch === "S") inicio = p;
    else if (ch === "F") {
      fim = p;
      const mastro = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2), new THREE.MeshLambertMaterial({ color: "#dfe6e9" }));
      mastro.position.set(p.x, 1, p.z);
      const bandeira = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.04), new THREE.MeshLambertMaterial({ color: "#e74c3c" }));
      bandeira.position.set(p.x + 0.35, 1.7, p.z);
      cena.add(mastro, bandeira);
    }
  });
});

const heroi = new THREE.Mesh(new THREE.SphereGeometry(R, 20, 14), new THREE.MeshLambertMaterial({ color: "#00cec9" }));
heroi.position.set(inicio.x, R, inicio.z);
cena.add(heroi);

// ================= CONTROLES =================
const joy = { x: 0, y: 0, dedo: null };
const elJoy = document.getElementById("joy"), manche = document.getElementById("manche");
function moverManche(e) {
  const r = elJoy.getBoundingClientRect();
  let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
  const max = r.width / 2, d = Math.hypot(dx, dy);
  if (d > max) { dx = (dx / d) * max; dy = (dy / d) * max; }
  joy.x = dx / max; joy.y = dy / max;
  manche.style.transform = `translate(${dx}px, ${dy}px)`;
}
elJoy.addEventListener("pointerdown", (e) => { joy.dedo = e.pointerId; elJoy.setPointerCapture(e.pointerId); moverManche(e); });
elJoy.addEventListener("pointermove", (e) => { if (e.pointerId === joy.dedo) moverManche(e); });
const soltar = (e) => { if (e.pointerId === joy.dedo) { joy.dedo = null; joy.x = joy.y = 0; manche.style.transform = ""; } };
elJoy.addEventListener("pointerup", soltar);
elJoy.addEventListener("pointercancel", soltar);
const teclas = new Set();
addEventListener("keydown", (e) => teclas.add(e.key));
addEventListener("keyup", (e) => teclas.delete(e.key));

// ================= MINIMAPA (canvas 2D) =================
const mini = document.getElementById("mini");
const mctx = mini.getContext("2d");
const ESC = 7;                                           // pixels por célula
mini.width = mapa[0].length * ESC;
mini.height = mapa.length * ESC;
function desenharMini() {
  mctx.clearRect(0, 0, mini.width, mini.height);
  mapa.forEach((linha, lin) => [...linha].forEach((ch, col) => {
    if (ch === "#") { mctx.fillStyle = "#a29bfe"; mctx.fillRect(col * ESC, lin * ESC, ESC, ESC); }
    if (ch === "F") { mctx.fillStyle = "#e74c3c"; mctx.fillRect(col * ESC, lin * ESC, ESC, ESC); }
  }));
  mctx.fillStyle = "#f9ca24";
  for (const m of moedas) if (m.visible) mctx.fillRect(m.userData.col * ESC + 2, m.userData.lin * ESC + 2, ESC - 4, ESC - 4);
  mctx.fillStyle = "#00cec9";                            // o jogador: mundo → minimapa
  mctx.beginPath();
  mctx.arc((heroi.position.x / T) * ESC, (heroi.position.z / T) * ESC, ESC * 0.45, 0, Math.PI * 2);
  mctx.fill();
}

// ================= LAÇO =================
const placar = document.getElementById("placar");
let pegas = 0, tempo = 0, venceu = false;
const alvoCam = new THREE.Vector3();
let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  if (!venceu) tempo += dt;

  let jx = joy.x, jy = joy.y;
  if (teclas.has("ArrowLeft")) jx = -1;
  if (teclas.has("ArrowRight")) jx = 1;
  if (teclas.has("ArrowUp")) jy = -1;
  if (teclas.has("ArrowDown")) jy = 1;
  const vel = 4.5;
  const nx = heroi.position.x + jx * vel * dt;          // câmera fixa: para cima no joystick = z negativo
  const nz = heroi.position.z + jy * vel * dt;
  if (podeFicar(nx, heroi.position.z)) heroi.position.x = nx;   // um eixo de cada vez
  if (podeFicar(heroi.position.x, nz)) heroi.position.z = nz;
  heroi.rotation.z -= jx * vel * dt / R;                // "rola"
  heroi.rotation.x += jy * vel * dt / R;

  for (const m of moedas) {
    if (!m.visible) continue;
    m.rotation.y += 3 * dt;
    if (Math.hypot(m.position.x - heroi.position.x, m.position.z - heroi.position.z) < 0.8) { m.visible = false; pegas++; }
  }
  const todas = pegas === moedas.length;
  if (todas && Math.hypot(fim.x - heroi.position.x, fim.z - heroi.position.z) < 1) venceu = true;
  placar.textContent = venceu ? `🏁 Venceu em ${tempo.toFixed(1)} s!`
    : todas ? "🏁 Agora vá até a bandeira!" : `🪙 ${pegas}/${moedas.length} · ${tempo.toFixed(0)} s`;

  // câmera: de cima e um pouco atrás, seguindo suave
  alvoCam.set(heroi.position.x, 12, heroi.position.z + 3.5);
  camera.position.lerp(alvoCam, Math.min(1, 4 * dt));
  camera.lookAt(heroi.position.x, 0, heroi.position.z);
  renderizador.render(cena, camera);
  desenharMini();
});
camera.position.set(inicio.x, 12, inicio.z + 3.5);

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
</script>
</body>
</html>
```

Toque em **Editar** e mude o `mapa`: troque pontos por `#` para fechar caminhos, acrescente `o` para mais moedas, ou deixe o mapa maior. O jogo se ajusta sozinho, porque **tudo** é construído a partir do texto.

> [!DICA]
> Repare que todas as paredes usam a **mesma** geometria e o **mesmo** material (`geoParede` e `matParede`). Criar uma geometria nova para cada parede gastaria memória à toa. No capítulo 21 você vai ver um jeito ainda mais rápido.

> [!PONTE]
> O "mundo a partir de um mapa de letras" é a mesma ideia de "fases como dados" do capítulo 9. No capítulo 26, o projeto Labirinto da Tabuada usa este labirinto com portas que só abrem com a resposta certa.

```quiz
? Com células de 2 metros, em que coluna e linha está o ponto x = 5,3 e z = 1,9?
- Coluna 5, linha 1
+ Coluna 2, linha 0
- Coluna 3, linha 1
> `Math.floor(5.3 / 2)` = 2 e `Math.floor(1.9 / 2)` = 0.

? Por que testar os 4 cantos do jogador, e não só o centro?
+ Para o jogador não entrar com metade do corpo dentro da parede
- Porque o centro não tem coordenadas
- Para o jogo ficar mais lento
> Testando só o centro, ele colidiria tarde demais.

? O que acontece com `mapa[20]?.[3] ?? "#"` num mapa de 11 linhas?
- Dá erro
- Devolve `undefined`
+ Devolve `"#"`
> A linha 20 não existe; o `?.` devolve `undefined` sem erro, e o `??` troca por parede.
```

> [!RESUMO]
> - Mapas de texto viram mundos: cada letra é uma célula de tamanho `T`; coluna → x, linha → z.
> - Mundo → célula: `Math.floor(x / T)`; célula → centro: `col * T + T / 2`.
> - Colisão com a grade: teste os cantos; mova um eixo de cada vez; fora do mapa é parede.
> - Reaproveite geometria e material entre objetos iguais.
> - Um canvas 2D por cima do 3D faz minimapa e placar.

## Exercícios {.exercicios}

**1.** [[Fixação]] O labirinto tem 15 colunas e 11 linhas, com células de 2 metros. Qual o tamanho do mundo em metros? Qual a posição (x, z) do centro da célula da coluna 3, linha 2?

~~~resposta
O mundo tem **30 × 22 metros** (15 × 2 por 11 × 2). O centro da célula (3, 2) fica em x = 3 × 2 + 1 = **7** e z = 2 × 2 + 1 = **5**.
~~~

**2.** [[Prática]] Escreva `celulaDe(x, z, T)`, que devolve `{ col, lin }`.

```inicio-js
function celulaDe(x, z, T) {

}
```

```teste
igual(celulaDe(5.3, 1.9, 2), { col: 2, lin: 0 }, "dentro da célula (2, 0)")
igual(celulaDe(0, 0, 2), { col: 0, lin: 0 }, "na origem")
igual(celulaDe(4, 4, 2), { col: 2, lin: 2 }, "na borda: já é a próxima célula")
igual(celulaDe(7.5, 3, 1.5), { col: 5, lin: 2 }, "células de 1,5 metro")
```

~~~resposta
```js
function celulaDe(x, z, T) {
  return { col: Math.floor(x / T), lin: Math.floor(z / T) };
}
```
~~~

**3.** [[Prática]] Escreva `acharNoMapa(mapa, letra)`, que devolve a lista de `{ col, lin }` de todas as células com aquela letra, linha por linha.

```inicio-js
function acharNoMapa(mapa, letra) {

}
```

```teste
const m = ["#####", "#S.o#", "#o..#", "#####"]
igual(acharNoMapa(m, "S"), [{ col: 1, lin: 1 }], "o início")
igual(acharNoMapa(m, "o"), [{ col: 3, lin: 1 }, { col: 1, lin: 2 }], "as duas moedas")
igual(acharNoMapa(m, "F"), [], "não tem fim")
```

~~~resposta
```js
function acharNoMapa(mapa, letra) {
  const achados = [];
  mapa.forEach((linha, lin) => {
    [...linha].forEach((ch, col) => {
      if (ch === letra) achados.push({ col, lin });
    });
  });
  return achados;
}
```
~~~

**4.** [[Prática]] Escreva `podeFicar(mapa, x, z, r, T)`: verdadeiro se nenhum dos 4 cantos do quadrado de "raio" `r` em volta de `(x, z)` cair numa parede `#` (fora do mapa conta como parede).

```inicio-js
function podeFicar(mapa, x, z, r, T) {

}
```

```teste
const m = ["###", "#.#", "###"]
igual(podeFicar(m, 3, 3, 0.4, 2), true, "no meio da célula livre")
igual(podeFicar(m, 2.2, 3, 0.4, 2), false, "encostando na parede da esquerda")
igual(podeFicar(m, 3, 3, 1.2, 2), false, "grande demais para caber")
igual(podeFicar(m, -5, -5, 0.1, 2), false, "fora do mapa")
```

~~~resposta
```js
function podeFicar(mapa, x, z, r, T) {
  const letra = (px, pz) => mapa[Math.floor(pz / T)]?.[Math.floor(px / T)] ?? "#";
  const cantos = [[-r, -r], [r, -r], [-r, r], [r, r]];
  return cantos.every(([dx, dz]) => letra(x + dx, z + dz) !== "#");
}
```
~~~

**5.** [[Desafio]] Escreva `caminhoMaisCurto(mapa, de, para)`, que devolve **quantos passos** (para cima, baixo, esquerda ou direita, sem atravessar `#`) são necessários para ir de uma célula a outra, ou `-1` se não houver caminho. Use a **busca em largura** (BFS): uma fila com as células a visitar e um conjunto das já visitadas. Isso permite, por exemplo, dar estrelas comparando os passos do jogador com o mínimo possível.

```inicio-js
function caminhoMaisCurto(mapa, de, para) {

}
```

```teste
const m = ["#####", "#...#", "#.#.#", "#...#", "#####"]
igual(caminhoMaisCurto(m, { col: 1, lin: 1 }, { col: 3, lin: 3 }), 4, "de um canto ao outro: 4 passos")
igual(caminhoMaisCurto(m, { col: 1, lin: 1 }, { col: 1, lin: 1 }), 0, "já está lá")
const fechado = ["#####", "#.#.#", "#####"]
igual(caminhoMaisCurto(fechado, { col: 1, lin: 1 }, { col: 3, lin: 1 }), -1, "sem caminho")
```

~~~resposta
```js
function caminhoMaisCurto(mapa, de, para) {
  const chave = (c, l) => c + "," + l;
  const visitados = new Set([chave(de.col, de.lin)]);
  let fila = [{ col: de.col, lin: de.lin, passos: 0 }];
  while (fila.length > 0) {
    const atual = fila.shift();
    if (atual.col === para.col && atual.lin === para.lin) return atual.passos;
    for (const [dc, dl] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = atual.col + dc, l = atual.lin + dl;
      const livre = (mapa[l]?.[c] ?? "#") !== "#";
      if (livre && !visitados.has(chave(c, l))) {
        visitados.add(chave(c, l));
        fila.push({ col: c, lin: l, passos: atual.passos + 1 });
      }
    }
  }
  return -1;
}
```

A busca em largura visita primeiro as células a 1 passo, depois as a 2 passos, e assim por diante. Por isso, a primeira vez que encontra o destino, é pelo caminho mais curto. É o mesmo algoritmo que inimigos usam para "perseguir" o jogador num labirinto.
~~~

# Texturas, textos e modelos 3D

> [!OBJETIVOS]
> - Aplicar imagens (texturas) em objetos 3D
> - Criar texturas com o canvas 2D, sem arquivos (números, letras, padrões)
> - Mostrar textos e etiquetas que sempre olham para a câmera
> - Carregar modelos 3D prontos no formato glTF (.glb)
> - Saber onde achar modelos e como respeitar as licenças

## Textura: uma imagem "embrulhando" o objeto

Uma **textura** é uma imagem colada na superfície de um objeto, como o papel de presente numa caixa. Com arquivos de imagem:

```trecho
const carregador = new THREE.TextureLoader();
const madeira = carregador.load("texturas/madeira.jpg");
madeira.colorSpace = THREE.SRGBColorSpace;          // cores corretas para imagens comuns
const caixa = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ map: madeira }));
```

Para um padrão se **repetir** (azulejos, grama), diga quantas vezes:

```trecho
grama.wrapS = grama.wrapT = THREE.RepeatWrapping;
grama.repeat.set(10, 10);                           // repete 10 × 10 vezes no chão
```

## Texturas feitas com o canvas 2D

Você já sabe desenhar no canvas 2D. Qualquer desenho num canvas pode virar textura com `THREE.CanvasTexture`. Isso é perfeito para jogos educativos: números, letras, símbolos e etiquetas, **gerados pelo código**.

Toque nos dados para jogá-los. Cada face é uma textura desenhada com o canvas 2D:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #msg { position: fixed; top: 10px; left: 10px; right: 10px; text-align: center; font-size: 20px; font-weight: bold; color: white; text-shadow: 0 1px 4px #000; }
</style>
</head>
<body>
<div id="msg">Toque para jogar os dados 🎲</div>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#2c3e50");
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 6, 6);
camera.lookAt(0, 0, 0);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
cena.add(new THREE.HemisphereLight("#ffffff", "#556", 1.5));
const luz = new THREE.DirectionalLight("#ffffff", 2);
luz.position.set(3, 8, 4);
cena.add(luz);

// textura de xadrez para a mesa, desenhada no canvas e repetida
function texturaXadrez(cor1, cor2) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = cor1; g.fillRect(0, 0, 64, 64);
  g.fillStyle = cor2; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 6);
  t.magFilter = THREE.NearestFilter;               // pixels nítidos, sem borrão
  return t;
}
const mesa = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshLambertMaterial({ map: texturaXadrez("#27ae60", "#229954") }));
mesa.rotation.x = -Math.PI / 2;
cena.add(mesa);

// uma face do dado: número desenhado no canvas
function texturaFace(numero, corFundo) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;                         // potência de 2: 64, 128, 256...
  const g = c.getContext("2d");
  g.fillStyle = corFundo;
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "rgba(0,0,0,.25)";
  g.lineWidth = 6;
  g.strokeRect(3, 3, 122, 122);
  g.fillStyle = "#2d3436";
  g.font = "bold 84px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(String(numero), 64, 70);
  if (numero === 6 || numero === 9) g.fillRect(40, 108, 48, 6);   // sublinhado: 6 e 9 não se confundem
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// ordem das faces da caixa: +x, -x, +y, -y, +z, -z (faces opostas somam 7)
const ORDEM = [3, 4, 1, 6, 2, 5];
// rotação que deixa cada número virado para cima
const PARA_CIMA = { 1: [0, 0, 0], 6: [Math.PI, 0, 0], 3: [0, 0, Math.PI / 2], 4: [0, 0, -Math.PI / 2], 2: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0] };
function criarDado(cor) {
  const materiais = ORDEM.map((n) => new THREE.MeshLambertMaterial({ map: texturaFace(n, cor) }));
  const dado = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), materiais);   // um material por face
  dado.position.y = 0.6;
  dado.userData = { rolando: 0, giro: new THREE.Vector3(), valor: 1, alvo: new THREE.Euler() };
  cena.add(dado);
  return dado;
}
const dados = [criarDado("#ffeaa7"), criarDado("#81ecec")];
dados[0].position.x = -1.2;
dados[1].position.x = 1.2;

const msg = document.getElementById("msg");
function jogar() {
  for (const d of dados) {
    const u = d.userData;
    u.rolando = 0.9 + Math.random() * 0.4;
    u.giro.set(8 + Math.random() * 8, 8 + Math.random() * 8, 8 + Math.random() * 8);
    u.valor = 1 + Math.floor(Math.random() * 6);
    u.alvo.set(...PARA_CIMA[u.valor]);
  }
  msg.textContent = "🎲 ...";
}
renderizador.domElement.addEventListener("pointerdown", () => { if (dados.every((d) => d.userData.rolando <= 0)) jogar(); });

const voltaCurta = (a) => Math.atan2(Math.sin(a), Math.cos(a));
let antes = performance.now(), mostrou = true;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  let algumRolando = false;
  for (const d of dados) {
    const u = d.userData;
    if (u.rolando > 0) {
      algumRolando = true;
      u.rolando -= dt;
      d.rotation.x += u.giro.x * dt;
      d.rotation.y += u.giro.y * dt;
      d.rotation.z += u.giro.z * dt;
      d.position.y = 0.6 + Math.abs(Math.sin(u.rolando * 9)) * u.rolando;   // quica
      mostrou = false;
    } else {                                                                  // assenta na face sorteada
      for (const eixo of ["x", "y", "z"]) {
        const dif = voltaCurta(u.alvo[eixo] - d.rotation[eixo]);
        d.rotation[eixo] += dif * Math.min(1, 10 * dt);
      }
      d.position.y = 0.6;
    }
  }
  if (!algumRolando && !mostrou) {
    mostrou = true;
    const [a, b] = dados.map((d) => d.userData.valor);
    msg.textContent = `${a} + ${b} = ${a + b}  ·  toque de novo`;
  }
  renderizador.render(cena, camera);
});
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
</script>
</body>
</html>
```

Novidades no código:

- **Um material por face**: passando um **array** de 6 materiais para a caixa, cada face recebe o seu, na ordem +x, −x, +y, −y, +z, −z.
- **Sorteio antes da animação**: o valor do dado é sorteado **antes**; a animação só "mostra" o resultado, girando até a face certa ficar para cima. Em jogos, é assim que quase todo sorteio "físico" funciona: o resultado justo vem do `Math.random`, não da física.
- **6 e 9 sublinhados**: um detalhe de acessibilidade que evita confusão quando o número aparece de ponta-cabeça.

> [!EDUCA]
> Dados, roletas e cartas com números gerados pelo código são a base de muitos jogos de matemática. Com o mesmo código, troque os números por frações, sílabas, palavras em inglês ou símbolos químicos.

## Etiquetas que sempre olham para você

Um `THREE.Sprite` é um retângulo que **sempre fica de frente para a câmera**. Com uma textura de canvas, ele vira uma etiqueta perfeita para nomes de planetas, pontuações flutuando e balões de fala:

```trecho
function etiqueta(texto) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(0, 0, 0, 0.6)";
  g.beginPath(); g.roundRect(0, 0, 256, 64, 18); g.fill();
  g.fillStyle = "white";
  g.font = "bold 34px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(texto, 128, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false }));
  sprite.scale.set(2, 0.5, 1);       // mesma proporção do canvas (256 × 64 = 4 : 1)
  return sprite;
}
const nome = etiqueta("Terra");
nome.position.y = 1.2;               // acima do planeta
terra.add(nome);                     // filho: acompanha o planeta
```

O `depthTest: false` faz a etiqueta aparecer **por cima** de tudo, sem ser escondida por outros objetos. Você vai usar isso no Sistema Solar do capítulo 25.

## Modelos 3D prontos: glTF

Formas prontas levam você longe, mas personagens e objetos detalhados são feitos em programas de modelagem (como o **Blender**, capítulo 28) e exportados para um arquivo. O formato recomendado para a web é o **glTF**, de preferência na versão de arquivo único **`.glb`**. Ele guarda a forma, as cores, as texturas e até as **animações** (andar, pular, acenar).

Para carregar:

```trecho
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
const carregador = new GLTFLoader();
carregador.load("modelos/robo.glb", (gltf) => {
  const modelo = gltf.scene;            // um grupo com todas as peças
  modelo.scale.setScalar(0.5);
  cena.add(modelo);
  // animações que vieram no arquivo:
  if (gltf.animations.length) {
    misturador = new THREE.AnimationMixer(modelo);
    misturador.clipAction(gltf.animations[0]).play();
  }
});
// no laço: if (misturador) misturador.update(dt);
```

Teste com um modelo do seu celular: toque em **Escolher arquivo** e selecione um `.glb` (veja abaixo onde conseguir). O exemplo centraliza e ajusta o tamanho do modelo, e toca a primeira animação, se houver:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  #painel { position: fixed; top: 8px; left: 8px; right: 8px; background: rgba(255,255,255,.92); border-radius: 12px; padding: 10px; font-size: 15px; }
  #info { margin-top: 6px; color: #444; font-size: 14px; }
</style>
</head>
<body>
<div id="painel">
  <label>Modelo .glb: <input id="arquivo" type="file" accept=".glb,.gltf,model/gltf-binary"></label>
  <div id="info">Sem modelo ainda: mostrando um robô feito com formas prontas.</div>
</div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#dfe6e9");
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.01, 1000);
camera.position.set(2.5, 2, 4);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;
cena.add(new THREE.HemisphereLight("#ffffff", "#8899aa", 2));
const luz = new THREE.DirectionalLight("#ffffff", 2.5);
luz.position.set(3, 5, 4);
cena.add(luz, new THREE.GridHelper(4, 8, "#b2bec3", "#b2bec3"));

// modelo provisório, para o palco não ficar vazio
function roboDeFormas() {
  const g = new THREE.Group();
  const m = (cor) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.5 });
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.5), m("#74b9ff")); corpo.position.y = 0.85;
  const cabeca = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.45), m("#dfe6e9")); cabeca.position.y = 1.55;
  const olhoE = new THREE.Mesh(new THREE.SphereGeometry(0.06), m("#2d3436")); olhoE.position.set(-0.12, 1.58, 0.23);
  const olhoD = olhoE.clone(); olhoD.position.x = 0.12;
  const antena = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3), m("#636e72")); antena.position.y = 1.9;
  const bola = new THREE.Mesh(new THREE.SphereGeometry(0.06), m("#e17055")); bola.position.y = 2.06;
  for (const x of [-0.2, 0.2]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 0.25), m("#0984e3")); p.position.set(x, 0.2, 0); g.add(p); }
  g.add(corpo, cabeca, olhoE, olhoD, antena, bola);
  return g;
}
let atual = roboDeFormas();
cena.add(atual);
let misturador = null;

// centraliza qualquer modelo e ajusta para ~2 metros de altura
function enquadrar(obj) {
  const caixa = new THREE.Box3().setFromObject(obj);
  const tamanho = caixa.getSize(new THREE.Vector3());
  const escala = 2 / Math.max(tamanho.x, tamanho.y, tamanho.z);
  obj.scale.multiplyScalar(escala);
  const caixa2 = new THREE.Box3().setFromObject(obj);
  const centro = caixa2.getCenter(new THREE.Vector3());
  obj.position.x -= centro.x;
  obj.position.z -= centro.z;
  obj.position.y -= caixa2.min.y;                  // apoia no chão
  controles.target.set(0, 1, 0);
}

const info = document.getElementById("info");
document.getElementById("arquivo").addEventListener("change", async (e) => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  info.textContent = "Carregando...";
  try {
    const dados = await arquivo.arrayBuffer();     // lê o arquivo do celular
    new GLTFLoader().parse(dados, "", (gltf) => {
      cena.remove(atual);
      atual = gltf.scene;
      enquadrar(atual);
      cena.add(atual);
      misturador = null;
      if (gltf.animations.length) {
        misturador = new THREE.AnimationMixer(atual);
        misturador.clipAction(gltf.animations[0]).play();
      }
      let malhas = 0;
      atual.traverse((o) => { if (o.isMesh) malhas++; });
      info.textContent = `${arquivo.name}: ${malhas} malhas, ${gltf.animations.length} animações` +
        (gltf.animations.length ? ` (tocando "${gltf.animations[0].name}")` : "");
    }, (erro) => { info.textContent = "Não consegui abrir: " + erro.message; });
  } catch (erro) {
    info.textContent = "Erro ao ler o arquivo: " + erro.message;
  }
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
  if (misturador) misturador.update(dt);
  else atual.rotation.y += 0.4 * dt;
  controles.update();
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

> [!DICA]
> O `Box3().setFromObject` mede a "caixa" que envolve o modelo. Com ela, você centraliza e ajusta a escala de **qualquer** modelo, venha ele com 2 centímetros ou 200 metros de altura. Modelos baixados da internet quase nunca vêm no tamanho que você quer.

## Onde conseguir modelos (e o cuidado com licenças)

| Fonte | O que tem | Licença |
|---|---|---|
| **Kenney** (kenney.nl) | Milhares de modelos low poly em pacotes temáticos | Domínio público (CC0) |
| **Poly Pizza** (poly.pizza) | Modelos low poly, fáceis de baixar em `.glb` | CC0 ou CC-BY (confira cada um) |
| **Quaternius** (quaternius.com) | Personagens animados e cenários low poly | CC0 |
| **Sketchfab** (sketchfab.com) | Enorme variedade, de amadores a museus | Varia; filtre por "Downloadable" e confira |
| **Você mesmo, no Blender** | Exatamente o que o jogo precisa | Seu (capítulo 28) |
| **Geradores com IA** | Modelos a partir de texto ou foto | Leia os termos (capítulo 29) |

> [!ATENCAO]
> - **CC0**: pode usar à vontade. **CC-BY**: pode usar, mas **precisa dar crédito** ao autor (numa tela de créditos, por exemplo). **CC-BY-NC**: não pode ser usado em jogo que dê dinheiro.
> - Anote, num arquivo `CREDITOS.txt`, de onde veio cada modelo, som e imagem, com a licença. Você vai agradecer depois.
> - Modelos de personagens de filmes, desenhos e jogos famosos são **proibidos**, mesmo que alguém tenha "disponibilizado".
> - Prefira modelos com **poucos polígonos** (até alguns milhares de triângulos cada) para o jogo rodar bem no celular.

```quiz
? Para que serve `textura.colorSpace = THREE.SRGBColorSpace`?
+ Para as cores da imagem aparecerem corretas, sem ficarem desbotadas
- Para a textura repetir
- Para a textura carregar mais rápido
> Imagens comuns são salvas no espaço de cor sRGB; o Three.js precisa saber disso.

? Que tipo de objeto 3D sempre fica de frente para a câmera, ótimo para etiquetas?
- `THREE.Plane`
+ `THREE.Sprite`
- `THREE.Group`
> O `Sprite` gira sozinho para encarar a câmera.

? Um modelo tem licença CC-BY. Você pode usá-lo no seu jogo?
- Não, nunca
+ Sim, desde que dê o crédito ao autor
- Sim, e sem precisar avisar ninguém
> CC-BY exige atribuição. CC0 não exige.
```

> [!RESUMO]
> - Texturas: `TextureLoader` (arquivos) ou `CanvasTexture` (desenho do canvas 2D). Cores: `SRGBColorSpace`.
> - Repetição: `RepeatWrapping` + `repeat.set`. Pixel nítido: `NearestFilter`.
> - Um array de 6 materiais dá uma textura por face da caixa.
> - `Sprite` + `CanvasTexture` = etiquetas que olham para a câmera.
> - glTF/.glb com `GLTFLoader`; animações com `AnimationMixer`. Enquadre com `Box3`.
> - Confira as licenças e guarde os créditos.

## Exercícios {.exercicios}

**1.** [[Fixação]] No dado, a face de cima mostra 2. Qual número está embaixo, encostado na mesa? Por quê?

~~~resposta
O **5**. Em dados de verdade (e no `ORDEM` do exemplo), faces opostas somam 7: 1 e 6, 2 e 5, 3 e 4.
~~~

**2.** [[Prática]] Escreva `faceOposta(n)`, para um dado comum.

```inicio-js
function faceOposta(n) {

}
```

```teste
igual(faceOposta(1), 6, "1 e 6")
igual(faceOposta(2), 5, "2 e 5")
igual(faceOposta(4), 3, "4 e 3")
```

~~~resposta
```js
function faceOposta(n) {
  return 7 - n;
}
```
~~~

**3.** [[Prática]] As texturas funcionam melhor com tamanhos que são **potências de 2** (64, 128, 256, 512...). Escreva `proximaPotenciaDe2(n)`, que devolve a menor potência de 2 maior ou igual a `n`.

```inicio-js
function proximaPotenciaDe2(n) {

}
```

```teste
igual(proximaPotenciaDe2(100), 128, "100 vira 128")
igual(proximaPotenciaDe2(128), 128, "128 já é")
igual(proximaPotenciaDe2(129), 256, "129 vira 256")
igual(proximaPotenciaDe2(1), 1, "1 é 2 elevado a 0")
```

~~~resposta
```js
function proximaPotenciaDe2(n) {
  let p = 1;
  while (p < n) p *= 2;
  return p;
}
```
~~~

**4.** [[Prática]] Escreva `escalaParaCaber3D(tamanho, alvo)`: recebe as medidas `{ x, y, z }` de um modelo e devolve o fator de escala que faz a **maior** medida ficar igual a `alvo` (como o `enquadrar` do exemplo).

```inicio-js
function escalaParaCaber3D(tamanho, alvo) {

}
```

```teste
igual(escalaParaCaber3D({ x: 1, y: 4, z: 2 }, 2), 0.5, "a altura 4 vira 2")
igual(escalaParaCaber3D({ x: 0.1, y: 0.05, z: 0.02 }, 2), 20, "modelo minúsculo")
igual(escalaParaCaber3D({ x: 3, y: 3, z: 3 }, 3), 1, "já está no tamanho")
```

~~~resposta
```js
function escalaParaCaber3D(tamanho, alvo) {
  return alvo / Math.max(tamanho.x, tamanho.y, tamanho.z);
}
```
~~~

**5.** [[Desafio]] Escreva `quebrarTexto(texto, maxLetras)`, que quebra um texto em linhas de no máximo `maxLetras` caracteres, **sem cortar palavras** (se uma palavra sozinha for maior, ela fica numa linha só). Use-a para etiquetas com textos longos num canvas.

```inicio-js
function quebrarTexto(texto, maxLetras) {

}
```

```teste
igual(quebrarTexto("O Sol é uma estrela", 10), ["O Sol é", "uma", "estrela"], "quebra nas palavras")
igual(quebrarTexto("Júpiter", 20), ["Júpiter"], "cabe numa linha")
igual(quebrarTexto("a extraordinariamente b", 5), ["a", "extraordinariamente", "b"], "palavra grande fica sozinha")
igual(quebrarTexto("", 10), [], "texto vazio")
```

~~~resposta
```js
function quebrarTexto(texto, maxLetras) {
  const linhas = [];
  let atual = "";
  for (const palavra of texto.split(" ").filter((p) => p)) {
    const tentativa = atual ? atual + " " + palavra : palavra;
    if (tentativa.length <= maxLetras || !atual) {
      atual = tentativa;
    } else {
      linhas.push(atual);
      atual = palavra;
    }
  }
  if (atual) linhas.push(atual);
  return linhas;
}
```

Para desenhar: `linhas.forEach((l, i) => g.fillText(l, x, y + i * alturaDaLinha))`.
~~~

# Desempenho: o jogo leve em qualquer celular

> [!OBJETIVOS]
> - Entender o que pesa num jogo 3D: chamadas de desenho, triângulos, pixels, luzes e sombras
> - Desenhar milhares de objetos iguais com `InstancedMesh`
> - Reaproveitar e liberar memória (`dispose`)
> - Medir os quadros por segundo e baixar a qualidade quando precisar
> - Economizar bateria quando o jogo não está na tela

## O que pesa

Celulares variam muito: um aparelho caro pode ser 10 vezes mais rápido que um simples. E o jogo educativo vai ser jogado, muitas vezes, nos aparelhos **mais simples**. Os cinco grandes custos de um jogo 3D são:

| Custo | O que é | Como reduzir |
|---|---|---|
| **Chamadas de desenho** | Cada malha com seu material é, em geral, um pedido separado à placa de vídeo | Menos malhas; `InstancedMesh` para objetos repetidos |
| **Triângulos** | Cada forma é feita de triângulos | Low poly; menos "fatias" em esferas e cilindros |
| **Pixels** | Tela grande × densidade (`pixelRatio`) | `setPixelRatio(Math.min(devicePixelRatio, 2))`, ou até 1,5 |
| **Luzes e materiais** | Cada luz e materiais realistas custam por pixel | Poucas luzes; Lambert/Toon |
| **Sombras** | A cena é desenhada de novo, do ponto de vista da luz | Uma luz com sombra, mapa pequeno, área justa |

## Mil cubos: separados × instanciados

Quando há muitos objetos **iguais** (árvores, moedas, tijolos, estrelas), o `InstancedMesh` desenha **todos de uma vez**, numa só chamada. Cada cópia (instância) tem sua posição, rotação, escala e cor, guardadas numa **matriz**.

Compare: o botão troca entre 2.000 malhas separadas e 1 `InstancedMesh` com 2.000 instâncias. Observe os quadros por segundo e o número de chamadas de desenho:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  #painel { position: fixed; top: 8px; left: 8px; background: rgba(0,0,0,.65); color: white; padding: 8px 10px; border-radius: 10px; font-size: 14px; line-height: 1.6; font-variant-numeric: tabular-nums; }
  button { font-size: 15px; padding: 8px 10px; border: 0; border-radius: 8px; margin-top: 6px; }
</style>
</head>
<body>
<div id="painel">
  <div id="modo"></div>
  <div id="fps">— quadros/s</div>
  <div id="calls"></div>
  <button id="trocar">Trocar modo</button>
</div>
<script type="module">
import * as THREE from "three";

const N = 2000;
const cena = new THREE.Scene();
cena.background = new THREE.Color("#10101a");
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 200);
camera.position.set(0, 0, 38);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
cena.add(new THREE.HemisphereLight("#ffffff", "#333344", 1.5));
const luz = new THREE.DirectionalLight("#ffffff", 1.5);
luz.position.set(5, 10, 8);
cena.add(luz);

// posições e cores sorteadas uma vez
const dados = Array.from({ length: N }, (_, i) => ({
  pos: new THREE.Vector3().randomDirection().multiplyScalar(6 + Math.random() * 14),
  giro: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0),
  vel: 0.5 + Math.random() * 2,
  cor: new THREE.Color().setHSL(i / N, 0.75, 0.6),
}));

const geo = new THREE.BoxGeometry(0.5, 0.5, 0.5);     // UMA geometria para todos
const mat = new THREE.MeshLambertMaterial();           // UM material para todos

// modo 1: N malhas separadas
const separados = new THREE.Group();
for (const d of dados) {
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: d.cor }));
  m.position.copy(d.pos);
  m.rotation.copy(d.giro);
  separados.add(m);
}

// modo 2: uma InstancedMesh com N instâncias
const instanciados = new THREE.InstancedMesh(geo, mat, N);
const auxiliar = new THREE.Object3D();                 // um "boneco" para montar cada matriz
dados.forEach((d, i) => {
  auxiliar.position.copy(d.pos);
  auxiliar.rotation.copy(d.giro);
  auxiliar.updateMatrix();
  instanciados.setMatrixAt(i, auxiliar.matrix);
  instanciados.setColorAt(i, d.cor);
});

let modo = "instanciados";
function aplicar() {
  cena.remove(separados, instanciados);
  cena.add(modo === "separados" ? separados : instanciados);
  document.getElementById("modo").textContent = modo === "separados" ? `${N} malhas separadas` : `1 InstancedMesh com ${N} cubos`;
}
document.getElementById("trocar").onclick = () => { modo = modo === "separados" ? "instanciados" : "separados"; aplicar(); };
aplicar();

let antes = performance.now(), tempo = 0, fps = 60, contador = 0;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.1);
  antes = agora;
  tempo += dt;
  fps = fps * 0.95 + (1 / Math.max(dt, 0.001)) * 0.05;

  if (modo === "separados") {
    separados.children.forEach((m, i) => { m.rotation.y += dados[i].vel * dt; });
  } else {
    dados.forEach((d, i) => {
      d.giro.y += d.vel * dt;
      auxiliar.position.copy(d.pos);
      auxiliar.rotation.copy(d.giro);
      auxiliar.updateMatrix();
      instanciados.setMatrixAt(i, auxiliar.matrix);
    });
    instanciados.instanceMatrix.needsUpdate = true;   // avisa que as matrizes mudaram
  }
  cena.rotation.y = tempo * 0.1;
  renderizador.render(cena, camera);

  if (++contador % 15 === 0) {
    document.getElementById("fps").textContent = `${fps.toFixed(0)} quadros/s`;
    document.getElementById("calls").textContent = `${renderizador.info.render.calls} chamadas de desenho · ${renderizador.info.render.triangles} triângulos`;
  }
});
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
</script>
</body>
</html>
```

No modo separado, são cerca de 2.000 chamadas de desenho; no instanciado, **uma**. Em celulares mais simples, a diferença de quadros por segundo é enorme.

> [!DICA]
> O `renderizador.info` é o "painel do motorista" do Three.js. Durante o desenvolvimento, mostre `info.render.calls` (chamadas), `info.render.triangles` (triângulos) e `info.memory.geometries` (geometrias na memória) num cantinho da tela. Se esses números só crescem com o tempo, algo está vazando.

## Reaproveitar e liberar

- **Reaproveite**: objetos iguais devem usar a **mesma** geometria e o **mesmo** material (como as paredes do labirinto).
- **Não crie objetos dentro do laço**: `new THREE.Vector3()` 60 vezes por segundo gera lixo para o navegador limpar, o que causa "engasgos". Crie uma vez, fora, e reutilize com `.set()` e `.copy()` (como o `auxiliar` e o `alvoCam` dos exemplos).
- **Libere o que não vai mais usar**: tirar da cena com `cena.remove(obj)` **não** libera a memória da placa de vídeo. Ao trocar de fase, chame `geometria.dispose()`, `material.dispose()` e `textura.dispose()`.

```trecho
function descartar(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m) continue;
      if (m.map) m.map.dispose();
      m.dispose();
    }
  });
  obj.removeFromParent();
}
```

> [!ATENCAO]
> Só descarte geometrias e materiais que **ninguém mais** está usando. Se as 200 paredes dividem um material e você o descarta ao remover **uma** parede, as outras 199 ficam quebradas.

## Qualidade que se adapta

Uma ideia profissional: o jogo **mede** os quadros por segundo e, se estiver lento, baixa a qualidade sozinho (menos pixels, sem sombras); se estiver sobrando, pode subir. Assim, o mesmo jogo roda bonito no celular bom e fluido no simples:

```trecho
let somaDt = 0, quadros = 0, pixelRatio = Math.min(devicePixelRatio, 2);
function ajustarQualidade(dt) {
  somaDt += dt; quadros++;
  if (somaDt < 2) return;                       // decide a cada 2 segundos
  const fps = quadros / somaDt;
  somaDt = 0; quadros = 0;
  if (fps < 40 && pixelRatio > 1) {
    pixelRatio = Math.max(1, pixelRatio - 0.25);
    renderizador.setPixelRatio(pixelRatio);
  } else if (fps < 30 && renderizador.shadowMap.enabled) {
    renderizador.shadowMap.enabled = false;     // último recurso: sem sombras
  }
}
```

## Economizar bateria

```trecho
document.addEventListener("visibilitychange", () => {
  if (document.hidden) renderizador.setAnimationLoop(null);   // para de desenhar
  else { antes = performance.now(); renderizador.setAnimationLoop(quadro); }
});
```

E, em jogos **parados** (quebra-cabeça, tabuleiro), desenhe só quando algo mudar, em vez de 60 vezes por segundo.

> [!PONTE]
> Esta apostila faz isso nos palcos: só um exemplo roda por vez, e os outros são pausados, para não gastar a bateria do seu celular à toa.

```quiz
? Você tem 500 árvores iguais. Qual a forma mais leve de desenhá-las?
- 500 malhas, cada uma com sua geometria e seu material
- 500 malhas com a mesma geometria e materiais diferentes
+ Um `InstancedMesh` com 500 instâncias
> Uma chamada de desenho para todas.

? Você removeu uma fase com `cena.remove(fase)`. A memória da placa de vídeo foi liberada?
- Sim, automaticamente
+ Não; é preciso chamar `dispose()` nas geometrias, materiais e texturas
- Só se recarregar a página
> O `remove` só tira o objeto da cena.

? Por que evitar `new THREE.Vector3()` dentro do laço do jogo?
+ Cria lixo de memória a cada quadro, causando engasgos quando o navegador limpa
- Porque dá erro
- Porque o vetor não funciona dentro do laço
> Crie uma vez, fora do laço, e reutilize.
```

> [!RESUMO]
> - Custos: chamadas de desenho, triângulos, pixels, luzes e sombras.
> - `InstancedMesh` desenha milhares de objetos iguais de uma vez.
> - Reaproveite geometrias e materiais; não crie objetos no laço; `dispose` ao trocar de fase.
> - Meça os quadros por segundo e adapte a qualidade.
> - Pare de desenhar quando o jogo não está visível.

## Exercícios {.exercicios}

**1.** [[Fixação]] Uma cena tem 50 moedas iguais, 1 chão e 1 personagem formado por 6 malhas. Quantas chamadas de desenho, aproximadamente, há sem instâncias? E com as moedas num `InstancedMesh`?

~~~resposta
Sem instâncias: 50 + 1 + 6 = **57**. Com as moedas instanciadas: 1 + 1 + 6 = **8**. (Sombras e alguns materiais podem somar mais chamadas, mas a proporção da economia é essa.)
~~~

**2.** [[Prática]] Escreva `mediaFPS(listaDeDts)`, que recebe os `dt` (em segundos) dos últimos quadros e devolve os quadros por segundo médios (quantidade de quadros ÷ tempo total). Lista vazia devolve 0.

```inicio-js
function mediaFPS(listaDeDts) {

}
```

```teste
perto(mediaFPS([1 / 60, 1 / 60, 1 / 60]), 60, "três quadros a 60")
perto(mediaFPS([0.02, 0.04]), 33.33, "média de 20 e 40 ms")
igual(mediaFPS([]), 0, "sem quadros")
```

~~~resposta
```js
function mediaFPS(listaDeDts) {
  if (listaDeDts.length === 0) return 0;
  const total = listaDeDts.reduce((s, dt) => s + dt, 0);
  return listaDeDts.length / total;
}
```

Repare que isso **não** é a média de `1/dt` de cada quadro. A média correta é o total de quadros pelo tempo total.
~~~

**3.** [[Prática]] Escreva `novoPixelRatio(fps, atual, maximo)`: se o `fps` for menor que 40, diminui 0,25 (mínimo 1); se for maior que 58, aumenta 0,25 (até o `maximo`); senão, mantém.

```inicio-js
function novoPixelRatio(fps, atual, maximo) {

}
```

```teste
igual(novoPixelRatio(30, 2, 2), 1.75, "lento: baixa")
igual(novoPixelRatio(30, 1, 2), 1, "não baixa de 1")
igual(novoPixelRatio(60, 1.5, 2), 1.75, "sobrando: sobe")
igual(novoPixelRatio(60, 2, 2), 2, "não passa do máximo")
igual(novoPixelRatio(50, 1.5, 2), 1.5, "no meio: mantém")
```

~~~resposta
```js
function novoPixelRatio(fps, atual, maximo) {
  if (fps < 40) return Math.max(1, atual - 0.25);
  if (fps > 58) return Math.min(maximo, atual + 0.25);
  return atual;
}
```

A faixa "do meio" (de 40 a 58) evita que a qualidade fique subindo e descendo sem parar.
~~~

**4.** [[Prática]] Uma esfera do Three.js com `w` fatias horizontais e `h` verticais tem cerca de `2 × w × (h − 1)` triângulos. Escreva `triangulosDaEsfera(w, h)` e veja no console a diferença entre `(64, 32)` e `(16, 8)`.

```inicio-js
function triangulosDaEsfera(w, h) {

}
console.log(triangulosDaEsfera(64, 32), triangulosDaEsfera(16, 8));
```

```teste
igual(triangulosDaEsfera(64, 32), 3968, "esfera detalhada")
igual(triangulosDaEsfera(16, 8), 224, "esfera simples")
igual(triangulosDaEsfera(8, 2), 16, "esfera mínima")
```

~~~resposta
```js
function triangulosDaEsfera(w, h) {
  return 2 * w * (h - 1);
}
console.log(triangulosDaEsfera(64, 32), triangulosDaEsfera(16, 8));
```

A esfera detalhada tem quase **18 vezes** mais triângulos. Para uma moeda ou bolinha pequena na tela, a simples basta.
~~~

**5.** [[Desafio]] Transforme as paredes do labirinto do capítulo 19 num único `InstancedMesh`. Dica: conte as paredes primeiro, crie o `InstancedMesh` com essa quantidade e use um `Object3D` auxiliar para montar cada matriz.

~~~resposta
Troque a criação das paredes por:

```trecho
const paredes = [];
mapa.forEach((linha, lin) => [...linha].forEach((ch, col) => { if (ch === "#") paredes.push(centro(col, lin)); }));
const instParedes = new THREE.InstancedMesh(geoParede, matParede, paredes.length);
const aux = new THREE.Object3D();
paredes.forEach((p, i) => {
  aux.position.set(p.x, 0.6, p.z);
  aux.updateMatrix();
  instParedes.setMatrixAt(i, aux.matrix);
});
cena.add(instParedes);
```

E remova a parte que criava uma malha por parede dentro do `forEach` do mapa. Num labirinto de 15 × 11, isso troca uns 90 desenhos por 1.
~~~
