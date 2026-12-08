# Parte 3 — 3D com Three.js {.part}

# Pensando em 3D: cena, câmera e renderizador

> [!OBJETIVOS]
> - Entender o espaço 3D: os eixos x, y e z
> - Montar o trio de todo programa 3D: cena, câmera e renderizador
> - Criar um objeto (malha = forma + material) e animá-lo
> - Ajustar o 3D ao tamanho da tela e à rotação do celular

## Do 2D para o 3D

No canvas 2D, você desenhava cada quadro "na mão": apagava e pintava retângulos e círculos. No 3D isso seria impossível: calcular a perspectiva, a luz e o que fica na frente de quê, para milhares de triângulos, é muito trabalho. Por isso usamos uma **biblioteca**: o **Three.js**, a mais usada para 3D na web. Você **descreve** o mundo (que objetos existem, onde estão, de que cor são, onde está a câmera) e o Three.js desenha tudo usando a placa de vídeo do celular (pela tecnologia **WebGL**).

> [!PONTE]
> Esta apostila já traz o Three.js dentro dela, e funciona sem internet depois de aberta uma vez. Nos exemplos, a linha `import * as THREE from "three";` carrega a biblioteca. No capítulo 27 você vai ver como usar o Three.js nos seus próprios projetos.

## Os três eixos

No 3D existe uma terceira direção, a **profundidade**:

- **x**: para a direita (positivo) e para a esquerda (negativo);
- **y**: para **cima** (positivo) e para baixo;
- **z**: para **perto de você** (positivo) e para longe, "para dentro da tela" (negativo).

> [!ATENCAO]
> No Three.js, o **y cresce para cima**, ao contrário do canvas 2D! Pular é **somar** no y, e a gravidade **diminui** o y. As medidas também mudam: não são pixels, são **unidades** que você decide o que significam. O costume é **1 unidade = 1 metro**.

Para ver os eixos, mexa nos controles abaixo. A linha vermelha é o eixo x, a verde é o y, a azul é o z. Arraste no fundo para girar a câmera:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  #painel { position: fixed; left: 8px; top: 8px; background: rgba(255,255,255,.88); padding: 8px 10px; border-radius: 10px; font-size: 14px; line-height: 1.9; }
  #painel input { width: 110px; vertical-align: middle; }
  b.x { color: #c0392b; } b.y { color: #1e8449; } b.z { color: #1f5fbf; }
</style>
</head>
<body>
<div id="painel">
  <b class="x">x</b> <input id="px" type="range" min="-3" max="3" step="0.1" value="0"> <span id="vx">0</span><br>
  <b class="y">y</b> <input id="py" type="range" min="-1" max="3" step="0.1" value="0.5"> <span id="vy">0.5</span><br>
  <b class="z">z</b> <input id="pz" type="range" min="-3" max="3" step="0.1" value="0"> <span id="vz">0</span><br>
  giro <input id="giro" type="range" min="0" max="360" value="0"> <span id="vgiro">0°</span><br>
  tamanho <input id="tam" type="range" min="0.3" max="2" step="0.1" value="1"> <span id="vtam">1</span>
</div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// 1. A CENA: o "mundo", onde ficam todos os objetos
const cena = new THREE.Scene();
cena.background = new THREE.Color("#eef2f7");

// 2. A CÂMERA: de onde olhamos (ângulo de visão, proporção da tela, perto, longe)
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
camera.position.set(5, 4, 7);
camera.lookAt(0, 0, 0);

// 3. O RENDERIZADOR: quem desenha a cena vista pela câmera num <canvas>
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);

// ajudantes: eixos (x vermelho, y verde, z azul) e grade do chão
cena.add(new THREE.AxesHelper(4));
cena.add(new THREE.GridHelper(10, 10, "#9aa5b1", "#d5dbe3"));

// luz (sem luz, materiais "realistas" ficam pretos)
cena.add(new THREE.HemisphereLight("#ffffff", "#8899aa", 2));
const sol = new THREE.DirectionalLight("#ffffff", 2);
sol.position.set(3, 6, 4);
cena.add(sol);

// um objeto = forma (geometria) + aparência (material)
const cubo = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: "#6c5ce7" })
);
cena.add(cubo);

// controles da câmera: arraste para girar, pinça para aproximar
const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;

const $ = (id) => document.getElementById(id);
function lerPainel() {
  cubo.position.set(Number($("px").value), Number($("py").value), Number($("pz").value));
  cubo.rotation.y = THREE.MathUtils.degToRad(Number($("giro").value));
  cubo.scale.setScalar(Number($("tam").value));
  $("vx").textContent = $("px").value;
  $("vy").textContent = $("py").value;
  $("vz").textContent = $("pz").value;
  $("vgiro").textContent = $("giro").value + "°";
  $("vtam").textContent = $("tam").value;
}
$("painel").addEventListener("input", lerPainel);
lerPainel();

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});

renderizador.setAnimationLoop(() => {
  controles.update();
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

Teste: aumente o **y** e o cubo sobe. Diminua o **z** e ele se afasta, indo para "dentro" da tela.

## O trio de todo programa 3D

Todo programa com Three.js tem as mesmas peças. Pense num estúdio de filmagem:

| Peça | No estúdio | No código |
|---|---|---|
| **Cena** | O cenário, com tudo que está nele | `new THREE.Scene()` |
| **Câmera** | A câmera que filma | `new THREE.PerspectiveCamera(...)` |
| **Renderizador** | Quem revela o filme e mostra na tela | `new THREE.WebGLRenderer()` |
| **Malha** (*mesh*) | Um ator ou objeto do cenário | `new THREE.Mesh(geometria, material)` |
| **Luz** | Os refletores | `new THREE.DirectionalLight(...)` etc. |

A câmera de perspectiva recebe quatro números:

```trecho
new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
//                          │    │                        │    └ mais longe que isso: não aparece
//                          │    │                        └ mais perto que isso: não aparece
//                          │    └ proporção da tela (largura ÷ altura)
//                          └ ângulo de visão vertical, em graus (50 a 75 é o comum)
```

## O mínimo para um cubo girando

Este é o "Olá, mundo" do 3D. Leia com calma; o resto da Parte 3 é este esqueleto com mais coisas:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#1e272e");

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 4;                       // 4 metros para trás (perto de você)

const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);

const luz = new THREE.DirectionalLight("#ffffff", 3);
luz.position.set(2, 3, 4);
cena.add(luz, new THREE.AmbientLight("#ffffff", 0.4));

const cubo = new THREE.Mesh(
  new THREE.BoxGeometry(1.4, 1.4, 1.4),
  new THREE.MeshStandardMaterial({ color: "#00cec9" })
);
cena.add(cubo);

addEventListener("resize", () => {             // o celular girou ou a janela mudou
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();             // obrigatório depois de mudar a câmera
  renderizador.setSize(innerWidth, innerHeight);
});

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {     // o game loop do Three.js
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  cubo.rotation.x += 0.7 * dt;                 // radianos por segundo
  cubo.rotation.y += 1.1 * dt;
  renderizador.render(cena, camera);           // "tira a foto" e mostra
});
</script>
</body>
</html>
```

> [!PONTE]
> `setAnimationLoop` é o `requestAnimationFrame` do capítulo 5, com a vantagem de já repetir sozinho. E o `dt` funciona do mesmo jeito: velocidades por segundo, multiplicadas pelo tempo do quadro. (O Three.js também tem a classe `THREE.Timer`, que faz essa conta; aqui usamos a conta que você já conhece.)

## Posição, rotação e escala

Todo objeto 3D tem três propriedades principais, cada uma com `x`, `y` e `z`:

```trecho
cubo.position.set(1, 0.5, -2);      // onde está (em metros)
cubo.position.y += 1;                // sobe 1 metro
cubo.rotation.y = Math.PI / 4;       // gira 45° em volta do eixo y (em radianos)
cubo.scale.set(2, 1, 1);             // o dobro da largura
cubo.scale.setScalar(0.5);           // metade do tamanho em tudo
cubo.lookAt(0, 0, 0);                // vira para olhar um ponto
```

Para converter graus em radianos, o Three.js tem `THREE.MathUtils.degToRad(45)`. Também existem `THREE.MathUtils.clamp`, `lerp` e `randFloat` (sorteia um decimal), parentes das funções do capítulo 3.

> [!DICA]
> Se a tela ficar **toda preta** ou **toda da cor do fundo**, confira, nesta ordem: (1) a câmera está dentro do objeto ou olhando para o lado errado? Afaste-a (`camera.position.z = 5`); (2) o objeto foi adicionado com `cena.add`? (3) existe luz? Materiais `Standard` sem luz ficam pretos; (4) o erro aparece embaixo do palco?

```quiz
? No Three.js, para o personagem subir, o que acontece com o `y` dele?
+ Aumenta
- Diminui
- Nada; quem muda é o z
> No 3D do Three.js, o y cresce para cima, ao contrário do canvas 2D.

? Quais são as três peças obrigatórias para mostrar qualquer coisa em 3D?
- Cubo, luz e chão
+ Cena, câmera e renderizador
- Canvas, contexto e laço
> A cena guarda os objetos, a câmera define o ponto de vista, e o renderizador desenha.

? O que é uma malha (`Mesh`)?
- Um tipo de luz
+ Um objeto visível, formado por geometria (forma) e material (aparência)
- A grade do chão
> `new THREE.Mesh(geometria, material)`.

? O celular girou e a imagem 3D ficou esticada. O que faltou?
- Chamar `cena.add` de novo
+ Atualizar `camera.aspect`, chamar `updateProjectionMatrix()` e `setSize`
- Mudar a cor de fundo
> A proporção da câmera precisa acompanhar a da tela.
```

> [!RESUMO]
> - Eixos: x para a direita, **y para cima**, z para perto de você. 1 unidade = 1 metro.
> - Cena + câmera + renderizador; objetos são malhas (geometria + material).
> - `position`, `rotation` (radianos) e `scale`, cada um com x, y e z.
> - `setAnimationLoop` é o game loop; use `dt`.
> - No `resize`: `camera.aspect`, `updateProjectionMatrix()` e `renderizador.setSize`.

## Exercícios {.exercicios}

**1.** [[Fixação]] Um objeto está em `(2, 0, -5)`. Ele está à direita ou à esquerda da origem? Acima ou abaixo? Perto ou longe da câmera que está em `(0, 0, 5)` olhando para a origem?

~~~resposta
À **direita** (x = 2 é positivo), na **mesma altura** da origem (y = 0) e **mais longe** da câmera que a origem (z = −5 está "para dentro" da tela, a 10 metros da câmera).
~~~

**2.** [[Prática]] Modifique o cubo girando: troque a cor, faça ele girar só em volta do eixo y, coloque um segundo cubo menor (0,5 de lado), de outra cor, à direita (x = 2), girando no sentido contrário.

```inicio-jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#1e272e");
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 5;
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);
const luz = new THREE.DirectionalLight("#ffffff", 3);
luz.position.set(2, 3, 4);
cena.add(luz, new THREE.AmbientLight("#ffffff", 0.4));

const cubo = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshStandardMaterial({ color: "#00cec9" }));
cena.add(cubo);
// crie o segundo cubo aqui

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  cubo.rotation.x += 0.7 * dt;
  cubo.rotation.y += 1.1 * dt;
  renderizador.render(cena, camera);
});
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
<style> body { margin: 0; overflow: hidden; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#1e272e");
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 5;
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);
const luz = new THREE.DirectionalLight("#ffffff", 3);
luz.position.set(2, 3, 4);
cena.add(luz, new THREE.AmbientLight("#ffffff", 0.4));

const cubo = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshStandardMaterial({ color: "#fd79a8" }));
cena.add(cubo);
const pequeno = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: "#fdcb6e" }));
pequeno.position.x = 2;
cena.add(pequeno);

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  cubo.rotation.y += 1.1 * dt;
  pequeno.rotation.y -= 2 * dt;        // sentido contrário
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```
~~~

**3.** [[Prática]] Escreva `grausParaRad(g)` e `radParaGraus(r)`. (É o que o `THREE.MathUtils.degToRad` faz por dentro.)

```inicio-js
function grausParaRad(g) {

}
function radParaGraus(r) {

}
```

```teste
perto(grausParaRad(180), Math.PI, "180° = π")
perto(grausParaRad(90), Math.PI / 2, "90° = π/2")
perto(radParaGraus(Math.PI * 2), 360, "2π = 360°")
perto(radParaGraus(grausParaRad(37)), 37, "ida e volta")
```

~~~resposta
```js
function grausParaRad(g) {
  return (g * Math.PI) / 180;
}
function radParaGraus(r) {
  return (r * 180) / Math.PI;
}
```
~~~

**4.** [[Prática]] Uma câmera com ângulo de visão vertical `fov` (em graus), a uma distância `d` de um objeto, enxerga uma altura de `2 × d × tan(fov ÷ 2)`. Escreva `alturaVisivel(fov, d)`. Isso ajuda a saber a que distância pôr a câmera para caber o tabuleiro inteiro.

```inicio-js
function alturaVisivel(fov, d) {

}
```

```teste
perto(alturaVisivel(90, 5), 10, "90° a 5 metros: 10 metros de altura")
perto(alturaVisivel(60, 10), 11.547, "60° a 10 metros")
perto(alturaVisivel(60, 0), 0, "distância zero")
```

~~~resposta
```js
function alturaVisivel(fov, d) {
  const metade = ((fov / 2) * Math.PI) / 180;
  return 2 * d * Math.tan(metade);
}
```
~~~

**5.** [[Desafio]] Escreva `posicoesEmGrade(colunas, linhas, espaco)`, que devolve um array de posições `{ x, z }` para colocar objetos numa grade **centralizada** na origem. Exemplo: 3 colunas com espaço 2 ficam em x = −2, 0 e 2. A ordem é linha por linha.

```inicio-js
function posicoesEmGrade(colunas, linhas, espaco) {

}
```

```teste
igual(posicoesEmGrade(3, 1, 2), [{ x: -2, z: 0 }, { x: 0, z: 0 }, { x: 2, z: 0 }], "3 em fila")
igual(posicoesEmGrade(2, 2, 1), [{ x: -0.5, z: -0.5 }, { x: 0.5, z: -0.5 }, { x: -0.5, z: 0.5 }, { x: 0.5, z: 0.5 }], "2 por 2")
igual(posicoesEmGrade(1, 1, 5), [{ x: 0, z: 0 }], "um só, no centro")
```

~~~resposta
```js
function posicoesEmGrade(colunas, linhas, espaco) {
  const lista = [];
  for (let l = 0; l < linhas; l++) {
    for (let c = 0; c < colunas; c++) {
      lista.push({
        x: (c - (colunas - 1) / 2) * espaco,
        z: (l - (linhas - 1) / 2) * espaco,
      });
    }
  }
  return lista;
}
```

No 3D, o "chão" é o plano x–z (o y é a altura). Por isso as grades de tabuleiro usam x e z.
~~~

# Formas, materiais e luzes

> [!OBJETIVOS]
> - Conhecer as geometrias prontas do Three.js
> - Escolher o material certo: básico, fosco, brilhante, realista ou "de desenho"
> - Iluminar a cena e ligar as sombras
> - Montar objetos simples juntando formas (estilo *low poly*)

## Geometrias prontas

O Three.js tem formas prontas. Os números são medidas em metros e, em formas redondas, a quantidade de "fatias" (mais fatias = mais redondo e mais pesado):

| Forma | Código |
|---|---|
| Caixa | `new THREE.BoxGeometry(largura, altura, profundidade)` |
| Esfera | `new THREE.SphereGeometry(raio, fatiasH, fatiasV)` |
| Cilindro | `new THREE.CylinderGeometry(raioTopo, raioBase, altura, fatias)` |
| Cone | `new THREE.ConeGeometry(raio, altura, fatias)` |
| Cápsula | `new THREE.CapsuleGeometry(raio, altura, fatiasCanto, fatias)` |
| Rosca | `new THREE.TorusGeometry(raio, espessura, fatias, fatiasTubo)` |
| Plano | `new THREE.PlaneGeometry(largura, altura)` |
| Dodecaedro | `new THREE.DodecahedronGeometry(raio)` |
| Icosaedro | `new THREE.IcosahedronGeometry(raio, detalhe)` |

## Materiais: a "pele" do objeto

O material diz como a superfície reage à luz. Toque nos botões para trocar o material de todas as formas e compare:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  #botoes { position: fixed; left: 0; right: 0; bottom: 8px; display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; padding: 0 6px; }
  #botoes button { font-size: 14px; padding: 9px 11px; border: 0; border-radius: 10px; background: rgba(255,255,255,.85); }
  #botoes button.ativo { background: #6c5ce7; color: white; }
  #nome { position: fixed; top: 8px; left: 10px; color: white; font-size: 15px; background: rgba(0,0,0,.35); padding: 6px 10px; border-radius: 8px; }
</style>
</head>
<body>
<div id="nome"></div>
<div id="botoes"></div>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#2d3436");
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.5, 8);
camera.lookAt(0, 0, 0);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);

const sol = new THREE.DirectionalLight("#ffffff", 2.5);
sol.position.set(3, 5, 4);
cena.add(sol, new THREE.AmbientLight("#ffffff", 0.35));

const formas = [
  new THREE.BoxGeometry(1.2, 1.2, 1.2),
  new THREE.SphereGeometry(0.75, 32, 16),
  new THREE.ConeGeometry(0.7, 1.4, 24),
  new THREE.TorusGeometry(0.55, 0.22, 16, 40),
  new THREE.CylinderGeometry(0.5, 0.5, 1.3, 24),
  new THREE.IcosahedronGeometry(0.75, 0),
];
const cores = ["#e17055", "#00b894", "#0984e3", "#fdcb6e", "#e84393", "#a29bfe"];
const malhas = formas.map((g, i) => {
  const m = new THREE.Mesh(g);
  m.position.set(((i % 3) - 1) * 2.4, i < 3 ? 1.3 : -1.3, 0);
  cena.add(m);
  return m;
});

const materiais = {
  "Básico": (cor) => new THREE.MeshBasicMaterial({ color: cor }),
  "Lambert (fosco)": (cor) => new THREE.MeshLambertMaterial({ color: cor }),
  "Phong (brilho)": (cor) => new THREE.MeshPhongMaterial({ color: cor, shininess: 80 }),
  "Standard (realista)": (cor) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.4, metalness: 0.1 }),
  "Metal": (cor) => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.25, metalness: 1 }),
  "Toon (desenho)": (cor) => new THREE.MeshToonMaterial({ color: cor }),
  "Facetado": (cor) => new THREE.MeshStandardMaterial({ color: cor, flatShading: true }),
  "Normal (direções)": () => new THREE.MeshNormalMaterial(),
  "Arame": (cor) => new THREE.MeshBasicMaterial({ color: cor, wireframe: true }),
};
const nome = document.getElementById("nome");
function usar(tipo) {
  malhas.forEach((m, i) => {
    if (m.material) m.material.dispose();          // libera o material antigo da memória
    m.material = materiais[tipo](cores[i]);
  });
  nome.textContent = tipo;
  document.querySelectorAll("#botoes button").forEach((b) => b.classList.toggle("ativo", b.textContent === tipo));
}
for (const tipo in materiais) {
  const b = document.createElement("button");
  b.textContent = tipo;
  b.onclick = () => usar(tipo);
  document.getElementById("botoes").append(b);
}
usar("Standard (realista)");

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
  camera.position.z = innerWidth < innerHeight ? 12 : 8;   // em pé, afasta para caber
});
dispatchEvent(new Event("resize"));

let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  for (const m of malhas) { m.rotation.y += 0.6 * dt; m.rotation.x += 0.3 * dt; }
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

| Material | Quando usar |
|---|---|
| `MeshBasicMaterial` | Ignora a luz. Bom para coisas que "brilham" sozinhas, interfaces e celulares bem fracos |
| `MeshLambertMaterial` | Fosco e **leve**. Ótimo para jogos no celular |
| `MeshPhongMaterial` | Com brilho de plástico. Também leve |
| `MeshStandardMaterial` | Realista, com `roughness` (aspereza, de 0 a 1) e `metalness` (metal, de 0 a 1). Mais pesado |
| `MeshToonMaterial` | Visual de desenho animado, com sombras em faixas |
| `flatShading: true` | Mostra as faces "facetadas": o visual *low poly* |

> [!DICA]
> Para jogos no celular, comece com `MeshLambertMaterial` ou `MeshToonMaterial`. Use o `Standard` quando quiser metal e reflexos, e observe se o jogo continua fluido.

## Luzes

| Luz | Como funciona | Exemplo do mundo real |
|---|---|---|
| `AmbientLight(cor, força)` | Ilumina tudo igual, sem direção | Luz "de fundo" de um dia nublado |
| `HemisphereLight(céu, chão, força)` | Uma cor vinda de cima e outra de baixo | Céu azul e reflexo da grama |
| `DirectionalLight(cor, força)` | Raios paralelos, de uma direção | O sol |
| `PointLight(cor, força, alcance)` | Sai de um ponto para todos os lados | Uma lâmpada |
| `SpotLight(cor, força)` | Um cone de luz | Lanterna, holofote |

Uma receita que funciona bem em quase todo jogo: **uma** `HemisphereLight` fraca, para nada ficar totalmente preto, e **uma** `DirectionalLight` forte, que faz as sombras.

## Sombras

Sombras deixam a cena muito mais real, mas custam desempenho. Elas precisam de **quatro** ligações:

```trecho
renderizador.shadowMap.enabled = true;   // 1. o renderizador calcula sombras
sol.castShadow = true;                   // 2. a luz faz sombra
cubo.castShadow = true;                  // 3. o objeto projeta sombra
chao.receiveShadow = true;               // 4. o chão recebe a sombra
```

Arraste o dedo no palco para mover o sol e ver as sombras mudarem. O botão liga e desliga a neblina (*fog*), que esconde o horizonte e dá profundidade:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  button { position: fixed; right: 8px; top: 8px; font-size: 15px; padding: 9px 12px; border: 0; border-radius: 10px; background: rgba(255,255,255,.9); }
  p { position: fixed; left: 10px; top: 0; color: #2d3436; font-size: 14px; }
</style>
</head>
<body>
<p>Arraste para mover o sol ☀️</p>
<button id="neblina">Neblina: não</button>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
const ceu = new THREE.Color("#a8d8f0");
cena.background = ceu;
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 6, 11);
camera.lookAt(0, 0.5, 0);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
renderizador.shadowMap.enabled = true;                         // 1
document.body.append(renderizador.domElement);

cena.add(new THREE.HemisphereLight("#ffffff", "#6a8f4e", 1.2));
const sol = new THREE.DirectionalLight("#fff4d6", 2.5);
sol.castShadow = true;                                         // 2
sol.shadow.mapSize.set(1024, 1024);                            // qualidade da sombra
Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });  // área que tem sombra
cena.add(sol);
const bolaDoSol = new THREE.Mesh(new THREE.SphereGeometry(0.3), new THREE.MeshBasicMaterial({ color: "#ffd32a" }));
cena.add(bolaDoSol);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ color: "#7bc96f" }));
chao.rotation.x = -Math.PI / 2;      // o plano nasce em pé; deitamos ele
chao.receiveShadow = true;                                      // 4
cena.add(chao);

// uma pequena vila low poly, feita só com formas prontas
function arvore(x, z, s = 1) {
  const g = new THREE.Group();
  const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.16 * s, 0.8 * s, 6), new THREE.MeshLambertMaterial({ color: "#8d6e63" }));
  tronco.position.y = 0.4 * s;
  const copa = new THREE.Mesh(new THREE.ConeGeometry(0.6 * s, 1.4 * s, 7), new THREE.MeshLambertMaterial({ color: "#2e8b57", flatShading: true }));
  copa.position.y = 1.4 * s;
  g.add(tronco, copa);
  g.position.set(x, 0, z);
  return g;
}
function casa(x, z, cor) {
  const g = new THREE.Group();
  const parede = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.4), new THREE.MeshLambertMaterial({ color: cor }));
  parede.position.y = 0.6;
  const telhado = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.9, 4), new THREE.MeshLambertMaterial({ color: "#c0392b", flatShading: true }));
  telhado.position.y = 1.65;
  telhado.rotation.y = Math.PI / 4;   // a pirâmide de 4 lados alinhada com a caixa
  g.add(parede, telhado);
  g.position.set(x, 0, z);
  return g;
}
cena.add(casa(-2, 0, "#ffeaa7"), casa(1.5, -1.5, "#dfe6e9"), casa(3, 2, "#fab1a0"));
for (let i = 0; i < 14; i++) {
  const a = (i / 14) * Math.PI * 2;
  cena.add(arvore(Math.cos(a) * 6.5, Math.sin(a) * 6.5, 0.8 + Math.random() * 0.6));
}
cena.traverse((o) => { if (o.isMesh && o !== chao) o.castShadow = true; });   // 3: todos projetam sombra

// mover o sol arrastando
let anguloSol = 0.8, alturaSol = 6;
function posicionarSol() {
  sol.position.set(Math.cos(anguloSol) * 8, alturaSol, Math.sin(anguloSol) * 8);
  bolaDoSol.position.copy(sol.position).multiplyScalar(0.9);
}
posicionarSol();
let ultimo = null;
renderizador.domElement.addEventListener("pointerdown", (e) => (ultimo = { x: e.clientX, y: e.clientY }));
renderizador.domElement.addEventListener("pointermove", (e) => {
  if (!ultimo) return;
  anguloSol += (e.clientX - ultimo.x) * 0.01;
  alturaSol = THREE.MathUtils.clamp(alturaSol - (e.clientY - ultimo.y) * 0.03, 1, 12);
  ultimo = { x: e.clientX, y: e.clientY };
  posicionarSol();
});
addEventListener("pointerup", () => (ultimo = null));

const botao = document.getElementById("neblina");
botao.onclick = () => {
  cena.fog = cena.fog ? null : new THREE.Fog(ceu, 8, 22);     // cor, começo, fim
  botao.textContent = "Neblina: " + (cena.fog ? "sim" : "não");
};

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
renderizador.setAnimationLoop(() => renderizador.render(cena, camera));
</script>
</body>
</html>
```

Repare em três coisas no código:

- `chao.rotation.x = -Math.PI / 2`: o `PlaneGeometry` nasce **em pé**, como uma parede. Para virar chão, gire 90° para trás.
- `THREE.Group()`: junta várias malhas num objeto só. A árvore é um grupo (tronco + copa); mover o grupo move as duas peças. Você vai aprofundar isso no próximo capítulo.
- `cena.traverse(...)`: percorre **todos** os objetos da cena, inclusive os de dentro dos grupos. Ótimo para configurar tudo de uma vez.

> [!EDUCA]
> Modelos *low poly* (poucos polígonos, faces retas) são perfeitos para jogos educativos: leves para celulares simples, bonitos, e fáceis de criar só com formas prontas, como a vila acima. Uma célula, um vulcão, um sistema solar ou uma molécula podem ser montados assim.

```quiz
? Você criou um cubo com `MeshStandardMaterial` e ele aparece totalmente preto. O que falta?
- Uma geometria maior
+ Luz na cena
- Chamar `setAnimationLoop`
> Materiais que reagem à luz ficam pretos sem luz. O `MeshBasicMaterial` é o único que ignora a luz.

? Quantas coisas precisam ser ligadas para uma sombra aparecer?
- Uma: `castShadow` no objeto
- Duas: no objeto e no chão
+ Quatro: no renderizador, na luz, no objeto e no chão
> `shadowMap.enabled`, `luz.castShadow`, `objeto.castShadow` e `chao.receiveShadow`.

? Qual material é mais leve e ótimo para jogos no celular?
+ `MeshLambertMaterial`
- `MeshStandardMaterial` com `metalness: 1`
- Todos pesam igual
> O Lambert faz contas de luz mais simples.
```

> [!RESUMO]
> - Geometrias prontas: caixa, esfera, cilindro, cone, cápsula, rosca, plano e outras.
> - Materiais: Basic (sem luz), Lambert (fosco, leve), Phong (brilho), Standard (realista), Toon (desenho).
> - Luz de ambiente/hemisfério + uma direcional é a receita padrão.
> - Sombras: renderizador, luz, objeto e chão.
> - Agrupe formas com `THREE.Group` para montar objetos; `traverse` percorre tudo.

## Exercícios {.exercicios}

**1.** [[Fixação]] Para que serve `chao.rotation.x = -Math.PI / 2`? O que aconteceria sem essa linha?

~~~resposta
O `PlaneGeometry` é criado em pé, de frente para a câmera (no plano x–y). A linha gira o plano 90° em volta do eixo x, deitando-o para virar chão (plano x–z). Sem ela, o "chão" seria uma parede atrás dos objetos.
~~~

**2.** [[Prática]] No exemplo da vila, crie a função `poste(x, z)` que monta um poste de luz: um cilindro fino e alto (cinza) e, no topo, uma esfera pequena amarela com `MeshBasicMaterial` (para parecer acesa). Coloque três postes.

~~~resposta
```trecho
function poste(x, z) {
  const g = new THREE.Group();
  const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2, 8), new THREE.MeshLambertMaterial({ color: "#636e72" }));
  haste.position.y = 1;
  const lampada = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffeaa7" }));
  lampada.position.y = 2.05;
  g.add(haste, lampada);
  g.position.set(x, 0, z);
  return g;
}
cena.add(poste(0, 2), poste(-1, -2), poste(2.5, 0));
```

Coloque esse código **antes** da linha do `cena.traverse`, para os postes também projetarem sombra. Para deixar a lâmpada iluminando de verdade, acrescente um `THREE.PointLight("#ffeaa7", 3, 4)` dentro do grupo, na mesma altura.
~~~

**3.** [[Prática]] As cores do Three.js podem ser escritas em hexadecimal (`"#ff8000"`). Escreva `hexParaRGB(hex)`, que devolve `{ r, g, b }` com números de 0 a 255. Dica: `parseInt("ff", 16)` dá 255, e `texto.slice(1, 3)` pega os caracteres 1 e 2.

```inicio-js
function hexParaRGB(hex) {

}
```

```teste
igual(hexParaRGB("#ff8000"), { r: 255, g: 128, b: 0 }, "laranja")
igual(hexParaRGB("#000000"), { r: 0, g: 0, b: 0 }, "preto")
igual(hexParaRGB("#6c5ce7"), { r: 108, g: 92, b: 231 }, "roxo")
```

~~~resposta
```js
function hexParaRGB(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}
```
~~~

**4.** [[Prática]] Escreva `misturarCores(a, b, t)`, que recebe duas cores `{ r, g, b }` e devolve a cor a uma fração `t` do caminho entre elas (use o `lerp` em cada canal e arredonde com `Math.round`). É assim que se faz um céu que muda do dia para a noite.

```inicio-js
function misturarCores(a, b, t) {

}
```

```teste
const preto = { r: 0, g: 0, b: 0 }, branco = { r: 255, g: 255, b: 255 }
igual(misturarCores(preto, branco, 0), preto, "t = 0: a primeira")
igual(misturarCores(preto, branco, 1), branco, "t = 1: a segunda")
igual(misturarCores(preto, branco, 0.5), { r: 128, g: 128, b: 128 }, "metade: cinza")
igual(misturarCores({ r: 100, g: 0, b: 50 }, { r: 200, g: 100, b: 50 }, 0.25), { r: 125, g: 25, b: 50 }, "um quarto")
```

~~~resposta
```js
function misturarCores(a, b, t) {
  const lerp = (x, y) => Math.round(x + (y - x) * t);
  return { r: lerp(a.r, b.r), g: lerp(a.g, b.g), b: lerp(a.b, b.b) };
}
```

O Three.js também tem isso pronto: `corA.lerp(corB, t)` num `THREE.Color`.
~~~

**5.** [[Desafio]] Monte um **boneco de neve** low poly com três esferas (de tamanhos diferentes, empilhadas), um cone laranja de nariz (deitado, apontando para a frente), dois olhos pretos e um chapéu (dois cilindros). Ponha-o num chão branco com sombra.

~~~resposta
```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; } canvas { display: block; touch-action: none; } </style>
</head>
<body>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#b8d4ea");
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(2.5, 2.2, 4.5);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
renderizador.shadowMap.enabled = true;
document.body.append(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.target.set(0, 1, 0);

cena.add(new THREE.HemisphereLight("#ffffff", "#aabbcc", 1.5));
const sol = new THREE.DirectionalLight("#ffffff", 2);
sol.position.set(3, 6, 2);
sol.castShadow = true;
cena.add(sol);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshLambertMaterial({ color: "#ffffff" }));
chao.rotation.x = -Math.PI / 2;
chao.receiveShadow = true;
cena.add(chao);

const neve = new THREE.MeshLambertMaterial({ color: "#f5f6fa", flatShading: true });
const preto = new THREE.MeshLambertMaterial({ color: "#2d3436" });
const boneco = new THREE.Group();
[[0.6, 0.55], [0.42, 1.4], [0.3, 2.05]].forEach(([raio, y]) => {
  const bola = new THREE.Mesh(new THREE.IcosahedronGeometry(raio, 1), neve);
  bola.position.y = y;
  boneco.add(bola);
});
const nariz = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.35, 8), new THREE.MeshLambertMaterial({ color: "#e67e22" }));
nariz.rotation.x = Math.PI / 2;           // o cone aponta para cima; girando, aponta para a frente (+z)
nariz.position.set(0, 2.03, 0.4);
boneco.add(nariz);
for (const x of [-0.1, 0.1]) {
  const olho = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), preto);
  olho.position.set(x, 2.15, 0.27);
  boneco.add(olho);
}
const aba = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 20), preto);
aba.position.y = 2.32;
const copa = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.35, 20), preto);
copa.position.y = 2.5;
boneco.add(aba, copa);
boneco.traverse((o) => { if (o.isMesh) o.castShadow = true; });
cena.add(boneco);

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
renderizador.setAnimationLoop(() => { controles.update(); renderizador.render(cena, camera); });
</script>
</body>
</html>
```
~~~

# Movimento e hierarquia: objetos dentro de objetos

> [!OBJETIVOS]
> - Entender a relação "pai e filho" entre objetos (hierarquia)
> - Diferenciar posição local e posição no mundo
> - Construir objetos articulados, como um braço robótico
> - Animar com rotação contínua, ondas (seno), `lerp` e `lookAt`

## Pai e filho

Quando você faz `grupo.add(objeto)`, o objeto vira **filho** do grupo. A partir daí, a posição, a rotação e a escala do filho são **relativas ao pai**: se o pai anda, o filho vai junto; se o pai gira, o filho gira em volta do pai.

É como a Lua e a Terra: a Lua gira em volta da Terra, e a Terra (levando a Lua junto) gira em volta do Sol. Em código:

```trecho
const sol = new THREE.Mesh(...);
const orbitaDaTerra = new THREE.Group();   // um "braço invisível" preso no Sol
sol.add(orbitaDaTerra);
const terra = new THREE.Mesh(...);
terra.position.x = 5;                      // 5 metros longe do centro do braço
orbitaDaTerra.add(terra);
const orbitaDaLua = new THREE.Group();
terra.add(orbitaDaLua);
const lua = new THREE.Mesh(...);
lua.position.x = 1.2;                      // 1,2 metro longe da Terra
orbitaDaLua.add(lua);

// no laço: girar os braços faz tudo orbitar
orbitaDaTerra.rotation.y += 0.5 * dt;
orbitaDaLua.rotation.y += 2 * dt;
```

Esse truque do **grupo vazio como braço** é muito usado: em vez de calcular senos e cossenos, você gira o braço e o filho vai junto. (No projeto do capítulo 25 você vai montar o sistema solar inteiro assim.)

## Um braço robótico

Objetos articulados (braços, pernas, portas, guindastes) são cadeias de pai e filho: o ombro é pai do cotovelo, que é pai do punho, que é pai da garra. Mexa nos controles e veja como girar o ombro leva o resto junto:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
  canvas { display: block; touch-action: none; }
  #painel { position: fixed; left: 8px; top: 8px; background: rgba(255,255,255,.88); padding: 8px 10px; border-radius: 10px; font-size: 14px; line-height: 2; }
  #painel input { width: 120px; vertical-align: middle; }
  #ponta { font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
<div id="painel">
  base <input id="base" type="range" min="-180" max="180" value="20"><br>
  ombro <input id="ombro" type="range" min="-80" max="80" value="-30"><br>
  cotovelo <input id="cotovelo" type="range" min="0" max="140" value="70"><br>
  garra <input id="garra" type="range" min="0" max="40" value="20"><br>
  <span id="ponta"></span>
</div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#dfe6e9");
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(4, 3.5, 5);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.target.set(0, 1.2, 0);
cena.add(new THREE.HemisphereLight("#ffffff", "#778899", 1.5));
const luz = new THREE.DirectionalLight("#ffffff", 2);
luz.position.set(3, 5, 2);
cena.add(luz, new THREE.GridHelper(8, 8, "#b2bec3", "#b2bec3"));

const amarelo = new THREE.MeshLambertMaterial({ color: "#f9ca24" });
const cinza = new THREE.MeshLambertMaterial({ color: "#535c68" });
const peca = (geo, mat, y) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; return m; };

// cada articulação é um Group: girar o grupo gira tudo que está "pendurado" nele
const base = new THREE.Group();
base.add(peca(new THREE.CylinderGeometry(0.6, 0.7, 0.3, 24), cinza, 0.15));
cena.add(base);

const ombro = new THREE.Group();
ombro.position.y = 0.3;                       // o ombro fica em cima da base
ombro.add(peca(new THREE.SphereGeometry(0.22, 16, 12), cinza, 0));
ombro.add(peca(new THREE.BoxGeometry(0.25, 1.4, 0.25), amarelo, 0.7));   // braço: sobe 1,4 m
base.add(ombro);

const cotovelo = new THREE.Group();
cotovelo.position.y = 1.4;                    // no fim do braço
cotovelo.add(peca(new THREE.SphereGeometry(0.18, 16, 12), cinza, 0));
cotovelo.add(peca(new THREE.BoxGeometry(0.2, 1.1, 0.2), amarelo, 0.55));
ombro.add(cotovelo);

const mao = new THREE.Group();
mao.position.y = 1.1;
mao.add(peca(new THREE.BoxGeometry(0.4, 0.1, 0.2), cinza, 0));
cotovelo.add(mao);
const dedoE = peca(new THREE.BoxGeometry(0.06, 0.3, 0.15), cinza, 0.18);
const dedoD = peca(new THREE.BoxGeometry(0.06, 0.3, 0.15), cinza, 0.18);
mao.add(dedoE, dedoD);
const ponta = new THREE.Object3D();           // um ponto invisível na ponta da garra
ponta.position.y = 0.35;
mao.add(ponta);

const $ = (id) => document.getElementById(id);
const rad = THREE.MathUtils.degToRad;
const mundo = new THREE.Vector3();
function atualizar() {
  base.rotation.y = rad(Number($("base").value));
  ombro.rotation.z = rad(Number($("ombro").value));
  cotovelo.rotation.z = rad(Number($("cotovelo").value));
  const abertura = Number($("garra").value) / 200;
  dedoE.position.x = -0.05 - abertura;
  dedoD.position.x = 0.05 + abertura;
  ponta.getWorldPosition(mundo);              // onde a ponta está no MUNDO
  $("ponta").textContent = `ponta no mundo: (${mundo.x.toFixed(2)}, ${mundo.y.toFixed(2)}, ${mundo.z.toFixed(2)})`;
}
$("painel").addEventListener("input", atualizar);

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
renderizador.setAnimationLoop(() => { controles.update(); renderizador.render(cena, camera); atualizar(); });
</script>
</body>
</html>
```

## Posição local × posição no mundo

O `cotovelo.position.y = 1.4` é a posição **local**: 1,4 metro acima do ombro, **seja onde for** que o ombro esteja. Para saber onde algo está **no mundo** (para testar colisão, por exemplo), use `objeto.getWorldPosition(vetor)`, como o painel do exemplo faz com a ponta da garra.

> [!DICA]
> O "ponto de giro" de um objeto é a posição do seu grupo. Para uma porta girar pela dobradiça (e não pelo meio), coloque a porta **dentro de um grupo** posicionado na dobradiça, e deslocada para o lado dentro dele. Gire o grupo.

## Receitas de animação

Quatro receitas resolvem quase todo movimento de objetos 3D:

```trecho
// 1. Rotação contínua (moinho, moeda girando)
moeda.rotation.y += 3 * dt;

// 2. Vai e volta com seno (flutuar, respirar, balançar)
tempo += dt;
moeda.position.y = 1 + Math.sin(tempo * 4) * 0.2;   // sobe e desce 20 cm, 4 vezes mais rápido

// 3. Chegar suave a um alvo com lerp (porta abrindo, câmera)
porta.rotation.y = THREE.MathUtils.lerp(porta.rotation.y, aberta ? 1.6 : 0, 5 * dt);
heroi.position.lerp(alvo, 5 * dt);                  // vetores também têm lerp

// 4. Olhar para algo (torre mirando, olhos seguindo)
torre.lookAt(jogador.position);
```

Veja as quatro juntas. Toque na tela para mudar o alvo que a torre segue e a porta abrir e fechar:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style> body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; } canvas { display: block; touch-action: none; } p { position: fixed; top: 0; left: 10px; color: white; } </style>
</head>
<body>
<p>Toque para mover o alvo e abrir/fechar a porta</p>
<script type="module">
import * as THREE from "three";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#30336b");
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 5, 9);
camera.lookAt(0, 0.5, 0);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.append(renderizador.domElement);
cena.add(new THREE.HemisphereLight("#ffffff", "#444466", 1.6));
const luz = new THREE.DirectionalLight("#ffffff", 2);
luz.position.set(2, 6, 3);
cena.add(luz);
const chao = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshLambertMaterial({ color: "#535c68" }));
chao.rotation.x = -Math.PI / 2;
cena.add(chao);
const mat = (cor) => new THREE.MeshLambertMaterial({ color: cor });

// 1. moinho girando
const moinho = new THREE.Group();
moinho.position.set(-4, 2, -2);
for (let i = 0; i < 4; i++) {
  const pa = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.4, 0.05), mat("#dff9fb"));
  pa.position.y = 0.7;
  const braco = new THREE.Group();
  braco.rotation.z = (i * Math.PI) / 2;
  braco.add(pa);
  moinho.add(braco);
}
const torreMoinho = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 2, 8), mat("#c7ecee"));
torreMoinho.position.set(-4, 1, -2.2);
cena.add(moinho, torreMoinho);

// 2. moeda flutuando e girando
const moeda = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 24), mat("#f9ca24"));
moeda.rotation.x = Math.PI / 2;
const suporteMoeda = new THREE.Group();     // gira o suporte, para a moeda girar "de pé"
suporteMoeda.position.set(-1.5, 1, 1);
suporteMoeda.add(moeda);
cena.add(suporteMoeda);

// 3. porta com dobradiça (grupo) e lerp
const dobradica = new THREE.Group();
dobradica.position.set(1.5, 0, -2);
const porta = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 0.12), mat("#e17055"));
porta.position.set(0.6, 1.1, 0);            // deslocada: a borda fica na dobradiça
dobradica.add(porta);
cena.add(dobradica);
let aberta = false;

// 4. torre que olha para o alvo
const torre = new THREE.Group();
torre.position.set(3.5, 0.6, 1.5);
const cano = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 12), mat("#636e72"));
cano.rotation.x = Math.PI / 2;               // aponta para +z, a "frente" de quem usa lookAt
cano.position.z = 0.6;
torre.add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), mat("#95afc0")), cano);
cena.add(torre);
const alvo = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), new THREE.MeshBasicMaterial({ color: "#ff7675" }));
alvo.position.set(0, 0.25, 2);
cena.add(alvo);
const destino = alvo.position.clone();

const posicoes = [[0, 0.25, 2], [-3, 0.25, 3], [4, 0.25, -2], [-2, 0.25, -3], [2, 0.25, 3.5]];
let indice = 0;
renderizador.domElement.addEventListener("pointerdown", () => {
  indice = (indice + 1) % posicoes.length;
  destino.set(...posicoes[indice]);
  aberta = !aberta;
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
let antes = performance.now(), tempo = 0;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  tempo += dt;
  moinho.rotation.z -= 1.5 * dt;                                    // 1
  suporteMoeda.rotation.y += 3 * dt;                                // 1
  suporteMoeda.position.y = 1 + Math.sin(tempo * 4) * 0.2;          // 2
  dobradica.rotation.y = THREE.MathUtils.lerp(dobradica.rotation.y, aberta ? -1.6 : 0, 4 * dt);   // 3
  alvo.position.lerp(destino, 3 * dt);                              // 3
  torre.lookAt(alvo.position);                                      // 4
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

> [!ATENCAO]
> Aqui usamos `lerp(atual, alvo, 4 * dt)`. Com `dt` pequeno, `4 * dt` é uma fração pequena (≈ 0,07 a 60 Hz). Fica bom e quase igual em qualquer celular. Para jogos que precisam ser **idênticos** em qualquer taxa de quadros, use `1 - Math.exp(-4 * dt)` no lugar de `4 * dt`.

```quiz
? A Lua é filha do grupo da órbita, que é filho da Terra. Se a Terra anda 5 metros para a direita, o que acontece com a Lua?
+ Anda 5 metros para a direita junto
- Fica parada
- Anda 10 metros
> Filhos acompanham o pai. A posição da Lua é relativa à Terra.

? Como fazer uma porta girar pela dobradiça, e não pelo centro?
- Usando `rotation.x` em vez de `rotation.y`
+ Colocando a porta deslocada dentro de um grupo posicionado na dobradiça, e girando o grupo
- Aumentando a escala da porta
> O ponto de giro é a origem do pai.

? `objeto.position` de um filho guarda a posição...
- No mundo
+ Relativa ao pai
- Relativa à câmera
> Para a posição no mundo, use `getWorldPosition`.
```

> [!RESUMO]
> - `pai.add(filho)`: o filho segue a posição, a rotação e a escala do pai.
> - Grupos vazios servem de braço (órbitas) e de ponto de giro (dobradiças, articulações).
> - `position` é local; `getWorldPosition` dá a posição no mundo.
> - Receitas: rotação contínua, seno para vai e volta, `lerp` para chegar suave, `lookAt` para mirar.

## Exercícios {.exercicios}

**1.** [[Fixação]] No braço robótico, por que o `cotovelo.position.y` é 1,4?

~~~resposta
Porque o cotovelo é filho do ombro, e o braço amarelo (filho do ombro) tem 1,4 metro de altura, saindo do ombro para cima. O cotovelo precisa ficar exatamente no fim dessa peça, a 1,4 metro do ombro, **na posição local do ombro**. Assim, quando o ombro gira, o cotovelo continua na ponta do braço.
~~~

**2.** [[Prática]] Escreva `posicaoNaOrbita(raio, velocidade, tempo)`, que devolve `{ x, z }` de um planeta em órbita circular no plano do chão, começando em `(raio, 0)`. Use `x = cos(ângulo) × raio` e `z = sin(ângulo) × raio`, com `ângulo = velocidade × tempo`.

```inicio-js
function posicaoNaOrbita(raio, velocidade, tempo) {

}
```

```teste
const a = posicaoNaOrbita(5, 1, 0)
perto(a.x, 5, "no começo: x = raio")
perto(a.z, 0, "no começo: z = 0")
const b = posicaoNaOrbita(5, Math.PI / 2, 1)
perto(b.x, 0, "um quarto de volta: x = 0")
perto(b.z, 5, "um quarto de volta: z = 5")
const c = posicaoNaOrbita(2, Math.PI, 1)
perto(c.x, -2, "meia volta: x = -2")
```

~~~resposta
```js
function posicaoNaOrbita(raio, velocidade, tempo) {
  const angulo = velocidade * tempo;
  return { x: Math.cos(angulo) * raio, z: Math.sin(angulo) * raio };
}
```

Este é o jeito "matemático". O jeito com grupos (girar um braço) faz a mesma coisa sem precisar dessa conta.
~~~

**3.** [[Prática]] Escreva `flutuar(base, amplitude, frequencia, tempo)`, que devolve a altura de algo que sobe e desce: `base + sin(tempo × frequência) × amplitude`.

```inicio-js
function flutuar(base, amplitude, frequencia, tempo) {

}
```

```teste
perto(flutuar(1, 0.2, 4, 0), 1, "no tempo 0: na base")
perto(flutuar(1, 0.2, 1, Math.PI / 2), 1.2, "no ponto mais alto")
perto(flutuar(1, 0.2, 1, (3 * Math.PI) / 2), 0.8, "no ponto mais baixo")
```

~~~resposta
```js
function flutuar(base, amplitude, frequencia, tempo) {
  return base + Math.sin(tempo * frequencia) * amplitude;
}
```
~~~

**4.** [[Prática]] Escreva `posicaoNoMundo(cadeia)`: recebe uma lista de deslocamentos `{ x, y, z }`, do pai mais de fora ao filho mais de dentro, **sem rotação**, e devolve a posição do último no mundo (a soma de todos). É o que o Three.js faz quando nada está girado.

```inicio-js
function posicaoNoMundo(cadeia) {

}
```

```teste
igual(posicaoNoMundo([{ x: 1, y: 0, z: 0 }, { x: 0, y: 2, z: 0 }]), { x: 1, y: 2, z: 0 }, "pai e filho")
igual(posicaoNoMundo([{ x: 5, y: 0, z: 0 }, { x: 1.5, y: 0, z: 0 }, { x: 0, y: 0, z: -1 }]), { x: 6.5, y: 0, z: -1 }, "três níveis")
igual(posicaoNoMundo([]), { x: 0, y: 0, z: 0 }, "sem ninguém: origem")
```

~~~resposta
```js
function posicaoNoMundo(cadeia) {
  return cadeia.reduce(
    (soma, p) => ({ x: soma.x + p.x, y: soma.y + p.y, z: soma.z + p.z }),
    { x: 0, y: 0, z: 0 }
  );
}
```

Com rotações e escalas, a conta usa **matrizes**, que o Three.js calcula por você.
~~~

**5.** [[Desafio]] No exemplo das receitas, acrescente uma **roda-gigante**: um anel (`TorusGeometry`) de pé, com 8 cabines (caixas pequenas) presas nele. A roda gira, mas as cabines devem continuar **de pé**, sem virar de cabeça para baixo. Dica: gire a roda, e gire cada cabine para o lado contrário, na mesma quantidade.

~~~resposta
```trecho
const roda = new THREE.Group();
roda.position.set(0, 2.6, -3.5);
roda.add(new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.06, 8, 40), mat("#dfe6e9")));
const cabines = [];
for (let i = 0; i < 8; i++) {
  const a = (i / 8) * Math.PI * 2;
  const cabine = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), mat(`hsl(${i * 45}, 70%, 60%)`));
  cabine.position.set(Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0);
  roda.add(cabine);
  cabines.push(cabine);
}
cena.add(roda);

// no laço:
roda.rotation.z += 0.4 * dt;
for (const c of cabines) c.rotation.z = -roda.rotation.z;   // desfaz o giro da roda
```
~~~

# Câmeras e controles no celular

> [!OBJETIVOS]
> - Usar o `OrbitControls` para girar, aproximar e arrastar com os dedos
> - Limitar a câmera para o jogador não "se perder"
> - Fazer uma câmera em terceira pessoa que segue o personagem
> - Mover o personagem com joystick, na direção em que a câmera olha

## OrbitControls: a câmera de "visualizador"

Você já usou ele nos exemplos anteriores. O `OrbitControls` faz a câmera **orbitar** em volta de um ponto (o `target`). No celular:

| Gesto | O que faz |
|---|---|
| Arrastar com 1 dedo | Gira em volta do alvo |
| Pinçar com 2 dedos | Aproxima e afasta (zoom) |
| Arrastar com 2 dedos | Desliza (*pan*) |

```trecho
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
const controles = new OrbitControls(camera, renderizador.domElement);
controles.target.set(0, 1, 0);          // em volta de que ponto
controles.enableDamping = true;         // movimento com "inércia", mais suave
controles.minDistance = 3;              // zoom: o mais perto
controles.maxDistance = 15;             //       o mais longe
controles.maxPolarAngle = Math.PI / 2 - 0.05;   // não deixa ir para baixo do chão
controles.enablePan = false;            // desliga o arrastar com 2 dedos
// no laço, com enableDamping: controles.update();
```

O `OrbitControls` é perfeito para jogos de **observar e explorar** (um modelo de célula, um globo, um tabuleiro) e para a câmera de jogos de estratégia. Para jogos de **ação**, em que o jogador controla um personagem, o normal é a câmera seguir o personagem.

> [!PONTE]
> Os *add-ons* (extras) do Three.js são importados de `three/addons/...`. Esta apostila traz quatro: `OrbitControls`, `GLTFLoader` (capítulo 20) e dois utilitários usados por eles.

## Câmera em terceira pessoa

A câmera em terceira pessoa fica **atrás e acima** do personagem e o segue com suavidade (o `lerp` de novo). Para o jogador poder olhar em volta, ela tem um **ângulo** que o dedo controla. A posição é calculada com seno e cosseno (capítulo 3), agora no plano do chão (x e z):

```trecho
const alvoCam = new THREE.Vector3(
  heroi.position.x + Math.sin(anguloCam) * distancia,
  heroi.position.y + altura,
  heroi.position.z + Math.cos(anguloCam) * distancia
);
camera.position.lerp(alvoCam, 5 * dt);
camera.lookAt(heroi.position.x, heroi.position.y + 1, heroi.position.z);
```

## Andar "para a frente" de quem?

Se o joystick for para cima, o jogador espera que o personagem ande **para a frente da tela**, para onde a câmera olha, e não sempre para o "norte" do mundo. Então a direção do joystick precisa ser **girada** pelo ângulo da câmera:

```trecho
// frente (para onde a câmera olha) e direita, no chão
const frente  = { x: -Math.sin(anguloCam), z: -Math.cos(anguloCam) };
const direita = { x:  Math.cos(anguloCam), z: -Math.sin(anguloCam) };
// joystick: jx para a direita, jy para baixo (como na tela)
const movX = direita.x * jx + frente.x * -jy;
const movZ = direita.z * jx + frente.z * -jy;
```

E, para o personagem **virar** para onde anda: `heroi.rotation.y = Math.atan2(movX, movZ)` (é o `atan2` do capítulo 3; aqui o personagem foi modelado olhando para +z).

## Tudo junto: um pequeno mundo para explorar

Joystick no lado **esquerdo** da tela; arraste no lado **direito** para girar a câmera; o botão pula. No computador, as setas andam e o espaço pula. Pegue as 8 gemas:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #joy { position: fixed; left: 24px; bottom: 24px; width: 120px; height: 120px; border-radius: 50%; background: rgba(255,255,255,.25); border: 2px solid rgba(255,255,255,.5); touch-action: none; }
  #manche { position: absolute; left: 35px; top: 35px; width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,.8); pointer-events: none; }
  #pulo { position: fixed; right: 28px; bottom: 36px; width: 78px; height: 78px; border-radius: 50%; border: 0; background: rgba(255,118,117,.85); color: white; font-size: 18px; font-weight: bold; touch-action: none; }
  #placar { position: fixed; top: 10px; left: 50%; transform: translateX(-50%); color: white; font-size: 20px; font-weight: bold; text-shadow: 0 1px 3px #000; }
</style>
</head>
<body>
<div id="placar">💎 0/8</div>
<div id="joy"><div id="manche"></div></div>
<button id="pulo">PULAR</button>
<script type="module">
import * as THREE from "three";

// ---------- cena ----------
const cena = new THREE.Scene();
cena.background = new THREE.Color("#87ceeb");
cena.fog = new THREE.Fog("#87ceeb", 18, 45);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
renderizador.shadowMap.enabled = true;
document.body.prepend(renderizador.domElement);
cena.add(new THREE.HemisphereLight("#ffffff", "#5a7d3a", 1.3));
const sol = new THREE.DirectionalLight("#fff6e0", 2.2);
sol.position.set(10, 15, 6);
sol.castShadow = true;
sol.shadow.mapSize.set(1024, 1024);
Object.assign(sol.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25 });
cena.add(sol);

const chao = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshLambertMaterial({ color: "#8bc34a" }));
chao.rotation.x = -Math.PI / 2;
chao.receiveShadow = true;
cena.add(chao);
for (let i = 0; i < 40; i++) {                                    // pedras e árvores
  const a = Math.random() * Math.PI * 2, r = 6 + Math.random() * 22;
  const alta = Math.random() < 0.6;
  const m = alta
    ? new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.6, 7), new THREE.MeshLambertMaterial({ color: "#2e7d32", flatShading: true }))
    : new THREE.Mesh(new THREE.DodecahedronGeometry(0.6), new THREE.MeshLambertMaterial({ color: "#9e9e9e", flatShading: true }));
  m.position.set(Math.cos(a) * r, alta ? 1.3 : 0.35, Math.sin(a) * r);
  m.castShadow = true;
  cena.add(m);
}

// ---------- herói (modelado olhando para +z) ----------
const heroi = new THREE.Group();
const pele = new THREE.MeshLambertMaterial({ color: "#ff7043" });
const corpo = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 0.7, 4, 12), pele);
corpo.position.y = 0.75;
const nariz = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 10), new THREE.MeshLambertMaterial({ color: "#ffd54f" }));
nariz.rotation.x = Math.PI / 2;
nariz.position.set(0, 1.05, 0.42);
heroi.add(corpo, nariz);
heroi.traverse((o) => { if (o.isMesh) o.castShadow = true; });
heroi.rotation.y = Math.PI;                  // começa de costas para a câmera
cena.add(heroi);
const fisica = { vy: 0, noChao: true };

// ---------- gemas ----------
const gemas = [];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), new THREE.MeshStandardMaterial({ color: `hsl(${i * 45}, 80%, 60%)`, roughness: 0.2, emissive: `hsl(${i * 45}, 80%, 25%)` }));
  const a = (i / 8) * Math.PI * 2;
  g.position.set(Math.cos(a) * (5 + i), 1, Math.sin(a) * (5 + i));
  g.castShadow = true;
  cena.add(g);
  gemas.push(g);
}
let pegas = 0;

// ---------- controles ----------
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
const soltarJoy = (e) => { if (e.pointerId === joy.dedo) { joy.dedo = null; joy.x = joy.y = 0; manche.style.transform = ""; } };
elJoy.addEventListener("pointerup", soltarJoy);
elJoy.addEventListener("pointercancel", soltarJoy);

let anguloCam = 0, dedoCam = null, ultimoX = 0;            // arrastar na tela gira a câmera
renderizador.domElement.addEventListener("pointerdown", (e) => { dedoCam = e.pointerId; ultimoX = e.clientX; });
renderizador.domElement.addEventListener("pointermove", (e) => {
  if (e.pointerId !== dedoCam) return;
  anguloCam -= (e.clientX - ultimoX) * 0.008;
  ultimoX = e.clientX;
});
addEventListener("pointerup", (e) => { if (e.pointerId === dedoCam) dedoCam = null; });

function pular() { if (fisica.noChao) { fisica.vy = 7; fisica.noChao = false; } }
document.getElementById("pulo").addEventListener("pointerdown", pular);
const teclas = new Set();
addEventListener("keydown", (e) => { teclas.add(e.key); if (e.key === " ") pular(); });
addEventListener("keyup", (e) => teclas.delete(e.key));

// ---------- laço ----------
const alvoCam = new THREE.Vector3();
let antes = performance.now(), tempo = 0;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  tempo += dt;

  let jx = joy.x, jy = joy.y;
  if (teclas.has("ArrowLeft")) jx = -1;
  if (teclas.has("ArrowRight")) jx = 1;
  if (teclas.has("ArrowUp")) jy = -1;
  if (teclas.has("ArrowDown")) jy = 1;

  // direção relativa à câmera
  const frente = { x: -Math.sin(anguloCam), z: -Math.cos(anguloCam) };
  const direita = { x: Math.cos(anguloCam), z: -Math.sin(anguloCam) };
  const movX = direita.x * jx + frente.x * -jy;
  const movZ = direita.z * jx + frente.z * -jy;
  const forca = Math.min(1, Math.hypot(movX, movZ));
  if (forca > 0.05) {
    heroi.position.x += movX * 5 * dt;
    heroi.position.z += movZ * 5 * dt;
    const alvoGiro = Math.atan2(movX, movZ);
    let diferenca = alvoGiro - heroi.rotation.y;               // gira pelo caminho mais curto
    diferenca = Math.atan2(Math.sin(diferenca), Math.cos(diferenca));
    heroi.rotation.y += diferenca * Math.min(1, 12 * dt);
  }
  const dist = Math.hypot(heroi.position.x, heroi.position.z);   // não sai da ilha
  if (dist > 28) { heroi.position.x *= 28 / dist; heroi.position.z *= 28 / dist; }

  // pulo (y para cima!)
  fisica.vy -= 20 * dt;
  heroi.position.y += fisica.vy * dt;
  if (heroi.position.y <= 0) { heroi.position.y = 0; fisica.vy = 0; fisica.noChao = true; }
  corpo.scale.y = 1 + Math.sin(tempo * 12) * 0.04 * forca;      // "respira" ao andar

  // gemas: giram, flutuam e são pegas por distância
  for (const g of gemas) {
    if (!g.visible) continue;
    g.rotation.y += 2 * dt;
    g.position.y = 1 + Math.sin(tempo * 3 + g.position.x) * 0.2;
    if (g.position.distanceTo(heroi.position.clone().setY(heroi.position.y + 0.8)) < 1) {
      g.visible = false;
      pegas++;
      document.getElementById("placar").textContent = pegas === 8 ? "🎉 Todas as gemas!" : `💎 ${pegas}/8`;
    }
  }

  // câmera em terceira pessoa
  alvoCam.set(heroi.position.x + Math.sin(anguloCam) * 7, heroi.position.y + 4, heroi.position.z + Math.cos(anguloCam) * 7);
  camera.position.lerp(alvoCam, Math.min(1, 5 * dt));
  camera.lookAt(heroi.position.x, heroi.position.y + 1, heroi.position.z);

  renderizador.render(cena, camera);
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
camera.position.set(0, 4, 7);
</script>
</body>
</html>
```

Repare em dois detalhes:

- **Controles em HTML**: aqui o joystick e o botão são `<div>` e `<button>` por cima do canvas, com CSS. É mais fácil de posicionar e estilizar que desenhar no canvas, e funciona bem com o 3D.
- **Giro pelo caminho mais curto**: se o herói está virado para 170° e precisa virar para −170°, o caminho curto é 20°, e não 340°. O truque `Math.atan2(Math.sin(d), Math.cos(d))` "normaliza" a diferença para ficar entre −180° e 180°.

> [!EDUCA]
> Câmera que gira sozinha e controles complicados causam enjoo e confusão, principalmente em crianças. Em jogos educativos 3D, prefira câmeras **calmas** (que seguem devagar), uma visão de cima e um pouco inclinada, e deixe o giro de câmera como opção, não obrigação.

```quiz
? Com o `OrbitControls`, qual gesto aproxima a câmera no celular?
- Arrastar com 1 dedo
+ Pinçar com 2 dedos
- Tocar duas vezes
> Um dedo gira; pinça aproxima e afasta; dois dedos arrastando deslizam.

? O jogador empurra o joystick para cima. Para onde o personagem deve andar num jogo em terceira pessoa?
- Sempre para o z negativo do mundo
+ Para a frente da câmera
- Para a direita
> Por isso a direção do joystick é girada pelo ângulo da câmera.

? Para que serve `controles.maxPolarAngle = Math.PI / 2 - 0.05`?
+ Impedir que a câmera vá para baixo do chão
- Limitar o zoom
- Deixar a câmera mais rápida
> O ângulo polar é medido a partir do topo; π/2 é a altura do horizonte.
```

> [!RESUMO]
> - `OrbitControls`: girar, pinçar e arrastar; limite distância e ângulo; `enableDamping` + `update()`.
> - Terceira pessoa: câmera atrás e acima, com `lerp` e `lookAt`.
> - Joystick relativo à câmera: combine `frente` e `direita` calculados do ângulo da câmera.
> - Virar o personagem: `atan2(movX, movZ)`, pelo caminho mais curto.
> - Controles em HTML por cima do canvas são práticos no 3D.

## Exercícios {.exercicios}

**1.** [[Fixação]] No exemplo, por que o pulo **soma** em `position.y`, ao contrário do capítulo 7?

~~~resposta
Porque no Three.js o y cresce **para cima**. No canvas 2D, o y crescia para baixo, então pular era velocidade negativa. Aqui pular é `vy = 7` (positivo) e a gravidade **diminui** `vy` (`vy -= 20 * dt`).
~~~

**2.** [[Prática]] Escreva `movimentoRelativo(jx, jy, anguloCam)`, que devolve `{ x, z }` da direção no chão, usando as fórmulas de `frente` e `direita` do capítulo.

```inicio-js
function movimentoRelativo(jx, jy, anguloCam) {

}
```

```teste
const a = movimentoRelativo(0, -1, 0)
perto(a.x, 0, "câmera em 0, joystick para cima: x = 0")
perto(a.z, -1, "anda para o z negativo")
const b = movimentoRelativo(1, 0, 0)
perto(b.x, 1, "joystick para a direita: x = 1")
const c = movimentoRelativo(0, -1, Math.PI / 2)
perto(c.x, -1, "câmera girada 90°: para cima vira x negativo")
perto(c.z, 0, "e z = 0")
```

~~~resposta
```js
function movimentoRelativo(jx, jy, anguloCam) {
  const frente = { x: -Math.sin(anguloCam), z: -Math.cos(anguloCam) };
  const direita = { x: Math.cos(anguloCam), z: -Math.sin(anguloCam) };
  return {
    x: direita.x * jx + frente.x * -jy,
    z: direita.z * jx + frente.z * -jy,
  };
}
```
~~~

**3.** [[Prática]] Escreva `diferencaDeAngulo(de, para)`, que devolve quanto girar (em radianos) de um ângulo para o outro **pelo caminho mais curto** (um valor entre −π e π).

```inicio-js
function diferencaDeAngulo(de, para) {

}
```

```teste
perto(diferencaDeAngulo(0, 1), 1, "de 0 a 1: gira 1")
perto(diferencaDeAngulo(3, -3), 2 * Math.PI - 6, "de 3 a -3: o curto é passar por π")
perto(diferencaDeAngulo(-3, 3), 6 - 2 * Math.PI, "o contrário")
perto(diferencaDeAngulo(0.5, 0.5), 0, "mesmo ângulo")
```

~~~resposta
```js
function diferencaDeAngulo(de, para) {
  const d = para - de;
  return Math.atan2(Math.sin(d), Math.cos(d));
}
```
~~~

**4.** [[Prática]] Escreva `posicaoDaCamera(alvo, anguloCam, distancia, altura)`, que devolve `{ x, y, z }` da câmera em terceira pessoa (veja as fórmulas no capítulo).

```inicio-js
function posicaoDaCamera(alvo, anguloCam, distancia, altura) {

}
```

```teste
const p = posicaoDaCamera({ x: 0, y: 0, z: 0 }, 0, 7, 4)
perto(p.x, 0, "ângulo 0: x = 0")
perto(p.y, 4, "y = altura")
perto(p.z, 7, "z = distância (atrás do herói)")
const q = posicaoDaCamera({ x: 10, y: 1, z: -2 }, Math.PI / 2, 5, 3)
perto(q.x, 15, "ângulo 90°: à direita")
perto(q.y, 4, "altura somada à do herói")
perto(q.z, -2, "mesmo z do herói")
```

~~~resposta
```js
function posicaoDaCamera(alvo, anguloCam, distancia, altura) {
  return {
    x: alvo.x + Math.sin(anguloCam) * distancia,
    y: alvo.y + altura,
    z: alvo.z + Math.cos(anguloCam) * distancia,
  };
}
```
~~~

**5.** [[Desafio]] No mundo das gemas, acrescente um **cronômetro** que começa quando o jogador se move pela primeira vez e para quando ele pega a oitava gema, mostrando o tempo final e guardando o melhor tempo no `localStorage`.

~~~resposta
```trecho
let cronometro = 0, correndo = false, terminou = false;
let melhor = Number(localStorage.getItem("gemas.melhor")) || 0;

// no laço, depois de calcular "forca":
if (!correndo && !terminou && forca > 0.05) correndo = true;
if (correndo) cronometro += dt;

// quando pegar a gema, no lugar do textContent:
if (pegas === 8) {
  correndo = false;
  terminou = true;
  if (!melhor || cronometro < melhor) { melhor = cronometro; localStorage.setItem("gemas.melhor", String(melhor)); }
  document.getElementById("placar").textContent = `🎉 ${cronometro.toFixed(1)} s · melhor: ${melhor.toFixed(1)} s`;
} else {
  document.getElementById("placar").textContent = `💎 ${pegas}/8 · ${cronometro.toFixed(1)} s`;
}
```

Lembre de envolver o `localStorage` em `try/catch`, como no capítulo 10.
~~~
