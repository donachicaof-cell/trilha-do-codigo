/* Aulas completas — Trilha avançada, missões a61 a a84. (l: linguagem dos códigos da aula, quando difere da missão) */
(function (G) {
  const AU = G.TRILHA.AULAS = G.TRILHA.AULAS || {};
  const A = (id, o) => { AU[id] = o; };

  A('a61', {
    l: 'sh',
    p: ['No terminal, o que "cd projetos" faz?', ['Cria a pasta projetos', 'Entra na pasta projetos', 'Apaga a pasta'], 1, 'cd = change directory.'],
    i: 'O terminal é conversar com o computador por comandos curtos: ver onde você está, listar, entrar em pastas e criar arquivos.',
    an: 'É o gerenciador de arquivos sem as janelas: em vez de clicar nas pastas, você diz o nome delas.',
    ex: ['Criar um projeto do zero', [
      ['Onde estou?', '~~~sh\npwd\n~~~'],
      ['Crie e entre na pasta', '~~~sh\nmkdir site\ncd site\n~~~'],
      ['Crie um arquivo e confira', '~~~sh\ntouch index.html\nls\n~~~']
    ]],
    er: ['cd Meus Projetos', 'cd "Meus Projetos"', 'O espaço separa argumentos. Nomes com espaço vão entre aspas.'],
    c: [['"cd .." leva você para…', ['A pasta raiz', 'A pasta de cima (pai)'], 1, '.. é a pasta pai; . é a atual.']],
    r: ['pwd: onde estou. ls: o que tem aqui.', 'cd entra; cd .. sobe; mkdir cria pasta; touch cria arquivo.', 'Aspas em nomes com espaço.']
  });
  A('a62', {
    l: 'sh',
    p: ['Qual a ordem certa para salvar uma foto do projeto no Git?', ['commit → add', 'add → commit'], 1, 'add prepara, commit grava.'],
    i: 'git init cria o repositório, git add escolhe o que vai na foto e git commit grava a foto com uma mensagem.',
    an: 'add é pôr as pessoas na frente da câmera; commit é apertar o botão da foto.',
    ex: ['Primeiro commit', [
      ['Inicie', '~~~sh\ngit init\n~~~'],
      ['Veja e prepare', '~~~sh\ngit status\ngit add index.html\n~~~'],
      ['Grave', '~~~sh\ngit commit -m "Cria página inicial"\n~~~']
    ]],
    er: ['git commit', 'git commit -m "Cria página inicial"', 'Sem -m, o Git abre um editor de texto para a mensagem, o que confunde quem está começando.'],
    c: [['git status mostra…', ['O histórico de commits', 'O que mudou e o que está preparado'], 1, 'git log mostra o histórico.']],
    r: ['git init uma vez por projeto.', 'git add → git commit -m "…".', 'git status sempre que estiver em dúvida.']
  });
  A('a63', {
    l: 'sh',
    p: ['Para criar uma tela nova sem arriscar a versão que funciona, você…', ['Edita direto na main', 'Cria uma branch'], 1, 'Depois junta com merge.'],
    i: 'Uma branch é uma linha de trabalho paralela; git switch troca de linha e git merge traz o trabalho de volta.',
    an: 'É um rascunho num caderno separado: se ficar bom, você passa a limpo no caderno principal.',
    ex: ['Fluxo de uma funcionalidade', [
      ['Crie e entre', '~~~sh\ngit switch -c tela-login\n~~~'],
      ['Trabalhe e grave', '~~~sh\ngit add .\ngit commit -m "Adiciona tela de login"\n~~~'],
      ['Volte e junte', '~~~sh\ngit switch main\ngit merge tela-login\n~~~']
    ]],
    er: ['git merge main   # estando na tela-login, querendo levar para a main', 'git switch main\ngit merge tela-login', 'merge traz a branch citada PARA a branch em que você está. Primeiro vá para o destino.'],
    c: [['Um conflito de merge acontece quando…', ['As duas branches mudaram as mesmas linhas', 'Sempre'], 0, 'Você decide manualmente qual versão fica.']],
    r: ['git switch -c nova: cria e entra.', 'Faça commits na branch.', 'Vá para o destino e git merge origem.']
  });
  A('a64', {
    l: 'sh',
    p: ['Seu código está no seu PC. Para ele ir para o GitHub, você usa…', ['git pull', 'git push'], 1, 'push empurra; pull puxa.'],
    i: 'O remoto (origin) é a cópia do projeto no GitHub; push envia seus commits e pull traz os commits dos outros.',
    an: 'É um caderno compartilhado na nuvem: você envia as páginas que escreveu e baixa as que os colegas escreveram.',
    ex: ['Ligar e enviar', [
      ['Aponte o remoto', '~~~sh\ngit remote add origin https://github.com/voce/site.git\n~~~'],
      ['Primeiro envio', '~~~sh\ngit push -u origin main\n~~~'],
      ['Dia seguinte, antes de trabalhar', '~~~sh\ngit pull\n~~~']
    ]],
    er: ['git push   # e dá "rejected" porque o remoto tem commits novos', 'git pull\ngit push', 'Se alguém enviou antes, você precisa trazer (pull) e integrar antes de enviar.'],
    c: [['git clone serve para…', ['Baixar um repositório inteiro pela primeira vez', 'Copiar um arquivo'], 0, 'Depois disso, pull mantém atualizado.']],
    r: ['clone: baixa a primeira vez.', 'pull antes de trabalhar; push depois de commitar.', 'Pull request: pedido de revisão para juntar.']
  });
  A('a65', {
    l: 'sh',
    p: ['Você commitou com a mensagem errada (e ainda não enviou). Dá para corrigir?', ['Não', 'Sim: git commit --amend'], 1, 'Só altere commits que ainda não compartilhou.'],
    i: 'No dia a dia, o Git tem comandos para desfazer com segurança, ignorar arquivos e entender o histórico.',
    an: 'É a borracha de um caderno: apagar o que só você viu é tranquilo; o que já foi distribuído, você corrige com uma errata.',
    ex: ['Ferramentas do dia a dia', [
      ['Ignorar arquivos', '.gitignore com node_modules/ e .env'],
      ['Desfazer um commit já enviado (errata)', '~~~sh\ngit revert <hash>\n~~~'],
      ['Guardar mudanças temporariamente', '~~~sh\ngit stash\ngit stash pop\n~~~']
    ]],
    er: ['git add .env   # senhas no repositório', '# .gitignore\n.env', 'Uma senha que vai para o histórico do Git fica lá mesmo depois de apagada. Ignore arquivos de segredos desde o início.'],
    c: [['Num commit já enviado, o mais seguro para desfazer é…', ['git reset --hard e push --force', 'git revert'], 1, 'revert cria um commit novo sem reescrever o histórico dos outros.']],
    r: ['.gitignore para segredos e dependências.', 'revert para desfazer o que já foi enviado.', 'stash guarda; log mostra a história.']
  });
  A('a66', {
    l: 'sh',
    p: ['Para usar uma biblioteca pronta num projeto JavaScript, você…', ['Copia o código da internet', 'Instala com npm install'], 1, 'O npm baixa e registra a dependência.'],
    i: 'Node.js roda JavaScript fora do navegador; o npm gerencia as bibliotecas do projeto, registradas no package.json.',
    an: 'O npm é uma loja de peças: você pede a peça pelo nome e ela é entregue e anotada na lista do projeto.',
    ex: ['Projeto Node do zero', [
      ['Crie o package.json', '~~~sh\nnpm init -y\n~~~'],
      ['Instale uma biblioteca', '~~~sh\nnpm install dayjs\n~~~'],
      ['Rode seu código', '~~~sh\nnode app.js\n~~~']
    ]],
    er: ['git add node_modules', '# .gitignore\nnode_modules/', 'node_modules pode ter milhares de arquivos. Quem baixar o projeto roda npm install e recria tudo a partir do package.json.'],
    c: [['npm run test executa…', ['O script "test" do package.json', 'Todos os arquivos .js'], 0, 'Scripts são atalhos de comandos.']],
    r: ['node arquivo.js roda.', 'npm init, npm install pacote.', 'node_modules no .gitignore.']
  });
  A('a67', {
    p: ['"Na minha máquina funciona!" Qual ferramenta resolve esse problema?', ['Docker', 'Um editor melhor'], 0, 'O contêiner leva o ambiente junto com o código.'],
    i: 'Deploy é colocar o programa no ar; Docker empacota o programa com o seu ambiente e o CI/CD testa e publica automaticamente a cada mudança.',
    an: 'O Docker é um contêiner de navio: tudo vai dentro, e funciona igual em qualquer porto.',
    ex: ['Pipeline típico', [
      ['Push no GitHub', 'dispara o CI'],
      ['CI', 'instala dependências e roda os testes'],
      ['CD', 'se passou, gera a imagem Docker e publica no servidor']
    ]],
    er: ['// publicar direto da sua máquina, sem testes', '// todo push passa por testes automáticos antes do deploy', 'O CI pega o erro antes de ele chegar aos usuários.'],
    c: [['Uma imagem Docker é…', ['Um print da tela', 'Um pacote com o programa e tudo de que ele precisa para rodar'], 1, 'O contêiner é a imagem em execução.']],
    r: ['Deploy = pôr no ar.', 'Docker = ambiente empacotado.', 'CI testa; CD publica, a cada push.']
  });
  A('a68', {
    p: ['No TDD, o primeiro passo é…', ['Escrever o código', 'Ver um teste falhar'], 1, 'Vermelho → verde → refatorar.'],
    i: 'Leia os testes como especificação: cada um diz uma regra; faça passar um por vez, do mais simples ao mais chato.',
    an: 'É cozinhar seguindo as fotos do prato pronto: cada teste é uma foto de como o resultado deve ficar.',
    ex: ['Formatar números com separador de milhar', [
      ['Duas casas, vírgula decimal', '~~~js\nlet [int, dec] = Math.abs(v).toFixed(2).split(".");\n~~~'],
      ['Pontos a cada 3 dígitos, da direita', '~~~js\nint = int.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");\n~~~'],
      ['Monte o texto', '~~~js\nreturn int + "," + dec;\n~~~']
    ]],
    er: ['return "R$ " + v.toFixed(2);', '// trate separador de milhar, vírgula decimal e o sinal negativo', 'Passar no teste mais simples não basta: cada teste vermelho mostra uma regra que ainda falta.'],
    c: [['(0.1 + 0.2).toFixed(2) é…', ['"0.30"', '"0.3"'], 0, 'toFixed sempre devolve um texto com as casas pedidas.']],
    r: ['Teste = especificação.', 'Um teste por vez, do simples ao complexo.', 'Casos-limite: negativo, zero, arredondamento.']
  });
  A('a69', {
    l: 'js',
    p: ['Uma classe que calcula o salário, gera o PDF e manda e-mail tem quantos motivos para mudar?', ['1', '3'], 1, 'Isso fere o S do SOLID.'],
    i: 'SOLID são cinco princípios para código fácil de mudar: responsabilidade única, aberto/fechado, Liskov, segregação de interfaces e inversão de dependência.',
    an: 'É uma cozinha profissional: cada estação faz uma coisa, e trocar o forno não exige refazer a cozinha inteira.',
    ex: ['Aplicando o S e o D', [
      ['Antes', 'class Relatorio { calcular() {…} gerarPDF() {…} enviarEmail() {…} }'],
      ['S: separe responsabilidades', 'Calculadora, GeradorPDF, Notificador'],
      ['D: receba a dependência', '~~~js\nclass Notificador { constructor(enviador) { this.enviador = enviador; } }\n~~~']
    ]],
    er: ['if (tipo === "pix") ... else if (tipo === "boleto") ... // e cresce a cada novo tipo', 'const pagamentos = { pix: new Pix(), boleto: new Boleto() };\npagamentos[tipo].pagar(valor);', 'Aberto/fechado: para um tipo novo você adiciona uma classe, sem editar o código que já funciona.'],
    c: [['Inverter a dependência ajuda principalmente…', ['Nos testes (dá para passar um falso)', 'Na velocidade'], 0, 'Você injeta um enviador de e-mail falso no teste.']],
    r: ['S: um motivo para mudar.', 'O: estender sem editar.', 'D: dependa de abstrações e receba-as de fora.']
  });
  A('a70', {
    l: 'js',
    p: ['Um YouTuber avisa todos os inscritos quando publica. Que padrão é esse?', ['Singleton', 'Observer'], 1, 'Os inscritos "observam" o canal.'],
    i: 'Padrões de projeto são soluções com nome para problemas que se repetem: Observer, Strategy, Factory, Adapter, Decorator, Singleton…',
    an: 'São jogadas ensaiadas de um time: em vez de inventar a cada partida, o time chama a jogada pelo nome.',
    ex: ['Três padrões em uma frase', [
      ['Strategy', 'trocar o algoritmo em tempo de execução (frete por PAC ou SEDEX)'],
      ['Adapter', 'encaixar uma interface em outra (tomada de três pinos no adaptador)'],
      ['Factory', 'uma função que decide qual objeto criar']
    ]],
    er: ['// usar um padrão só porque ele existe', '// use o padrão quando o problema dele aparecer', 'Padrão sem necessidade é complexidade extra. O nome ajuda a conversa; o problema justifica o uso.'],
    c: [['"Envolver um objeto para adicionar comportamento sem alterá-lo" é…', ['Decorator', 'Observer'], 0, 'Como uma capinha no celular.']],
    r: ['Padrões = vocabulário comum.', 'Observer, Strategy, Factory, Adapter, Decorator.', 'Use quando o problema aparecer.']
  });
  A('a71', {
    p: ['Um botão com 3 funções inscritas no clique: quantas rodam quando ele é clicado?', ['1', '3'], 1, 'Todas as inscritas.'],
    i: 'O emissor guarda, para cada nome de evento, uma lista de funções; emit chama todas, off remove uma e once remove a si mesma após rodar.',
    an: 'É uma lista de transmissão do WhatsApp: cada evento é uma lista, e cada mensagem vai para todos os contatos dela.',
    ex: ['Peças do emissor', [
      ['Mapa de listas', '~~~js\nthis.ouvintes = {};\n~~~'],
      ['Inscrever', '~~~js\n(this.ouvintes[ev] ||= []).push(fn);\n~~~'],
      ['Emitir', '~~~js\nfor (const fn of [...(this.ouvintes[ev] || [])]) fn(...args);\n~~~']
    ]],
    er: ['for (const fn of this.ouvintes[ev]) fn(...args);   // e um once se remove no meio', 'for (const fn of [...this.ouvintes[ev]]) fn(...args);', 'Remover itens do array enquanto ele é percorrido faz pular ouvintes. Percorra uma cópia.'],
    c: [['Para o off funcionar, a função passada precisa ser…', ['A mesma referência usada no on', 'Uma função com o mesmo código'], 0, 'Funções são comparadas por referência.']],
    r: ['{ evento: [funções] }.', 'emit percorre uma cópia.', 'once = inscrição que se cancela ao rodar.']
  });
  A('a72', {
    p: ['f(g(x)) aplica primeiro…', ['f', 'g'], 1, 'De dentro para fora.'],
    i: 'Compor funções é ligá-las em sequência; um pipeline passa o valor por cada uma, e um middleware decide se chama a próxima.',
    an: 'É uma linha de montagem: cada estação recebe a peça, faz sua parte e passa adiante.',
    ex: ['pipeline com reduce', [
      ['Recebe as funções', '~~~js\nconst pipeline = (...fns) =>\n~~~'],
      ['Devolve uma função que passa o valor por todas', '~~~js\n  x => fns.reduce((v, f) => f(v), x);\n~~~'],
      ['Uso', '~~~js\npipeline(x => x + 1, x => x * 2)(3)   // 8\n~~~']
    ]],
    er: ['function proximo() { middlewares[i++](ctx, proximo); }   // sem checar o fim', 'function proximo() { if (i < middlewares.length) middlewares[i++](ctx, proximo); }', 'Quando acabam os middlewares, chamar o próximo índice tenta executar undefined.'],
    c: [['Um middleware que NÃO chama proximo()…', ['Interrompe a corrente', 'Dá erro'], 0, 'É assim que um middleware de autenticação barra o acesso.']],
    r: ['pipeline: reduce aplicando cada função.', 'middleware: (ctx, proximo) => ….', 'Não chamar proximo interrompe.']
  });
  A('a73', {
    p: ['Mudar o id na URL (/pedido/42 → /pedido/43) e ver o pedido de outra pessoa é…', ['Normal', 'Uma falha de controle de acesso'], 1, 'O topo do OWASP Top 10.'],
    i: 'O OWASP Top 10 lista as falhas de segurança mais comuns em aplicações web; a maioria vem de confiar demais no que o usuário envia.',
    an: 'É a lista das portas e janelas que os ladrões mais testam: conhecê-la é o primeiro passo para trancar a casa.',
    ex: ['Falhas clássicas e a defesa', [
      ['Controle de acesso quebrado', 'confira no servidor se o usuário é dono do recurso'],
      ['Injeção (SQL)', 'consultas parametrizadas'],
      ['XSS', 'escapar o HTML do que vem do usuário']
    ]],
    er: ['// esconder o botão "Apagar" no front-end e pronto', '// verificar a permissão também no servidor', 'Qualquer pessoa pode chamar a API direto, sem a sua tela. A regra precisa estar no back-end.'],
    c: [['Senhas devem ser guardadas…', ['Em texto puro', 'Com hash lento e sal (bcrypt, argon2)'], 1, 'Assim, um vazamento não revela as senhas.']],
    r: ['Nunca confie na entrada do usuário.', 'Valide permissões no servidor.', 'Parametrize SQL, escape HTML, use hash nas senhas.']
  });
  A('a74', {
    p: ['Se um comentário com <script> for exibido como HTML na página, o script…', ['É ignorado', 'Roda no navegador de quem ler'], 1, 'Isso é XSS.'],
    i: 'Para exibir texto do usuário com segurança, troque os caracteres especiais do HTML por entidades; o & deve ser trocado primeiro.',
    an: 'É colocar o texto dentro de um vidro: as pessoas leem, mas ninguém consegue "mexer" na página através dele.',
    ex: ['Escapando "<b>"', [
      ['< vira &lt;', '> vira &gt;'],
      ['Resultado', '&lt;b&gt;: aparece na tela como <b>, mas não vira negrito'],
      ['Em JS, com um mapa', '~~~js\ntexto.replace(/[&<>"\']/g, c => mapa[c])\n~~~']
    ]],
    er: ['s.replace(/</g, "&lt;").replace(/&/g, "&amp;")', 's.replace(/&/g, "&amp;").replace(/</g, "&lt;")', 'Trocando o & por último, o &lt; já criado vira &amp;lt;: escape duplo.'],
    c: [['No navegador, a forma mais simples de evitar XSS ao inserir texto é…', ['innerHTML', 'textContent'], 1, 'textContent nunca interpreta HTML.']],
    r: ['Escape &, <, >, ", \'.', '& primeiro (ou tudo numa regex só).', 'Prefira textContent a innerHTML.']
  });
  A('a75', {
    p: ['Um usuário faz 1000 requisições por segundo na sua API. O que fazer?', ['Atender todas', 'Limitar a taxa (rate limiting)'], 1, 'Protege o servidor e os outros usuários.'],
    i: 'Balde de fichas: o balde enche com o tempo até a capacidade; cada requisição gasta uma ficha, e sem ficha, ela é recusada.',
    an: 'É o cartão de fichas do parque: você ganha fichas aos poucos, pode juntar algumas, mas não infinitas.',
    ex: ['Reabastecendo pelo tempo passado', [
      ['Quanto tempo passou', '~~~js\nconst seg = (agoraMs - ultimo) / 1000;\n~~~'],
      ['Encha sem passar da capacidade', '~~~js\nfichas = Math.min(capacidade, fichas + seg * porSegundo);\nultimo = agoraMs;\n~~~'],
      ['Gaste se der', '~~~js\nif (fichas >= 1) { fichas--; return true; }\nreturn false;\n~~~']
    ]],
    er: ['fichas = fichas + seg * porSegundo;', 'fichas = Math.min(capacidade, fichas + seg * porSegundo);', 'Sem o limite, depois de horas parado o usuário acumularia milhares de fichas.'],
    c: [['Por que receber agoraMs como parâmetro em vez de usar Date.now()?', ['Para poder testar com tempos controlados', 'Por velocidade'], 0, 'Funções que recebem o tempo são fáceis de testar.']],
    r: ['Reabasteça pelo tempo passado.', 'Teto = capacidade.', 'Ficha ≥ 1 → permite e gasta.']
  });
  A('a76', {
    p: ['Um site cresce de 100 para 1 milhão de usuários. Qual a primeira solução comum para leituras lentas?', ['Reescrever tudo', 'Cache'], 1, 'Guardar respostas frequentes perto de quem pede.'],
    i: 'System design é decidir como as peças se organizam em escala: balanceador de carga, cache, réplicas do banco, filas e CDN.',
    an: 'É planejar um restaurante que vai de 10 para 1000 clientes: mais cozinheiros, um recepcionista distribuindo mesas e pratos semiprontos.',
    ex: ['Desenho de um encurtador de links', [
      ['API', 'POST /encurtar e GET /:codigo'],
      ['Armazenamento', 'tabela codigo → url, com índice no código'],
      ['Escala', 'cache para os links mais acessados; leituras ≫ escritas']
    ]],
    er: ['// começar pelo Kubernetes para um app com 50 usuários', '// comece simples e escale onde a medição mostrar gargalo', 'Arquitetura grande demais cedo demais é custo e complexidade sem benefício.'],
    c: [['Uma fila de mensagens serve para…', ['Processar tarefas pesadas depois, sem travar a resposta', 'Guardar senhas'], 0, 'Ex.: enviar e-mails em segundo plano.']],
    r: ['Load balancer, cache, réplicas, filas, CDN.', 'Estime leituras × escritas.', 'Comece simples; meça; escale o gargalo.']
  });
  A('a77', {
    p: ['Quantos símbolos tem a base 62?', ['10 dígitos', '62: 10 dígitos + 26 minúsculas + 26 maiúsculas'], 1, 'Códigos curtos para números grandes.'],
    i: 'Converter para base 62 é igual a converter para binário: divida por 62 repetidamente e use os restos como símbolos, de trás para frente.',
    an: 'É o mesmo truque da conversão para binário, só que com 62 "moedas" diferentes em vez de 2.',
    ex: ['125 em base 62', [
      ['125 mod 62 = 1 → "1"', '125 div 62 = 2'],
      ['2 mod 62 = 2 → "2"', '2 div 62 = 0 → fim'],
      ['Ao contrário', '"21" (2 × 62 + 1 = 125)'],
      ['Decodificar', '~~~js\nn = n * 62 + ALFA.indexOf(c);\n~~~']
    ]],
    er: ['n = n / 62;', 'n = Math.floor(n / 62);', 'Em JS, / dá número decimal e o laço nunca chega a 0 direito.'],
    c: [['Qual o código de 0?', ['"" (vazio)', '"0"'], 1, 'Caso-limite: trate antes do laço.']],
    r: ['Restos de n mod 62, ao contrário.', 'Math.floor na divisão.', 'Decodifique com n × 62 + índice.']
  });
  A('a78', {
    p: ['O padrão /alunos/:id combina com /alunos/7?', ['Sim, com id = "7"', 'Não'], 0, ':id é um parâmetro.'],
    i: 'Um roteador compara o método e os segmentos do caminho com cada padrão; segmentos com ":" capturam o valor como parâmetro.',
    an: 'É a recepcionista de um prédio: pelo andar e pela sala pedidos, ela sabe para quem encaminhar a visita.',
    ex: ['Comparando segmento por segmento', [
      ['Quebre os dois', '"/alunos/:id" → ["alunos", ":id"] · "/alunos/7" → ["alunos", "7"]'],
      ['Mesmo tamanho? Compare cada segmento', 'fixo precisa ser igual; ":id" captura "7"'],
      ['Combinou', 'chame handler({ id: "7" })']
    ]],
    er: ['"/alunos/7/".split("/")   // ["", "alunos", "7", ""]', '"/alunos/7/".split("/").filter(Boolean)   // ["alunos", "7"]', 'Barras no início e no fim geram strings vazias que atrapalham a comparação.'],
    c: [['Mesmo caminho, método diferente (GET × POST)…', ['É a mesma rota', 'São rotas diferentes'], 1, 'O método faz parte da chave da rota.']],
    r: ['Divida em segmentos (sem vazios).', 'Fixo = igual; ":nome" captura.', 'Confira método e quantidade de segmentos.']
  });
  A('a79', {
    p: ['O que acontece primeiro quando o computador lê "x = 2 + 3"?', ['Ele já calcula', 'Ele quebra o texto em pedaços (tokens)'], 1, 'Léxico → sintaxe → execução.'],
    i: 'Uma linguagem funciona em etapas: o léxico corta o texto em tokens, o parser monta a árvore sintática e o interpretador (ou compilador) executa.',
    an: 'É ler uma frase: primeiro você separa as palavras, depois entende a gramática e só então o significado.',
    ex: ['"2 + 3 * 4" pelas etapas', [
      ['Tokens', '2 · + · 3 · * · 4'],
      ['Árvore (a multiplicação fica mais funda)', '+(2, *(3, 4))'],
      ['Avaliação de baixo para cima', '3 * 4 = 12 → 2 + 12 = 14']
    ]],
    er: ['// avaliar da esquerda para a direita: (2 + 3) * 4 = 20', '// respeitar a precedência pela árvore: 14', 'A árvore codifica a precedência. Sem ela, a conta sai errada.'],
    c: [['Compilador e interpretador diferem em…', ['Um traduz tudo antes de rodar; o outro executa enquanto lê', 'Nada'], 0, 'Muitas linguagens modernas fazem um pouco dos dois (JIT).']],
    r: ['Léxico → tokens.', 'Parser → árvore (AST).', 'Interpretador percorre a árvore.']
  });
  A('a80', {
    p: ['Quantos tokens há em "soma=10+x2"?', ['3', '5'], 1, 'soma · = · 10 · + · x2.'],
    i: 'O analisador léxico percorre o texto com um índice e, olhando o caractere atual, decide que tipo de token começa ali e consome todos os caracteres dele.',
    an: 'É um caixa separando moedas e notas: ele olha o próximo item e já sabe em qual gaveta vai.',
    ex: ['Lendo um número', [
      ['É dígito?', '~~~js\nif (/\\d/.test(s[i])) {\n~~~'],
      ['Consuma enquanto for dígito (ou ponto)', '~~~js\n  let j = i;\n  while (j < s.length && /[\\d.]/.test(s[j])) j++;\n~~~'],
      ['Gere o token e avance', '~~~js\n  tokens.push({ tipo: "numero", valor: Number(s.slice(i, j)) });\n  i = j;\n}\n~~~']
    ]],
    er: ['while (i < s.length) {\n  if (s[i] === " ") continue;\n}', 'while (i < s.length) {\n  if (s[i] === " ") { i++; continue; }\n}', 'continue sem avançar o índice deixa o laço preso no mesmo espaço para sempre.'],
    c: [['Um caractere que nenhuma regra reconhece deve…', ['Ser ignorado em silêncio', 'Gerar um erro claro'], 1, 'Erros claros ajudam quem usa a linguagem.']],
    r: ['Índice + olhar o caractere atual.', 'Consuma o token inteiro e avance.', 'Pule espaços; erro para o desconhecido.']
  });
  A('a81', {
    p: ['Em 2 + 3 * 4, por que a multiplicação vem antes?', ['Porque está à direita', 'Porque tem maior precedência'], 1, 'O parser precisa respeitar isso.'],
    i: 'Descida recursiva: uma função por nível de precedência; expressao cuida de + e −, termo de * e /, fator de números, parênteses e sinal.',
    an: 'São andares de um prédio: o andar de cima (soma) só termina depois que os de baixo (multiplicação, parênteses) entregaram suas partes.',
    ex: ['As três funções', [
      ['expressao', '~~~js\nlet v = termo();\nwhile (atual === "+" || atual === "-") { /* consome e soma/subtrai termo() */ }\n~~~'],
      ['termo', '~~~js\nlet v = fator();\nwhile (atual === "*" || atual === "/") { /* consome e multiplica/divide fator() */ }\n~~~'],
      ['fator', 'número → valor; "(" → expressao() e exige ")"; "-" → −fator()']
    ]],
    er: ['function expressao() {\n  let v = fator();\n  ...', 'function expressao() {\n  let v = termo();\n  ...', 'Pular o nível do termo faz a soma "engolir" a multiplicação: a precedência quebra.'],
    c: [['Como tratar "(2 + 3)"?', ['No fator: chama expressao() de novo e consome ")"', 'Ignorar os parênteses'], 0, 'A recursão volta ao nível mais baixo de precedência.']],
    r: ['Um nível de precedência = uma função.', 'Laços while para operadores do mesmo nível (associatividade à esquerda).', 'Parênteses: recursão para expressao.']
  });
  A('a82', {
    p: ['Em vez de calcular o resultado, um parser pode devolver…', ['Só um número', 'Uma árvore que representa a expressão'], 1, 'A AST pode ser avaliada, otimizada ou impressa depois.'],
    i: 'O mesmo parser de descida recursiva, mas cada regra devolve um nó da árvore em vez de um número.',
    an: 'É a diferença entre resolver a conta e desenhar o "esqueleto" da conta para outra pessoa resolver.',
    ex: ['Montando nós', [
      ['Número', '~~~js\nreturn { tipo: "num", valor: 7 };\n~~~'],
      ['Operação', '~~~js\nesq = { tipo: "op", op: "+", esq, dir: termo() };\n~~~'],
      ['Resultado de 1 + 2 * 3', 'op + (num 1, op * (num 2, num 3))']
    ]],
    er: ['esq = { tipo: "op", op, esq: esq, dir: esq };', 'esq = { tipo: "op", op, esq: esq, dir: termo() };', 'O lado direito precisa ser lido do texto (chamando o nível de baixo), não copiado do esquerdo.'],
    c: [['Para avaliar uma AST, a função mais natural é…', ['Recursiva', 'Um laço for simples'], 0, 'Avalie os filhos e depois aplique o operador.']],
    r: ['Cada regra devolve um nó.', 'Nó de operação guarda op, esq e dir.', 'Avaliar = percorrer a árvore recursivamente.']
  });
  A('a83', {
    p: ['Variáveis locais de uma função ficam numa área de memória que é liberada…', ['Quando a função termina', 'Nunca'], 0, 'É a pilha (stack).'],
    i: 'Programas usam a pilha para chamadas de função e o heap para objetos; o coletor de lixo libera objetos que ninguém mais referencia.',
    an: 'A pilha é a pilha de pratos da pia (entra e sai em ordem); o heap é um depósito onde caixas ficam até ninguém mais precisar delas.',
    ex: ['O que acontece na memória', [
      ['Chamar f()', 'um quadro novo vai para a pilha com as variáveis locais'],
      ['new Objeto()', 'o objeto vai para o heap; a variável guarda a referência'],
      ['f termina', 'o quadro sai da pilha; se nada mais aponta para o objeto, o GC o recolhe']
    ]],
    er: ['const cache = {};\nfunction guardar(k, v) { cache[k] = v; }   // cresce para sempre', 'const cache = new Map();\n// limite o tamanho (ex.: LRU) ou remova o que não usa mais', 'Referências esquecidas impedem o coletor de lixo de liberar memória: vazamento de memória.'],
    c: [['Recursão infinita estoura…', ['O heap', 'A pilha (stack overflow)'], 1, 'Cada chamada empilha um quadro.']],
    r: ['Pilha: chamadas e locais.', 'Heap: objetos; GC libera o que ficou sem referência.', 'Meça antes de otimizar.']
  });
  A('a84', {
    p: ['Para rodar um programa numa linguagem inventada, você precisa de…', ['Mágica', 'Léxico + parser + interpretador, com um ambiente de variáveis'], 1, 'Tudo o que você construiu nas missões anteriores.'],
    i: 'Um interpretador completo junta as peças: tokenize, parseie em comandos e percorra-os mantendo um objeto com as variáveis.',
    an: 'É montar um carro com as peças que você já fabricou: motor (avaliador), chassi (parser) e painel (saída).',
    ex: ['Estrutura sugerida', [
      ['Ambiente', '~~~js\nconst vars = {};\nconst saida = [];\n~~~'],
      ['Um comando por linha (ou bloco)', 'atribuição → vars[nome] = avaliar(expr) · mostrar → saida.push(avaliar(expr))'],
      ['Blocos (se, enquanto)', 'parseie o bloco até o fim correspondente e execute-o recursivamente'],
      ['Planeje antes', 'teste com programas de 1 linha, depois 2, depois com blocos']
    ]],
    er: ['while (cond) executarBloco(corpo);   // cond avaliada só uma vez', 'while (avaliar(cond, vars)) executarBloco(corpo);', 'A condição precisa ser reavaliada a cada volta, senão o laço nunca termina (ou nunca começa).'],
    c: [['Qual a melhor forma de atacar um problema tão grande?', ['Escrever tudo de uma vez', 'Em pedaços pequenos, testando cada um'], 1, 'É o hábito que separa o sênior do iniciante.']],
    r: ['Léxico → parser → execução com ambiente.', 'Reaproveite o avaliador de expressões.', 'Construa e teste em pedaços pequenos.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
