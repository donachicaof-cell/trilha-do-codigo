# Do protótipo ao app: publicar o seu jogo

> [!OBJETIVOS]
> - Organizar os arquivos de um jogo para publicar
> - Escrever o `manifest.json` e um *service worker* para o jogo funcionar sem internet
> - Criar os ícones pelo próprio celular
> - Publicar de graça no GitHub Pages e no itch.io, e compartilhar por link ou QR code
> - Entender quando vale a pena ir para as lojas de apps
> - Cuidar da privacidade, principalmente quando o público são crianças

## 1. O que falta para virar "app"

Seu jogo já roda no palco desta apostila. Para que **outras pessoas** joguem no celular delas, como um app, faltam quatro coisas:

| O que falta | Para quê | Seção |
|---|---|---|
| Um **endereço na internet** (com `https://`) | Para qualquer pessoa abrir pelo link | 7 |
| Um **manifest.json** | Nome, ícone e cores quando o jogo vai para a tela inicial | 4 |
| **Ícones** | A "carinha" do app | 6 |
| Um **service worker** | Para o jogo abrir mesmo sem internet | 5 |

Uma página web com tudo isso se chama **PWA** (*Progressive Web App*, ou app web progressivo): ela abre pelo link e também pode ser instalada como app.

> [!PONTE]
> Você já viu tudo isso funcionando: a [Trilha do Código](../), a [Apostila de Programação](../apostila/) e esta apostila são exatamente isso, páginas web com manifest, ícones e service worker, publicadas no GitHub Pages. Você também já usou Git e GitHub na Apostila de Programação.

## 2. A estrutura de pastas

Um jogo pequeno pode ser **um arquivo só** (`index.html` com tudo dentro), como os exemplos do palco. Quando ele cresce, separe:

```texto
meu-jogo/
├── index.html          ← a página (HTML e CSS)
├── jogo.js             ← o código do jogo
├── manifest.json       ← nome, ícones e cores do app
├── sw.js               ← service worker (funciona sem internet)
├── icon-192.png        ← ícone pequeno
├── icon-512.png        ← ícone grande
├── apple-touch-icon.png← ícone para iPhone (180 × 180)
└── lib/
    ├── three.module.min.js
    └── addons/controls/OrbitControls.js
```

Regras que evitam dor de cabeça:

- **Nomes sem espaços, sem acentos e em minúsculas**: `fase-2.png`, e não `Fase 2.PNG`. Na internet, `Jogo.js` e `jogo.js` são arquivos **diferentes**.
- **Caminhos relativos**: escreva `src="jogo.js"` ou `"./lib/..."`, nunca `/jogo.js`. No GitHub Pages, o seu jogo fica dentro de uma pasta (`seu-usuario.github.io/meu-jogo/`), e a barra no começo apontaria para o lugar errado.

## 3. E o Three.js?

No palco, o Three.js vem pronto. No seu projeto, há dois jeitos:

**a) Cópia local (recomendado)**: copie os arquivos para a pasta `lib/` e aponte o *import map* para eles. O jogo funciona sem internet e não depende de outro site.

```html
<script type="importmap">
{ "imports": {
    "three": "./lib/three.module.min.js",
    "three/addons/": "./lib/addons/"
} }
</script>
<script type="module" src="jogo.js"></script>
```

**b) CDN**: um site que entrega bibliotecas prontas. É o mais rápido para começar, mas precisa de internet na primeira vez. Fixe sempre a **versão** (aqui, 0.187.0), para o jogo não quebrar quando sair uma versão nova:

```html
<script type="importmap">
{ "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
} }
</script>
```

> [!DICA]
> O botão **⬇ Baixar** da Oficina gera um arquivo `.html` que já vem com o *import map*, apontando para a cópia do Three.js que fica no site desta apostila. Ele funciona aberto direto no navegador (com internet). Para publicar o seu próprio jogo, prefira trocar pelo jeito **a** ou **b**.

> [!ATENCAO]
> O Three.js tem licença **MIT**: pode usar em jogos gratuitos ou pagos, desde que mantenha o arquivo de licença junto (`LICENSE`). Vale para outras bibliotecas também: antes de usar, leia a licença.

## 4. O manifest.json

É um arquivo de texto que descreve o app:

```json
{
  "name": "Labirinto da Tabuada",
  "short_name": "Tabuada 3D",
  "description": "Abra as portas do labirinto respondendo à tabuada.",
  "lang": "pt-BR",
  "start_url": "./",
  "scope": "./",
  "display": "fullscreen",
  "orientation": "portrait",
  "background_color": "#1e272e",
  "theme_color": "#6c5ce7",
  "icons": [
    { "src": "icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

| Campo | O que é |
|---|---|
| `name` | Nome completo (aparece ao instalar) |
| `short_name` | Nome embaixo do ícone; **até uns 12 caracteres**, senão é cortado |
| `start_url` | Que página abre ao tocar no ícone |
| `display` | `fullscreen` (tela toda, bom para jogos), `standalone` (sem barra do navegador, mas com a barra do celular) |
| `orientation` | `portrait` (em pé) ou `landscape` (deitado); veja o capítulo 13 |
| `background_color` | Cor da tela enquanto o app abre |
| `theme_color` | Cor da barra do sistema |
| `icons` | Ícones em pelo menos dois tamanhos: 192 e 512 pixels |

E no `<head>` do `index.html`:

```html
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#6c5ce7">
```

O iPhone usa o `apple-touch-icon` (180 × 180) como ícone da tela inicial.

## 5. O service worker: jogar sem internet

Um *service worker* é um JavaScript que fica **entre o jogo e a internet**. Na primeira visita, ele guarda os arquivos num **cache** (um depósito no aparelho). Nas próximas, entrega os arquivos guardados, mesmo sem internet.

```trecho
// sw.js
const VERSAO = "tabuada3d-v1";              // mude a cada atualização: v2, v3...
const ARQUIVOS = ["./", "index.html", "jogo.js", "manifest.json",
  "icon-192.png", "icon-512.png", "lib/three.module.min.js"];

// 1. instalação: guarda tudo no cache
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSAO).then((cache) => cache.addAll(ARQUIVOS)));
  self.skipWaiting();
});

// 2. ativação: apaga os caches ANTIGOS DESTE jogo
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((nomes) => Promise.all(
    nomes.filter((n) => n.startsWith("tabuada3d-") && n !== VERSAO).map((n) => caches.delete(n))
  )));
  self.clients.claim();
});

// 3. cada pedido de arquivo: primeiro o cache; se não tiver, a internet
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((guardado) => guardado || fetch(e.request)));
});
```

E, no fim do `index.html`, registre o service worker:

```html
<script>
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
</script>
```

Três armadilhas clássicas:

1. **"Atualizei o jogo e nada mudou!"**: o celular está usando o cache. Toda vez que publicar uma mudança, **troque a `VERSAO`** (`v1` → `v2`). O service worker novo instala, apaga o cache antigo e, ao abrir o jogo de novo, a versão nova aparece.
2. **Esqueceu um arquivo na lista**: sem internet, ele não carrega. Teste em **modo avião** (seção 8).
3. **Apagar o cache dos outros**: no GitHub Pages, **todos** os seus projetos ficam no mesmo endereço (`seu-usuario.github.io`) e compartilham os caches. Por isso o filtro usa `startsWith("tabuada3d-")`: assim um jogo nunca apaga o cache de outro.

> [!DICA]
> O service worker só funciona em endereços `https://` (ou no `localhost`, para testar). Abrir o arquivo direto do celular (`file://`) não ativa o service worker, mas o jogo roda normalmente.

## 6. Ícones feitos no celular

Ícone bom de app é **simples**: um desenho ou letra grande, sobre um fundo de cor forte, **sem texto pequeno**. O sistema pode arredondar os cantos ou recortar em círculo, então deixe uma margem.

Esta ferramenta gera os ícones e o manifest. Escolha nome, emoji e cores; depois **toque e segure** em cada imagem para salvá-la (ou use o link de baixar):

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gerador de ícones e manifest</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px; font-family: system-ui, sans-serif; background: #f5f3ee; color: #222; font-size: 16px; }
  label { display: block; margin: 8px 0 2px; font-weight: 600; }
  input[type=text] { width: 100%; font-size: 17px; padding: 10px; border: 1px solid #bbb; border-radius: 10px; }
  .linha { display: flex; gap: 10px; align-items: end; }
  .linha > div { flex: 1; }
  input[type=color] { width: 100%; height: 44px; border: 0; padding: 0; background: none; }
  .aviso { color: #b3261e; font-size: 14px; min-height: 1.2em; }
  .tela { margin: 12px 0; padding: 18px; border-radius: 18px; background: linear-gradient(160deg, #3a3f6b, #1c1e33); display: flex; gap: 22px; justify-content: center; }
  .app { width: 72px; text-align: center; color: #fff; font-size: 12px; }
  .app img, .app .vazio { width: 60px; height: 60px; border-radius: 14px; display: block; margin: 0 auto 4px; background: #ffffff33; }
  .nome { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .icones { display: flex; gap: 14px; align-items: end; flex-wrap: wrap; }
  .icones figure { margin: 0; text-align: center; font-size: 13px; }
  .icones img { border-radius: 10px; box-shadow: 0 1px 4px #0003; }
  textarea { width: 100%; height: 190px; font: 13px/1.4 ui-monospace, monospace; border-radius: 10px; border: 1px solid #bbb; padding: 8px; }
  button { font: inherit; min-height: 44px; padding: 0 14px; border-radius: 10px; border: 0; background: #5b3cc4; color: #fff; margin: 6px 0 12px; }
  a { color: #5b3cc4; }
</style>
</head>
<body>
<label for="nome">Nome do jogo</label>
<input id="nome" type="text" value="Labirinto da Tabuada">
<label for="curto">Nome curto (embaixo do ícone)</label>
<input id="curto" type="text" value="Tabuada 3D">
<div class="aviso" id="aviso"></div>
<div class="linha">
  <div><label for="emoji">Emoji ou letra</label><input id="emoji" type="text" value="🧭"></div>
  <div><label for="fundo">Fundo</label><input id="fundo" type="color" value="#6c5ce7"></div>
  <div><label for="fundo2">Degradê</label><input id="fundo2" type="color" value="#341f97"></div>
</div>

<div class="tela" aria-label="Prévia da tela inicial">
  <div class="app"><div class="vazio"></div><div class="nome">Câmera</div></div>
  <div class="app"><img id="previa" alt=""><div class="nome" id="nomePrevia"></div></div>
  <div class="app"><div class="vazio"></div><div class="nome">Mensagens</div></div>
</div>

<div class="icones">
  <figure><img id="i512" width="128" height="128" alt="ícone 512"><figcaption>icon-512.png<br><a id="b512" download="icon-512.png">baixar</a></figcaption></figure>
  <figure><img id="i192" width="96" height="96" alt="ícone 192"><figcaption>icon-192.png<br><a id="b192" download="icon-192.png">baixar</a></figcaption></figure>
  <figure><img id="i180" width="90" height="90" alt="ícone 180"><figcaption>apple-touch-icon.png<br><a id="b180" download="apple-touch-icon.png">baixar</a></figcaption></figure>
</div>

<label for="saida">manifest.json</label>
<textarea id="saida" readonly></textarea>
<button id="copiar">Copiar o manifest</button>

<script>
const $ = (id) => document.getElementById(id);
function icone(tam) {
  const c = document.createElement("canvas");
  c.width = c.height = tam;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, tam, tam);
  grad.addColorStop(0, $("fundo").value);
  grad.addColorStop(1, $("fundo2").value);
  g.fillStyle = grad;
  g.fillRect(0, 0, tam, tam);                         // quadrado inteiro: o sistema arredonda
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `${Math.round(tam * 0.55)}px system-ui, "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  g.fillStyle = "#ffffff";
  g.fillText($("emoji").value.trim() || "?", tam / 2, tam * 0.54);
  return c.toDataURL("image/png");
}
function atualizar() {
  const nome = $("nome").value.trim() || "Meu jogo";
  const curto = $("curto").value.trim() || nome;
  $("aviso").textContent = curto.length > 12 ? `O nome curto tem ${curto.length} letras; acima de 12 costuma ser cortado.` : "";
  for (const t of [512, 192, 180]) {
    const url = icone(t);
    $("i" + t).src = url;
    $("b" + t).href = url;
    if (t === 192) $("previa").src = url;
  }
  $("nomePrevia").textContent = curto;
  const manifest = {
    name: nome, short_name: curto, lang: "pt-BR", start_url: "./", scope: "./",
    display: "fullscreen", orientation: "portrait",
    background_color: $("fundo2").value, theme_color: $("fundo").value,
    icons: [
      { src: "icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
  $("saida").value = JSON.stringify(manifest, null, 2);
}
for (const id of ["nome", "curto", "emoji", "fundo", "fundo2"]) $(id).addEventListener("input", atualizar);
$("copiar").onclick = () => {
  const ok = () => ($("copiar").textContent = "Copiado ✓");
  const manual = () => { $("saida").focus(); $("saida").select(); $("copiar").textContent = "Selecionado: use Copiar do teclado"; };
  if (navigator.clipboard) navigator.clipboard.writeText($("saida").value).then(ok, manual); else manual();
};
atualizar();
</script>
</body>
</html>
```

Repare: o gerador desenha o ícone num **canvas** (capítulo 4) e o transforma em imagem PNG com `toDataURL`, o mesmo truque das texturas do capítulo 20.

## 7. Publicar: o seu jogo com endereço na internet

### GitHub Pages (grátis)

Dá para fazer tudo pelo navegador do celular:

1. Entre no **github.com** e crie um repositório **público** (botão **+** → *New repository*), por exemplo `labirinto-tabuada`.
2. No repositório, toque em **Add file → Upload files** e envie os arquivos do jogo (o `index.html` precisa ficar na **raiz**, não dentro de outra pasta). Escreva uma mensagem e toque em **Commit changes**.
3. Vá em **Settings → Pages**. Em *Source*, escolha **Deploy from a branch**, a branch **main** e a pasta **/ (root)**. Salve.
4. Espere um ou dois minutos. O endereço será `https://seu-usuario.github.io/labirinto-tabuada/`.

> [!DICA]
> Se algum botão não aparecer no celular, abra o menu do navegador e peça a **versão para computador** do site. Para mudanças futuras, abra o arquivo no GitHub, toque no lápis ✏️, edite e faça o *commit*. Lembre de trocar a `VERSAO` do `sw.js`.

> [!ATENCAO]
> Repositório público quer dizer que **qualquer pessoa pode ver o código**. Nunca coloque ali senhas, chaves de API, nomes de alunos, notas, fotos de pessoas ou qualquer dado pessoal.

### itch.io (grátis, com comunidade de jogos)

O **itch.io** é um site popular para publicar jogos independentes, inclusive jogos que rodam no navegador:

1. Compacte os arquivos num **.zip** com o `index.html` na raiz do zip.
2. Crie uma conta, vá em **Upload new project**, escolha **HTML** como tipo de projeto, envie o zip e marque que ele deve ser **jogado no navegador**.
3. Defina o tamanho da janela (por exemplo, 400 × 700 para jogo em pé) e ative a opção de **tela cheia** para celular.
4. Escolha o preço: grátis, "pague quanto quiser" ou um valor fixo.

### Compartilhar

- **Link**: mande o endereço por mensagem. Quem abrir pode instalar pela tela inicial.
- **QR code**: em muitos navegadores de celular, o menu **Compartilhar** tem a opção de gerar um **QR code** da página. Projete na lousa e a turma inteira abre o jogo apontando a câmera.

Para instalar o jogo como app:

| Celular | Como |
|---|---|
| iPhone (Safari) | **Compartilhar** (quadrado com seta) → **Adicionar à Tela de Início** |
| Android (Chrome) | Menu **⋮** → **Instalar app** ou **Adicionar à tela inicial** |

## 8. Testar no celular de verdade

Teste **antes** de mandar para a turma:

- ☐ Abre e roda em **pelo menos dois celulares** (um mais antigo, se possível).
- ☐ Em pé e deitado (capítulo 13), ou travado na orientação certa.
- ☐ Botões grandes o bastante para o dedo (capítulo 24).
- ☐ Instalado na tela inicial: o ícone e o nome aparecem certos.
- ☐ Em **modo avião**, depois de aberto uma vez: o jogo ainda abre.
- ☐ Com o som do celular desligado: o jogo continua compreensível.
- ☐ Recorde e progresso continuam lá depois de fechar e abrir.

> [!DICA]
> No celular não há o "console" do computador para ver erros. Um truque: durante os testes, coloque no `<head>` a biblioteca **Eruda**, que cria um console dentro da página:
>
> `<script src="https://cdn.jsdelivr.net/npm/eruda"></script><script>eruda.init();</script>`
>
> Aparece um botão de engrenagem; toque para ver os erros e o `console.log`. **Tire essas linhas** antes de publicar.

## 9. E as lojas de apps?

Um jogo web instalado pela tela inicial já se comporta como app. Ir para a **Google Play** ou a **App Store** traz mais alcance, mas também custos e trabalho:

| | Web (GitHub Pages / itch.io) | Lojas de apps |
|---|---|---|
| Custo | Grátis | Google Play: taxa única de cadastro; App Store: anuidade (os valores mudam, confira nos sites oficiais) |
| Computador | Não precisa | Precisa: Android Studio para Android; **Mac com Xcode** para iPhone |
| Atualizar | Na hora | Passa por revisão da loja |
| Regras para público infantil | As suas, e a lei (seção 10) | As suas, a lei e as políticas da loja para apps de crianças, que são bem rigorosas |

Se um dia quiser, ferramentas como o **Capacitor** "embrulham" um jogo web num projeto de app Android e iOS, sem reescrever o jogo. Mas comece pela web: é onde você valida se o jogo funciona com os alunos.

## 10. Privacidade: o jogo educativo mais seguro é o que não coleta nada

Jogos educativos costumam ser usados por **crianças e adolescentes**. No Brasil, a **LGPD** (Lei Geral de Proteção de Dados) exige cuidado especial: para tratar dados pessoais de crianças, é preciso o **consentimento específico de pelo menos um dos pais ou responsável**, e sempre no **melhor interesse da criança**.

O jeito mais simples e seguro de cumprir isso é **não coletar dados pessoais**:

- Guarde recordes e progresso **só no aparelho** (`localStorage`), sem enviar para lugar nenhum.
- Não peça nome completo, e-mail, foto, localização nem idade exata. Se quiser um "nome no placar", use um **apelido** que fica só no aparelho.
- Não coloque **anúncios** nem bibliotecas de rastreamento ou estatística em jogos para crianças.
- Se a escola quiser **notas no sistema**, peça orientação à coordenação: isso envolve contrato, termo e a política de dados da escola.

Mesmo sem coletar nada, escreva uma **política de privacidade** curta e honesta, e deixe um link no menu do jogo:

```texto
Privacidade do Labirinto da Tabuada

Este jogo não coleta, não envia e não vende nenhum dado pessoal.
O recorde e o progresso ficam guardados apenas neste aparelho
(no armazenamento do navegador) e podem ser apagados limpando
os dados do site. O jogo não tem anúncios nem rastreamento.

Dúvidas: [um contato da escola ou do projeto]
```

## 11. Lista final de lançamento

Use esta lista a cada versão. As marcações ficam guardadas no aparelho:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lista de lançamento</title>
<style>
  body { margin: 0; padding: 12px 14px; font-family: system-ui, sans-serif; background: #fffaf0; color: #2d3436; font-size: 16px; }
  h2 { font-size: 17px; margin: 14px 0 4px; color: #5b3cc4; }
  label { display: flex; gap: 10px; align-items: flex-start; padding: 8px 0; border-bottom: 1px solid #eee3cf; line-height: 1.35; }
  input { width: 22px; height: 22px; flex: none; margin-top: 1px; accent-color: #1e7e4f; }
  #barra { position: sticky; top: 0; background: #fffaf0; padding: 6px 0 8px; }
  #progresso { height: 12px; border-radius: 6px; background: #eee3cf; overflow: hidden; }
  #cheio { height: 100%; width: 0; background: #1e7e4f; transition: width .3s; }
  button { font: inherit; min-height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid #ccc; background: #fff; margin-top: 14px; }
</style>
</head>
<body>
<div id="barra"><b id="texto"></b><div id="progresso"><div id="cheio"></div></div></div>
<div id="lista"></div>
<button id="limpar">Começar nova versão (desmarcar tudo)</button>
<script>
const grupos = {
  "Conteúdo": [
    "O objetivo de aprendizagem está claro na ficha de design",
    "Todas as perguntas e respostas foram conferidas por uma pessoa",
    "Cada erro mostra uma explicação que ensina",
    "O texto foi lido por alguém da idade do público",
  ],
  "Celular": [
    "Testado em dois celulares diferentes",
    "Botões com pelo menos 44 pixels; nada importante perto das bordas",
    "Funciona em pé (ou trava na orientação certa)",
    "Abre em modo avião depois da primeira visita",
    "Compreensível com o som desligado",
  ],
  "App": [
    "manifest.json com nome, nome curto, cores e ícones 192 e 512",
    "apple-touch-icon para iPhone",
    "VERSAO do sw.js trocada e lista de arquivos completa",
    "Instalado na tela inicial: ícone e nome corretos",
  ],
  "Cuidado": [
    "Nenhum dado pessoal coletado; recorde só no aparelho",
    "Sem anúncios nem rastreamento",
    "Política de privacidade com link no menu",
    "Licenças das bibliotecas, imagens e sons respeitadas",
    "Console de testes (Eruda) removido",
  ],
};
const CHAVE = "meujogo.lista-lancamento";
let marcados = {};
try { marcados = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) {}
const total = Object.values(grupos).flat().length;
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(marcados)); } catch (e) {} }
function progresso() {
  const n = Object.values(marcados).filter(Boolean).length;
  document.getElementById("texto").textContent = n === total ? "🚀 Pronto para lançar!" : `${n} de ${total} itens`;
  document.getElementById("cheio").style.width = (n / total) * 100 + "%";
}
const lista = document.getElementById("lista");
for (const [grupo, itens] of Object.entries(grupos)) {
  const h = document.createElement("h2");
  h.textContent = grupo;
  lista.append(h);
  for (const item of itens) {
    const l = document.createElement("label"), c = document.createElement("input");
    c.type = "checkbox";
    c.checked = !!marcados[item];
    c.onchange = () => { marcados[item] = c.checked; salvar(); progresso(); };
    l.append(c, item);
    lista.append(l);
  }
}
document.getElementById("limpar").onclick = () => {
  marcados = {}; salvar();
  lista.querySelectorAll("input").forEach((c) => (c.checked = false));
  progresso();
};
progresso();
</script>
</body>
</html>
```

```quiz
? Você publicou uma correção, mas no celular o jogo continua com o erro antigo. Qual a causa mais provável?
- O GitHub Pages não aceita correções
+ O service worker está entregando os arquivos antigos do cache; falta trocar a VERSAO
- O celular precisa ser reiniciado
> Troque a VERSAO (v1 → v2): o service worker novo apaga o cache antigo.

? Por que usar `src="jogo.js"` em vez de `src="/jogo.js"`?
+ Porque no GitHub Pages o jogo fica dentro de uma pasta, e a barra no começo aponta para a raiz do site
- Porque a barra deixa o jogo mais lento
- Não há diferença
> Caminhos relativos funcionam em qualquer pasta.

? Qual é o jeito mais seguro de lidar com dados de crianças num jogo educativo?
- Pedir o nome completo e a escola para o placar
- Enviar o progresso para uma planilha pública
+ Não coletar dados pessoais e guardar o progresso só no aparelho
> Sem dados pessoais, não há o que vazar. E escreva uma política de privacidade honesta.

? O que é preciso para publicar um jogo para iPhone na App Store?
- Só um celular
+ Um Mac com Xcode e uma conta paga de desenvolvedor
- Nada; é automático depois do GitHub Pages
> Por isso a web é o melhor começo: grátis e sem computador.
```

> [!RESUMO]
> - App web = endereço `https://` + `manifest.json` + ícones + service worker.
> - Caminhos relativos, nomes sem espaços e acentos, Three.js local (`lib/`) ou CDN com versão fixa.
> - Service worker: cache com **VERSAO**; troque a cada atualização; apague só os caches do próprio jogo.
> - Publique de graça no GitHub Pages (dá para fazer pelo celular) ou no itch.io; compartilhe por link ou QR code.
> - Lojas de apps exigem computador (e Mac para iPhone) e custos: comece pela web.
> - Privacidade: não colete dados pessoais; recorde só no aparelho; sem anúncios; política de privacidade honesta.

## Exercícios {.exercicios}

**1.** [[Fixação]] Explique, com suas palavras, o que acontece se você publicar uma nova versão do jogo **sem** trocar a `VERSAO` do service worker. E por que o filtro de limpeza usa `startsWith("tabuada3d-")`?

~~~resposta
Sem trocar a `VERSAO`, o arquivo `sw.js` só muda se você mexeu nele; se não mexeu, o navegador nem instala um service worker novo, e o antigo continua entregando os arquivos velhos do cache. A pessoa fica presa na versão antiga.

O `startsWith("tabuada3d-")` existe porque todos os projetos do mesmo usuário no GitHub Pages ficam no mesmo endereço e compartilham os caches. Sem o filtro, o service worker de um jogo apagaria o cache dos outros (por exemplo, o desta apostila), e eles deixariam de funcionar sem internet.
~~~

**2.** [[Prática]] Escreva `validarManifest(m)`, que devolve uma **lista de problemas** (textos) de um manifest. Regras:
- falta `name` → `"falta name"`
- falta `start_url` → `"falta start_url"`
- `short_name` com mais de 12 caracteres → `"short_name longo"`
- `display` diferente de `"fullscreen"`, `"standalone"` e `"minimal-ui"` → `"display inválido"`
- não há ícone com `sizes` igual a `"192x192"` → `"falta ícone 192"`; idem para `"512x512"` → `"falta ícone 512"`

Devolva os problemas **nessa ordem**; manifest perfeito devolve `[]`.

```inicio-js
function validarManifest(m) {
  const problemas = [];

  return problemas;
}
```

```teste
const bom = { name: "Labirinto", short_name: "Tabuada 3D", start_url: "./", display: "fullscreen", icons: [{ src: "a.png", sizes: "192x192" }, { src: "b.png", sizes: "512x512" }] }
igual(validarManifest(bom), [], "manifest perfeito")
igual(validarManifest({ ...bom, name: undefined }), ["falta name"], "sem nome")
igual(validarManifest({ ...bom, short_name: "Labirinto da Tabuada" }), ["short_name longo"], "nome curto longo")
igual(validarManifest({ ...bom, display: "janela" }), ["display inválido"], "display errado")
igual(validarManifest({ ...bom, icons: [{ src: "a.png", sizes: "192x192" }] }), ["falta ícone 512"], "só um ícone")
igual(validarManifest({}), ["falta name", "falta start_url", "display inválido", "falta ícone 192", "falta ícone 512"], "vazio")
```

~~~resposta
```js
function validarManifest(m) {
  const problemas = [];
  if (!m.name) problemas.push("falta name");
  if (!m.start_url) problemas.push("falta start_url");
  if (m.short_name && m.short_name.length > 12) problemas.push("short_name longo");
  if (!["fullscreen", "standalone", "minimal-ui"].includes(m.display)) problemas.push("display inválido");
  const tamanhos = (m.icons || []).map((i) => i.sizes);
  if (!tamanhos.includes("192x192")) problemas.push("falta ícone 192");
  if (!tamanhos.includes("512x512")) problemas.push("falta ícone 512");
  return problemas;
}
```

O `(m.icons || [])` evita erro quando não há a lista de ícones. Uma função assim, rodada antes de publicar, pega erros que só apareceriam no celular de alguém.
~~~

**3.** [[Prática]] Escreva `proximaVersao(versao)`: recebe um nome como `"tabuada3d-v7"` e devolve `"tabuada3d-v8"`. O prefixo pode ter hífens e o número pode ter vários dígitos.

```inicio-js
function proximaVersao(versao) {

}
```

```teste
igual(proximaVersao("tabuada3d-v7"), "tabuada3d-v8", "v7 → v8")
igual(proximaVersao("sistema-solar-v9"), "sistema-solar-v10", "v9 → v10")
igual(proximaVersao("jogo-v41"), "jogo-v42", "dois dígitos")
```

~~~resposta
```js
function proximaVersao(versao) {
  const i = versao.lastIndexOf("-v");
  const numero = Number(versao.slice(i + 2));
  return versao.slice(0, i + 2) + (numero + 1);
}
```

`lastIndexOf` acha o **último** `-v`, então hífens no nome do jogo não atrapalham. Com expressão regular, ficaria: `versao.replace(/\d+$/, (n) => Number(n) + 1)`.
~~~

**4.** [[Prática]] Escreva `faltandoNoCache(usados, cache)`: recebe a lista de arquivos que o jogo usa e a lista `ARQUIVOS` do service worker, e devolve os arquivos usados que **não estão** no cache (esses vão falhar em modo avião), sem repetir.

```inicio-js
function faltandoNoCache(usados, cache) {

}
```

```teste
igual(faltandoNoCache(["index.html", "jogo.js", "som.mp3"], ["index.html", "jogo.js"]), ["som.mp3"], "esqueceu o som")
igual(faltandoNoCache(["a.js", "a.js", "b.png"], []), ["a.js", "b.png"], "sem repetir")
igual(faltandoNoCache(["index.html"], ["index.html", "extra.png"]), [], "tudo certo")
```

~~~resposta
```js
function faltandoNoCache(usados, cache) {
  const guardados = new Set(cache);
  return [...new Set(usados)].filter((f) => !guardados.has(f));
}
```

`new Set(usados)` tira as repetições; o `Set` do cache deixa a busca rápida.
~~~

**5.** [[Desafio]] Publique de verdade um dos seus jogos (pode ser o Caça-Números, o Labirinto da Tabuada ou um seu): crie o repositório, envie os arquivos com `manifest.json`, ícones e `sw.js`, ative o GitHub Pages, instale na tela inicial e teste em modo avião. Use a lista de lançamento da seção 11. Depois, faça uma pequena mudança, troque a `VERSAO` e confirme que a mudança chegou ao celular.

~~~resposta
Roteiro de conferência:

1. O endereço `https://seu-usuario.github.io/nome-do-repositorio/` abre o jogo.
2. No celular, instale pela tela inicial; confira ícone e nome.
3. Abra uma vez com internet, feche, ligue o modo avião e abra de novo: deve funcionar.
4. Mude algo visível (a cor do fundo, por exemplo), troque `VERSAO` para `v2` e faça o *commit*.
5. Com internet, abra o jogo, feche e abra de novo: a mudança aparece. (Na primeira abertura, o service worker novo é instalado; na segunda, ele já está no comando.)

Se algo falhar sem internet, a causa quase sempre é um arquivo que faltou na lista `ARQUIVOS` (o exercício 4 ajuda a achar).
~~~
