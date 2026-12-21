/* Aulas completas — Trilha avançada, missões a1 a a29. */
(function (G) {
  const AU = G.TRILHA.AULAS = G.TRILHA.AULAS || {};
  const A = (id, o) => { AU[id] = o; };

  A('a1', {
    p: ['Um tabuleiro de damas tem 8 linhas e 8 colunas. Quantas casas?', ['16', '64', '88'], 1, 'Linhas × colunas. Uma matriz funciona igual.'],
    i: 'Uma matriz é um vetor com linhas e colunas; cada célula é acessada por dois índices: m[linha, coluna].',
    an: 'É a batalha naval: "B3" diz a linha e a coluna exatas do tiro.',
    ex: ['Preencher uma matriz 2×3 com linha × coluna', [
      ['Declare', '~~~\nm: vetor[1..2, 1..3] de inteiro\n~~~'],
      ['Dois laços: linhas por fora, colunas por dentro', '~~~\npara i de 1 ate 2 faca\n   para j de 1 ate 3 faca\n      m[i, j] <- i * j\n   fimpara\nfimpara\n~~~'],
      ['Resultado', 'Linha 1: 1 2 3 · Linha 2: 2 4 6']
    ]],
    er: ['m[2][3] <- 7', 'm[2, 3] <- 7', 'No Portugol, os dois índices ficam no mesmo colchete, separados por vírgula. (Em JavaScript é m[1][2], começando do 0.)'],
    c: [['Numa matriz 3×3, quantas células tem a diagonal principal?', ['3', '6', '9'], 0, 'm[1,1], m[2,2], m[3,3].']],
    r: ['m[linha, coluna].', 'Dois laços aninhados percorrem tudo.', 'Diagonal principal: linha = coluna.']
  });
  A('a2', {
    p: ['Para somar só a diagonal de uma matriz 3×3, quantos laços você precisa?', ['Nenhum', 'Um', 'Dois'], 1, 'Na diagonal i = j, então um índice basta.'],
    i: 'Leia a matriz com dois laços e, para a diagonal, use um único laço acessando m[i, i].',
    an: 'É andar em diagonal no tabuleiro: a cada passo você avança uma linha e uma coluna ao mesmo tempo.',
    ex: ['Somar a diagonal secundária (m[1,3], m[2,2], m[3,1])', [
      ['Descubra o padrão', 'Coluna = 4 − linha.'],
      ['Um laço', '~~~\nsoma <- 0\npara i de 1 ate 3 faca\n   soma <- soma + m[i, 4 - i]\nfimpara\n~~~'],
      ['Mostre', '~~~\nescreval(soma)\n~~~']
    ]],
    er: ['para i de 1 ate 3 faca\n   para j de 1 ate 3 faca\n      soma <- soma + m[i, j]', 'para i de 1 ate 3 faca\n   soma <- soma + m[i, i]', 'Dois laços somam a matriz inteira, não só a diagonal.'],
    c: [['Em que ordem os 9 valores são lidos com i por fora e j por dentro?', ['Coluna por coluna', 'Linha por linha'], 1, 'Completa a linha 1, depois a 2, depois a 3.']],
    r: ['Leitura: dois laços (linha, coluna).', 'Diagonal: m[i, i] num laço só.', 'Ache o padrão dos índices antes de codar.']
  });
  A('a3', {
    p: ['Na transposta, o que acontece com o elemento da linha 1, coluna 3?', ['Fica no mesmo lugar', 'Vai para a linha 3, coluna 1'], 1, 'Transpor troca linhas por colunas.'],
    i: 'Transpor é trocar linha por coluna; basta inverter a ordem dos laços na hora de mostrar.',
    an: 'É girar uma tabela de horários: o que era lido na horizontal passa a ser lido na vertical.',
    ex: ['Mostrar uma 2×2 [[1,2],[3,4]] transposta', [
      ['Laço de fora nas colunas', 'j de 1 até 2'],
      ['Laço de dentro nas linhas', 'i de 1 até 2, mostrando m[i, j]'],
      ['Resultado', 'Linha 1: 1 3 · Linha 2: 2 4']
    ]],
    er: ['escreval(m[i, j], " ")   // pula linha a cada valor', 'escreva(m[i, j], " ")\n// e escreval("") só depois do laço de dentro', 'escreval dentro do laço de dentro põe cada valor numa linha. A quebra de linha vem ao terminar cada linha da saída.'],
    c: [['Uma matriz 2×3 transposta fica com que tamanho?', ['2×3', '3×2', '3×3'], 1, 'Linhas e colunas trocam.']],
    r: ['Transposta: linha ↔ coluna.', 'Inverta os laços na exibição.', 'escreva dentro; escreval("") ao fim de cada linha.']
  });
  A('a4', {
    p: ['Quanto vale 101 em binário?', ['101', '5', '3'], 1, '4 + 0 + 1 = 5.'],
    i: 'Para converter para binário, divida por 2 repetidamente e escreva os restos de trás para frente.',
    an: 'É trocar um valor em moedas de 1, 2, 4, 8, 16…: cada resto diz se aquela moeda entra (1) ou não (0).',
    ex: ['13 em binário', [
      ['Divida e anote os restos', '13 ÷ 2 = 6 r **1** · 6 ÷ 2 = 3 r **0** · 3 ÷ 2 = 1 r **1** · 1 ÷ 2 = 0 r **1**'],
      ['Leia de baixo para cima', '1101'],
      ['Confira', '8 + 4 + 0 + 1 = 13 ✓'],
      ['Em código: coloque cada resto na frente', '~~~\nr <- numpcarac(n mod 2) + r\nn <- n div 2\n~~~']
    ]],
    er: ['r <- r + numpcarac(n mod 2)', 'r <- numpcarac(n mod 2) + r', 'Colocando o resto no fim, o número sai invertido (13 viraria 1011).'],
    c: [['Por que o 0 precisa de tratamento separado?', ['Porque o laço enquanto n > 0 não roda e o texto ficaria vazio', 'Porque 0 não existe em binário'], 0, 'Caso-limite clássico.']],
    r: ['Restos da divisão por 2, lidos ao contrário.', 'Novo resto vai na FRENTE do texto.', 'Trate n = 0 à parte.']
  });
  A('a5', {
    p: ['Qual é o maior número que divide 12 e 18 ao mesmo tempo?', ['2', '3', '6'], 2, 'MDC(12, 18) = 6.'],
    i: 'Euclides: o MDC de a e b é o mesmo MDC de b e do resto a mod b; quando o resto é 0, a resposta é o outro número.',
    an: 'É cortar o maior quadrado possível de um retângulo de papel, repetidamente: o último quadrado que cabe certinho é o MDC.',
    ex: ['mdc(48, 18) passo a passo', [
      ['48 mod 18 = 12', 'mdc(48, 18) = mdc(18, 12)'],
      ['18 mod 12 = 6', '= mdc(12, 6)'],
      ['12 mod 6 = 0', '= mdc(6, 0) → caso base: 6']
    ]],
    er: ['retorne mdc(a, a mod b)', 'retorne mdc(b, a mod b)', 'A ordem dos argumentos importa: o b passa a ser o primeiro e o resto vira o segundo.'],
    c: [['Qual é o caso base do mdc?', ['a = 0', 'b = 0 → devolve a', 'a = b'], 1, 'Quando o segundo chega a 0, o primeiro é a resposta.']],
    r: ['mdc(a, 0) = a.', 'mdc(a, b) = mdc(b, a mod b).', 'Recursão curta, algoritmo milenar.']
  });
  A('a6', {
    p: ['Por que o CPF tem dois dígitos verificadores?', ['Enfeite', 'Detectar erros de digitação', 'Indicar o estado'], 1, 'Trocou um número? A conta não bate.'],
    i: 'Os dígitos verificadores são calculados a partir dos outros com pesos e mod 11; validar é refazer a conta e comparar.',
    an: 'É a prova dos nove da escola: uma conta extra que denuncia se algo foi copiado errado.',
    ex: ['1º dígito de 529.982.247-25', [
      ['Multiplique pelos pesos 10 a 2', '5·10 + 2·9 + 9·8 + 9·7 + 8·6 + 2·5 + 2·4 + 4·3 + 7·2 = 295'],
      ['Resto da divisão por 11', '295 mod 11 = 9'],
      ['Aplique a regra', '9 ≥ 2 → dígito = 11 − 9 = 2 ✓ (bate com o 10º dígito)'],
      ['Pegar um dígito no código', '~~~\nint(caracpnum(copia(cpf, i, 1)))\n~~~']
    ]],
    er: ['se resto < 2 entao\n   d1 <- 11 - resto', 'se resto < 2 entao\n   d1 <- 0\nsenao\n   d1 <- 11 - resto\nfimse', 'Quando o resto é 0 ou 1, o dígito é 0 (11 − 0 daria 11, que não é um dígito).'],
    c: [['O CPF 111.111.111-11 passa na conta, mas é…', ['Válido', 'Inválido por regra: todos os dígitos iguais'], 1, 'Por isso o algoritmo checa dígitos repetidos.']],
    r: ['Pesos 10..2 para o 1º dígito; 11..2 para o 2º.', 'resto < 2 → 0; senão 11 − resto.', 'Rejeite os 11 dígitos iguais.']
  });
  A('a7', {
    p: ['Com 3 discos, qual o menor número de movimentos na Torre de Hanói?', ['3', '7', '9'], 1, '2³ − 1 = 7.'],
    i: 'Para mover n discos: mova n−1 para o pino auxiliar, mova o maior para o destino e traga os n−1 por cima.',
    an: 'É confiar que "alguém" (a mesma função) sabe mover a pilha menor; você só cuida do disco grande.',
    ex: ['Hanói com 2 discos de A para C', [
      ['Mova 1 disco de A para B (auxiliar)', 'A -> B'],
      ['Mova o maior de A para C', 'A -> C'],
      ['Traga o pequeno de B para C', 'B -> C'],
      ['Em código, os papéis dos pinos trocam', '~~~\nhanoi(k - 1, origem, aux, destino)\nescreval(origem, " -> ", destino)\nhanoi(k - 1, aux, destino, origem)\n~~~']
    ]],
    er: ['hanoi(k - 1, origem, destino, aux)', 'hanoi(k - 1, origem, aux, destino)', 'Na primeira chamada, os n−1 discos vão para o AUXILIAR, liberando o destino para o disco maior.'],
    c: [['Qual é o caso base?', ['k = 0: não faz nada', 'k = 3', 'k = 1: mostra 3 linhas'], 0, 'Com 0 discos não há o que mover.']],
    r: ['Mova n−1 para o auxiliar, o maior para o destino, os n−1 por cima.', 'Os parâmetros trocam de papel a cada chamada.', 'Movimentos = 2ⁿ − 1.']
  });
  A('a8', {
    p: ['Para ordenar 4 1 3 2 por seleção, qual elemento vai para a posição 1 primeiro?', ['4', '1', '2'], 1, 'Seleção: escolhe o menor do trecho restante.'],
    i: 'A ordenação por seleção acha o menor do trecho que falta e o coloca na primeira posição desse trecho; depois avança uma posição.',
    an: 'É montar a fila por altura escolhendo, a cada vez, a pessoa mais baixa entre as que sobraram.',
    ex: ['Seleção em 3 1 2', [
      ['i = 1: menor do trecho [3 1 2] é 1 (posição 2)', 'troca → 1 3 2 (1 troca)'],
      ['i = 2: menor de [3 2] é 2 (posição 3)', 'troca → 1 2 3 (2 trocas)'],
      ['Fim', 'O último já está no lugar.']
    ]],
    er: ['se v[j] < v[i] entao\n   menor <- j', 'se v[j] < v[menor] entao\n   menor <- j', 'Compare com o menor encontrado até agora, não com v[i], senão você pega um "menor" que não é o mínimo.'],
    c: [['Se o menor já está na posição i, há troca?', ['Sim', 'Não (menor = i)'], 1, 'Por isso o programa conta só quando menor <> i.']],
    r: ['Ache o menor do trecho restante.', 'Troque com a primeira posição do trecho.', 'Anote o vetor a cada volta no teste de mesa.']
  });
  A('a9', {
    p: ['Em 8 números ordenados, quantas comparações a busca binária faz no máximo?', ['8', 'Cerca de 3 a 4', '1'], 1, '8 → 4 → 2 → 1.'],
    i: 'A mesma busca binária, agora com índices de 1 a n e div para o meio.',
    an: 'É abrir uma lista telefônica de papel no meio e descartar metade a cada olhada.',
    ex: ['Achar 12 em 2 4 6 8 10 12 14 16', [
      ['ini = 1, fim = 8, meio = 4 → v[4] = 8', '8 < 12 → ini = 5'],
      ['meio = (5 + 8) div 2 = 6 → v[6] = 12', 'Achou: posição 6'],
      ['Laço', '~~~\nenquanto (ini <= fim) e (pos = 0) faca\n~~~']
    ]],
    er: ['meio <- (ini + fim) / 2', 'meio <- (ini + fim) div 2', '/ gera real (6.5), e um índice precisa ser inteiro.'],
    c: [['Se x não existe, o que encerra o laço?', ['ini ultrapassa fim', 'pos fica negativo'], 0, 'O trecho de busca fica vazio.']],
    r: ['meio <- (ini + fim) div 2.', 'ini <- meio + 1 ou fim <- meio - 1.', 'Pare ao achar (pos <> 0) ou quando ini > fim.']
  });
  A('a10', {
    p: ['Quantas formas de vencer existem no jogo da velha?', ['3', '6', '8'], 2, '3 linhas + 3 colunas + 2 diagonais.'],
    i: 'Liste todos os jeitos de vencer, teste cada um de forma sistemática e cuide do caso das casas vazias.',
    an: 'É o juiz conferindo uma cartela de bingo: ele olha cada linha, coluna e diagonal possível.',
    ex: ['Testar a linha i', [
      ['Três casas iguais', '(t[i, 1] = t[i, 2]) e (t[i, 2] = t[i, 3])'],
      ['E não vazias', '(t[i, 1] <> "-")'],
      ['Mesmo truque para a coluna i', 't[1, i], t[2, i], t[3, i]'],
      ['As diagonais passam pelo centro', 't[1,1] t[2,2] t[3,3] e t[1,3] t[2,2] t[3,1]']
    ]],
    er: ['se (t[1, 1] = t[1, 2]) e (t[1, 2] = t[1, 3]) entao\n   venc <- t[1, 1]', 'se (t[1, 1] <> "-") e (t[1, 1] = t[1, 2]) e (t[1, 2] = t[1, 3]) entao\n   venc <- t[1, 1]', 'Três casas vazias também são "iguais": sem checar o "-", o vazio venceria o jogo.'],
    c: [['Um único laço de 1 a 3 pode testar…', ['Só as linhas', 'Linhas e colunas ao mesmo tempo'], 1, 'Linha i e coluna i na mesma volta.']],
    r: ['Enumere os 8 jeitos de vencer.', 'Teste "iguais E não vazias".', 'Reaproveite o laço para linhas e colunas.']
  });
  A('a11', {
    p: ['const lista = [1]; lista.push(2); isso dá erro?', ['Sim, é const', 'Não: const só impede trocar a variável inteira'], 1, 'O conteúdo do array pode mudar.'],
    i: 'Primitivos são copiados por valor; objetos e arrays por referência, então duas variáveis podem apontar para o mesmo objeto.',
    an: 'Copiar um primitivo é tirar xerox de uma folha; copiar um objeto é dar a outra pessoa a chave da mesma casa.',
    ex: ['Valor x referência', [
      ['Primitivo', '~~~js\nlet a = 1; let b = a; b++;   // a continua 1\n~~~'],
      ['Objeto', '~~~js\nconst o = { n: 1 }; const p = o; p.n = 9;   // o.n também é 9\n~~~'],
      ['Cópia de verdade', '~~~js\nconst q = { ...o };   // objeto novo\n~~~']
    ]],
    er: ['if (resposta == 0) { ... }   // "" == 0 é true!', 'if (resposta === 0) { ... }', 'O == converte tipos antes de comparar e gera surpresas. Use sempre ===.'],
    c: [['Qual valor é falsy?', ['"0"', '[]', '0', '"falso"'], 2, 'Os falsy são: false, 0, "", null, undefined e NaN.']],
    r: ['let/const têm escopo de bloco; evite var.', 'Objetos são compartilhados por referência.', 'Use === e conheça os valores falsy.']
  });
  A('a12', {
    p: ['Depois de const b = a (a é um array) e b.push(3), o array a muda?', ['Sim', 'Não'], 0, 'a e b são dois nomes para o mesmo array.'],
    i: 'Para prever saídas com objetos, pergunte sempre: essa variável tem um valor próprio ou aponta para algo compartilhado?',
    an: 'Duas pessoas com a chave da mesma casa: se uma muda os móveis, a outra encontra tudo mudado.',
    ex: ['Prevendo um trecho', [
      ['const x = [1]; const y = [...x];', 'y é uma cópia (spread)'],
      ['y.push(2);', 'só y muda: y = [1, 2]'],
      ['console.log(x.length, y.length)', 'mostra 1 2']
    ]],
    er: ['const copia = original;   // achando que copiou', 'const copia = [...original];   // ou { ...original }', 'Atribuir não copia objetos: só cria mais um nome para o mesmo.'],
    c: [['Boolean("0") é…', ['true', 'false'], 0, 'String não vazia é truthy.']],
    r: ['= com objeto compartilha; spread copia.', 'Primitivos sempre copiam.', 'Preveja linha a linha.']
  });
  A('a13', {
    p: ['Uma função criada dentro de outra consegue usar as variáveis da de fora, mesmo depois que ela terminou?', ['Não', 'Sim: isso é closure'], 1, 'A função interna "lembra" do ambiente onde nasceu.'],
    i: 'Uma closure é uma função que guarda acesso às variáveis do lugar onde foi criada, o que permite estado privado.',
    an: 'É uma mochila que a função leva consigo: dentro estão as variáveis do lugar onde ela nasceu.',
    ex: ['Gerador de IDs', [
      ['Variável privada', '~~~js\nfunction criarGerador() {\n  let id = 0;\n~~~'],
      ['Devolva a função que usa a variável', '~~~js\n  return () => ++id;\n}\n~~~'],
      ['Uso', '~~~js\nconst novoId = criarGerador();\nnovoId(); // 1\nnovoId(); // 2\n~~~']
    ]],
    er: ['let n = 0;\nfunction criarContador() {\n  return () => ++n;\n}', 'function criarContador(inicio = 0) {\n  let n = inicio;\n  return () => ++n;\n}', 'Com n do lado de fora, todos os contadores compartilham o mesmo n. Cada contador precisa da sua cópia, criada dentro.'],
    c: [['O que ++n faz?', ['Soma 1 e devolve o novo valor', 'Devolve e depois soma'], 0, 'n++ devolveria o valor antigo.']],
    r: ['Closure = função + variáveis de onde nasceu.', 'Cada chamada da função externa cria um estado novo.', 'Base de hooks, eventos e módulos.']
  });
  A('a14', {
    p: ['[1, 2, 3].map(x => x * 10) devolve…', ['[10, 20, 30]', '60', '[1, 2, 3]'], 0, 'map transforma cada elemento e devolve um array novo.'],
    i: 'Funções de alta ordem recebem funções como parâmetro; por dentro, map, filter e reduce são só um laço que chama essa função.',
    an: 'A função é a "instrução" que você entrega a um ajudante: "para cada item, faça isto".',
    ex: ['Construindo meuForEach', [
      ['Receba a lista e a função', '~~~js\nfunction meuForEach(lista, fn) {\n~~~'],
      ['Chame fn com elemento e índice', '~~~js\n  for (let i = 0; i < lista.length; i++) fn(lista[i], i);\n}\n~~~'],
      ['Use', '~~~js\nmeuForEach(["a", "b"], (x, i) => console.log(i, x));\n~~~']
    ]],
    er: ['function meuMap(lista, fn) {\n  for (let i = 0; i < lista.length; i++) lista[i] = fn(lista[i]);\n  return lista;\n}', 'function meuMap(lista, fn) {\n  const r = [];\n  for (let i = 0; i < lista.length; i++) r.push(fn(lista[i], i));\n  return r;\n}', 'map não pode alterar a lista original: ele cria e devolve uma nova.'],
    c: [['No reduce, o que a função recebe primeiro?', ['O elemento', 'O acumulador'], 1, 'fn(acumulador, elemento, índice).']],
    r: ['map: transforma (mesmo tamanho).', 'filter: escolhe (tamanho menor ou igual).', 'reduce: acumula um único resultado.']
  });
  A('a15', {
    p: ['Para separar alunos por cidade num objeto { Recife: [...], Natal: [...] }, qual método combina?', ['map', 'reduce', 'includes'], 1, 'reduce acumula qualquer estrutura, inclusive um objeto de listas.'],
    i: 'Agrupar com reduce: o acumulador é um objeto, e cada item entra na "gaveta" da sua chave, criada na primeira vez.',
    an: 'É separar a correspondência por destino: cada carta vai para o escaninho da sua cidade, e um escaninho novo é criado quando aparece cidade nova.',
    ex: ['Somar vendas por vendedor', [
      ['Acumulador vazio', '~~~js\nvendas.reduce((tot, v) => {\n~~~'],
      ['Some na chave', '~~~js\n  tot[v.vendedor] = (tot[v.vendedor] || 0) + v.valor;\n  return tot;\n}, {});\n~~~'],
      ['Resultado', '{ Ana: 300, Bia: 120 }']
    ]],
    er: ['lista.reduce((g, item) => {\n  g[item[chave]].push(item);\n}, {})', 'lista.reduce((g, item) => {\n  (g[item[chave]] = g[item[chave]] || []).push(item);\n  return g;\n}, {})', 'Dois erros clássicos: a gaveta precisa ser criada antes do push, e o reduce precisa do return do acumulador.'],
    c: [['obj[chave] e obj.chave são iguais quando…', ['Sempre', 'chave é uma variável com o nome da propriedade: aí use obj[chave]'], 1, 'Com nome dinâmico, use colchetes.']],
    r: ['Acumulador = objeto vazio.', 'Crie a gaveta se não existir; depois push.', 'Sempre return do acumulador.']
  });
  A('a16', {
    p: ['{ ...a, x: 1 } altera o objeto a?', ['Sim', 'Não, cria um objeto novo'], 1, 'Spread copia para um objeto novo.'],
    i: 'Imutabilidade é criar versões novas em vez de alterar dados existentes; spread e desestruturação tornam isso fácil.',
    an: 'É escrever a lista de compras nova numa folha nova em vez de rasurar a antiga: dá para comparar as duas e voltar atrás.',
    ex: ['Marcar uma tarefa como feita sem mutar', [
      ['Desestruture o que precisa', '~~~js\nconst { id } = tarefa;\n~~~'],
      ['Crie a versão nova', '~~~js\nconst feita = { ...tarefa, feita: true };\n~~~'],
      ['Numa lista', '~~~js\nconst novas = tarefas.map(t => t.id === id ? { ...t, feita: true } : t);\n~~~']
    ]],
    er: ['function adicionarItem(c, item) {\n  c.itens.push(item);\n  return c;\n}', 'function adicionarItem(c, item) {\n  return { ...c, itens: [...c.itens, item], total: c.total + item.preco };\n}', 'push altera o carrinho original. A versão imutável cria objeto e array novos.'],
    c: [['Em { ...obj, ...mudancas }, se as duas têm a mesma chave, vale…', ['A de obj', 'A de mudancas (a que vem por último)'], 1, 'A última sobrescreve.']],
    r: ['Não altere: crie versões novas.', '{ ...obj } e [...lista] copiam.', 'A última chave no spread vence.']
  });
  A('a17', {
    p: ['Um saque de R$ -50 deveria…', ['Somar 50 ao saldo', 'Ser rejeitado com um erro'], 1, 'Valide entradas logo no início.'],
    i: 'Lance erros (throw) quando algo é inválido e trate-os (try/catch) onde fizer sentido; valide as entradas no começo da função.',
    an: 'É o segurança na porta da festa: confere o convite logo na entrada, em vez de descobrir o penetra lá dentro.',
    ex: ['Validar uma idade', [
      ['Cheque o tipo', '~~~js\nif (typeof idade !== "number") throw new Error("Idade inválida");\n~~~'],
      ['Cheque a faixa', '~~~js\nif (idade < 0 || idade > 130) throw new Error("Idade fora da faixa");\n~~~'],
      ['Trate onde usa', '~~~js\ntry { cadastrar(x); } catch (e) { console.log(e.message); }\n~~~']
    ]],
    er: ['if (valor <= 0) return "Valor inválido";', 'if (valor <= 0) throw new Error("Valor inválido");', 'Devolver texto mistura erro com resultado normal. throw interrompe e obriga quem chamou a tratar.'],
    c: [['O bloco finally roda…', ['Só se der erro', 'Sempre, com ou sem erro'], 1, 'Bom para liberar recursos.']],
    r: ['throw new Error("mensagem").', 'try { } catch (e) { e.message }.', 'Valide no começo (fail fast).']
  });
  A('a18', {
    p: ['Qual padrão aceita exatamente 3 dígitos?', ['/\\d/', '/^\\d{3}$/', '/3d/'], 1, '^ início, \\d{3} três dígitos, $ fim.'],
    i: 'Expressões regulares descrevem padrões de texto; com ^ e $ você valida o texto inteiro, e com a flag g extrai todas as ocorrências.',
    an: 'É um molde de biscoito: o texto só "passa" se tiver exatamente aquele formato.',
    ex: ['Telefone no formato (88) 99999-9999', [
      ['Parênteses literais precisam de barra', '\\( e \\)'],
      ['Monte peça por peça', '~~~js\n/^\\(\\d{2}\\) \\d{5}-\\d{4}$/\n~~~'],
      ['Teste', '~~~js\n/^\\(\\d{2}\\) \\d{5}-\\d{4}$/.test("(88) 99999-1234")   // true\n~~~']
    ]],
    er: ['/\\d{5}-?\\d{3}/.test("123456789")', '/^\\d{5}-?\\d{3}$/.test("123456789")', 'Sem ^ e $, a regex acha um pedaço válido dentro de um texto maior e aceita lixo em volta.'],
    c: [['"a1b22".match(/\\d+/g) devolve…', ['["1", "22"]', '"122"', 'null'], 0, 'Com g, todas as ocorrências; + junta dígitos seguidos.']],
    r: ['\\d dígito, \\w letra/dígito, + um ou mais, ? opcional.', '^ e $ para validar o texto inteiro.', 'match com g extrai; || [] evita null.']
  });
  A('a19', {
    p: ['Numa classe, o que o constructor faz?', ['Apaga o objeto', 'Prepara o objeto novo quando você usa new', 'Copia a classe'], 1, 'É chamado automaticamente pelo new.'],
    i: 'Classes são moldes: o constructor prepara os dados, os métodos dão comportamento e extends permite herdar de outra classe.',
    an: 'A classe é a forma de bolo; cada new é um bolo saindo da forma.',
    ex: ['class Aluno com média', [
      ['Dados', '~~~js\nclass Aluno {\n  constructor(nome, notas) {\n    this.nome = nome;\n    this.notas = notas;\n  }\n~~~'],
      ['Getter (usado como propriedade)', '~~~js\n  get media() {\n    return this.notas.reduce((s, n) => s + n, 0) / this.notas.length;\n  }\n}\n~~~'],
      ['Uso', '~~~js\nnew Aluno("Ana", [8, 6]).media   // 7 (sem parênteses!)\n~~~']
    ]],
    er: ['class Quadrado extends Retangulo {\n  constructor(lado) {\n    this.largura = lado;\n  }\n}', 'class Quadrado extends Retangulo {\n  constructor(lado) {\n    super(lado, lado);\n  }\n}', 'Numa subclasse, é obrigatório chamar super(...) antes de usar this.'],
    c: [['Um método static é chamado…', ['Na classe: Retangulo.ehQuadrado(r)', 'No objeto: r.ehQuadrado()'], 0, 'Pertence à classe, não às instâncias.']],
    r: ['constructor prepara; this é o objeto.', 'get transforma um método em propriedade.', 'extends + super() para herdar.']
  });
  A('a20', {
    p: ['[1] === [1] é…', ['true', 'false'], 1, 'São dois arrays diferentes na memória, mesmo com o mesmo conteúdo.'],
    i: 'Comparar profundamente é: se for primitivo, compare direto; se for objeto ou array, compare as chaves e chame a mesma função para cada valor.',
    an: 'É comparar duas caixas de brinquedos abrindo cada caixinha que existe dentro delas, até o último nível.',
    ex: ['O esqueleto recursivo', [
      ['Iguais de cara?', '~~~js\nif (a === b) return true;\n~~~'],
      ['Algum não é objeto (ou é null)?', '~~~js\nif (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return false;\n~~~'],
      ['Mesmas chaves e valores iguais em cada uma', '~~~js\nconst ka = Object.keys(a);\nreturn ka.length === Object.keys(b).length && ka.every(k => igualProfundo(a[k], b[k]));\n~~~']
    ]],
    er: ['if (typeof a === "object") { ... }   // null também é "object"!', 'if (a !== null && typeof a === "object") { ... }', 'typeof null devolve "object", uma pegadinha histórica do JavaScript.'],
    c: [['NaN === NaN é…', ['true', 'false'], 1, 'NaN é diferente de tudo, até de si mesmo. Use isNaN ou Number.isNaN.']],
    r: ['Primitivo: ===. Objeto: chave por chave, recursivo.', 'Cuidado com null, arrays x objetos e NaN.', 'Compare também a quantidade de chaves.']
  });
  A('a21', {
    p: ['Para checar se um email já foi cadastrado entre milhões, um array com includes é…', ['Ótimo', 'Lento: O(n) a cada busca; um Set seria O(1)'], 1, 'A estrutura certa muda tudo.'],
    i: 'Escolha a estrutura de dados pela operação que mais acontece: buscar, inserir no início, pegar o menor, manter ordem…',
    an: 'É escolher o móvel certo: gaveteiro para achar rápido, pilha de pratos para o último usado, fila de banco para a ordem de chegada.',
    ex: ['Três situações, três estruturas', [
      ['"Já vi este item?"', 'Set (O(1))'],
      ['"Atenda por ordem de chegada"', 'Fila (FIFO)'],
      ['"Sempre o mais urgente primeiro"', 'Heap (fila de prioridade)']
    ]],
    er: ['const vistos = [];\nif (!vistos.includes(x)) vistos.push(x);', 'const vistos = new Set();\nif (!vistos.has(x)) vistos.add(x);', 'Com 100 mil itens, includes percorre o array a cada vez; o Set responde direto.'],
    c: [['Qual estrutura mantém os dados ordenados com busca rápida?', ['Pilha', 'Árvore binária de busca equilibrada', 'Fila'], 1, 'O(log n) e tudo em ordem.']],
    r: ['Identifique a operação mais frequente.', 'Set/Map: busca O(1). Heap: menor O(1). ABB: ordem + O(log n).', 'Pilha = LIFO; fila = FIFO.']
  });
  A('a22', {
    p: ['Numa lista ligada, inserir no começo exige mover todos os outros elementos?', ['Sim', 'Não: só muda a cabeça'], 1, 'Essa é a grande vantagem dela.'],
    i: 'Uma lista ligada é uma corrente de nós {valor, proximo}; você só guarda a cabeça e navega seguindo os ponteiros.',
    an: 'É uma caça ao tesouro: cada pista diz onde está a próxima, e você só sabe onde fica a primeira.',
    ex: ['Contar os nós', [
      ['Comece na cabeça', '~~~js\nlet a = this.cabeca, n = 0;\n~~~'],
      ['Siga os ponteiros', '~~~js\nwhile (a) { n++; a = a.proximo; }\n~~~'],
      ['Resultado', 'n é o tamanho']
    ]],
    er: ['let a = this.cabeca;\nwhile (a.proximo.valor !== v) a = a.proximo;', 'let a = this.cabeca;\nwhile (a.proximo && a.proximo.valor !== v) a = a.proximo;', 'Sem checar a.proximo, ao chegar no fim o código tenta ler .valor de null e quebra.'],
    c: [['Para remover um nó do meio, você muda…', ['O nó removido', 'O proximo do nó ANTERIOR'], 1, 'anterior.proximo = anterior.proximo.proximo.']],
    r: ['Nó = { valor, proximo }.', 'Percorra com a = a.proximo até null.', 'Remover = o anterior "pula" o nó.']
  });
  A('a23', {
    p: ['Você digitou "a", depois "b", e apertou desfazer. Volta para…', ['""', '"a"', '"b"'], 1, 'Desfaz a última ação.'],
    i: 'Desfazer/refazer usa duas pilhas: o histórico guarda os estados anteriores e a pilha de desfeitos guarda o que pode ser refeito.',
    an: 'São duas pilhas de papéis: ao desfazer, a folha atual vai para a pilha da direita; ao refazer, ela volta.',
    ex: ['Sequência escrever a, escrever b, desfazer, refazer', [
      ['escrever "a"', 'historico: [""] · texto "a"'],
      ['escrever "b"', 'historico: ["", "a"] · texto "ab"'],
      ['desfazer', 'desfeitos: ["ab"] · texto "a"'],
      ['refazer', 'historico: ["", "a"] · texto "ab"']
    ]],
    er: ['escrever(s) {\n  this.historico.push(this.texto);\n  this.texto += s;\n}', 'escrever(s) {\n  this.historico.push(this.texto);\n  this.texto += s;\n  this.desfeitos = [];\n}', 'Uma ação nova invalida o "futuro" antigo: a pilha de refazer precisa ser limpa.'],
    c: [['O que fazer quando o histórico está vazio e alguém chama desfazer?', ['Lançar erro', 'Não fazer nada'], 1, 'Editores reais simplesmente ignoram.']],
    r: ['Antes de mudar, empilhe o estado atual.', 'Desfazer e refazer movem estados entre as pilhas.', 'Ação nova limpa o refazer.']
  });
  A('a24', {
    p: ['array.shift() (tirar do começo) num array de 100 mil itens é…', ['Instantâneo', 'Lento: reposiciona todos os itens'], 1, 'É O(n) a cada chamada.'],
    i: 'Uma fila com duas pilhas: entra pela pilha de entrada; quando a saída esvazia, despeje a entrada nela (invertendo a ordem) e tire do topo.',
    an: 'É virar uma pilha de provas de cabeça para baixo: a primeira que foi entregue passa a ficar no topo.',
    ex: ['Enfileirar 1, 2, 3 e desenfileirar', [
      ['Entradas', 'entrada: [1, 2, 3] · saida: []'],
      ['Saída vazia: despeje', 'saida: [3, 2, 1] (o 1 ficou no topo)'],
      ['pop()', 'devolve 1 ✓ (o primeiro que entrou)']
    ]],
    er: ['desenfileirar() {\n  while (this.entrada.length) this.saida.push(this.entrada.pop());\n  return this.saida.pop();\n}', 'desenfileirar() {\n  if (!this.saida.length)\n    while (this.entrada.length) this.saida.push(this.entrada.pop());\n  return this.saida.pop();\n}', 'Despejar quando a saída ainda tem itens bagunça a ordem. Só despeje com a saída vazia.'],
    c: [['Por que o custo é "amortizado O(1)"?', ['Porque cada item é movido no máximo uma vez', 'Porque usa poucos arrays'], 0, 'O despejo caro é raro e pago pelos baratos.']],
    r: ['Enfileirar: push na entrada.', 'Desenfileirar: se saída vazia, despeje; depois pop.', 'Amortizado = média em sequências longas.']
  });
  A('a25', {
    p: ['Em [2, 7, 11], para achar dois números que somam 9: olhando o 7, que número você procura?', ['7', '2', '9'], 1, '9 − 7 = 2. É a pergunta-chave do algoritmo.'],
    i: 'Para cada número, pergunte se o "que falta" para o alvo já apareceu; um Map de vistos responde em O(1).',
    an: 'É procurar par para dançar: cada pessoa que chega pergunta se o seu par ideal já está no salão.',
    ex: ['Existe algum número repetido?', [
      ['Set de vistos', '~~~js\nconst vistos = new Set();\n~~~'],
      ['Pergunte antes de guardar', '~~~js\nfor (const x of nums) {\n  if (vistos.has(x)) return true;\n  vistos.add(x);\n}\nreturn false;\n~~~']
    ]],
    er: ['for (let i = 0; i < n; i++)\n  for (let j = i + 1; j < n; j++)\n    if (nums[i] + nums[j] === alvo) return [i, j];', 'const vistos = new Map();\nfor (let j = 0; j < n; j++) {\n  if (vistos.has(alvo - nums[j])) return [vistos.get(alvo - nums[j]), j];\n  vistos.set(nums[j], j);\n}', 'A versão com dois laços está certa, mas é O(n²): com 100 mil números não termina a tempo.'],
    c: [['Map.get(chave) devolve…', ['O valor guardado (ou undefined)', 'true ou false'], 0, 'Para saber se existe, use has.']],
    r: ['Pergunte: "o que falta já apareceu?".', 'Map: set, get, has em O(1).', 'Troque O(n²) por O(n) com memória extra.']
  });
  A('a26', {
    p: ['Numa ABB com raiz 50, onde fica o 30?', ['À direita', 'À esquerda'], 1, 'Menores à esquerda, maiores à direita.'],
    i: 'Na árvore binária de busca, cada decisão "menor vai para a esquerda, maior para a direita" descarta um lado inteiro.',
    an: 'É o jogo de adivinhar com "mais alto / mais baixo", transformado numa estrutura permanente.',
    ex: ['Inserir 40 na árvore 50 → (30, 70)', [
      ['40 < 50', 'desce à esquerda, até o 30'],
      ['40 > 30', 'desce à direita do 30'],
      ['Lugar vazio', 'o 40 entra ali como filho direito do 30']
    ]],
    er: ['altura(n) {\n  return 1 + Math.max(this.altura(n.esq), this.altura(n.dir));\n}', 'altura(n = this.raiz) {\n  return n ? 1 + Math.max(this.altura(n.esq), this.altura(n.dir)) : 0;\n}', 'Sem o caso base (nó vazio = 0), a recursão tenta ler .esq de null.'],
    c: [['O percurso em ordem (esquerda, nó, direita) devolve…', ['Os valores ordenados', 'Os valores na ordem de inserção'], 0, 'É o "bônus" da propriedade da ABB.']],
    r: ['Menor à esquerda, maior à direita.', 'Recursão: caso base no nó vazio.', 'Dados já ordenados degeneram a árvore (O(n)).']
  });
  A('a27', {
    p: ['Num min-heap, onde fica o menor elemento?', ['No fim do array', 'Na raiz (posição 0)'], 1, 'O menor está sempre no topo.'],
    i: 'O heap guarda uma árvore dentro de um array; inserir "sobe" o elemento e extrair "desce" o substituto, ambos em O(log n).',
    an: 'É a hierarquia de uma empresa em que o chefe é sempre o mais experiente: quando alguém novo chega, ele sobe até o nível certo.',
    ex: ['Inserir 1 no heap [3, 5, 8]', [
      ['Coloque no fim', '[3, 5, 8, 1] · índice 3'],
      ['Compare com o pai (3 − 1) >> 1 = 1', 'pai 5 > 1 → troca: [3, 1, 8, 5]'],
      ['De novo: pai do índice 1 é 0', '3 > 1 → troca: [1, 3, 8, 5]. Chegou à raiz.']
    ]],
    er: ['extrairMin() {\n  return this.a.shift();\n}', 'extrairMin() {\n  const min = this.a[0], ult = this.a.pop();\n  if (this.a.length) { this.a[0] = ult; /* descer */ }\n  return min;\n}', 'shift tira a raiz mas bagunça a estrutura e custa O(n). O certo é pôr o último na raiz e fazê-lo descer.'],
    c: [['Os filhos do índice i ficam em…', ['i + 1 e i + 2', '2i + 1 e 2i + 2'], 1, 'E o pai em (i − 1) >> 1.']],
    r: ['Array como árvore: filhos 2i+1 e 2i+2.', 'Inserir: push e sobe. Extrair: último na raiz e desce.', 'O(log n): base de filas de prioridade.']
  });
  A('a28', {
    p: ['"casa" e "casaco" compartilham qual prefixo?', ['"ca"', '"casa"', 'nenhum'], 1, 'Numa trie, eles dividem o mesmo caminho até "casa".'],
    i: 'Uma trie guarda palavras letra por letra; palavras com o mesmo começo compartilham o caminho, e um marcador indica onde termina uma palavra.',
    an: 'É um dicionário organizado como árvore genealógica: cada letra é uma geração, e o sobrenome comum é o prefixo.',
    ex: ['Inserir "sol" e "solo"', [
      ['s → o → l', 'cria os nós; marca fim em "l"'],
      ['solo reaproveita s → o → l', 'cria só o "o" final e marca fim'],
      ['Autocompletar "so"', 'vá até o nó "o" e colete tudo abaixo: sol, solo']
    ]],
    er: ['existe(p) {\n  return this.buscarNo(p) !== null;\n}', 'existe(p) {\n  const n = this.buscarNo(p);\n  return !!(n && n.fim);\n}', '"cas" existe como caminho, mas não é uma palavra inserida. É o marcador fim que diz se a palavra termina ali.'],
    c: [['O custo de buscar uma palavra numa trie depende de…', ['Quantas palavras existem', 'O tamanho da palavra buscada'], 1, 'Por isso é ótima para autocompletar.']],
    r: ['Nó = { filhos: {}, fim }.', 'Caminhe letra por letra.', 'Autocompletar: vá ao prefixo e colete abaixo.']
  });
  A('a29', {
    p: ['Um cache com espaço para 2 itens tem A e B; você usa A e depois guarda C. Quem sai?', ['A', 'B', 'C'], 1, 'B foi usado há mais tempo (LRU).'],
    i: 'O cache LRU remove o item usado há mais tempo; o Map do JavaScript lembra a ordem de inserção, então "usar" é apagar e reinserir.',
    an: 'É a sua estante com espaço limitado: o livro que você não pega há mais tempo é o primeiro a ir para a caixa.',
    ex: ['Simulando capacidade 2', [
      ['guardar(A), guardar(B)', 'ordem: A, B'],
      ['obter(A)', 'apaga e reinsere A → ordem: B, A'],
      ['guardar(C)', 'ordem: B, A, C → passou de 2 → remove o primeiro (B)'],
      ['O mais antigo do Map', '~~~js\nthis.mapa.keys().next().value\n~~~']
    ]],
    er: ['obter(chave) {\n  return this.mapa.has(chave) ? this.mapa.get(chave) : -1;\n}', 'obter(chave) {\n  if (!this.mapa.has(chave)) return -1;\n  const v = this.mapa.get(chave);\n  this.mapa.delete(chave);\n  this.mapa.set(chave, v);\n  return v;\n}', 'Ler também conta como uso. Sem mover a chave para o fim, o item lido pode ser removido logo em seguida.'],
    c: [['Atualizar o valor de uma chave existente deve…', ['Manter a posição', 'Movê-la para o fim (recém-usada)'], 1, 'Guardar também é uso.']],
    r: ['LRU: sai o usado há mais tempo.', 'Map mantém a ordem: delete + set = "usei agora".', 'O mais antigo: mapa.keys().next().value.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
