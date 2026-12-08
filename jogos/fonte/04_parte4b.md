# Projeto: Sistema Solar 3D

> [!OBJETIVOS]
> - Planejar um "explorável" educativo 3D com objetivo de aprendizagem claro
> - Guardar o conteúdo científico como dados
> - Montar órbitas com hierarquia, etiquetas, estrelas e anéis
> - Tocar nos planetas para ver informações, e a câmera seguir o escolhido
> - Criar um modo desafio com retorno que ensina

## 1. O plano

| Ficha | Sistema Solar 3D |
|---|---|
| Público | 5º e 6º anos; também serve para qualquer curioso |
| Objetivo | Ao usar, o aluno será capaz de **ordenar** os planetas a partir do Sol, **reconhecer** cada um por suas características e **comparar** a duração dos anos |
| Ação principal | Explorar (girar, aproximar, tocar) e, no modo desafio, **identificar** o planeta pela característica |
| Retorno | Ao tocar: cartão com nome, fato principal e duração do ano. No desafio: acerto com som; erro mostrando qual planeta foi tocado e por que não é o pedido |
| Fora do escopo | Escala real de tamanhos e distâncias (explicada no texto), luas de todos os planetas, planetas anões |

## 2. Uma decisão importante: a escala

Se a Terra tivesse **1 centímetro** de diâmetro, o Sol teria cerca de **1 metro** e estaria a uns **117 metros** de distância. Netuno ficaria a mais de **3 quilômetros**! Numa tela de celular, com a escala real, você não veria nada: só pontinhos invisíveis.

Por isso, quase todo modelo do Sistema Solar (inclusive em livros e museus) **muda a escala**: os planetas ficam bem maiores e as distâncias, bem menores. O que **mantemos** fiel:

- a **ordem** dos planetas;
- quem é **maior** que quem (Júpiter maior que Saturno, que é maior que Urano...);
- a **proporção entre os anos**: Mercúrio dá 4 voltas enquanto a Terra dá 1; Netuno leva 165 anos terrestres para dar uma volta.

> [!EDUCA]
> Diga isso **dentro do jogo** (no texto de abertura ou num botão "ℹ️ Escala"). Se o modelo distorce algo, o aluno precisa saber, para não aprender errado. Uma pergunta ótima para a aula: "Por que os livros não mostram as distâncias reais?"

## 3. Os dados

Cada planeta é um objeto. Repare que o conteúdo científico fica todo aqui, separado do código 3D: para revisar os fatos, ninguém precisa ler o resto do programa.

```js
const planetas = [
  { nome: "Mercúrio", raio: 0.25, distancia: 4.5,  cor: "#a8a29e", diasDoAno: 88,    fato: "É o menor planeta e o mais perto do Sol. Quase não tem atmosfera: de dia passa de 400 °C e, à noite, fica abaixo de −170 °C." },
  { nome: "Vênus",    raio: 0.45, distancia: 6,    cor: "#e8c27a", diasDoAno: 225,   fato: "É o planeta mais quente, com cerca de 460 °C, porque sua atmosfera grossa prende o calor. Gira no sentido contrário ao da maioria dos planetas." },
  { nome: "Terra",    raio: 0.48, distancia: 7.8,  cor: "#3d7be0", diasDoAno: 365,   fato: "É o único planeta onde se sabe que existe vida. Tem água líquida na superfície e um satélite natural, a Lua." },
  { nome: "Marte",    raio: 0.33, distancia: 9.6,  cor: "#c1502e", diasDoAno: 687,   fato: "É o 'planeta vermelho': o solo tem óxido de ferro (ferrugem). Lá fica o Monte Olimpo, o maior vulcão conhecido do Sistema Solar." },
  { nome: "Júpiter",  raio: 1.2,  distancia: 13,   cor: "#d9a066", diasDoAno: 4333,  fato: "É o maior planeta: caberiam mais de mil Terras dentro dele. A Grande Mancha Vermelha é uma tempestade maior que a Terra." },
  { nome: "Saturno",  raio: 1.0,  distancia: 17,   cor: "#e3cf8a", diasDoAno: 10759, fato: "É famoso pelos anéis, feitos de pedaços de gelo e rocha. É tão pouco denso que boiaria numa banheira gigante." },
  { nome: "Urano",    raio: 0.7,  distancia: 20.5, cor: "#8fd3d9", diasDoAno: 30687, fato: "Gira 'deitado', com o eixo quase paralelo à órbita. É um gigante de gelo, de cor azul-esverdeada." },
  { nome: "Netuno",   raio: 0.68, distancia: 23.5, cor: "#4061d6", diasDoAno: 60190, fato: "É o planeta mais distante do Sol. Tem os ventos mais rápidos do Sistema Solar, de mais de 2.000 km/h." },
];
for (const p of planetas) {
  console.log(`${p.nome.padEnd(9)} 1 ano = ${String(p.diasDoAno).padStart(5)} dias terrestres (${(p.diasDoAno / 365.25).toFixed(1)} anos da Terra)`);
}
```

## 4. A velocidade das órbitas

Se a Terra leva 365 dias para dar uma volta (2π radianos), ela anda `2π ÷ 365` radianos por dia. No jogo, o tempo passa acelerado: digamos que **1 segundo de jogo = 30 dias**. Então a velocidade de cada órbita, em radianos por segundo, é:

```trecho
velocidade = (2 * Math.PI / diasDoAno) * DIAS_POR_SEGUNDO
```

Com isso, a proporção entre os anos fica **real**, mesmo com tamanhos e distâncias fora de escala.

## 5. O projeto completo

Arraste para girar, pince para aproximar. **Toque num planeta** para ver o cartão e a câmera segui-lo. O controle de velocidade acelera o tempo. O botão 🎯 liga o **modo desafio**.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sistema Solar 3D</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; overflow: hidden; background: #000; font-family: system-ui, sans-serif; color: #fff; user-select: none; -webkit-user-select: none; }
  canvas { display: block; touch-action: none; }
  #barra { position: fixed; top: 8px; left: 8px; right: 8px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  #barra button { min-height: 44px; padding: 0 14px; border-radius: 12px; border: 0; font-size: 16px; background: rgba(255,255,255,.16); color: #fff; }
  #barra button.ligado { background: #f9ca24; color: #222; }
  #vel { flex: 1; min-width: 110px; }
  #pedido { position: fixed; top: 62px; left: 8px; right: 8px; text-align: center; font-size: 19px; font-weight: bold; text-shadow: 0 1px 4px #000; }
  #cartao { position: fixed; left: 8px; right: 8px; bottom: 8px; background: rgba(15, 20, 40, .92); border: 1px solid rgba(255,255,255,.25); border-radius: 16px; padding: 12px 14px; font-size: 16px; line-height: 1.45; display: none; }
  #cartao h2 { margin: 0 0 4px; font-size: 21px; }
  #cartao .ano { color: #f9ca24; font-size: 15px; margin-top: 6px; }
  #fechar { position: absolute; right: 8px; top: 8px; min-width: 40px; min-height: 40px; border: 0; border-radius: 10px; background: rgba(255,255,255,.15); color: #fff; font-size: 16px; }
</style>
</head>
<body>
<div id="barra">
  <button id="pausa" aria-label="Pausar o tempo">⏸</button>
  <label style="display:flex;align-items:center;gap:6px;flex:1">⏩<input id="vel" type="range" min="0" max="200" value="30"></label>
  <button id="desafio">🎯 Desafio</button>
</div>
<div id="pedido" aria-live="polite"></div>
<div id="cartao" aria-live="polite"><button id="fechar" aria-label="Fechar">✕</button><div id="conteudo"></div></div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ===================== DADOS =====================
const planetas = [
  { nome: "Mercúrio", raio: 0.25, distancia: 4.5,  cor: "#a8a29e", diasDoAno: 88,    fato: "É o menor planeta e o mais perto do Sol. Quase não tem atmosfera: de dia passa de 400 °C e, à noite, fica abaixo de −170 °C." },
  { nome: "Vênus",    raio: 0.45, distancia: 6,    cor: "#e8c27a", diasDoAno: 225,   fato: "É o planeta mais quente, com cerca de 460 °C, porque sua atmosfera grossa prende o calor. Gira no sentido contrário ao da maioria dos planetas." },
  { nome: "Terra",    raio: 0.48, distancia: 7.8,  cor: "#3d7be0", diasDoAno: 365,   fato: "É o único planeta onde se sabe que existe vida. Tem água líquida na superfície e um satélite natural, a Lua." },
  { nome: "Marte",    raio: 0.33, distancia: 9.6,  cor: "#c1502e", diasDoAno: 687,   fato: "É o 'planeta vermelho': o solo tem óxido de ferro (ferrugem). Lá fica o Monte Olimpo, o maior vulcão conhecido do Sistema Solar." },
  { nome: "Júpiter",  raio: 1.2,  distancia: 13,   cor: "#d9a066", diasDoAno: 4333,  fato: "É o maior planeta: caberiam mais de mil Terras dentro dele. A Grande Mancha Vermelha é uma tempestade maior que a Terra." },
  { nome: "Saturno",  raio: 1.0,  distancia: 17,   cor: "#e3cf8a", diasDoAno: 10759, fato: "É famoso pelos anéis, feitos de pedaços de gelo e rocha. É tão pouco denso que boiaria numa banheira gigante.", aneis: true },
  { nome: "Urano",    raio: 0.7,  distancia: 20.5, cor: "#8fd3d9", diasDoAno: 30687, fato: "Gira 'deitado', com o eixo quase paralelo à órbita. É um gigante de gelo, de cor azul-esverdeada.", inclinacao: 98 },
  { nome: "Netuno",   raio: 0.68, distancia: 23.5, cor: "#4061d6", diasDoAno: 60190, fato: "É o planeta mais distante do Sol. Tem os ventos mais rápidos do Sistema Solar, de mais de 2.000 km/h." },
];
const SOL = { nome: "Sol", raio: 2.2, fato: "Não é planeta: é uma estrela, uma bola enorme de gás muito quente. Sozinho, tem mais de 99% de toda a massa do Sistema Solar." };
const DESAFIOS = [
  { pedido: "o MAIOR planeta", certo: "Júpiter" },
  { pedido: "o planeta MAIS QUENTE", certo: "Vênus" },
  { pedido: "o PLANETA VERMELHO", certo: "Marte" },
  { pedido: "o planeta MAIS PERTO do Sol", certo: "Mercúrio" },
  { pedido: "o planeta ONDE VIVEMOS", certo: "Terra" },
  { pedido: "o planeta que gira 'DEITADO'", certo: "Urano" },
  { pedido: "o planeta MAIS DISTANTE do Sol", certo: "Netuno" },
  { pedido: "o planeta com os ANÉIS mais famosos", certo: "Saturno" },
];

// ===================== CENA =====================
const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 400);
camera.position.set(0, 24, 32);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setPixelRatio(Math.min(devicePixelRatio, 2));
renderizador.setSize(innerWidth, innerHeight);
document.body.prepend(renderizador.domElement);
const controles = new OrbitControls(camera, renderizador.domElement);
controles.enableDamping = true;
controles.minDistance = 2.5;
controles.maxDistance = 80;
cena.add(new THREE.AmbientLight("#ffffff", 0.5));
cena.add(new THREE.PointLight("#fff4e0", 3, 0, 0));        // luz no centro, sem enfraquecer com a distância

// estrelas: 1.500 pontos numa casca esférica distante
const posicoes = new Float32Array(1500 * 3);
for (let i = 0; i < 1500; i++) {
  const v = new THREE.Vector3().randomDirection().multiplyScalar(120 + Math.random() * 80);
  posicoes.set([v.x, v.y, v.z], i * 3);
}
const geoEstrelas = new THREE.BufferGeometry();
geoEstrelas.setAttribute("position", new THREE.BufferAttribute(posicoes, 3));
cena.add(new THREE.Points(geoEstrelas, new THREE.PointsMaterial({ color: "#ffffff", size: 0.6 })));

// etiqueta (capítulo 20)
function etiqueta(texto) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(0,0,0,.55)";
  g.beginPath(); g.roundRect(8, 8, 240, 48, 16); g.fill();
  g.fillStyle = "#fff";
  g.font = "bold 30px system-ui, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(texto, 128, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  // sizeAttenuation: false → a etiqueta tem o mesmo tamanho na tela, perto ou longe
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false }));
  s.scale.set(0.2, 0.05, 1);
  s.renderOrder = 10;
  return s;
}

// Sol
const sol = new THREE.Mesh(new THREE.SphereGeometry(SOL.raio, 40, 24), new THREE.MeshBasicMaterial({ color: "#ffcc33" }));
sol.userData = { dados: SOL };
cena.add(sol);
const tocaveis = [sol];

// planetas: órbita (gira) → suporte (na distância) → malha (gira em torno de si) + etiqueta
const DIAS_POR_SEGUNDO_PADRAO = 30;
const sistemas = planetas.map((p, i) => {
  const orbita = new THREE.Group();
  orbita.rotation.y = Math.random() * Math.PI * 2;                // cada um começa num ponto
  cena.add(orbita);
  const suporte = new THREE.Group();
  suporte.position.x = p.distancia;
  orbita.add(suporte);
  const malha = new THREE.Mesh(new THREE.SphereGeometry(p.raio, 32, 18), new THREE.MeshLambertMaterial({ color: p.cor }));
  if (p.inclinacao) malha.rotation.z = THREE.MathUtils.degToRad(p.inclinacao);
  malha.userData = { dados: p };
  suporte.add(malha);
  tocaveis.push(malha);
  if (p.aneis) {
    const anel = new THREE.Mesh(new THREE.RingGeometry(p.raio * 1.35, p.raio * 2.2, 64),
      new THREE.MeshLambertMaterial({ color: "#d8c48f", side: THREE.DoubleSide, transparent: true, opacity: 0.8 }));
    anel.rotation.x = -Math.PI / 2 + 0.47;                          // inclinação dos anéis
    suporte.add(anel);
  }
  if (p.nome === "Terra") {                                         // a Lua (hierarquia do capítulo 16)
    const orbitaLua = new THREE.Group();
    const lua = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 10), new THREE.MeshLambertMaterial({ color: "#cfcfcf" }));
    lua.position.x = 0.9;
    orbitaLua.add(lua);
    suporte.add(orbitaLua);
    suporte.userData.orbitaLua = orbitaLua;
  }
  const rotulo = etiqueta(p.nome);
  rotulo.position.y = p.raio + 0.55;
  suporte.add(rotulo);
  // linha da órbita
  const pontos = [];
  for (let k = 0; k <= 128; k++) { const a = (k / 128) * Math.PI * 2; pontos.push(new THREE.Vector3(Math.cos(a) * p.distancia, 0, Math.sin(a) * p.distancia)); }
  cena.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pontos), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.18 })));
  return { p, orbita, suporte, malha, velocidade: (2 * Math.PI) / p.diasDoAno };   // radianos por dia
});

// ===================== INTERFACE =====================
const $ = (id) => document.getElementById(id);
let pausado = false, selecionado = null, aproximando = 0, modoDesafio = false, desafio = null, acertos = 0, tentativas = 0;
$("pausa").onclick = () => { pausado = !pausado; $("pausa").textContent = pausado ? "▶" : "⏸"; };
$("fechar").onclick = () => { $("cartao").style.display = "none"; selecionado = null; };

function anos(dias) {
  const a = dias / 365.25;
  return a < 1 ? `${dias} dias terrestres` : `${dias.toLocaleString("pt-BR")} dias terrestres (cerca de ${a.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} ${a < 1.95 ? "ano" : "anos"} da Terra)`;
}
function mostrarCartao(d, extra = "") {
  $("conteudo").innerHTML = `${extra}<h2>${d.nome}</h2><div>${d.fato}</div>` + (d.diasDoAno ? `<div class="ano">🔄 1 volta no Sol: ${anos(d.diasDoAno)}</div>` : "");
  $("cartao").style.display = "block";
}

// som curto
let audio = null;
function bip(f, d, depois = 0) {
  if (!audio) return;
  const t = audio.currentTime + depois, o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = f; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
}

function novoDesafio() {
  const opcoes = DESAFIOS.filter((d) => d !== desafio);
  desafio = opcoes[Math.floor(Math.random() * opcoes.length)];
  $("pedido").textContent = `🎯 Toque n${desafio.certo === "Terra" ? "a" : "o"} ${desafio.pedido}  ·  ${acertos}/${tentativas}`;
}
$("desafio").onclick = () => {
  modoDesafio = !modoDesafio;
  $("desafio").classList.toggle("ligado", modoDesafio);
  $("cartao").style.display = "none";
  if (modoDesafio) { acertos = tentativas = 0; desafio = null; novoDesafio(); }
  else $("pedido").textContent = "";
};

// toque: toque curto seleciona; arrastar gira a câmera (capítulo 18)
const raio = new THREE.Raycaster(), ponteiro = new THREE.Vector2();
let inicio = null;
renderizador.domElement.addEventListener("pointerdown", (e) => {
  inicio = { x: e.clientX, y: e.clientY };
  audio = audio || new AudioContext();
  if (audio.state === "suspended") audio.resume();
});
renderizador.domElement.addEventListener("pointerup", (e) => {
  if (!inicio || Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 10) return;
  const r = renderizador.domElement.getBoundingClientRect();
  ponteiro.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raio.setFromCamera(ponteiro, camera);
  // planetas pequenos são difíceis de acertar: testa também com esferas "infladas"
  let achado = raio.intersectObjects(tocaveis)[0]?.object;
  if (!achado) {
    let melhor = Infinity;
    const pos = new THREE.Vector3();
    for (const m of tocaveis) {
      m.getWorldPosition(pos);
      const d = raio.ray.distanceToPoint(pos);
      const limite = Math.max(m.userData.dados.raio * 1.6, 0.6);
      if (d < limite && d < melhor) { melhor = d; achado = m; }
    }
  }
  if (!achado) return;
  const d = achado.userData.dados;
  selecionado = achado;
  aproximando = 1.2;
  if (modoDesafio) {
    tentativas++;
    if (d.nome === desafio.certo) {
      acertos++;
      bip(660, 0.1); bip(990, 0.2, 0.09);
      mostrarCartao(d, `<div style="color:#7dffb0;font-weight:bold">✓ Isso! É ${d.nome}.</div>`);
      novoDesafio();
    } else {
      bip(300, 0.15); bip(240, 0.3, 0.12);
      mostrarCartao(d, `<div style="color:#ff9c94;font-weight:bold">✗ Esse é ${d.nome === "Sol" ? "o Sol" : d.nome}. Procure ${desafio.pedido.toLowerCase()}.</div>`);
      $("pedido").textContent = `🎯 Toque n${desafio.certo === "Terra" ? "a" : "o"} ${desafio.pedido}  ·  ${acertos}/${tentativas}`;
    }
  } else {
    mostrarCartao(d);
  }
});

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderizador.setSize(innerWidth, innerHeight);
});

// ===================== LAÇO =====================
const posAlvo = new THREE.Vector3(), novoAlvo = new THREE.Vector3(), deslocamento = new THREE.Vector3(), direcao = new THREE.Vector3();
let antes = performance.now();
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  const diasPorSegundo = pausado ? 0 : Number($("vel").value);
  for (const s of sistemas) {
    s.orbita.rotation.y += s.velocidade * diasPorSegundo * dt;
    s.malha.rotation.y += 0.5 * dt;
    if (s.suporte.userData.orbitaLua) s.suporte.userData.orbitaLua.rotation.y += ((2 * Math.PI) / 27.3) * diasPorSegundo * dt;
  }
  sol.rotation.y += 0.05 * dt;

  // câmera segue o selecionado: move o alvo e a câmera juntos
  if (selecionado) {
    selecionado.getWorldPosition(posAlvo);
    novoAlvo.copy(controles.target).lerp(posAlvo, Math.min(1, 6 * dt));
    deslocamento.subVectors(novoAlvo, controles.target);
    camera.position.add(deslocamento);
    controles.target.copy(novoAlvo);
    if (aproximando > 0) {                                  // aproxima por um instante
      aproximando -= dt;
      direcao.subVectors(camera.position, controles.target);
      const desejada = selecionado.userData.dados.raio * 6 + 2.5;
      direcao.setLength(THREE.MathUtils.lerp(direcao.length(), desejada, Math.min(1, 3 * dt)));
      camera.position.copy(controles.target).add(direcao);
    }
  }
  controles.update();
  renderizador.render(cena, camera);
});
</script>
</body>
</html>
```

## 6. Por dentro do código

Toque em **Ver o código** e localize:

1. **DADOS**: o conteúdo científico, os desafios e o texto do Sol. Um professor de ciências pode revisar só essa parte.
2. **Hierarquia** `órbita → suporte → malha`: a órbita gira (o ano), a malha gira em torno de si (o dia), a etiqueta fica no suporte (para não girar com o planeta). A Lua tem sua própria órbita, filha do suporte da Terra.
3. **Velocidades reais em proporção**: `(2π ÷ diasDoAno) × diasPorSegundo`.
4. **Toque generoso**: se o raio não acertar nenhuma esfera, o código procura o planeta cujo centro está **mais perto do raio** (`ray.distanceToPoint`), com uma margem. Mercúrio, pequenininho, ficaria quase impossível de tocar sem isso.
5. **Câmera que segue**: move o alvo do `OrbitControls` **e** a câmera pela mesma distância, assim ela acompanha o planeta sem perder o ângulo que você escolheu.
6. **Erro que ensina**: no desafio, tocar no planeta errado mostra o cartão **daquele** planeta, e o aluno aprende algo mesmo errando.

> [!PONTE]
> Quase todas as técnicas vieram de capítulos anteriores: hierarquia (16), câmera e `OrbitControls` (17), raio e toque × arrasto (18), etiquetas com `CanvasTexture` (20), conteúdo como dados (12 e 23) e retorno que explica (22).

```quiz
? Por que o modelo não usa as distâncias reais entre os planetas?
- Porque ninguém sabe as distâncias reais
+ Porque, na escala real, os planetas ficariam pequenos demais para ver na tela
- Porque o Three.js não aceita números grandes
> Na escala real, com a Terra de 1 cm, Netuno estaria a mais de 3 km.

? O que o código mantém fiel à realidade?
+ A ordem dos planetas, quem é maior que quem e a proporção entre os anos
- Os tamanhos e as distâncias exatas
- Nada; é tudo inventado
> E o texto do jogo deve avisar o que foi mudado.

? Por que a etiqueta fica no `suporte`, e não na `malha` do planeta?
- Porque a malha não aceita filhos
+ Porque a malha gira em torno de si (e Urano é inclinado), e a etiqueta giraria junto
- Para a etiqueta ficar maior
> O suporte acompanha a órbita, mas não gira com o planeta.
```

> [!RESUMO]
> - Comece pela ficha: público, objetivo, ação, retorno e o que fica de fora.
> - Escala: diga ao aluno o que foi distorcido e mantenha fiel o que importa.
> - Conteúdo científico como dados, separado do código.
> - Órbita → suporte → malha + etiqueta; velocidades em proporção aos anos reais.
> - Toque generoso para objetos pequenos; câmera que segue; desafio com erro que ensina.

## Exercícios {.exercicios}

**1.** [[Fixação]] Se a Terra levar 12 segundos para dar uma volta no Sol no jogo, quanto tempo Netuno levará? E Mercúrio?

~~~resposta
A proporção é a dos anos: Netuno leva 60.190 ÷ 365 ≈ **165 vezes** mais que a Terra, então 12 × 165 ≈ **1.980 segundos** (33 minutos). Mercúrio leva 88 ÷ 365 ≈ 0,24 do ano da Terra: 12 × 0,24 ≈ **2,9 segundos**.
~~~

**2.** [[Prática]] Escreva `idadeNoPlaneta(idadeEmAnos, diasDoAno)`, que diz quantos "anos" de um planeta uma pessoa tem, com **uma casa decimal** (use `Math.round(x * 10) / 10`). Um ano da Terra tem 365,25 dias.

```inicio-js
function idadeNoPlaneta(idadeEmAnos, diasDoAno) {

}
```

```teste
igual(idadeNoPlaneta(12, 365.25), 12, "na Terra, a mesma idade")
igual(idadeNoPlaneta(12, 88), 49.8, "12 anos em Mercúrio")
igual(idadeNoPlaneta(12, 687), 6.4, "12 anos em Marte")
igual(idadeNoPlaneta(30, 4333), 2.5, "30 anos em Júpiter")
```

~~~resposta
```js
function idadeNoPlaneta(idadeEmAnos, diasDoAno) {
  const diasVividos = idadeEmAnos * 365.25;
  return Math.round((diasVividos / diasDoAno) * 10) / 10;
}
```

Esta é uma ótima função para colocar no cartão de cada planeta: "Você teria 49,8 anos em Mercúrio!". Peça a idade uma vez e guarde no `localStorage`.
~~~

**3.** [[Prática]] Escreva `velocidadeDaOrbita(diasDoAno, diasPorSegundo)`, em radianos por segundo.

```inicio-js
function velocidadeDaOrbita(diasDoAno, diasPorSegundo) {

}
```

```teste
perto(velocidadeDaOrbita(365, 365), 2 * Math.PI, "uma volta por segundo")
perto(velocidadeDaOrbita(88, 30), 2.142, "Mercúrio a 30 dias por segundo")
perto(velocidadeDaOrbita(365, 0), 0, "tempo parado")
```

~~~resposta
```js
function velocidadeDaOrbita(diasDoAno, diasPorSegundo) {
  return ((2 * Math.PI) / diasDoAno) * diasPorSegundo;
}
```
~~~

**4.** [[Prática]] Escreva `ordenarPorDistancia(planetas)`, que devolve os **nomes** dos planetas do mais perto ao mais longe do Sol, sem mudar o array original. (Útil para um desafio "coloque em ordem".)

```inicio-js
function ordenarPorDistancia(planetas) {

}
```

```teste
const ps = [{ nome: "Marte", distancia: 9.6 }, { nome: "Terra", distancia: 7.8 }, { nome: "Júpiter", distancia: 13 }, { nome: "Vênus", distancia: 6 }]
igual(ordenarPorDistancia(ps), ["Vênus", "Terra", "Marte", "Júpiter"], "em ordem")
igual(ps[0].nome, "Marte", "não muda o original")
```

~~~resposta
```js
function ordenarPorDistancia(planetas) {
  return [...planetas].sort((a, b) => a.distancia - b.distancia).map((p) => p.nome);
}
```

O `[...planetas]` faz uma cópia, porque o `sort` muda o array em que é chamado.
~~~

**5.** [[Desafio]] Acrescente ao Sistema Solar um segundo tipo de desafio: **"Coloque em ordem"**. O jogo pede para tocar nos planetas do mais perto ao mais longe do Sol. Cada toque certo deixa o planeta com um número; um toque fora da ordem explica qual seria o próximo e por quê.

~~~resposta
Uma forma de organizar:

```trecho
let modoOrdem = false, proximo = 0;
const ordem = [...planetas].sort((a, b) => a.distancia - b.distancia).map((p) => p.nome);

// num botão "🔢 Ordem": modoOrdem = true; proximo = 0;
// $("pedido").textContent = "Toque nos planetas do mais perto ao mais longe do Sol";

// no pointerup, antes do if (modoDesafio):
if (modoOrdem) {
  if (d.nome === ordem[proximo]) {
    proximo++;
    bip(500 + proximo * 60, 0.15);
    // troque a etiqueta do planeta por uma com o número: etiqueta(`${proximo}. ${d.nome}`)
    $("pedido").textContent = proximo === ordem.length ? "🎉 Ordem completa!" : `Certo! Agora o ${proximo + 1}º.`;
  } else {
    $("pedido").textContent = `${d.nome} não é o próximo. O ${proximo + 1}º planeta a partir do Sol é ${ordem[proximo]}.`;
  }
  return;
}
```

Para trocar a etiqueta, guarde-a em `s.rotulo` ao criar cada planeta, remova a antiga (`s.suporte.remove(s.rotulo)`) e adicione a nova.
~~~

# Projeto: Labirinto da Tabuada

> [!OBJETIVOS]
> - Juntar o labirinto 3D (capítulo 19) com o banco de perguntas (capítulo 23)
> - Criar portas que só abrem com a resposta certa
> - Pausar o movimento durante a pergunta e retomar depois
> - Terminar com um resumo que mostra o que o aluno precisa revisar
> - Organizar um projeto grande em blocos fáceis de manter

## 1. O plano

| Ficha | Labirinto da Tabuada |
|---|---|
| Público | 3º ao 5º ano |
| Objetivo | Ao jogar, o aluno será capaz de **calcular** multiplicações da tabuada escolhida com rapidez e confiança |
| Ação principal | Explorar o labirinto; cada **porta** pede uma multiplicação; acertar **abre** o caminho |
| Retorno | Acerto: a porta desce com som. Erro: explicação e uma nova conta para a mesma porta (o aluno nunca fica preso) |
| Dificuldade | O aluno escolhe as tabuadas no começo (2 a 5, 6 a 9, ou todas) |
| Final | Tempo, acertos e a lista das contas erradas para revisar |
| Fora do escopo | Inimigos, vidas, várias fases (ficam como desafio) |

Repare como a mecânica é **integrada**: as portas fazem parte do labirinto, e a conta **é** a chave.

## 2. As peças que já existem

| Peça | De onde vem |
|---|---|
| Mapa de texto, colisão com a grade, câmera de cima, minimapa | Capítulo 19 |
| Joystick em HTML | Capítulos 17 e 19 |
| Alternativas erradas plausíveis e embaralhamento | Capítulo 23 |
| Explicação no erro, retorno gentil | Capítulos 22 e 23 |
| Estados (escolha, jogando, pergunta, fim) | Capítulo 9 |
| Recorde salvo | Capítulo 10 |

O que é **novo** é pouco: a letra `P` no mapa (porta), a janela de pergunta por cima do 3D e a animação da porta abrindo.

## 3. Portas no mapa

```trecho
// P = porta fechada. Uma porta aberta vira chão.
const abertas = new Set();                         // "col,lin" das portas já abertas
function celula(col, lin) {
  const ch = mapa[lin]?.[col] ?? "#";
  if (ch === "P" && abertas.has(col + "," + lin)) return ".";
  return ch;
}
const bloqueia = (ch) => ch === "#" || ch === "P";
```

Quando o jogador tenta andar e um dos cantos cai numa porta fechada, o jogo descobre **qual** porta é e abre a pergunta.

## 4. O jogo completo

Escolha as tabuadas, use o joystick (ou as setas) e abra as portas laranja. Pegue as estrelas e chegue à bandeira:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Labirinto da Tabuada</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; user-select: none; -webkit-user-select: none; background: #1e272e; }
  canvas { display: block; touch-action: none; }
  #mini { position: fixed; right: 10px; top: 10px; border-radius: 8px; background: rgba(0,0,0,.45); }
  #placar { position: fixed; left: 10px; top: 10px; color: white; font-size: 17px; font-weight: bold; text-shadow: 0 1px 3px #000; }
  #joy { position: fixed; left: 24px; bottom: 24px; width: 120px; height: 120px; border-radius: 50%; background: rgba(255,255,255,.2); border: 2px solid rgba(255,255,255,.5); touch-action: none; }
  #manche { position: absolute; left: 35px; top: 35px; width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,.8); pointer-events: none; }
  .janela { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; background: rgba(0,0,0,.55); padding: 16px; }
  .janela.aberta { display: flex; }
  .caixa { background: #fffaf0; color: #2d3436; border-radius: 20px; padding: 18px; width: 100%; max-width: 420px; text-align: center; }
  .caixa h2 { margin: 0 0 6px; font-size: 22px; }
  .conta { font-size: 52px; font-weight: 800; margin: 8px 0 12px; }
  .grade { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .grade button, .caixa > button { font: inherit; font-size: 26px; font-weight: bold; min-height: 64px; border: 0; border-radius: 14px; background: #ffffff; color: #2d3436; box-shadow: 0 3px 0 #ddd3bf; }
  .grade button.certa { background: #1e7e4f; color: #fff; }
  .grade button.errada { background: #b3261e; color: #fff; }
  .retorno { min-height: 48px; margin: 10px 0 0; font-size: 16px; }
  .opcoes-tab button { display: block; width: 100%; margin: 8px 0; font-size: 20px; min-height: 56px; }
  .pequeno { font-size: 15px !important; min-height: 44px !important; background: none !important; box-shadow: none !important; text-decoration: underline; color: #5b3cc4 !important; }
  #revisar { text-align: left; font-size: 16px; line-height: 1.6; }
</style>
</head>
<body>
<div id="placar"></div>
<canvas id="mini"></canvas>
<div id="joy"><div id="manche"></div></div>

<div id="janelaInicio" class="janela aberta"><div class="caixa opcoes-tab">
  <h2>🧭 Labirinto da Tabuada</h2>
  <p>As portas <b style="color:#a04000">laranja</b> só abrem com a resposta certa. Pegue as ⭐ e chegue à 🚩.</p>
  <button data-tab="2,3,4,5">Tabuadas do 2 ao 5</button>
  <button data-tab="6,7,8,9">Tabuadas do 6 ao 9</button>
  <button data-tab="2,3,4,5,6,7,8,9">Todas (2 ao 9)</button>
  <div id="recorde" style="margin-top:8px;font-size:15px"></div>
</div></div>

<div id="janelaPergunta" class="janela"><div class="caixa">
  <h2>🚪 Porta trancada!</h2>
  <div class="conta" id="conta"></div>
  <div class="grade" id="alternativas"></div>
  <div class="retorno" id="retorno" aria-live="polite"></div>
  <button class="pequeno" id="sair">Voltar sem abrir</button>
</div></div>

<div id="janelaFim" class="janela"><div class="caixa">
  <h2>🏁 Você saiu do labirinto!</h2>
  <div id="resumo" style="font-size:18px;margin:8px 0"></div>
  <div id="revisar"></div>
  <button id="denovo" style="margin-top:12px;padding:0 24px">Jogar de novo</button>
</div></div>

<script type="module">
import * as THREE from "three";

// ===================== CONFIGURAÇÃO E MAPA =====================
const mapa = [
  "###############",
  "#S..P...#.....#",
  "#.#.#.#.#.###.#",
  "#.#...#...#o#.#",
  "#.#####.###.#P#",
  "#o..#...#...#.#",
  "###.#.###P###.#",
  "#...P...#...#.#",
  "#.#####.#.#.#.#",
  "#o......#.#..F#",
  "###############",
];
const T = 2, R = 0.42, VEL = 4.5;
let tabuadas = [2, 3, 4, 5];

// ===================== UTILIDADES =====================
const $ = (id) => document.getElementById(id);
const centro = (col, lin) => ({ x: col * T + T / 2, z: lin * T + T / 2 });
const abertas = new Set();
const celula = (col, lin) => {
  const ch = mapa[lin]?.[col] ?? "#";
  return ch === "P" && abertas.has(col + "," + lin) ? "." : ch;
};
const celulaEm = (x, z) => ({ col: Math.floor(x / T), lin: Math.floor(z / T) });
const CANTOS = [[-R, -R], [R, -R], [-R, R], [R, R]];
function bloqueio(x, z) {                       // devolve null (livre), "#" ou a porta { col, lin }
  for (const [dx, dz] of CANTOS) {
    const { col, lin } = celulaEm(x + dx, z + dz);
    const ch = celula(col, lin);
    if (ch === "#") return "#";
    if (ch === "P") return { col, lin };
  }
  return null;
}
function embaralhar(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function gerarErradas(a, b) {
  const certa = a * b, e = [];
  const tentar = (c) => { if (e.length < 3 && c > 0 && c !== certa && !e.includes(c)) e.push(c); };
  [a + b, a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b].forEach(tentar);
  for (let d = 1; e.length < 3; d++) { tentar(certa + d); tentar(certa - d); }
  return e;
}

// ===================== SOM =====================
let audio = null;
function bip(f, d, depois = 0, tipo = "sine") {
  if (!audio) return;
  const t = audio.currentTime + depois, o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
}
addEventListener("pointerdown", () => { audio = audio || new AudioContext(); if (audio.state === "suspended") audio.resume(); }, { capture: true });

// ===================== CENA =====================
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
const chao = new THREE.Mesh(new THREE.PlaneGeometry(largura, profundidade), new THREE.MeshLambertMaterial({ color: "#c8b89a" }));
chao.rotation.x = -Math.PI / 2;
chao.position.set(largura / 2, 0, profundidade / 2);
cena.add(chao);

// paredes num InstancedMesh (capítulo 21)
const paredes = [];
mapa.forEach((l, lin) => [...l].forEach((ch, col) => { if (ch === "#") paredes.push(centro(col, lin)); }));
const instParedes = new THREE.InstancedMesh(new THREE.BoxGeometry(T, 1.2, T), new THREE.MeshLambertMaterial({ color: "#6c5ce7" }), paredes.length);
const aux = new THREE.Object3D();
paredes.forEach((p, i) => { aux.position.set(p.x, 0.6, p.z); aux.updateMatrix(); instParedes.setMatrixAt(i, aux.matrix); });
cena.add(instParedes);

// portas, estrelas, início e fim
const portas = new Map();                         // "col,lin" -> malha
const estrelas = [];
let inicio = { x: 0, z: 0 }, fim = { x: 0, z: 0 };
const geoPorta = new THREE.BoxGeometry(T * 0.96, 1.2, T * 0.96);
const matPorta = new THREE.MeshLambertMaterial({ color: "#e67e22" });
mapa.forEach((l, lin) => [...l].forEach((ch, col) => {
  const p = centro(col, lin);
  if (ch === "P") {
    const porta = new THREE.Mesh(geoPorta, matPorta);
    porta.position.set(p.x, 0.6, p.z);
    porta.userData = { descendo: false };
    cena.add(porta);
    portas.set(col + "," + lin, porta);
  } else if (ch === "o") {
    const e = new THREE.Mesh(new THREE.OctahedronGeometry(0.4), new THREE.MeshLambertMaterial({ color: "#f9ca24", emissive: "#5a4400" }));
    e.position.set(p.x, 0.8, p.z);
    e.userData = { col, lin };
    cena.add(e);
    estrelas.push(e);
  } else if (ch === "S") inicio = p;
  else if (ch === "F") {
    fim = p;
    const mastro = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2), new THREE.MeshLambertMaterial({ color: "#dfe6e9" }));
    mastro.position.set(p.x, 1, p.z);
    const bandeira = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.04), new THREE.MeshLambertMaterial({ color: "#e74c3c" }));
    bandeira.position.set(p.x + 0.35, 1.7, p.z);
    cena.add(mastro, bandeira);
  }
}));
const heroi = new THREE.Mesh(new THREE.SphereGeometry(R, 20, 14), new THREE.MeshLambertMaterial({ color: "#00cec9" }));
cena.add(heroi);

// ===================== ESTADO DA PARTIDA =====================
let estado = "escolha";                          // escolha → jogando ⇄ pergunta → fim
let tempo = 0, pegas = 0, acertos = 0, erros = 0, errosPorConta = {}, portaAtual = null, conta = null, recuo = 0;
let recorde = 0;
try { recorde = Number(localStorage.getItem("labtabuada.recorde")) || 0; } catch (e) {}
$("recorde").textContent = recorde ? `🏆 Melhor tempo: ${recorde.toFixed(1)} s` : "";

function comecar(lista) {
  tabuadas = lista;
  abertas.clear();
  for (const p of portas.values()) { p.visible = true; p.position.y = 0.6; p.userData.descendo = false; }
  for (const e of estrelas) e.visible = true;
  heroi.position.set(inicio.x, R, inicio.z);
  camera.position.set(inicio.x, 12, inicio.z + 3.5);
  tempo = 0; pegas = 0; acertos = 0; erros = 0; errosPorConta = {};
  $("janelaInicio").classList.remove("aberta");
  $("janelaFim").classList.remove("aberta");
  estado = "jogando";
}
document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => comecar(b.dataset.tab.split(",").map(Number))));
$("denovo").onclick = () => { $("janelaFim").classList.remove("aberta"); $("janelaInicio").classList.add("aberta"); estado = "escolha"; };

// ===================== PERGUNTA =====================
function perguntar(porta) {
  portaAtual = porta;
  const a = tabuadas[Math.floor(Math.random() * tabuadas.length)];
  const b = 2 + Math.floor(Math.random() * 8);
  conta = { a, b, certa: a * b, chave: `${a} × ${b}` };
  $("conta").textContent = `${a} × ${b}`;
  $("retorno").textContent = "";
  $("alternativas").replaceChildren(...embaralhar([conta.certa, ...gerarErradas(a, b)]).map((v) => {
    const bt = document.createElement("button");
    bt.textContent = v;
    bt.onclick = () => responder(v, bt);
    return bt;
  }));
  $("janelaPergunta").classList.add("aberta");
  estado = "pergunta";
}
function responder(v, bt) {
  if (estado !== "pergunta") return;
  const { a, b, certa, chave } = conta;
  if (v === certa) {
    acertos++;
    bt.classList.add("certa");
    bip(660, 0.1); bip(990, 0.25, 0.09);
    $("retorno").textContent = `Isso! ${a} × ${b} = ${certa}. A porta está abrindo...`;
    estado = "abrindo";
    setTimeout(() => {
      abertas.add(portaAtual.col + "," + portaAtual.lin);
      portas.get(portaAtual.col + "," + portaAtual.lin).userData.descendo = true;
      bip(330, 0.5, 0, "triangle");
      $("janelaPergunta").classList.remove("aberta");
      estado = "jogando";
    }, 900);
  } else {
    erros++;
    errosPorConta[chave] = (errosPorConta[chave] || 0) + 1;
    bt.classList.add("errada");
    bip(300, 0.15); bip(240, 0.3, 0.12);
    let porque = `${a} × ${b} = ${certa}.`;
    if (v === a + b) porque += ` ${v} é ${a} + ${b}; na multiplicação, somamos o ${a}, ${b} vezes.`;
    else porque += ` Dica: ${a} × ${b} = ${a} × ${b - 1} + ${a} = ${a * (b - 1)} + ${a}.`;
    $("retorno").textContent = porque + " Vamos com outra conta!";
    estado = "esperando";
    setTimeout(() => { if (estado === "esperando") perguntar(portaAtual); }, 2600);
  }
}
$("sair").onclick = () => {
  $("janelaPergunta").classList.remove("aberta");
  estado = "jogando";
  recuo = 0.4;                                   // empurra para trás um pouco, para não reabrir na hora
};

function terminar() {
  estado = "fim";
  const novo = !recorde || tempo < recorde;
  if (novo) { recorde = tempo; try { localStorage.setItem("labtabuada.recorde", String(recorde)); } catch (e) {} }
  $("resumo").innerHTML = `⏱ ${tempo.toFixed(1)} s ${novo ? "· 🏆 novo recorde!" : ""}<br>⭐ ${pegas}/${estrelas.length} · ✅ ${acertos} · ❌ ${erros}`;
  const lista = Object.entries(errosPorConta).sort((x, y) => y[1] - x[1]);
  $("revisar").innerHTML = lista.length
    ? "<b>Para revisar:</b><br>" + lista.map(([c, n]) => { const [a, b] = c.split(" × ").map(Number); return `${c} = ${a * b}` + (n > 1 ? ` (errou ${n} vezes)` : ""); }).join("<br>")
    : "Nenhum erro! Você está craque nessas tabuadas. 🎉";
  $("janelaFim").classList.add("aberta");
  bip(523, 0.15); bip(659, 0.15, 0.15); bip(784, 0.3, 0.3);
}

// ===================== CONTROLES =====================
const joy = { x: 0, y: 0, dedo: null };
const elJoy = $("joy"), manche = $("manche");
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

// ===================== MINIMAPA =====================
const mini = $("mini"), mctx = mini.getContext("2d"), ESC = 7;
mini.width = mapa[0].length * ESC;
mini.height = mapa.length * ESC;
function desenharMini() {
  mctx.clearRect(0, 0, mini.width, mini.height);
  mapa.forEach((l, lin) => [...l].forEach((_, col) => {
    const ch = celula(col, lin);
    const cor = { "#": "#a29bfe", P: "#e67e22", F: "#e74c3c" }[ch];
    if (cor) { mctx.fillStyle = cor; mctx.fillRect(col * ESC, lin * ESC, ESC, ESC); }
  }));
  mctx.fillStyle = "#f9ca24";
  for (const e of estrelas) if (e.visible) mctx.fillRect(e.userData.col * ESC + 2, e.userData.lin * ESC + 2, ESC - 4, ESC - 4);
  mctx.fillStyle = "#00cec9";
  mctx.beginPath(); mctx.arc((heroi.position.x / T) * ESC, (heroi.position.z / T) * ESC, ESC * 0.45, 0, Math.PI * 2); mctx.fill();
}

// ===================== LAÇO =====================
const alvoCam = new THREE.Vector3();
heroi.position.set(inicio.x, R, inicio.z);
camera.position.set(inicio.x, 12, inicio.z + 3.5);
let antes = performance.now(), tempoTotal = 0;
renderizador.setAnimationLoop((agora) => {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  tempoTotal += dt;

  if (estado === "jogando") {
    tempo += dt;
    let jx = joy.x, jy = joy.y;
    if (teclas.has("ArrowLeft")) jx = -1;
    if (teclas.has("ArrowRight")) jx = 1;
    if (teclas.has("ArrowUp")) jy = -1;
    if (teclas.has("ArrowDown")) jy = 1;
    if (recuo > 0) { recuo -= dt; jx *= 0.2; jy *= 0.2; }
    const nx = heroi.position.x + jx * VEL * dt;
    const nz = heroi.position.z + jy * VEL * dt;
    const bx = bloqueio(nx, heroi.position.z);
    if (!bx) heroi.position.x = nx;
    const bz = bloqueio(heroi.position.x, nz);
    if (!bz) heroi.position.z = nz;
    const porta = [bx, bz].find((b) => b && b !== "#");
    if (porta && recuo <= 0 && Math.hypot(jx, jy) > 0.2) perguntar(porta);
    heroi.rotation.z -= (jx * VEL * dt) / R;
    heroi.rotation.x += (jy * VEL * dt) / R;

    for (const e of estrelas) {
      if (e.visible && Math.hypot(e.position.x - heroi.position.x, e.position.z - heroi.position.z) < 0.8) {
        e.visible = false; pegas++; bip(1200, 0.12, 0, "square");
      }
    }
    if (Math.hypot(fim.x - heroi.position.x, fim.z - heroi.position.z) < 0.9) terminar();
  }
  for (const e of estrelas) { e.rotation.y += 2 * dt; e.position.y = 0.8 + Math.sin(tempoTotal * 3 + e.position.x) * 0.15; }
  for (const p of portas.values()) {
    if (p.userData.descendo && p.visible) { p.position.y -= 1.5 * dt; if (p.position.y < -0.7) p.visible = false; }
  }
  $("placar").textContent = estado === "escolha" ? "" : `⏱ ${tempo.toFixed(0)} s · ⭐ ${pegas}/${estrelas.length} · 🚪 ${abertas.size}/${portas.size}`;

  alvoCam.set(heroi.position.x, 12, heroi.position.z + 3.5);
  camera.position.lerp(alvoCam, Math.min(1, 4 * dt));
  camera.lookAt(heroi.position.x, 0, heroi.position.z);
  renderizador.render(cena, camera);
  desenharMini();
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

## 5. Como o projeto está organizado

O código tem uns 330 linhas, mas está dividido em blocos com títulos. Essa organização é o que permite mexer num projeto grande sem se perder:

1. **CONFIGURAÇÃO E MAPA**: o que se muda com frequência (o mapa, o tamanho das células, a velocidade).
2. **UTILIDADES**: funções pequenas e **puras** (que só recebem valores e devolvem resultados), como `bloqueio` e `gerarErradas`. São as mais fáceis de testar; várias delas são exatamente os exercícios dos capítulos anteriores.
3. **SOM**, **CENA**: preparação.
4. **ESTADO DA PARTIDA** e **PERGUNTA**: as regras.
5. **CONTROLES**, **MINIMAPA**, **LAÇO**: o que roda a cada quadro.

Três decisões de design que valem para qualquer jogo educativo:

- **O aluno nunca fica preso**: errar mostra a explicação e traz outra conta; e dá para "voltar sem abrir" e explorar outro caminho.
- **O estado "pergunta" pausa o mundo**: o tempo e o movimento param enquanto a janela está aberta. Pressão de tempo atrapalha quem está pensando.
- **O resumo final é uma ferramenta para o professor e para o aluno**: ele mostra exatamente quais contas revisar, ordenadas pelo número de erros.

> [!EDUCA]
> Uma boa extensão é levar as contas erradas para a **caixa 1** das caixas de Leitner da Tabuada Inteligente (capítulo 23), guardando-as no `localStorage`. Assim, um jogo alimenta o treino do outro.

```quiz
? O aluno errou a conta da porta. O que o jogo faz?
- Fecha o jogo
- Tira uma vida
+ Explica a conta certa e, depois de um instante, traz outra conta para a mesma porta
> O aluno aprende com a explicação e nunca fica preso.

? Por que o tempo para enquanto a janela de pergunta está aberta?
+ Para não pressionar quem está pensando na conta
- Porque o Three.js não funciona com janelas abertas
- Para economizar bateria
> O objetivo é calcular com confiança; a velocidade vem com a prática.

? O que é uma função "pura", como `gerarErradas`?
- Uma função sem nenhum `if`
+ Uma função que só depende do que recebe e só devolve um resultado, sem mexer no resto do jogo
- Uma função escrita sem erros
> Funções puras são fáceis de testar: mesma entrada, mesma saída.
```

> [!RESUMO]
> - Grandes projetos são pequenas peças conhecidas, bem organizadas em blocos com títulos.
> - Portas: uma letra no mapa + um `Set` das abertas; a colisão descobre qual porta foi tocada.
> - Estados: escolha → jogando ⇄ pergunta → fim; a pergunta pausa o mundo.
> - O aluno nunca fica preso; o erro explica.
> - O resumo final lista o que revisar.

## Exercícios {.exercicios}

**1.** [[Fixação]] Por que o botão "Voltar sem abrir" empurra o jogador para trás por um instante (`recuo`)?

~~~resposta
Porque, ao fechar a janela, o jogador ainda está encostado na porta e talvez com o joystick apontado para ela. Sem o recuo, no quadro seguinte ele bateria na porta de novo e a pergunta reabriria na hora, prendendo-o num ciclo. O recuo dá um instante para ele virar e ir para outro lado.
~~~

**2.** [[Prática]] Escreva `celula(mapa, abertas, col, lin)`: devolve a letra do mapa, mas uma `P` cuja chave `"col,lin"` está no `Set` `abertas` vira `"."`. Fora do mapa é `"#"`.

```inicio-js
function celula(mapa, abertas, col, lin) {

}
```

```teste
const m = ["###", "#P#", "#.#"]
igual(celula(m, new Set(), 1, 1), "P", "porta fechada")
igual(celula(m, new Set(["1,1"]), 1, 1), ".", "porta aberta vira chão")
igual(celula(m, new Set(["1,1"]), 0, 0), "#", "parede continua parede")
igual(celula(m, new Set(), 5, 9), "#", "fora do mapa")
```

~~~resposta
```js
function celula(mapa, abertas, col, lin) {
  const ch = mapa[lin]?.[col] ?? "#";
  return ch === "P" && abertas.has(col + "," + lin) ? "." : ch;
}
```
~~~

**3.** [[Prática]] Escreva `listaParaRevisar(errosPorConta)`: recebe um objeto como `{ "7 × 8": 2, "6 × 9": 1 }` e devolve um array de textos `"7 × 8 = 56"`, do mais errado para o menos errado (em empate, mantenha a ordem do objeto).

```inicio-js
function listaParaRevisar(errosPorConta) {

}
```

```teste
igual(listaParaRevisar({ "6 × 9": 1, "7 × 8": 3, "4 × 6": 2 }), ["7 × 8 = 56", "4 × 6 = 24", "6 × 9 = 54"], "ordenado pelos erros")
igual(listaParaRevisar({}), [], "sem erros")
igual(listaParaRevisar({ "3 × 3": 1, "2 × 9": 1 }), ["3 × 3 = 9", "2 × 9 = 18"], "empate mantém a ordem")
```

~~~resposta
```js
function listaParaRevisar(errosPorConta) {
  return Object.entries(errosPorConta)
    .sort((x, y) => y[1] - x[1])
    .map(([conta]) => {
      const [a, b] = conta.split(" × ").map(Number);
      return `${conta} = ${a * b}`;
    });
}
```

O `sort` do JavaScript é **estável**: itens empatados continuam na ordem em que estavam.
~~~

**4.** [[Prática]] Escreva `estrelasDoFinal(tempo, erros, estrelasPegas, totalEstrelas)`, que dá a nota final de 1 a 3: começa com 3, perde 1 se o tempo passar de 120 segundos, perde 1 se houver mais de 3 erros, perde 1 se não pegou todas as estrelas; nunca menos que 1.

```inicio-js
function estrelasDoFinal(tempo, erros, estrelasPegas, totalEstrelas) {

}
```

```teste
igual(estrelasDoFinal(90, 0, 3, 3), 3, "perfeito")
igual(estrelasDoFinal(150, 0, 3, 3), 2, "demorou")
igual(estrelasDoFinal(150, 5, 1, 3), 1, "tudo errado: mínimo 1")
igual(estrelasDoFinal(100, 4, 3, 3), 2, "muitos erros")
igual(estrelasDoFinal(100, 3, 2, 3), 2, "faltou estrela")
```

~~~resposta
```js
function estrelasDoFinal(tempo, erros, estrelasPegas, totalEstrelas) {
  let nota = 3;
  if (tempo > 120) nota--;
  if (erros > 3) nota--;
  if (estrelasPegas < totalEstrelas) nota--;
  return Math.max(1, nota);
}
```
~~~

**5.** [[Desafio]] Acrescente uma **segunda fase**: quando o jogador chegar à bandeira, em vez de terminar, carregue outro mapa (maior, com mais portas) e continue somando tempo e erros. Só mostre o resumo no fim da última fase. Dica: transforme `mapa` num array de mapas (`fases`) e crie uma função `montarFase(n)` que remove os objetos da fase anterior e constrói os da nova.

~~~resposta
O caminho, em passos:

1. Troque `const mapa = [...]` por `const fases = [[...mapa 1...], [...mapa 2...]]` e `let mapa = fases[0]`.
2. Ponha todos os objetos da fase (paredes, portas, estrelas, chão, bandeira) dentro de um `THREE.Group` chamado `faseAtual`, adicionado à cena.
3. Escreva `montarFase(n)`:

```trecho
function montarFase(n) {
  if (faseAtual) { cena.remove(faseAtual); descartar(faseAtual); }   // descartar: capítulo 21
  mapa = fases[n];
  faseAtual = new THREE.Group();
  portas.clear(); estrelas.length = 0; abertas.clear();
  // ...o mesmo código que monta chão, paredes, portas, estrelas e bandeira,
  //    mas fazendo faseAtual.add(...) em vez de cena.add(...)
  cena.add(faseAtual);
  heroi.position.set(inicio.x, R, inicio.z);
}
```

4. No laço, ao chegar à bandeira: `if (faseN + 1 < fases.length) montarFase(++faseN); else terminar();`.
5. Lembre de recalcular o tamanho do minimapa (`mini.width`, `mini.height`) em `montarFase`, porque os mapas podem ter tamanhos diferentes.
~~~
