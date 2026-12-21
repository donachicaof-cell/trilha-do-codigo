/* Aulas completas — Trilha avançada, missões a30 a a60. (l: linguagem dos códigos da aula, quando difere da missão) */
(function (G) {
  const AU = G.TRILHA.AULAS = G.TRILHA.AULAS || {};
  const A = (id, o) => { AU[id] = o; };

  A('a30', {
    p: ['Para ordenar 1 milhão de cartas, o que é mais rápido?', ['Comparar cada carta com todas as outras', 'Dividir em montes menores, ordenar cada um e juntar'], 1, 'Dividir e conquistar leva de O(n²) para O(n log n).'],
    i: 'Quase todo algoritmo famoso segue uma de poucas estratégias: força bruta, guloso, dividir e conquistar, programação dinâmica ou backtracking.',
    an: 'São estratégias de jogo de xadrez: testar tudo (força bruta), pegar a melhor jogada agora (guloso), dividir o problema (dividir e conquistar), lembrar posições já analisadas (PD) e voltar atrás quando dá errado (backtracking).',
    ex: ['Reconhecendo a estratégia pelo problema', [
      ['"Dar troco com notas de 100, 50, 20…"', 'Guloso: pegue sempre a maior que cabe.'],
      ['"Troco com moedas de 1, 3 e 4 para 6"', 'O guloso erra (4 + 1 + 1); PD acerta (3 + 3).'],
      ['"Todas as formas de montar um sudoku"', 'Backtracking: tente, e desfaça se travar.']
    ]],
    er: ['// "o guloso funcionou num exemplo, então está provado"', '// teste contraexemplos; se falhar, troque para PD', 'O guloso é rápido, mas só é correto em alguns problemas. Um único contraexemplo derruba a solução.'],
    c: [['Subproblemas que se repetem são o sinal de…', ['Programação dinâmica', 'Busca linear'], 0, 'Guarde e reaproveite as respostas.']],
    r: ['Força bruta: correta, mas lenta.', 'Guloso: rápido, nem sempre ótimo.', 'Dividir e conquistar, PD e backtracking para o resto.']
  });
  A('a31', {
    p: ['Juntar [1, 4] e [2, 3] em ordem leva quantas comparações, no máximo?', ['2', '3', '6'], 1, 'Compare sempre as "cabeças" das duas listas.'],
    i: 'O merge sort divide o array ao meio até sobrar um elemento, e depois intercala as metades já ordenadas.',
    an: 'Dois montes de provas já ordenados por nota: você olha o topo de cada monte e pega sempre a menor.',
    ex: ['Intercalar [1, 4] e [2, 3]', [
      ['Dois ponteiros: i = 0, j = 0', 'compare 1 com 2 → pega 1'],
      ['compare 4 com 2', 'pega 2'],
      ['compare 4 com 3', 'pega 3'],
      ['Sobrou só o 4', 'copie o resto → [1, 2, 3, 4]']
    ]],
    er: ['while (i < a.length && j < b.length) { ... }\nreturn r;', 'while (i < a.length && j < b.length) { ... }\nreturn r.concat(a.slice(i), b.slice(j));', 'Quando uma lista acaba, sobram elementos na outra. Esquecer de copiá-los perde dados.'],
    c: [['Qual é o caso base do merge sort?', ['Array com 0 ou 1 elemento', 'Array com 2 elementos'], 0, 'Já está ordenado: devolva uma cópia.']],
    r: ['Divida ao meio com slice.', 'Ordene cada metade (recursão).', 'Intercale com dois ponteiros e copie as sobras.']
  });
  A('a32', {
    p: ['Em "abcabc", qual o maior trecho sem letras repetidas?', ['"abca"', '"abc"', '"abcabc"'], 1, 'Tamanho 3.'],
    i: 'Janela deslizante: mantenha um trecho [ini, fim] válido; avance o fim e, quando o trecho ficar inválido, empurre o início.',
    an: 'É uma lupa que desliza por um texto: ela cresce pela direita e encolhe pela esquerda, sem nunca voltar.',
    ex: ['Maior soma de 3 elementos seguidos em [2, 1, 5, 1, 3]', [
      ['Primeira janela', '2 + 1 + 5 = 8'],
      ['Desliza: entra o 1, sai o 2', '8 + 1 − 2 = 7'],
      ['Desliza: entra o 3, sai o 1', '7 + 3 − 1 = 9 → maior']
    ]],
    er: ['for (let i = 0; i < s.length; i++)\n  for (let j = i; j < s.length; j++) /* testa cada trecho */', 'const ultimo = new Map(); let ini = 0;\nfor (let fim = 0; fim < s.length; fim++) {\n  if (ultimo.has(s[fim]) && ultimo.get(s[fim]) >= ini) ini = ultimo.get(s[fim]) + 1;\n  ultimo.set(s[fim], fim);\n}', 'Testar todos os trechos é O(n²) ou pior. A janela passa uma vez só: O(n).'],
    c: [['O que o Map ultimo guarda?', ['A última posição em que cada letra apareceu', 'Quantas vezes cada letra apareceu'], 0, 'Assim o início pula direto para depois da repetição.']],
    r: ['Janela [ini, fim] sempre válida.', 'fim avança sempre; ini só avança quando precisa.', 'Uma passada: O(n).']
  });
  A('a33', {
    p: ['Uma onda numa lagoa chega primeiro aos pontos…', ['Mais distantes', 'Mais próximos'], 1, 'A BFS se espalha assim, camada por camada.'],
    i: 'A BFS explora o grafo em camadas usando uma fila; por isso, a primeira vez que alcança o destino é pelo menor caminho (em passos).',
    an: 'É uma fofoca se espalhando: primeiro chega aos amigos, depois aos amigos dos amigos, e assim por diante.',
    ex: ['BFS numa grade', [
      ['Fila começa com a origem e distância 0', '~~~js\nconst fila = [[0, 0, 0]];\nconst visto = new Set(["0,0"]);\n~~~'],
      ['Tire da frente e olhe os 4 vizinhos', '~~~js\nconst [l, c, d] = fila.shift();\nfor (const [dl, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) { ... }\n~~~'],
      ['Vizinho livre e não visto: marque e enfileire com d + 1', 'Chegou ao destino? Devolva d.']
    ]],
    er: ['// marcar como visto só ao TIRAR da fila', '// marcar como visto ao COLOCAR na fila', 'Marcando tarde, a mesma casa entra várias vezes na fila e a busca explode.'],
    c: [['Qual estrutura a BFS usa?', ['Pilha', 'Fila'], 1, 'Primeiro a entrar, primeiro a sair: camadas em ordem.']],
    r: ['Fila + conjunto de visitados.', 'Marque ao enfileirar.', 'Primeira chegada = menor número de passos.']
  });
  A('a34', {
    p: ['Pintar uma região inteira com o balde de tinta do Paint é…', ['Uma busca que se espalha por vizinhos iguais', 'Um laço simples'], 0, 'É o flood fill, uma DFS.'],
    i: 'Para contar ilhas, percorra o mapa; ao achar terra não visitada, conte uma ilha e "afunde" toda ela com uma DFS.',
    an: 'É o balde de tinta: um clique pinta tudo o que está conectado, e você conta quantos cliques precisou dar.',
    ex: ['Afundar uma ilha', [
      ['Fora do mapa, água ou já visitado: pare', '~~~js\nif (l < 0 || c < 0 || l >= L || c >= C || g[l][c] !== "1") return;\n~~~'],
      ['Marque', '~~~js\ng[l][c] = "0";\n~~~'],
      ['Espalhe para os 4 vizinhos', '~~~js\nafundar(l + 1, c); afundar(l - 1, c); afundar(l, c + 1); afundar(l, c - 1);\n~~~']
    ]],
    er: ['mapa[l][c] = "0";   // strings não mudam!', 'const g = mapa.map(linha => linha.split(""));\ng[l][c] = "0";', 'Strings em JS são imutáveis. Converta cada linha em array de caracteres (e de quebra não altera o mapa original).'],
    c: [['Uma DFS pode ser feita com…', ['Recursão ou uma pilha', 'Só com fila'], 0, 'Com mapas enormes, a pilha explícita evita estourar a recursão.']],
    r: ['Percorra; achou terra nova → +1 ilha.', 'DFS afunda toda a ilha.', 'Strings → arrays para poder marcar.']
  });
  A('a35', {
    p: ['De A para C: direto custa 10; via B custa 3 + 4. Qual o menor custo?', ['10', '7'], 1, 'Nem sempre o caminho com menos passos é o mais barato.'],
    i: 'Dijkstra fixa sempre o vértice mais barato ainda não fixado e tenta melhorar (relaxar) o custo dos vizinhos a partir dele.',
    an: 'É o GPS testando rotas: ele confirma primeiro os lugares mais perto e só depois avança para os mais distantes.',
    ex: ['Grafo A→B 1, A→C 4, B→C 2', [
      ['dist: A 0, B ∞, C ∞', 'fixa A; relaxa: B = 1, C = 4'],
      ['Menor não fixado: B (1)', 'relaxa C: 1 + 2 = 3 < 4 → C = 3'],
      ['Fixa C', 'Resultado: { A: 0, B: 1, C: 3 }']
    ]],
    er: ['if (dist[v] + custo < dist[viz]) dist[viz] = dist[v] + custo;   // dist[viz] é undefined', 'const atual = dist[viz] ?? Infinity;\nif (dist[v] + custo < atual) dist[viz] = dist[v] + custo;', 'Qualquer comparação com undefined dá false: vértices novos nunca seriam alcançados. Use Infinity como "ainda não sei".'],
    c: [['Dijkstra funciona com custos negativos?', ['Sim', 'Não'], 1, 'Para isso existe Bellman-Ford.']],
    r: ['dist[origem] = 0; o resto = Infinity.', 'Fixe o menor não fixado; relaxe os vizinhos.', 'Com heap: O((V + E) log V).']
  });
  A('a36', {
    p: ['Para estudar Algoritmos você precisa de Lógica. Qual vem primeiro?', ['Algoritmos', 'Lógica'], 1, 'A ordenação topológica respeita essas dependências.'],
    i: 'Ordenação topológica (Kahn): conte quantos pré-requisitos cada item tem; comece pelos que têm zero e, ao concluir um, desconte dos que dependem dele.',
    an: 'É se vestir: meia antes do sapato, cueca antes da calça. Qualquer ordem serve desde que nenhuma regra seja quebrada.',
    ex: ['Lógica → Algoritmos → Estruturas', [
      ['Grau de entrada', 'Lógica 0, Algoritmos 1, Estruturas 1'],
      ['Fila com grau 0', '[Lógica] → conclui → Algoritmos cai para 0'],
      ['Continue', 'Algoritmos → Estruturas cai para 0 → ordem completa'],
      ['Sobrou alguém com grau > 0?', 'Há um ciclo: impossível ordenar.']
    ]],
    er: ['// nem todo curso aparece como chave em prereqs', '// some também os cursos que só aparecem nas listas de pré-requisitos', 'Um curso que só aparece como pré-requisito também precisa entrar na contagem, senão some do resultado.'],
    c: [['Se A depende de B e B depende de A…', ['A ordem é A, B', 'Não existe ordem (ciclo)'], 1, 'Detectar ciclos é uma das utilidades do algoritmo.']],
    r: ['Conte o grau de entrada de cada item.', 'Fila com os de grau 0; ao tirar, desconte os dependentes.', 'Sobrou alguém → ciclo.']
  });
  A('a37', {
    p: ['Com moedas de 1, 3 e 4, qual o menor número de moedas para 6?', ['3 (4 + 1 + 1)', '2 (3 + 3)'], 1, 'O guloso erraria aqui.'],
    i: 'Programação dinâmica: resolva primeiro os valores pequenos e guarde numa tabela; cada valor novo usa as respostas já calculadas.',
    an: 'É subir uma escada sabendo, em cada degrau, o caminho mais curto até ele: o próximo degrau só olha para os anteriores.',
    ex: ['dp[v] = menor número de moedas para v, com moedas 1 e 3', [
      ['Base', 'dp[0] = 0'],
      ['dp[1] = dp[0] + 1 = 1', 'dp[2] = dp[1] + 1 = 2'],
      ['dp[3] = min(dp[2] + 1, dp[0] + 1) = 1', 'usar a moeda de 3 é melhor'],
      ['Fórmula', '~~~js\ndp[v] = Math.min(dp[v], dp[v - m] + 1);\n~~~']
    ]],
    er: ['return dp[valor];   // Infinity quando não dá', 'return dp[valor] === Infinity ? -1 : dp[valor];', 'Quando nenhuma combinação forma o valor, a tabela fica com Infinity. O enunciado pede -1.'],
    c: [['Qual a complexidade com V valores e M moedas?', ['O(V × M)', 'O(2^V)'], 0, 'Cada célula testa cada moeda.']],
    r: ['Defina dp[v] em palavras.', 'Caso base + fórmula usando valores menores.', 'Preencha do menor para o maior.']
  });
  A('a38', {
    p: ['Mochila de capacidade 5; itens: (peso 3, valor 4), (peso 4, valor 5), (peso 2, valor 3). Melhor valor?', ['5', '7', '12'], 1, 'Pesos 3 + 2 = 5, valores 4 + 3 = 7.'],
    i: 'Na mochila 0/1, para cada item você escolhe levar ou não; dp[c] guarda o melhor valor com capacidade c.',
    an: 'É arrumar a mala com limite de peso no aeroporto: a cada objeto você pergunta "vale mais levar este ou deixar o espaço para outros?".',
    ex: ['A decisão em cada célula', [
      ['Sem o item', 'dp[c] fica como está'],
      ['Com o item', 'dp[c − peso] + valor'],
      ['Fique com o melhor', '~~~js\ndp[c] = Math.max(dp[c], dp[c - it.peso] + it.valor);\n~~~']
    ]],
    er: ['for (let c = it.peso; c <= cap; c++)', 'for (let c = cap; c >= it.peso; c--)', 'Percorrendo a capacidade para cima, o mesmo item pode ser usado várias vezes. De cima para baixo, cada item conta uma vez só.'],
    c: [['Por que guloso por "valor/peso" não basta?', ['Porque itens não podem ser fracionados', 'Porque é lento'], 0, 'Na mochila fracionária o guloso funciona; na 0/1, não.']],
    r: ['dp[c] = melhor valor com capacidade c.', 'max(sem o item, com o item).', 'Capacidade de trás para frente (0/1).']
  });
  A('a39', {
    p: ['Ao pôr rainhas linha por linha, se uma linha não tem posição segura, o que fazer?', ['Desistir', 'Voltar e mover a rainha anterior'], 1, 'Isso é backtracking.'],
    i: 'Backtracking: faça uma escolha, avance, e se travar, desfaça a escolha e tente a próxima; cortes antecipados (podas) deixam isso rápido.',
    an: 'É resolver um labirinto com a mão na parede: em cada beco sem saída, você volta até a última bifurcação.',
    ex: ['Esqueleto', [
      ['Terminou todas as linhas? Conte 1', '~~~js\nif (lin === n) { total++; return; }\n~~~'],
      ['Tente cada coluna segura', '~~~js\nfor (let c = 0; c < n; c++) if (!col[c] && !d1[lin + c] && !d2[lin - c + n]) {\n~~~'],
      ['Marque, avance, desmarque', '~~~js\n  col[c] = d1[lin + c] = d2[lin - c + n] = true;\n  tenta(lin + 1);\n  col[c] = d1[lin + c] = d2[lin - c + n] = false;\n}\n~~~']
    ]],
    er: ['col[c] = true;\ntenta(lin + 1);\n// esqueceu de desmarcar', 'col[c] = true;\ntenta(lin + 1);\ncol[c] = false;', 'Sem desfazer a escolha, as tentativas seguintes encontram o tabuleiro "sujo" e a contagem sai errada.'],
    c: [['Por que lin + c identifica uma diagonal?', ['Porque é constante ao longo de uma diagonal ↙', 'Por acaso'], 0, 'E lin − c é constante na outra diagonal.']],
    r: ['Escolha → avance → desfaça.', 'Podas: arrays de colunas e diagonais ocupadas.', 'n = 8 → 92 soluções.']
  });
  A('a40', {
    p: ['Enquanto espera a pizza que pediu, você…', ['Fica parado na porta', 'Faz outras coisas e atende quando a campainha tocar'], 1, 'Isso é programação assíncrona.'],
    i: 'O JavaScript tem uma única linha de execução; tarefas demoradas ficam esperando "lá fora" e seus callbacks entram numa fila quando terminam.',
    an: 'É um garçom sozinho: ele anota o pedido, leva para a cozinha e vai atender outras mesas; quando o prato fica pronto, ele busca.',
    ex: ['As filas do event loop', [
      ['Pilha de chamadas', 'o código que está rodando agora'],
      ['Microtarefas', 'callbacks de Promises (then, await): têm prioridade'],
      ['Macrotarefas', 'setTimeout, eventos: uma por vez, depois que as microtarefas esvaziam']
    ]],
    er: ['let dados;\nfetch(url).then(r => dados = r);\nconsole.log(dados);   // undefined', 'const dados = await fetch(url);\nconsole.log(dados);', 'O then roda depois. Quem precisa do resultado tem de esperar por ele (await ou dentro do then).'],
    c: [['setTimeout(fn, 0) roda fn…', ['Imediatamente', 'Depois que o código atual e as microtarefas terminarem'], 1, 'O 0 é "o mais cedo possível", não "agora".']],
    r: ['Uma linha de execução + filas.', 'Microtarefas (Promises) antes de macrotarefas (setTimeout).', 'Use o resultado só depois de esperar por ele.']
  });
  A('a41', {
    p: ['console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C"); mostra…', ['A B C', 'A C B'], 1, 'O setTimeout vai para a fila e espera o código síncrono acabar.'],
    i: 'Para prever a ordem: primeiro todo o código síncrono, depois todas as microtarefas (Promises), depois uma macrotarefa (setTimeout) por vez.',
    an: 'É a fila de um hospital: quem está sendo atendido termina, depois os casos urgentes (microtarefas), depois a fila comum (macrotarefas).',
    ex: ['Prevendo um trecho', [
      ['Código', '~~~js\nsetTimeout(() => console.log(1));\nPromise.resolve().then(() => console.log(2));\nconsole.log(3);\n~~~'],
      ['Síncrono', '3'],
      ['Microtarefa', '2'],
      ['Macrotarefa', '1 → saída: 3, 2, 1']
    ]],
    er: ['// "o setTimeout foi escrito primeiro, então roda primeiro"', '// classifique cada linha: síncrona, micro ou macro', 'A ordem no texto não é a ordem de execução quando há código assíncrono.'],
    c: [['O executor de new Promise(resolve => { console.log("X") }) roda…', ['Na hora (síncrono)', 'Depois (microtarefa)'], 0, 'Só os then são adiados.']],
    r: ['Síncrono → microtarefas → macrotarefas.', 'O executor da Promise é síncrono.', 'Classifique linha por linha.']
  });
  A('a42', {
    p: ['Depois de um await, o resto da função async continua…', ['Na mesma hora', 'Como uma microtarefa, depois do código síncrono atual'], 1, 'await é um then disfarçado.'],
    i: 'Uma função async roda de forma síncrona até o primeiro await; o que vem depois dele é agendado como microtarefa.',
    an: 'É ler um livro e parar no marcador (await): você só continua depois que terminar o que estava fazendo agora.',
    ex: ['Prevendo', [
      ['Código', '~~~js\nasync function f() { console.log("a"); await null; console.log("b"); }\nf(); console.log("c");\n~~~'],
      ['f roda até o await', 'a'],
      ['Volta ao código de fora', 'c'],
      ['Microtarefa retoma f', 'b → saída: a, c, b']
    ]],
    er: ['async function f() { return 5; }\nconsole.log(f());   // 5?', 'async function f() { return 5; }\nf().then(v => console.log(v));   // 5', 'Toda função async devolve uma Promise, mesmo com return de um valor simples.'],
    c: [['O que aparece antes do primeiro await é executado…', ['De forma síncrona', 'Depois de tudo'], 0, 'Só o que vem depois do await é adiado.']],
    r: ['async devolve sempre uma Promise.', 'Antes do await: síncrono.', 'Depois do await: microtarefa.']
  });
  A('a43', {
    p: ['Uma Promise pode ser resolvida duas vezes?', ['Sim', 'Não: a primeira decisão vale, as outras são ignoradas'], 1, 'É isso que permite fazer uma "corrida".'],
    i: 'new Promise((resolve, reject) => …) cria uma promessa que você mesmo resolve; Promise.race devolve a primeira que terminar.',
    an: 'É um vale-presente: ele é emitido agora e pode ser trocado depois, mas uma vez trocado, não troca de novo.',
    ex: ['Tempo limite com race', [
      ['esperar', '~~~js\nconst esperar = ms => new Promise(r => setTimeout(r, ms));\n~~~'],
      ['Uma Promise que falha depois de ms', '~~~js\nconst limite = new Promise((_, rej) => setTimeout(() => rej(new Error("tempo esgotado")), ms));\n~~~'],
      ['Corrida', '~~~js\nreturn Promise.race([promessa, limite]);\n~~~']
    ]],
    er: ['function esperar(ms) {\n  setTimeout(() => {}, ms);\n}', 'function esperar(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}', 'Sem devolver uma Promise que se resolve no setTimeout, não há nada para o await esperar.'],
    c: [['O que reject faz?', ['Marca a Promise como falha (vai para o catch)', 'Cancela o setTimeout'], 0, 'Erros viram rejeições.']],
    r: ['new Promise((resolve, reject) => …).', 'Resolve ou rejeita uma única vez.', 'Promise.race: a primeira a terminar vence.']
  });
  A('a44', {
    p: ['Uma API falha às vezes por instabilidade. O que um bom cliente faz?', ['Desiste no primeiro erro', 'Tenta de novo algumas vezes'], 1, 'Com limite de tentativas!'],
    i: 'Retry: chame dentro de um try; se falhar, tente de novo até esgotar as tentativas, e então repasse o último erro.',
    an: 'É ligar de novo quando a chamada cai: mas depois de algumas tentativas, você desiste e avisa.',
    ex: ['Estrutura do retry', [
      ['Laço de tentativas', '~~~js\nlet ultimoErro;\nfor (let i = 0; i < tentativas; i++) {\n~~~'],
      ['Sucesso: devolva na hora', '~~~js\n  try { return await fn(); }\n~~~'],
      ['Falha: guarde e continue', '~~~js\n  catch (e) { ultimoErro = e; }\n}\nthrow ultimoErro;\n~~~']
    ]],
    er: ['try { return fn(); } catch (e) { ... }', 'try { return await fn(); } catch (e) { ... }', 'Sem await, a Promise é devolvida antes de falhar e o catch nunca pega a rejeição.'],
    c: [['Na prática, entre tentativas costuma-se…', ['Esperar cada vez mais (backoff exponencial)', 'Tentar o mais rápido possível'], 0, 'Assim o servidor não é sobrecarregado.']],
    r: ['return await dentro do try.', 'Guarde o último erro.', 'Esgotou: throw do último erro.']
  });
  A('a45', {
    p: ['Promise.all com uma Promise que falha…', ['Ignora a falha', 'Rejeita na hora com aquele erro'], 1, 'Falha rápida (fail fast).'],
    i: 'Para implementar o all: crie uma Promise que guarda cada resultado na posição certa, conta quantas terminaram e resolve quando todas terminarem.',
    an: 'É um professor esperando todos os trabalhos: ele guarda cada um no lugar do aluno, e só fecha a pasta quando o último chegar (ou se alguém faltar, encerra na hora).',
    ex: ['Peças principais', [
      ['Resultados na ordem original', '~~~js\nconst r = new Array(promessas.length);\nlet feitas = 0;\n~~~'],
      ['Cada uma grava pelo índice', '~~~js\npromessas.forEach((p, i) => Promise.resolve(p).then(v => {\n  r[i] = v;\n  if (++feitas === promessas.length) resolve(r);\n}, reject));\n~~~'],
      ['Lista vazia', 'resolva [] na hora']
    ]],
    er: ['.then(v => { r.push(v); ... })', '.then(v => { r[i] = v; ... })', 'push guarda na ordem em que terminam, não na ordem em que foram passadas.'],
    c: [['Por que Promise.resolve(p)?', ['Para aceitar também valores comuns que não são Promises', 'Para deixar mais rápido'], 0, 'O all original aceita valores simples.']],
    r: ['Grave pelo índice, não com push.', 'Conte as concluídas; resolva no fim.', 'Primeiro erro → reject; lista vazia → [].']
  });
  A('a46', {
    p: ['Ao digitar "casa" numa busca, quantas vezes o ideal é consultar o servidor?', ['4 (uma por letra)', '1 (quando você para de digitar)'], 1, 'É o que o debounce faz.'],
    i: 'Debounce adia a execução: cada chamada nova cancela o temporizador anterior; só a última, depois de um silêncio de ms, executa.',
    an: 'É a porta automática do elevador: enquanto alguém continua entrando, ela reinicia a espera, e só fecha quando ninguém entra por um tempo.',
    ex: ['Peças', [
      ['O temporizador mora na closure', '~~~js\nlet t;\n~~~'],
      ['Cada chamada cancela e reagenda', '~~~js\nreturn (...args) => {\n  clearTimeout(t);\n  t = setTimeout(() => fn(...args), ms);\n};\n~~~']
    ]],
    er: ['return (...args) => {\n  let t;\n  clearTimeout(t);\n  t = setTimeout(...);\n};', 'let t;\nreturn (...args) => {\n  clearTimeout(t);\n  t = setTimeout(...);\n};', 'Com t declarado dentro, cada chamada tem o seu próprio t e nunca cancela o anterior.'],
    c: [['Qual a diferença para o throttle?', ['Throttle executa no máximo uma vez por intervalo, mesmo com chamadas contínuas', 'Nenhuma'], 0, 'Debounce espera o silêncio; throttle limita a frequência.']],
    r: ['clearTimeout + setTimeout a cada chamada.', 'O temporizador fica na closure.', 'Passe os argumentos da última chamada.']
  });
  A('a47', {
    p: ['Uma API devolve 10 itens por página. Para pegar todos, você…', ['Chama uma vez', 'Chama página por página até vir uma vazia (ou sem "próxima")'], 1, 'Paginação.'],
    i: 'Use um laço com await: busque a página, junte os itens e pare quando a resposta indicar que acabou.',
    an: 'É ler um livro capítulo por capítulo: você só pede o próximo quando termina o atual, e para no último.',
    ex: ['Laço de páginas', [
      ['Acumulador e contador', '~~~js\nconst todos = [];\nlet n = 1;\n~~~'],
      ['Busque e junte', '~~~js\nwhile (true) {\n  const pag = await buscarPagina(n);\n  todos.push(...pag.itens);\n~~~'],
      ['Condição de parada', '~~~js\n  if (!pag.temMais) break;\n  n++;\n}\nreturn todos;\n~~~']
    ]],
    er: ['paginas.forEach(async n => todos.push(...(await buscar(n))));\nreturn todos;', 'for (const n of paginas) todos.push(...(await buscar(n)));\nreturn todos;', 'forEach não espera funções async: o return acontece antes de qualquer página chegar.'],
    c: [['push(...lista) faz o quê?', ['Adiciona a lista inteira como um elemento', 'Adiciona cada item da lista'], 1, 'O spread "espalha" os itens.']],
    r: ['while + await, página por página.', 'push(...itens) junta tudo.', 'forEach não espera async; use for…of.']
  });
  A('a48', {
    p: ['Baixar 1000 arquivos de uma vez pode…', ['Ser o mais rápido sempre', 'Sobrecarregar a rede ou o servidor'], 1, 'Por isso se limita a concorrência.'],
    i: 'Limite de concorrência: crie "limite" trabalhadores; cada um pega a próxima tarefa da fila até ela acabar, e os resultados ficam na posição de cada tarefa.',
    an: 'É um caixa de supermercado com 3 atendentes: sempre que um fica livre, chama o próximo da fila.',
    ex: ['Trabalhadores', [
      ['Índice compartilhado', '~~~js\nlet prox = 0;\nconst res = [];\n~~~'],
      ['Cada trabalhador', '~~~js\nasync function trabalhador() {\n  while (prox < tarefas.length) {\n    const i = prox++;\n    res[i] = await tarefas[i]();\n  }\n}\n~~~'],
      ['Dispare e espere todos', '~~~js\nawait Promise.all(Array.from({ length: limite }, trabalhador));\nreturn res;\n~~~']
    ]],
    er: ['res[prox] = await tarefas[prox++]();', 'const i = prox++;\nres[i] = await tarefas[i]();', 'Guarde o índice antes do await: enquanto uma tarefa espera, outros trabalhadores mudam prox.'],
    c: [['Por que prox++ não dá conflito aqui?', ['Porque o JS tem uma única linha de execução', 'Por sorte'], 0, 'Entre dois awaits, nada interrompe o código.']],
    r: ['N trabalhadores puxando de uma fila.', 'Pegue o índice antes do await.', 'Promise.all dos trabalhadores.']
  });
  A('a49', {
    l: 'sql',
    p: ['Numa planilha de alunos, o que identifica cada aluno sem ambiguidade?', ['O nome', 'Um id único'], 1, 'Nomes se repetem; a chave primária, não.'],
    i: 'Bancos relacionais guardam dados em tabelas ligadas por chaves: a chave primária identifica a linha e a chave estrangeira aponta para outra tabela.',
    an: 'É um arquivo de fichas: cada ficha tem um número único, e a ficha do aluno anota o número da ficha do curso.',
    ex: ['O banco da escola', [
      ['cursos', 'id, nome'],
      ['alunos', 'id, nome, idade, cidade, curso_id → cursos.id'],
      ['notas', 'aluno_id → alunos.id, disciplina, nota']
    ]],
    er: ['-- guardar o nome do curso em cada aluno', '-- guardar só curso_id e ligar com JOIN', 'Repetir dados faz com que, se o curso mudar de nome, você precise alterar centenas de linhas (e esqueça alguma).'],
    c: [['curso_id na tabela alunos é uma…', ['Chave primária', 'Chave estrangeira'], 1, 'Aponta para a chave primária de cursos.']],
    r: ['Tabela = linhas × colunas.', 'PK identifica; FK liga tabelas.', 'Normalizar = não repetir dados.']
  });
  A('a50', {
    p: ['SELECT nome FROM alunos mostra…', ['Todas as colunas', 'Só a coluna nome, de todos os alunos'], 1, 'SELECT escolhe colunas; WHERE escolhe linhas.'],
    i: 'SELECT escolhe as colunas, FROM diz a tabela e WHERE filtra as linhas por uma condição.',
    an: 'É pedir no balcão: "dessa prateleira (FROM), me traga só nome e preço (SELECT) dos produtos em promoção (WHERE)".',
    ex: ['Alunos com mais de 20 anos', [
      ['Colunas', '~~~sql\nSELECT nome, idade\n~~~'],
      ['Tabela', '~~~sql\nFROM alunos\n~~~'],
      ['Filtro', '~~~sql\nWHERE idade > 20;\n~~~']
    ]],
    er: ['SELECT nome FROM alunos WHERE cidade = Recife;', "SELECT nome FROM alunos WHERE cidade = 'Recife';", 'Textos precisam de aspas simples. Sem elas, o banco procura uma coluna chamada Recife.'],
    c: [['Para combinar duas condições, use…', ['AND / OR', '&& / ||'], 0, 'SQL usa palavras.']],
    r: ['SELECT colunas FROM tabela WHERE condição.', "Textos entre aspas simples.", 'AND, OR, LIKE, IN, BETWEEN.']
  });
  A('a51', {
    p: ['ORDER BY idade DESC coloca primeiro…', ['Os mais novos', 'Os mais velhos'], 1, 'DESC = decrescente.'],
    i: 'ORDER BY ordena o resultado (ASC crescente, DESC decrescente) e LIMIT corta a quantidade de linhas.',
    an: 'É o ranking de um campeonato: ordene pela pontuação e mostre só o pódio.',
    ex: ['Os 2 alunos mais velhos', [
      ['Ordene', '~~~sql\nSELECT nome, idade FROM alunos\nORDER BY idade DESC\n~~~'],
      ['Corte', '~~~sql\nLIMIT 2;\n~~~']
    ]],
    er: ['SELECT nome FROM alunos LIMIT 3 ORDER BY idade;', 'SELECT nome FROM alunos ORDER BY idade LIMIT 3;', 'A ordem das cláusulas é fixa: LIMIT vem por último. Ordenar depois de cortar daria o resultado errado.'],
    c: [['Sem ORDER BY, a ordem das linhas é…', ['Garantida', 'Não garantida'], 1, 'Se a ordem importa, peça.']],
    r: ['ORDER BY coluna ASC/DESC.', 'LIMIT n no final.', 'Desempate: ORDER BY a, b.']
  });
  A('a52', {
    p: ['COUNT(*) devolve…', ['A soma dos valores', 'O número de linhas'], 1, 'Funções de agregação resumem várias linhas numa só.'],
    i: 'Funções de agregação (COUNT, SUM, AVG, MIN, MAX) resumem muitas linhas num único valor; ROUND arredonda e AS dá nome à coluna.',
    an: 'É o boletim da turma: em vez de cada nota, uma linha com a média, a maior e a menor.',
    ex: ['Resumo das notas', [
      ['Agregações', '~~~sql\nSELECT COUNT(*) AS total, ROUND(AVG(nota), 1) AS media\n~~~'],
      ['De onde', '~~~sql\nFROM notas;\n~~~'],
      ['Resultado', 'uma linha só']
    ]],
    er: ['SELECT nome, MAX(idade) FROM alunos;', 'SELECT nome, idade FROM alunos ORDER BY idade DESC LIMIT 1;', 'Misturar uma coluna comum com uma agregação, sem GROUP BY, não diz de qual aluno é o nome.'],
    c: [['ROUND(7.456, 1) devolve…', ['7.4', '7.5', '7.46'], 1, 'Arredonda para 1 casa.']],
    r: ['COUNT, SUM, AVG, MIN, MAX.', 'ROUND(x, casas).', 'AS dá nome à coluna.']
  });
  A('a53', {
    p: ['Para saber quantos alunos há em cada cidade, você precisa…', ['De uma consulta por cidade', 'De GROUP BY cidade'], 1, 'Uma consulta só, uma linha por grupo.'],
    i: 'GROUP BY separa as linhas em grupos pelo valor de uma coluna e aplica a agregação em cada grupo.',
    an: 'É separar as fichas em montes por cidade e contar cada monte.',
    ex: ['Média de nota por disciplina', [
      ['Agrupe', '~~~sql\nSELECT disciplina, ROUND(AVG(nota), 2) AS media\nFROM notas\nGROUP BY disciplina\n~~~'],
      ['Ordene pelo resumo', '~~~sql\nORDER BY media DESC;\n~~~']
    ]],
    er: ['SELECT cidade, nome, COUNT(*) FROM alunos GROUP BY cidade;', 'SELECT cidade, COUNT(*) AS qtd FROM alunos GROUP BY cidade;', 'Cada coluna do SELECT precisa estar no GROUP BY ou dentro de uma agregação. "nome" de qual aluno do grupo?'],
    c: [['Uma linha por… o quê?', ['Por aluno', 'Por valor distinto da coluna agrupada'], 1, 'Cada cidade vira uma linha.']],
    r: ['GROUP BY coluna.', 'SELECT só com colunas agrupadas e agregações.', 'Ordene pelo apelido da agregação.']
  });
  A('a54', {
    p: ['Para filtrar grupos pela média (ex.: média > 7), WHERE funciona?', ['Sim', 'Não, WHERE roda antes de agrupar; use HAVING'], 1, 'HAVING filtra depois do GROUP BY.'],
    i: 'WHERE filtra linhas antes de agrupar; HAVING filtra grupos depois de agrupar, usando as agregações.',
    an: 'WHERE é a peneira antes de separar os montes; HAVING descarta montes inteiros depois de contados.',
    ex: ['Cidades com mais de 1 aluno', [
      ['Agrupe e conte', '~~~sql\nSELECT cidade, COUNT(*) AS qtd FROM alunos\nGROUP BY cidade\n~~~'],
      ['Filtre os grupos', '~~~sql\nHAVING COUNT(*) > 1;\n~~~']
    ]],
    er: ['SELECT aluno_id, AVG(nota) FROM notas WHERE AVG(nota) >= 7 GROUP BY aluno_id;', 'SELECT aluno_id, AVG(nota) FROM notas GROUP BY aluno_id HAVING AVG(nota) >= 7;', 'Agregações não existem ainda na hora do WHERE.'],
    c: [['Ordem de execução lógica:', ['SELECT → FROM → WHERE', 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT'], 1, 'Isso explica onde cada filtro pode ser usado.']],
    r: ['WHERE: linhas, antes.', 'HAVING: grupos, depois.', 'Ordem lógica: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.']
  });
  A('a55', {
    p: ['A tabela alunos tem curso_id = 2. Como mostrar o NOME do curso?', ['Não dá', 'Juntando com a tabela cursos (JOIN)'], 1, 'JOIN liga as tabelas pela chave.'],
    i: 'JOIN combina linhas de duas tabelas onde a condição ON é verdadeira, normalmente FK = PK.',
    an: 'É cruzar a lista de presença com a lista de turmas pelo número da turma.',
    ex: ['Nome do aluno e disciplina das notas', [
      ['Apelide as tabelas', '~~~sql\nSELECT a.nome, n.disciplina, n.nota\nFROM notas n\n~~~'],
      ['Ligue pela chave', '~~~sql\nJOIN alunos a ON a.id = n.aluno_id;\n~~~']
    ]],
    er: ['SELECT a.nome, c.nome FROM alunos a JOIN cursos c;', 'SELECT a.nome, c.nome FROM alunos a JOIN cursos c ON c.id = a.curso_id;', 'Sem ON, cada aluno é combinado com TODOS os cursos (produto cartesiano).'],
    c: [['Um aluno sem curso (curso_id NULL) aparece num JOIN comum?', ['Sim', 'Não'], 1, 'O INNER JOIN só mantém pares que combinam.']],
    r: ['FROM a JOIN b ON a.fk = b.pk.', 'Apelidos curtos: alunos a.', 'Sem ON = explosão de linhas.']
  });
  A('a56', {
    p: ['Quero todos os cursos, até os sem alunos. Qual JOIN?', ['INNER JOIN', 'LEFT JOIN a partir de cursos'], 1, 'LEFT mantém todas as linhas da tabela da esquerda.'],
    i: 'LEFT JOIN mantém todas as linhas da esquerda e preenche com NULL quando não há par; filtrar IS NULL encontra os "sem par".',
    an: 'É a chamada da turma: todos os nomes aparecem, e quem faltou fica com o espaço em branco.',
    ex: ['Alunos sem nenhuma nota', [
      ['Mantenha todos os alunos', '~~~sql\nSELECT a.nome FROM alunos a\nLEFT JOIN notas n ON n.aluno_id = a.id\n~~~'],
      ['Fique com quem não teve par', '~~~sql\nWHERE n.aluno_id IS NULL;\n~~~']
    ]],
    er: ['WHERE n.aluno_id = NULL', 'WHERE n.aluno_id IS NULL', 'Nada é "igual" a NULL, nem o próprio NULL. Use IS NULL.'],
    c: [['A ordem das tabelas no LEFT JOIN importa?', ['Sim', 'Não'], 0, 'A da esquerda (FROM) é a que fica inteira.']],
    r: ['LEFT JOIN mantém tudo da esquerda.', 'Sem par → colunas da direita NULL.', 'IS NULL acha quem não tem par.']
  });
  A('a57', {
    p: ['Para "alunos acima da média", você precisa saber a média antes. Dá numa consulta só?', ['Não', 'Sim, com uma subconsulta'], 1, 'Uma consulta dentro da outra.'],
    i: 'Uma subconsulta entre parênteses calcula um valor (ou lista) que a consulta de fora usa.',
    an: 'É perguntar "quem é mais alto que a média da sala?": primeiro alguém mede a média, depois você compara.',
    ex: ['Alunos do curso com id do curso "Dados"', [
      ['Subconsulta com IN', "~~~sql\nSELECT nome FROM alunos\nWHERE curso_id IN (SELECT id FROM cursos WHERE nome = 'Dados');\n~~~"],
      ['Comparação com valor', '~~~sql\nWHERE nota > (SELECT AVG(nota) FROM notas)\n~~~']
    ]],
    er: ['WHERE idade > AVG(idade)', 'WHERE idade > (SELECT AVG(idade) FROM alunos)', 'Agregação não pode ir direto no WHERE; ela precisa estar numa subconsulta.'],
    c: [['Uma subconsulta usada com > precisa devolver…', ['Um único valor', 'Várias linhas'], 0, 'Para listas, use IN.']],
    r: ['(SELECT …) dentro de outra consulta.', '> com um valor; IN com uma lista.', 'Ótimo para comparar com médias.']
  });
  A('a58', {
    p: ['DELETE FROM notas; (sem WHERE) apaga…', ['Nada', 'TODAS as notas'], 1, 'O erro mais perigoso do SQL.'],
    i: 'INSERT adiciona, UPDATE altera e DELETE apaga; UPDATE e DELETE quase sempre precisam de WHERE.',
    an: 'É um carimbo de borracha: sem WHERE, ele carimba todas as folhas da pilha.',
    ex: ['Três operações', [
      ['Adicionar', "~~~sql\nINSERT INTO notas (aluno_id, disciplina, nota) VALUES (3, 'SQL', 8.5);\n~~~"],
      ['Alterar', "~~~sql\nUPDATE notas SET nota = nota + 1 WHERE disciplina = 'SQL';\n~~~"],
      ['Apagar', '~~~sql\nDELETE FROM notas WHERE nota < 2;\n~~~']
    ]],
    er: ["UPDATE alunos SET cidade = 'Natal';", "UPDATE alunos SET cidade = 'Natal' WHERE id = 4;", 'Sem WHERE, todos os alunos mudam para Natal.'],
    c: [['Antes de um UPDATE ou DELETE, um bom hábito é…', ['Rodar um SELECT com o mesmo WHERE', 'Fazer na sorte'], 0, 'Confira quais linhas serão afetadas.']],
    r: ['INSERT INTO t (cols) VALUES (…).', 'UPDATE t SET col = … WHERE ….', 'DELETE FROM t WHERE …. Teste o WHERE com SELECT.']
  });
  A('a59', {
    l: 'sql',
    p: ['Uma transferência tira R$ 100 de uma conta e o sistema cai antes de pôr na outra. O que uma transação garante?', ['Nada', 'Que tudo seja desfeito (tudo ou nada)'], 1, 'Atomicidade: o A de ACID.'],
    i: 'Índices aceleram buscas, transações garantem "tudo ou nada" e consultas parametrizadas impedem SQL injection.',
    an: 'O índice é o índice remissivo de um livro; a transação é um contrato que só vale com todas as assinaturas.',
    ex: ['Três ferramentas', [
      ['Índice', '~~~sql\nCREATE INDEX idx_alunos_cidade ON alunos(cidade);\n~~~'],
      ['Transação', '~~~sql\nBEGIN; UPDATE contas ...; UPDATE contas ...; COMMIT;\n~~~'],
      ['Parâmetros (no código)', 'db.query("SELECT * FROM alunos WHERE nome = ?", [nome])']
    ]],
    er: ['"SELECT * FROM usuarios WHERE nome = \'" + entrada + "\'"', '"SELECT * FROM usuarios WHERE nome = ?"  -- com [entrada] como parâmetro', "Concatenar a entrada do usuário permite que ele digite ' OR '1'='1 e veja tudo: SQL injection."],
    c: [['Índices deixam o quê mais lento?', ['Leituras', 'Escritas (INSERT/UPDATE)'], 1, 'Cada índice também precisa ser atualizado.']],
    r: ['Índice: busca rápida, escrita um pouco mais lenta.', 'Transação: ACID, tudo ou nada.', 'Nunca concatene entrada do usuário em SQL.']
  });
  A('a60', {
    p: ['Um relatório "por curso" com quantidade de alunos e média de notas precisa de quantas tabelas?', ['1', '2', '3'], 2, 'cursos, alunos e notas.'],
    i: 'Consultas grandes se constroem em etapas: primeiro os JOINs certos, depois o agrupamento, depois filtros e ordem, testando a cada passo.',
    an: 'É montar um móvel: encaixe as peças (JOINs), aperte os parafusos (GROUP BY) e só então faça o acabamento (ORDER BY).',
    ex: ['Construindo em etapas', [
      ['1. Junte as tabelas e confira as linhas', '~~~sql\nSELECT c.nome, a.id, n.nota\nFROM cursos c\nJOIN alunos a ON a.curso_id = c.id\nJOIN notas n ON n.aluno_id = a.id;\n~~~'],
      ['2. Agrupe por curso', '~~~sql\nGROUP BY c.nome\n~~~'],
      ['3. Conte alunos sem duplicar', '~~~sql\nCOUNT(DISTINCT a.id)\n~~~']
    ]],
    er: ['COUNT(a.id)   -- conta uma vez por NOTA', 'COUNT(DISTINCT a.id)   -- conta cada aluno uma vez', 'Depois do JOIN com notas, cada aluno aparece numa linha por nota. DISTINCT evita contar o mesmo aluno várias vezes.'],
    c: [['Como saber se o JOIN multiplicou linhas?', ['Rodando a etapa 1 e olhando o resultado', 'Não tem como'], 0, 'Construa e teste por partes.']],
    r: ['Monte JOINs → agrupe → filtre → ordene.', 'COUNT(DISTINCT …) após JOINs 1:N.', 'Teste cada etapa.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
