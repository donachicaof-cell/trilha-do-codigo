# Parte 5 — Próximos passos {.part}

# Godot e Blender: o mesmo conhecimento em outras ferramentas

> [!OBJETIVOS]
> - Saber quando vale a pena sair do navegador para um motor de jogos
> - Reconhecer, no Godot, os conceitos que você já domina
> - Ler e escrever GDScript básico, comparando com JavaScript
> - Entender o caminho de um modelo do Blender até o seu jogo (`.glb`)
> - Planejar modelos *low poly* que rodam bem no celular

## 1. Por que ir além?

Com JavaScript, Canvas e Three.js você já faz jogos completos, que rodam em qualquer celular. Um **motor de jogos** (*game engine*) é útil quando o projeto cresce:

| Você quer... | Web (o que você já sabe) | Motor (Godot, Unity...) |
|---|---|---|
| Rodar no navegador de qualquer celular | ✅ Natural | Possível, com exportação para web |
| Editor visual para montar fases arrastando objetos | Você faz o seu (o mapa de texto) | ✅ Vem pronto |
| Física completa (empilhar, quicar, rolar) | Você programa ou usa biblioteca | ✅ Vem pronta |
| Animações de personagens, partículas, sombras avançadas | Dá trabalho | ✅ Ferramentas prontas |
| Publicar nas lojas de apps | Com Capacitor (capítulo 27) | ✅ Exportação direta (ainda exige as contas e, para iPhone, um Mac) |

Esta apostila apresenta o **Godot** porque ele é **gratuito e de código aberto** (licença MIT, a mesma do Three.js): sem taxas nem *royalties*, para sempre. E a linguagem dele, o **GDScript**, parece muito com Python.

> [!PONTE]
> Nada do que você aprendeu se perde. Laço do jogo, `dt`, vetores, colisão, estados, câmera, luz, hierarquia de objetos e design educativo funcionam do mesmo jeito em qualquer motor. Só mudam os nomes.

## 2. Godot: os mesmos conceitos, outros nomes

| Na apostila (Three.js) | No Godot 4 | Ideia |
|---|---|---|
| `Scene`, `Group`, `Object3D` com filhos | **Cena** feita de **nós** (*nodes*) em árvore | Hierarquia (capítulo 16) |
| `Mesh` (geometria + material) | `MeshInstance3D` | O que aparece |
| `PerspectiveCamera` | `Camera3D` | O olho |
| `DirectionalLight`, `PointLight` | `DirectionalLight3D`, `OmniLight3D` | Luzes (capítulo 15) |
| `setAnimationLoop((agora) => ...)` com `dt` | `func _process(delta):` | O laço (capítulo 5) |
| Colisão com a grade, distância | `CharacterBody3D` + `move_and_slide()`; `Area3D` | Colisão (capítulos 8 e 19) |
| `addEventListener(...)` | **Sinais** (*signals*): `body_entered.connect(...)` | Eventos |
| Botões e HUD em HTML | Nós de interface (`Control`, `Button`, `Label`) | Interface (capítulo 24) |
| `localStorage` | `FileAccess` em `user://` | Salvar progresso |
| y para cima, 1 unidade = 1 metro | **y para cima**, 1 unidade = 1 metro | Igual! |

### GDScript ao lado do JavaScript

O herói que anda com as setas (ou o joystick) e conta moedas:

```trecho
// JavaScript + Three.js
const VELOCIDADE = 4.5;
let moedas = 0;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  heroi.position.x += joy.x * VELOCIDADE * dt;
  heroi.position.z += joy.y * VELOCIDADE * dt;
  // ...colisão com a grade, feita por nós
});
```

```gdscript
# GDScript (Godot 4): script preso a um nó CharacterBody3D
extends CharacterBody3D

const VELOCIDADE = 4.5
var moedas = 0

func _physics_process(delta):
	var entrada = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	velocity.x = entrada.x * VELOCIDADE
	velocity.z = entrada.y * VELOCIDADE
	move_and_slide()   # anda e escorrega nas paredes: a colisão vem pronta
```

Repare nas semelhanças com o **Python** que você já conhece: blocos por **recuo** (tabulação), `func` no lugar de `def`, `var` para variáveis, `#` para comentários. E nas diferenças com o JavaScript: não há `{ }` nem `;`, e o `delta` (o nosso `dt`) já chega pronto.

Uma moeda que avisa quando é pega, usando **sinais**:

```gdscript
# script preso a um nó Area3D (a moeda)
extends Area3D

signal pegou

func _ready():
	body_entered.connect(_ao_encostar)

func _ao_encostar(corpo):
	if corpo.name == "Heroi":
		pegou.emit()
		queue_free()   # remove a moeda da cena
```

No JavaScript, isso seria a distância do capítulo 8 e um `e.visible = false`. No Godot, a área detecta o encontro e **emite um sinal**; quem estiver "ouvindo" (o placar, por exemplo) soma o ponto.

### Godot no celular?

- No **Android**, existe um **editor oficial do Godot** para Android: dá para criar projetos no próprio celular ou tablet, de preferência com teclado.
- Também há um **editor que roda no navegador**, útil para experimentar.
- No **iPhone**, não há editor oficial; o caminho é um computador.
- Para publicar na **web**, o Godot exporta o jogo como uma página HTML. Confira na documentação da versão que você usar como publicar no GitHub Pages.

> [!DICA]
> Bom primeiro projeto no Godot: refaça o **Labirinto das Moedas** (capítulo 19). Você já sabe **o que** ele precisa fazer; só vai aprender **onde** fica cada coisa no editor. Use a documentação oficial (que tem tradução para português) e o tutorial "Seu primeiro jogo 3D".

## 3. Blender: modelos 3D para os seus jogos

O **Blender** é um programa **gratuito e de código aberto** para modelar, pintar, animar e renderizar em 3D. Ele roda em computador (Windows, Mac, Linux); não há versão oficial para celular.

### O caminho de um modelo até o jogo

```texto
Blender                         arquivo            seu jogo
modelar → materiais → exportar  →  arvore.glb  →  GLTFLoader (capítulo 20)
                                               →  ou arrastar para o Godot
```

O formato **glTF** (`.gltf` ou `.glb`, a versão em um arquivo só) é chamado de "**JPEG do 3D**": leve, aberto e aceito pelo Three.js, pelo Godot e por quase todos os motores.

### Regras de ouro para modelos de jogo no celular

1. **Low poly** (poucos polígonos): formas simples e facetadas. Além de leve, é um estilo bonito e fácil de manter coerente.
2. **Escala**: 1 unidade do Blender = **1 metro**, a mesma regra do Three.js. Uma porta tem uns 2 m de altura; uma pessoa, 1,6 m.
3. **Aplique as transformações** antes de exportar (no Blender: *Object → Apply → All Transforms*, ou **Ctrl+A**), para o objeto não chegar no jogo esticado ou girado.
4. **Origem na base**: coloque o ponto de origem do objeto no chão, embaixo dele. Assim, `posicao.y = 0` deixa o objeto em pé no chão.
5. **Cores simples**: um material por cor (ou uma textura pequena com uma paleta de cores) pesa muito menos do que texturas grandes.
6. **Para cima**: no Blender, o eixo **z** aponta para cima; no Three.js e no Godot, é o **y**. O exportador de glTF converte sozinho (opção **+Y Up**, que já vem marcada).

### Sem computador? Ainda dá

- Monte objetos **com código**, juntando formas simples (como o robô do capítulo 16 e o labirinto do capítulo 19). Muitos jogos bonitos são feitos só assim.
- Use modelos prontos com **licença livre**. Procure por modelos "CC0" (domínio público) em bibliotecas de recursos para jogos. **Sempre confira a licença** e guarde de onde veio cada modelo.

## 4. Low poly ao vivo: quanto pesa cada forma?

Cada superfície 3D é feita de **triângulos**. Quanto mais triângulos, mais redonda a forma, e mais trabalho para o celular. Mexa no detalhe e veja a conta:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Low poly ao vivo</title>
<style>
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; background: #bfe3f2; }
  canvas { display: block; touch-action: none; }
  #painel { position: fixed; left: 8px; right: 8px; bottom: 8px; background: rgba(255,255,255,.92); border-radius: 14px; padding: 10px 12px; font-size: 15px; color: #222; }
  #painel label { display: flex; align-items: center; gap: 8px; margin: 4px 0; }
  #painel input[type=range] { flex: 1; }
  .linha { display: flex; gap: 16px; flex-wrap: wrap; }
  .linha label input { width: 22px; height: 22px; }
  #conta { font-weight: bold; margin-top: 4px; }
</style>
</head>
<body>
<div id="painel">
  <label>Detalhe <input id="detalhe" type="range" min="3" max="32" value="6"> <span id="nDet">6</span></label>
  <div class="linha">
    <label><input id="facetado" type="checkbox" checked> Facetado</label>
    <label><input id="aramado" type="checkbox"> Ver triângulos</label>
  </div>
  <div id="conta" aria-live="polite"></div>
</div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const cena = new THREE.Scene();
cena.background = new THREE.Color("#bfe3f2");
const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(3.2, 2.6, 4.2);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.target.set(0, 1, 0);
controles.enableDamping = true;
cena.add(new THREE.HemisphereLight("#ffffff", "#7a6a50", 1.4));
const sol = new THREE.DirectionalLight("#ffffff", 2);
sol.position.set(3, 5, 2);
cena.add(sol);

const chao = new THREE.Mesh(new THREE.CircleGeometry(4, 6), new THREE.MeshStandardMaterial({ color: "#7bc47f", flatShading: true }));
chao.rotation.x = -Math.PI / 2;
cena.add(chao);

const mats = {
  tronco: new THREE.MeshStandardMaterial({ color: "#8d5a3b" }),
  folhas: new THREE.MeshStandardMaterial({ color: "#2e8b57" }),
  pedra: new THREE.MeshStandardMaterial({ color: "#9aa0a6" }),
};
let modelo = null;

// "ruído" que depende só da posição: vértices repetidos andam igual e não abrem buracos
function ruido(x, y, z) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
}
function amassar(geo, forca) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + (ruido(x, y, z) - 0.5) * forca;
    p.setXYZ(i, x * k, y * k, z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

function montar(n) {
  if (modelo) {
    cena.remove(modelo);
    modelo.traverse((o) => o.geometry && o.geometry.dispose());   // libera a memória (capítulo 21)
  }
  modelo = new THREE.Group();
  const tronco = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.9, n), mats.tronco);
  tronco.position.y = 0.45;
  modelo.add(tronco);
  [[0.75, 1.0, 1.05], [0.6, 0.85, 1.6], [0.42, 0.7, 2.1]].forEach(([r, h, y]) => {
    const copa = new THREE.Mesh(new THREE.ConeGeometry(r, h, n), mats.folhas);
    copa.position.y = y;
    modelo.add(copa);
  });
  const detalhePedra = Math.max(0, Math.min(3, Math.floor((n - 3) / 7)));
  const pedra = new THREE.Mesh(amassar(new THREE.IcosahedronGeometry(0.4, detalhePedra), 0.35), mats.pedra);
  pedra.position.set(1.1, 0.25, 0.4);
  pedra.scale.y = 0.7;
  modelo.add(pedra);
  cena.add(modelo);
}

const $ = (id) => document.getElementById(id);
function atualizarMateriais() {
  for (const m of Object.values(mats)) {
    m.flatShading = $("facetado").checked;
    m.wireframe = $("aramado").checked;
    m.needsUpdate = true;
  }
}
$("detalhe").addEventListener("input", () => { $("nDet").textContent = $("detalhe").value; montar(Number($("detalhe").value)); });
$("facetado").addEventListener("change", atualizarMateriais);
$("aramado").addEventListener("change", atualizarMateriais);
montar(6);
atualizarMateriais();

function triangulos(obj) {
  let t = 0;
  obj.traverse((o) => {
    if (!o.geometry) return;
    const g = o.geometry;
    t += (g.index ? g.index.count : g.attributes.position.count) / 3;
  });
  return t;
}
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});
renderizador.setAnimationLoop(() => {
  controles.update();
  renderizador.render(cena, camera);
  const t = triangulos(modelo);
  $("conta").textContent = `Árvore + pedra: ${t.toLocaleString("pt-BR")} triângulos · uma floresta de 200: ${(t * 200).toLocaleString("pt-BR")}`;
});
</script>
</body>
</html>
```

Experimente:

- Com **detalhe 6** e **facetado**, a árvore e a pedra já ficam bonitas, no estilo *low poly*, com só **80** triângulos.
- Com **detalhe 32**, elas ficam mais redondas, mas com **640**, oito vezes mais. Uma floresta de 200 passa de **100 mil** triângulos, só de enfeite! E um personagem detalhado pode ter dezenas de milhares sozinho.
- Desligue **Facetado**: o mesmo modelo fica "liso", porque a luz é calculada suavizando entre os triângulos.

> [!DICA]
> Não existe um número mágico, mas uma boa meta para jogos de celular é ficar na casa das **dezenas de milhares** de triângulos visíveis ao mesmo tempo, não de milhões. Teste no celular mais simples que os alunos usam, como no capítulo 21. E lembre do `InstancedMesh`: 200 árvores iguais podem ser **uma** chamada de desenho.

```quiz
? No Godot, o que faz o papel do nosso `dt`?
- O `velocity`
+ O `delta`, que chega pronto em `_process(delta)` e `_physics_process(delta)`
- O `move_and_slide()`
> É o tempo desde o quadro anterior, em segundos, igualzinho ao `dt`.

? Qual formato de arquivo é o melhor para levar um modelo do Blender para o Three.js ou o Godot?
- .blend
- .png
+ .glb (glTF)
> O glTF é aberto, leve e aceito por quase todos os motores.

? O modelo chegou no jogo deitado e enorme. O que provavelmente faltou no Blender?
+ Aplicar as transformações e conferir a escala (1 unidade = 1 metro)
- Pintar com mais cores
- Usar mais triângulos
> Ctrl+A → All Transforms antes de exportar; e modele em metros.

? Por que preferir *low poly* em jogos de celular?
- Porque o celular não mostra formas redondas
+ Porque menos triângulos deixam o jogo leve, e o estilo facetado é bonito e coerente
- Porque o glTF só aceita poucos triângulos
> Leveza e estilo: os dois ajudam um jogo educativo a rodar em qualquer aparelho.
```

> [!RESUMO]
> - Motores como o Godot trazem editor visual, física e exportação; a web continua ótima para rodar em qualquer celular.
> - Godot: cena de nós = hierarquia; `_process(delta)` = laço com `dt`; sinais = eventos; y para cima.
> - GDScript lembra Python: recuo, `func`, `var`.
> - Blender → `.glb` → `GLTFLoader` ou Godot. Escala em metros, transformações aplicadas, origem na base, poucas cores.
> - *Low poly*: poucos triângulos, estilo bonito, jogo leve.

## Exercícios {.exercicios}

**1.** [[Fixação]] Para cada item do Labirinto das Moedas (capítulo 19), diga qual nó do Godot faria o papel dele: o herói, uma moeda, a câmera, o placar, uma parede.

~~~resposta
| No Labirinto (Three.js) | No Godot |
|---|---|
| Herói (esfera que anda e colide) | `CharacterBody3D` com um `MeshInstance3D` e um `CollisionShape3D` como filhos |
| Moeda (some ao encostar) | `Area3D` com `MeshInstance3D` e `CollisionShape3D`; sinal `body_entered` |
| Câmera que segue de cima | `Camera3D` (filha do herói ou movida por script) |
| Placar | Nó `Label` dentro de um `CanvasLayer` |
| Parede | `StaticBody3D` com `MeshInstance3D` e `CollisionShape3D` (ou um `GridMap`) |
~~~

**2.** [[Prática]] No Blender, as faces podem ter 3, 4 ou mais lados; para desenhar, tudo vira triângulo. Uma face de `n` lados vira `n − 2` triângulos. Escreva `contarTriangulos(faces)`, que recebe uma lista com o número de lados de cada face.

```inicio-js
function contarTriangulos(faces) {

}
```

```teste
igual(contarTriangulos([3, 3, 3]), 3, "só triângulos")
igual(contarTriangulos([4, 4, 4, 4, 4, 4]), 12, "um cubo: 6 quadrados")
igual(contarTriangulos([6, 6, 4, 4, 4, 4, 4, 4]), 20, "prisma hexagonal")
igual(contarTriangulos([]), 0, "nada")
```

~~~resposta
```js
function contarTriangulos(faces) {
  return faces.reduce((total, lados) => total + (lados - 2), 0);
}
```

O cubo tem 6 faces quadradas, cada uma com 2 triângulos: 12. O prisma de base hexagonal tem 2 hexágonos (4 triângulos cada) e 6 laterais quadradas (2 cada): 8 + 12 = 20.
~~~

**3.** [[Prática]] No Blender, o eixo **z** aponta para cima; no Three.js, é o **y**. O exportador de glTF converte um ponto `(x, y, z)` do Blender para `(x, z, −y)`. Escreva `blenderParaThree([x, y, z])`, que devolve o ponto convertido como array.

```inicio-js
function blenderParaThree([x, y, z]) {

}
```

```teste
igual(blenderParaThree([0, 1, 2]), [0, 2, -1], "2 m para cima continua para cima")
igual(blenderParaThree([1, 3, 0]), [1, 0, -3], "3 m para trás (y do Blender) vira −z")
igual(blenderParaThree([5, -2, 1]), [5, 1, 2], "um ponto qualquer")
```

~~~resposta
```js
function blenderParaThree([x, y, z]) {
  return [x, z, -y];
}
```

O "para cima" do Blender (z) vira o "para cima" do Three.js (y), e o "para a frente" do Blender (y) vira o −z, que é a direção para onde a câmera do Three.js olha.
~~~

**4.** [[Prática]] Escreva `cabeNoOrcamento(objetos, limite)`. Cada objeto tem `triangulos` (de um modelo) e `quantidade` (quantas cópias aparecem). Devolva `{ total, cabe }`, em que `cabe` é `true` se o total não passa do limite.

```inicio-js
function cabeNoOrcamento(objetos, limite) {

}
```

```teste
const cena = [{ nome: "árvore", triangulos: 200, quantidade: 100 }, { nome: "pedra", triangulos: 80, quantidade: 50 }, { nome: "herói", triangulos: 3000, quantidade: 1 }]
igual(cabeNoOrcamento(cena, 50000), { total: 27000, cabe: true }, "cena leve")
igual(cabeNoOrcamento(cena, 20000), { total: 27000, cabe: false }, "passou do limite")
igual(cabeNoOrcamento([], 100), { total: 0, cabe: true }, "cena vazia")
```

~~~resposta
```js
function cabeNoOrcamento(objetos, limite) {
  const total = objetos.reduce((soma, o) => soma + o.triangulos * o.quantidade, 0);
  return { total, cabe: total <= limite };
}
```

Uma ficha de orçamento assim, feita **antes** de modelar, evita descobrir no fim que o jogo trava no celular dos alunos.
~~~

**5.** [[Desafio]] Escolha **um** caminho:

a) **Godot**: refaça o Labirinto das Moedas (capítulo 19) no Godot, com herói, paredes, 3 moedas, placar e bandeira de chegada. Exporte para web e publique.

b) **Blender**: modele uma árvore e uma pedra *low poly* (menos de 300 triângulos cada), exporte como `.glb` e abra no visualizador do capítulo 20. Depois, coloque 50 árvores no labirinto com `InstancedMesh`.

~~~resposta
**Caminho a**, roteiro:

1. Nova cena 3D com um `Node3D` raiz chamado `Fase`.
2. Chão: `MeshInstance3D` com `PlaneMesh` e um `StaticBody3D` com `CollisionShape3D` (`BoxShape3D` fino).
3. Paredes: uma cena `Parede.tscn` (`StaticBody3D` + malha `BoxMesh` + colisão) instanciada várias vezes; ou um script que lê o mesmo mapa de texto do capítulo 19 e cria as paredes no `_ready()`, como no JavaScript.
4. Herói: `CharacterBody3D` com o script da seção 2 deste capítulo.
5. Moedas: cena `Moeda.tscn` (`Area3D`) com o script de sinal; o nó `Fase` conecta o sinal `pegou` de cada moeda a uma função que soma no `Label` do placar.
6. Câmera: `Camera3D` como filha do herói, acima e atrás, olhando para baixo.
7. Exporte em *Projeto → Exportar → Web*.

**Caminho b**, conferência: no Blender, o painel de estatísticas da janela 3D mostra o número de triângulos (ative *Statistics* nas opções de sobreposição). No jogo, use o `InstancedMesh` do capítulo 21 com a geometria e o material do modelo carregado (`gltf.scene.getObjectByProperty("isMesh", true)`).
~~~

# Criando jogos com a ajuda de IA

> [!OBJETIVOS]
> - Saber em que a inteligência artificial ajuda (e em que atrapalha) na criação de jogos
> - Escrever pedidos (*prompts*) claros, com contexto, restrições e critérios de aceite
> - Usar a IA para gerar bancos de perguntas, e **conferir** tudo com código e com olhos humanos
> - Depurar erros com ajuda da IA sem perder o controle do projeto
> - Cuidar de licenças, privacidade e honestidade

## 1. A IA é uma assistente, e você é quem dirige

Ferramentas de IA conversacional escrevem código, explicam erros, sugerem ideias e geram textos. Elas aceleram muito o trabalho, **se** você souber o que está pedindo e **conferir** o que recebe. Esta apostila inteira foi pensada para isso: você entende laço, colisão, câmera, estados e design educativo; então consegue **dirigir** a IA e **avaliar** o que ela entrega.

| A IA ajuda muito em... | A IA costuma errar em... |
|---|---|
| Explicar um erro e sugerir causas | Fatos (inventa dados com toda a confiança: a "alucinação") |
| Escrever um primeiro rascunho de código | Versões de bibliotecas (usa funções antigas ou que não existem) |
| Transformar uma ideia em lista de tarefas | Jogos grandes de uma vez só (o código vira uma bagunça) |
| Gerar muitas variações (perguntas, nomes, fases) | Contas e lógica sutil (às vezes erra a própria tabuada) |
| Revisar textos, acessibilidade e clareza | Saber o que funciona com **os seus** alunos |

> [!ATENCAO]
> Um exemplo real: o Three.js muda com o tempo, e uma IA treinada com código antigo pode sugerir funções que já foram removidas ou estão ultrapassadas (como o `THREE.Clock`, que nesta versão está marcado como ultrapassado e mostra um aviso; por isso a apostila usa `performance.now()`). Diga sempre a **versão** que você usa e, se aparecer um aviso ou erro, mostre-o para a IA.

## 2. As ferramentas

As ferramentas mudam rápido; os nomes e planos abaixo são os de quando esta apostila foi escrita. Confira sempre o site oficial.

**Assistentes de conversa** (funcionam no navegador e em apps de celular): **Claude** (Anthropic), **ChatGPT** (OpenAI), **Gemini** (Google) e **Copilot** (Microsoft), entre outros. Todos têm **versão gratuita com limites** de uso; os **planos pagos** dão mais uso, modelos mais fortes e recursos extras.

**Agentes de programação**: em vez de só conversar, eles **leem o projeto inteiro, editam arquivos, rodam comandos e testes**. Exemplos: **Claude Code** (Anthropic), **Codex** (OpenAI) e o **GitHub Copilot**. Alguns funcionam a partir do navegador ou do app do celular, trabalhando num repositório do GitHub, e outros no computador. Normalmente fazem parte de planos pagos, às vezes com uma cota gratuita.

Um jeito prático de combinar:

| Etapa | Ferramenta gratuita costuma bastar? |
|---|---|
| Ideias, ficha de design, lista de tarefas | ✅ Sim |
| Explicar um erro, um trecho de código ou um conceito | ✅ Sim |
| Gerar um banco de perguntas (que você vai conferir) | ✅ Sim |
| Escrever um jogo de um arquivo, passo a passo | ✅ Geralmente sim |
| Mexer num projeto com muitos arquivos, rodar testes, abrir *pull requests* | Um agente de programação (plano pago) ajuda muito |

## 3. O pedido bom: contexto, objetivo, restrições, formato, critérios

Compare:

```prompt
faz um jogo de tabuada 3d
```

```prompt
CONTEXTO: Dou aula e estou aprendendo a programar jogos. Sei JavaScript
básico e Three.js. Meu jogo vai rodar no celular dos alunos (3º ao 5º ano).

OBJETIVO: Um labirinto 3D visto de cima, em que portas só abrem quando o
aluno acerta uma multiplicação da tabuada.

RESTRIÇÕES:
- Um único arquivo HTML, com Three.js 0.187 por import map ("three").
- Controle por joystick na tela (toque) e pelas setas do teclado.
- Laço com renderer.setAnimationLoop e dt calculado com performance.now().
- Não use THREE.Clock nem bibliotecas além do Three.js.
- Botões com pelo menos 44 px; textos em português do Brasil.
- Não colete nenhum dado; o recorde fica no localStorage.

FORMATO: Primeiro, me explique em tópicos como vai organizar o código.
Espere eu aprovar. Depois, mande o código completo, com comentários curtos.

CRITÉRIOS DE ACEITE:
- Errar mostra a conta certa e uma dica; o aluno nunca fica preso.
- O tempo para enquanto a pergunta está aberta.
- Ao chegar à bandeira, mostra tempo, acertos e as contas erradas.
```

O segundo pedido dá à IA tudo o que ela não tem como adivinhar. Repare também no **"espere eu aprovar"**: você confere o plano antes de receber 300 linhas.

Monte o seu pedido aqui. A ferramenta junta as partes; depois é só copiar e colar na IA que você usa:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Montador de pedidos</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px; font-family: system-ui, sans-serif; background: #f4f1ff; color: #222; font-size: 16px; }
  label { display: block; font-weight: 600; margin: 10px 0 3px; }
  small { font-weight: normal; color: #555; }
  textarea, select { width: 100%; font: inherit; font-size: 15px; padding: 8px; border: 1px solid #b9b0d9; border-radius: 10px; background: #fff; }
  textarea { min-height: 64px; }
  .marcas label { display: flex; gap: 8px; align-items: flex-start; font-weight: normal; margin: 6px 0; }
  .marcas input { width: 20px; height: 20px; flex: none; }
  #saida { min-height: 220px; font: 13px/1.45 ui-monospace, monospace; background: #fffdf5; }
  #nota { font-size: 14px; color: #1e7e4f; min-height: 1.2em; }
  button { font: inherit; min-height: 44px; padding: 0 16px; border-radius: 10px; border: 0; background: #5b3cc4; color: #fff; margin: 8px 0; }
</style>
</head>
<body>
<label for="tipo">Que tipo de ajuda?</label>
<select id="tipo">
  <option value="criar">Criar um jogo (ou parte dele)</option>
  <option value="erro">Entender e corrigir um erro</option>
  <option value="perguntas">Gerar um banco de perguntas</option>
  <option value="explicar">Explicar um código</option>
</select>
<label for="contexto">Contexto <small>(quem é você, o que já sabe, quem vai jogar)</small></label>
<textarea id="contexto">Estou aprendendo a criar jogos com JavaScript e Three.js. O jogo é para alunos do 5º ano e roda no celular.</textarea>
<label for="objetivo">Objetivo <small>(o que você quer, em uma ou duas frases)</small></label>
<textarea id="objetivo">Um jogo em que o aluno toca nos planetas do Sistema Solar em ordem, a partir do Sol.</textarea>
<div class="marcas">
  <label style="font-weight:600;margin-top:10px">Restrições</label>
  <label><input type="checkbox" class="r" checked>Um único arquivo HTML, com Three.js 0.187 por import map ("three").</label>
  <label><input type="checkbox" class="r" checked>Laço com renderer.setAnimationLoop e dt calculado com performance.now(); não use THREE.Clock.</label>
  <label><input type="checkbox" class="r" checked>Controles por toque (e teclado como extra); botões com pelo menos 44 px.</label>
  <label><input type="checkbox" class="r" checked>Textos em português do Brasil, adequados à idade.</label>
  <label><input type="checkbox" class="r" checked>Não colete nenhum dado pessoal; use só o localStorage.</label>
  <label><input type="checkbox" class="r">Não use nenhuma biblioteca além do Three.js.</label>
  <label><input type="checkbox" class="r">Explique cada parte para eu aprender, não só entregue o código.</label>
</div>
<label for="extra">Detalhes <small>(cole aqui o erro, o código ou o formato desejado)</small></label>
<textarea id="extra"></textarea>
<label for="aceite">Critérios de aceite <small>(como você vai saber que ficou bom)</small></label>
<textarea id="aceite">Errar mostra qual planeta foi tocado e qual era o certo. Funciona em pé no celular.</textarea>
<button id="copiar">Copiar o pedido</button>
<div id="nota" aria-live="polite"></div>
<textarea id="saida" readonly aria-label="Pedido pronto"></textarea>
<script>
const $ = (id) => document.getElementById(id);
const FORMATOS = {
  criar: "FORMATO: Primeiro, explique em tópicos como vai organizar o código e espere eu aprovar. Depois, mande o código completo, com comentários curtos.",
  erro: "FORMATO: Primeiro, explique a CAUSA do erro com palavras simples. Depois, mostre só as linhas que mudam, dizendo onde ficam. Não reescreva o arquivo inteiro.",
  perguntas: 'FORMATO: Responda SOMENTE com um array JSON, sem texto antes ou depois. Cada item: {"enunciado": "...", "opcoes": ["...", "...", "...", "..."], "certa": índice de 0 a 3, "explicacao": "..."}. As opções erradas devem ser erros comuns de alunos. Não invente fatos: se não tiver certeza, deixe a pergunta de fora.',
  explicar: "FORMATO: Explique o código parte por parte, como para quem está aprendendo. Aponte o que poderia dar errado e sugira uma pergunta para eu testar se entendi.",
};
function montar() {
  const restr = [...document.querySelectorAll(".r")].filter((c) => c.checked).map((c) => "- " + c.parentElement.textContent.trim());
  const partes = [
    "CONTEXTO: " + $("contexto").value.trim(),
    "OBJETIVO: " + $("objetivo").value.trim(),
    restr.length ? "RESTRIÇÕES:\n" + restr.join("\n") : "",
    $("extra").value.trim() ? "DETALHES:\n" + $("extra").value.trim() : "",
    FORMATOS[$("tipo").value],
    $("aceite").value.trim() ? "CRITÉRIOS DE ACEITE: " + $("aceite").value.trim() : "",
  ];
  $("saida").value = partes.filter(Boolean).join("\n\n");
  const faltas = [];
  if ($("contexto").value.trim().length < 20) faltas.push("conte mais sobre o contexto");
  if ($("objetivo").value.trim().length < 15) faltas.push("descreva melhor o objetivo");
  if ($("tipo").value === "erro" && !$("extra").value.trim()) faltas.push("cole a mensagem de erro e o trecho do código");
  $("nota").textContent = faltas.length ? "Dica: " + faltas.join("; ") + "." : "✓ Pedido completo.";
  $("nota").style.color = faltas.length ? "#b3261e" : "#1e7e4f";
}
document.querySelectorAll("textarea, select, input").forEach((el) => el.addEventListener("input", montar));
$("copiar").onclick = () => {
  const manual = () => { $("saida").focus(); $("saida").select(); $("nota").textContent = "Texto selecionado: use Copiar do teclado."; };
  if (navigator.clipboard) navigator.clipboard.writeText($("saida").value).then(() => ($("nota").textContent = "Copiado ✓ Agora cole na IA."), manual);
  else manual();
};
montar();
</script>
</body>
</html>
```

## 4. O fluxo de trabalho que funciona

1. **Você faz a ficha de design** (capítulo 22). A IA pode dar ideias, mas o objetivo de aprendizagem é seu.
2. **Peça em passos pequenos**: primeiro a cena e o herói andando; depois as paredes; depois as portas; depois as perguntas. Teste cada passo antes do próximo.
3. **Salve antes de mudar**: use o Git (ou, no mínimo, uma cópia do arquivo) **antes** de colar um código grande da IA. Se piorar, você volta.
4. **Rode e teste de verdade**: no palco, na Oficina, no celular. Para funções puras, escreva testes como os desta apostila (`igual`, `perto`) e peça para a IA passar neles.
5. **Peça explicações**: "explique esta linha", "por que você usou `Set` aqui?". Se você não entende uma parte, ainda não terminou.
6. **Revise o conteúdo como professor**: cada fato, cada conta, cada explicação.

> [!DICA]
> Um bom hábito para aprender **com** a IA, e não só usar: tente resolver sozinho por uns 15 minutos; depois, peça uma **dica**, não a resposta. Só então peça a solução, e compare com a sua.

### Depurando com a IA

Mande sempre as três coisas:

```prompt
O QUE EU ESPERAVA: a porta descer quando acerto a conta.
O QUE ACONTECE: a janela fecha, mas a porta continua lá e não consigo passar.
O ERRO NO CONSOLE: (nenhum)
O TRECHO: (cole a função responder e o laço do jogo)
Explique a causa antes de corrigir.
```

## 5. Banco de perguntas com IA: gere, depois **confira**

A IA é ótima para criar **muitas** perguntas com alternativas erradas plausíveis. Mas ela pode inventar fatos, errar contas e repetir alternativas. Por isso, o fluxo é sempre:

1. Peça no **formato JSON** (o montador acima, no tipo "Gerar um banco de perguntas", já faz isso).
2. Rode uma **conferência automática** (estrutura e, quando der, as contas).
3. Faça a **revisão humana** de cada fato.

Cole aqui um JSON de perguntas (pode ser o que veio da IA) e confira a estrutura. Para contas de multiplicação no formato "7 × 8", ele também confere a resposta:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Conferidor de perguntas</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px; font-family: system-ui, sans-serif; background: #f2f7f4; color: #222; font-size: 15px; }
  textarea { width: 100%; min-height: 170px; font: 13px/1.4 ui-monospace, monospace; border: 1px solid #9cbfab; border-radius: 10px; padding: 8px; }
  button { font: inherit; font-size: 16px; min-height: 44px; padding: 0 16px; border-radius: 10px; border: 0; background: #1e7e4f; color: #fff; margin: 8px 8px 8px 0; }
  button.sec { background: #fff; color: #1e7e4f; border: 1px solid #1e7e4f; }
  .item { background: #fff; border-radius: 10px; padding: 8px 10px; margin: 6px 0; border-left: 6px solid #1e7e4f; }
  .item.ruim { border-left-color: #b3261e; }
  .item b { display: block; }
  .prob { color: #b3261e; }
  #geral { font-weight: bold; font-size: 16px; margin-top: 6px; }
</style>
</head>
<body>
<textarea id="entrada" aria-label="JSON das perguntas"></textarea>
<button id="conferir">Conferir</button><button class="sec" id="exemplo">Carregar exemplo com erros</button>
<div id="geral" aria-live="polite"></div>
<div id="lista"></div>
<script>
const EXEMPLO = `Claro! Aqui estão as perguntas:
\`\`\`json
[
  {"enunciado": "Quanto é 7 × 8?", "opcoes": ["54", "56", "15", "63"], "certa": 1, "explicacao": "7 × 8 = 56."},
  {"enunciado": "Quanto é 6 × 9?", "opcoes": ["54", "56", "45", "63"], "certa": 1, "explicacao": "6 × 9 = 56."},
  {"enunciado": "Qual é o maior planeta?", "opcoes": ["Júpiter", "Saturno", "Júpiter", "Terra"], "certa": 0, "explicacao": "Júpiter é o maior."},
  {"enunciado": "", "opcoes": ["1", "2", "3", "4"], "certa": 7}
]
\`\`\``;
// a IA costuma colocar texto antes e depois: pega do primeiro [ até o último ]
function extrairJSON(texto) {
  const i = texto.indexOf("["), f = texto.lastIndexOf("]");
  if (i < 0 || f < i) throw new Error("não achei uma lista [ ... ] no texto");
  return JSON.parse(texto.slice(i, f + 1));
}
function problemas(p) {
  const lista = [];
  if (!p || typeof p !== "object") return ["não é um objeto"];
  if (!p.enunciado || !String(p.enunciado).trim()) lista.push("enunciado vazio");
  if (!Array.isArray(p.opcoes) || p.opcoes.length !== 4) lista.push("precisa de exatamente 4 opções");
  else if (new Set(p.opcoes.map(String)).size !== p.opcoes.length) lista.push("opções repetidas");
  if (!Number.isInteger(p.certa) || p.certa < 0 || p.certa > 3) lista.push("'certa' precisa ser 0, 1, 2 ou 3");
  if (!p.explicacao || !String(p.explicacao).trim()) lista.push("falta a explicação");
  const conta = /(\d+)\s*[×x*]\s*(\d+)/.exec(p.enunciado || "");
  if (conta && Array.isArray(p.opcoes) && Number.isInteger(p.certa)) {
    const certo = Number(conta[1]) * Number(conta[2]);
    if (Number(p.opcoes[p.certa]) !== certo) lista.push(`a alternativa marcada como certa é ${p.opcoes[p.certa]}, mas ${conta[1]} × ${conta[2]} = ${certo}`);
    const numExp = /=\s*(\d+)/.exec(p.explicacao || "");
    if (numExp && Number(numExp[1]) !== certo) lista.push(`a explicação diz ${numExp[1]}, mas o certo é ${certo}`);
  }
  return lista;
}
function conferir() {
  const lista = document.getElementById("lista"), geral = document.getElementById("geral");
  lista.replaceChildren();
  let perguntas;
  try { perguntas = extrairJSON(document.getElementById("entrada").value); }
  catch (e) { geral.textContent = "❌ JSON inválido: " + e.message; geral.style.color = "#b3261e"; return; }
  if (!Array.isArray(perguntas)) { geral.textContent = "❌ Esperava uma lista [ ... ]"; return; }
  let ruins = 0;
  perguntas.forEach((p, i) => {
    const ps = problemas(p);
    if (ps.length) ruins++;
    const d = document.createElement("div");
    d.className = "item" + (ps.length ? " ruim" : "");
    const t = document.createElement("b");
    t.textContent = `${i + 1}. ${(p && p.enunciado) || "(sem enunciado)"}`;
    d.append(t);
    const r = document.createElement("div");
    r.className = ps.length ? "prob" : "";
    r.textContent = ps.length ? "⚠ " + ps.join("; ") : "✓ estrutura certa (confira o fato!)";
    d.append(r);
    lista.append(d);
  });
  geral.style.color = ruins ? "#b3261e" : "#1e7e4f";
  geral.textContent = `${perguntas.length} perguntas · ${ruins} com problemas`;
}
document.getElementById("conferir").onclick = conferir;
document.getElementById("exemplo").onclick = () => { document.getElementById("entrada").value = EXEMPLO; conferir(); };
</script>
</body>
</html>
```

Toque em **Carregar exemplo com erros**: repare que a IA "inventada" do exemplo errou 6 × 9 (e a explicação também), repetiu Júpiter nas opções e deixou uma pergunta sem enunciado e sem explicação. Erros assim aparecem de verdade.

> [!ATENCAO]
> O conferidor só pega erros de **estrutura** e de **conta**. Ele não sabe se "Saturno é menos denso que a água" é verdade (é!). **Fatos** precisam de revisão humana, com fontes confiáveis: livro didático, sites de instituições científicas e educacionais.

## 6. Arte, sons e modelos com IA

Também existem ferramentas que geram **imagens**, **sons**, **músicas** e até **modelos 3D** a partir de texto. Podem ajudar a fazer protótipos e ilustrações. Cuidados:

- **Leia os termos de uso** da ferramenta: alguns não permitem uso comercial ou exigem atribuição.
- **Não peça cópias** de personagens, jogos, marcas ou do estilo de artistas específicos. Crie o seu.
- Modelos 3D gerados costumam ter **triângulos demais** para celular: confira com a ideia do capítulo 28 e simplifique.
- Guarde num arquivo `CREDITOS.txt` de onde veio cada recurso (feito por você, gerado com qual ferramenta, ou baixado com qual licença).

## 7. Ética e cuidados

- **Privacidade (LGPD)**: nunca cole na IA nomes, notas, fotos, laudos ou qualquer dado de alunos. Para testar, use dados inventados ("Aluno A", "Aluno B").
- **Segredos**: nunca cole senhas ou chaves de API.
- **Honestidade**: se a IA ajudou a fazer o jogo, diga isso (nos créditos, para a escola). É o mesmo que você espera dos alunos.
- **Originalidade**: use a IA para criar algo **seu**, não para refazer um jogo existente com outro nome.
- **Responsabilidade**: o jogo é seu. Se a IA errou um fato e ele foi para a sala de aula, o erro também é seu. Confira.
- **Aprendizado**: a IA escreve código, mas quem entende o código consegue consertar, melhorar e ensinar. Continue aprendendo os fundamentos; é por causa deles que você consegue dirigir a IA.

```quiz
? A IA sugeriu usar uma função do Three.js que dá erro dizendo que não existe. O que fazer?
- Desistir do Three.js
+ Dizer a versão que você usa, mostrar a mensagem de erro e pedir uma alternativa atual
- Copiar o código de novo, igualzinho
> IAs às vezes usam funções antigas. Versão + erro = resposta melhor.

? Qual pedido tende a dar o melhor resultado?
- "faz um jogo"
- "faz um jogo muito bom e bonito"
+ Um pedido com contexto, objetivo, restrições, formato e critérios de aceite
> A IA não adivinha o que você não disse.

? A IA gerou 50 perguntas de ciências em JSON. Qual é o próximo passo?
- Publicar direto
+ Conferir a estrutura com código e revisar cada fato com fontes confiáveis
- Pedir mais 50
> A IA pode inventar fatos com toda a confiança.

? Você quer que a IA ajude a entender por que a nota dos alunos não salva. O que NÃO colar no pedido?
- O trecho do código que salva
- A mensagem de erro
+ Os nomes e as notas reais dos alunos
> Use dados inventados. Dados de alunos são pessoais e protegidos pela LGPD.
```

> [!RESUMO]
> - A IA acelera, mas quem dirige é você: ficha de design, passos pequenos, testes, explicações.
> - Pedido bom = contexto + objetivo + restrições (versões!) + formato + critérios de aceite.
> - Salve (Git ou cópia) antes de colar mudanças grandes.
> - Bancos de perguntas: gere em JSON, confira com código, revise cada fato.
> - Arte e modelos gerados: termos de uso, originalidade, créditos, poucos triângulos.
> - Nunca cole dados de alunos nem senhas; seja transparente sobre o uso de IA.

## Exercícios {.exercicios}

**1.** [[Fixação]] Reescreva este pedido fraco usando as cinco partes (contexto, objetivo, restrições, formato, critérios de aceite): *"cria um jogo de frações"*.

~~~resposta
Um exemplo (o seu pode ser diferente):

```prompt
CONTEXTO: Dou aula para o 4º ano e estou aprendendo a fazer jogos com
JavaScript e Canvas. O jogo vai rodar no celular, em sala, sem internet garantida.

OBJETIVO: Um jogo em que o aluno enche um copo até a fração pedida (1/2, 1/4,
3/4, 1/3, 2/3) segurando o dedo na tela e soltando no ponto certo.

RESTRIÇÕES:
- Um único arquivo HTML com Canvas 2D, sem bibliotecas.
- Laço com requestAnimationFrame e dt.
- Toque para jogar; botões grandes; textos em português do Brasil.
- Sem coleta de dados; recorde no localStorage.

FORMATO: Primeiro, o plano em tópicos (espere minha aprovação).
Depois, o código completo com comentários curtos.

CRITÉRIOS DE ACEITE:
- Mostra quão perto o aluno chegou, em fração e em porcentagem.
- Nas 3 primeiras rodadas aparecem marcas de ajuda; depois somem.
- Errar por muito mostra a fração certa desenhada no copo.
```
~~~

**2.** [[Prática]] Escreva `problemasDaPergunta(p)`, que confere uma pergunta gerada por IA e devolve a lista de problemas, **nesta ordem**:
- enunciado vazio ou ausente → `"enunciado vazio"`
- `opcoes` não é um array com exatamente 4 itens → `"precisa de 4 opções"`
- (se tiver 4) há opções repetidas → `"opções repetidas"`
- `certa` não é inteiro de 0 a 3 → `"certa inválida"`
- explicação vazia ou ausente → `"sem explicação"`

```inicio-js
function problemasDaPergunta(p) {
  const lista = [];

  return lista;
}
```

```teste
const boa = { enunciado: "Qual é o maior planeta?", opcoes: ["Terra", "Júpiter", "Marte", "Vênus"], certa: 1, explicacao: "Júpiter é o maior." }
igual(problemasDaPergunta(boa), [], "pergunta boa")
igual(problemasDaPergunta({ ...boa, opcoes: ["Terra", "Júpiter", "Terra", "Vênus"] }), ["opções repetidas"], "repetidas")
igual(problemasDaPergunta({ ...boa, opcoes: ["Terra", "Júpiter"] }), ["precisa de 4 opções"], "poucas opções")
igual(problemasDaPergunta({ ...boa, certa: 4 }), ["certa inválida"], "índice fora")
igual(problemasDaPergunta({ ...boa, certa: "1" }), ["certa inválida"], "índice em texto")
igual(problemasDaPergunta({ opcoes: [] }), ["enunciado vazio", "precisa de 4 opções", "certa inválida", "sem explicação"], "quase vazia")
```

~~~resposta
```js
function problemasDaPergunta(p) {
  const lista = [];
  if (!p.enunciado || !p.enunciado.trim()) lista.push("enunciado vazio");
  if (!Array.isArray(p.opcoes) || p.opcoes.length !== 4) lista.push("precisa de 4 opções");
  else if (new Set(p.opcoes).size !== 4) lista.push("opções repetidas");
  if (!Number.isInteger(p.certa) || p.certa < 0 || p.certa > 3) lista.push("certa inválida");
  if (!p.explicacao || !p.explicacao.trim()) lista.push("sem explicação");
  return lista;
}
```

O `Set` guarda só valores diferentes: se o tamanho dele for menor que 4, alguma opção se repetiu. `Number.isInteger("1")` é `false`, o que pega o índice que veio como texto.
~~~

**3.** [[Prática]] A IA gerou contas da tabuada no formato `{ a, b, resposta }`. Escreva `contasErradas(lista)`, que devolve só as contas em que `a × b` **não** é igual a `resposta`.

```inicio-js
function contasErradas(lista) {

}
```

```teste
const geradas = [{ a: 7, b: 8, resposta: 56 }, { a: 6, b: 9, resposta: 56 }, { a: 9, b: 9, resposta: 81 }, { a: 8, b: 7, resposta: 54 }]
igual(contasErradas(geradas), [{ a: 6, b: 9, resposta: 56 }, { a: 8, b: 7, resposta: 54 }], "duas erradas")
igual(contasErradas([{ a: 2, b: 3, resposta: 6 }]), [], "todas certas")
igual(contasErradas([]), [], "lista vazia")
```

~~~resposta
```js
function contasErradas(lista) {
  return lista.filter(({ a, b, resposta }) => a * b !== resposta);
}
```

Cinco segundos de código evitam que uma conta errada chegue à sala de aula.
~~~

**4.** [[Prática]] IAs costumam responder com texto antes e depois do JSON (e às vezes com marcações como ` ```json `). Escreva `extrairLista(texto)`: pega do **primeiro** `[` até o **último** `]` e transforma com `JSON.parse`. Se não houver `[` e `]`, devolva `null`.

```inicio-js
function extrairLista(texto) {

}
```

```teste
igual(extrairLista('Aqui está:\n```json\n[{"a": 1}, {"a": 2}]\n```\nEspero ter ajudado!'), [{ a: 1 }, { a: 2 }], "com texto em volta")
igual(extrairLista("[1, 2, [3, 4]]"), [1, 2, [3, 4]], "lista dentro de lista")
igual(extrairLista("Não consegui gerar."), null, "sem lista")
```

~~~resposta
```js
function extrairLista(texto) {
  const inicio = texto.indexOf("["), fim = texto.lastIndexOf("]");
  if (inicio < 0 || fim < inicio) return null;
  return JSON.parse(texto.slice(inicio, fim + 1));
}
```

Se o texto entre os colchetes não for um JSON válido, o `JSON.parse` lança um erro. Num app, use `try { ... } catch (e) { ... }` para mostrar uma mensagem amigável, como faz o conferidor da seção 5.
~~~

**5.** [[Desafio]] Crie um jogo educativo **com** a ajuda de uma IA, seguindo o fluxo da seção 4, e mantenha um **diário de bordo** curto: para cada passo, anote o pedido que fez, o que veio, o que você conferiu ou mudou, e o que aprendeu. No fim, escreva os créditos (incluindo o uso de IA) e passe pela lista de lançamento do capítulo 27.

~~~resposta
Modelo de diário:

```texto
JOGO: ____________   PÚBLICO: ________   OBJETIVO: _______________________

PASSO 1 · data
Pedido (resumo): pedi a cena com chão, câmera de cima e o herói andando por toque.
O que veio: arquivo de 80 linhas; usava THREE.Clock.
O que conferi/mudei: troquei pelo dt com performance.now() (capítulo 5); testei no celular.
O que aprendi: a IA pode usar funções antigas; sempre dizer a versão.

PASSO 2 · data
...

CRÉDITOS
Ideia, design e revisão do conteúdo: (seu nome ou do grupo)
Código: escrito com ajuda de (ferramenta de IA), revisado e testado por (você)
Three.js: licença MIT
Sons: gerados no próprio jogo com Web Audio
```

O diário mostra o seu raciocínio: é ótimo para portfólio e para explicar o projeto à escola.
~~~

# Glossário {.nonum}

Os termos mais usados na apostila, em ordem alfabética. Toque no número para ir ao capítulo em que o assunto aparece.

- **Alucinação**: Quando uma IA inventa um fato ou uma função com toda a confiança. Capítulo [29](#cap-29).
- **Andaime** (*scaffolding*): Ajuda que vai sendo retirada conforme o aluno aprende. Capítulo [22](#cap-22).
- **Array**: Lista de valores: `[1, 2, 3]`. Capítulo [2](#cap-2).
- **Caixas de Leitner**: Revisão espaçada: o que você erra volta mais vezes. Capítulo [23](#cap-23).
- **Cache**: Depósito de arquivos no aparelho, usado para abrir sem internet. Capítulo [27](#cap-27).
- **Câmera**: O "olho" da cena 3D; define o que aparece na tela. Capítulos [14](#cap-14), [17](#cap-17).
- **Canvas**: Elemento HTML em que se desenha com código, pixel a pixel. Capítulo [4](#cap-4).
- **CanvasTexture**: Textura feita a partir de um desenho em canvas. Capítulo [20](#cap-20).
- **Classe**: Molde para criar objetos parecidos: `class Inimigo { ... }`. Capítulo [2](#cap-2).
- **Colisão**: Descobrir se duas coisas se encostam (círculos, retângulos, grade). Capítulos [8](#cap-8), [19](#cap-19).
- **Delta time (`dt`)**: Tempo desde o quadro anterior, em segundos; deixa o movimento igual em qualquer celular. Capítulo [5](#cap-5).
- **devicePixelRatio**: Quantos pixels reais há em cada pixel CSS; usado para desenhar nítido. Capítulo [13](#cap-13).
- **Estado**: Em que "tela" o jogo está (menu, jogando, pausa, fim). Capítulo [9](#cap-9).
- **Feedback** (retorno): Resposta do jogo à ação do jogador; no educativo, deve ensinar. Capítulo [22](#cap-22).
- **Fisher-Yates**: Algoritmo para embaralhar uma lista de forma justa. Capítulo [23](#cap-23).
- **Função pura**: Função que só depende do que recebe e só devolve um resultado. Capítulo [26](#cap-26).
- **Game loop** (laço do jogo): Repetição de atualizar e desenhar, dezenas de vezes por segundo. Capítulo [5](#cap-5).
- **GDScript**: Linguagem do Godot, parecida com Python. Capítulo [28](#cap-28).
- **Geometria**: A forma de um objeto 3D (cubo, esfera, plano...). Capítulo [15](#cap-15).
- **glTF / .glb**: Formato aberto de modelos 3D, o "JPEG do 3D". Capítulos [20](#cap-20), [28](#cap-28).
- **Godot**: Motor de jogos gratuito e de código aberto. Capítulo [28](#cap-28).
- **Gravidade**: Aceleração para baixo somada à velocidade a cada quadro. Capítulo [7](#cap-7).
- **Hierarquia**: Objetos dentro de objetos: o filho acompanha o pai. Capítulo [16](#cap-16).
- **HUD**: Informações sobre o jogo na tela: pontos, vidas, tempo. Capítulo [24](#cap-24).
- **Import map**: Lista que diz ao navegador onde achar módulos como `"three"`. Capítulo [27](#cap-27).
- **InstancedMesh**: Muitas cópias de um objeto desenhadas de uma vez só. Capítulo [21](#cap-21).
- **Integração intrínseca**: Quando a ação do jogo é o próprio conteúdo a aprender. Capítulo [22](#cap-22).
- **Interpolação (`lerp`)**: Ir de um valor a outro aos poucos; deixa a câmera suave. Capítulos [3](#cap-3), [17](#cap-17).
- **JSON**: Formato de texto para dados: objetos e listas. Capítulos [23](#cap-23), [29](#cap-29).
- **LGPD**: Lei Geral de Proteção de Dados; exige cuidado especial com dados de crianças. Capítulos [22](#cap-22), [27](#cap-27), [29](#cap-29).
- **localStorage**: Armazenamento do navegador, que fica no aparelho. Capítulo [10](#cap-10).
- **Low poly**: Estilo 3D com poucos triângulos e faces visíveis. Capítulo [28](#cap-28).
- **Luz ambiente / direcional / pontual**: Tipos de luz: geral, como o sol, como uma lâmpada. Capítulo [15](#cap-15).
- **Manifest**: Arquivo que dá nome, ícone e cores ao app instalado. Capítulo [27](#cap-27).
- **Material**: A "pele" de um objeto 3D: cor, brilho, textura. Capítulo [15](#cap-15).
- **Malha** (*mesh*): Geometria + material: um objeto 3D visível. Capítulo [14](#cap-14).
- **Mecânica**: A ação que o jogador repete (pular, tocar, mirar...). Capítulo [22](#cap-22).
- **Minimapa**: Mapa pequeno no canto da tela. Capítulo [19](#cap-19).
- **Motor de jogos** (*engine*): Programa com editor, física e exportação prontos. Capítulo [28](#cap-28).
- **Normalizar**: Deixar um vetor com tamanho 1, mantendo a direção. Capítulo [3](#cap-3).
- **Objeto**: Conjunto de propriedades com nomes: `{ x: 10, y: 20 }`. Capítulo [2](#cap-2).
- **OrbitControls**: Controle que gira e aproxima a câmera ao redor de um ponto. Capítulo [17](#cap-17).
- **Partículas**: Muitos pontinhos com vida curta: explosões, brilhos. Capítulo [10](#cap-10).
- **Pixel art**: Desenho feito pixel a pixel. Capítulo [11](#cap-11).
- **Pointer events**: Eventos que juntam toque, mouse e caneta. Capítulo [6](#cap-6).
- **Prompt** (pedido): O texto que você manda para a IA. Capítulo [29](#cap-29).
- **PWA**: Página web que pode ser instalada como app. Capítulo [27](#cap-27).
- **Radiano**: Unidade de ângulo: uma volta inteira = 2π. Capítulo [3](#cap-3).
- **Raycaster** (raio): Linha invisível usada para descobrir em que objeto 3D se tocou. Capítulo [18](#cap-18).
- **Renderizador**: Quem transforma a cena 3D em imagem na tela. Capítulo [14](#cap-14).
- **requestAnimationFrame**: Pede ao navegador para chamar sua função no próximo quadro. Capítulo [5](#cap-5).
- **Service worker**: Script que guarda os arquivos e faz o jogo abrir sem internet. Capítulo [27](#cap-27).
- **Sinal** (*signal*): No Godot, aviso de que algo aconteceu, como um evento. Capítulo [28](#cap-28).
- **Sprite**: Imagem 2D de um personagem ou objeto; em 3D, imagem que sempre olha para a câmera. Capítulos [11](#cap-11), [20](#cap-20).
- **Sprite sheet**: Uma imagem com vários quadros de animação. Capítulo [11](#cap-11).
- **Textura**: Imagem aplicada sobre a superfície de um objeto 3D. Capítulo [20](#cap-20).
- **Triângulo**: A peça básica de toda superfície 3D. Capítulos [21](#cap-21), [28](#cap-28).
- **Vetor**: Par (ou trio) de números com direção e tamanho: posição, velocidade. Capítulo [3](#cap-3).
- **Web Audio**: API do navegador para criar e tocar sons. Capítulo [10](#cap-10).
