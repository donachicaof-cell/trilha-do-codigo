/* Aulas completas — Trilha básica, missões f33 a f64. (l: linguagem dos códigos da aula, quando difere da missão) */
(function (G) {
  const AU = G.TRILHA.AULAS = G.TRILHA.AULAS || {};
  const A = (id, o) => { AU[id] = o; };

  A('f33', {
    p: ['Para achar o maior de uma lista, por onde começar?', ['Supor que o maior é 0', 'Supor que o maior é o primeiro elemento', 'Ordenar tudo', 'Pelo último'], 1, 'Começar com 0 falha se todos forem negativos.'],
    i: 'Para achar o maior, guarde o primeiro como "campeão" e compare com cada um dos outros, trocando quando aparecer alguém maior.',
    an: 'É o jogo do "rei da mesa": o primeiro desafiante assume o posto e só sai se alguém mais forte ganhar dele.',
    ex: ['Achar o MENOR de 5 números', [
      ['Campeão inicial', '~~~\nmenor <- v[1]\n~~~'],
      ['Desafiantes', '~~~\npara i de 2 ate 5 faca\n   se v[i] < menor entao\n      menor <- v[i]\n   fimse\nfimpara\n~~~'],
      ['Resultado', 'Ao fim do laço, menor guarda o campeão.']
    ]],
    er: ['maior <- 0\npara i de 1 ate 6 faca ...', 'maior <- v[1]\npara i de 2 ate 6 faca ...', 'Com números todos negativos (-5, -2, -9…), começar em 0 devolveria 0, que nem está na lista.'],
    c: [['Por que o laço pode começar em 2?', ['Por engano', 'Porque v[1] já é o campeão inicial', 'Porque v[1] não existe'], 1, 'Comparar v[1] com ele mesmo não muda nada.']],
    r: ['Campeão inicial = primeiro elemento.', 'Compare com os outros e troque se for maior.', 'Pense nos casos-limite: negativos e iguais.']
  });
  A('f34', {
    p: ['Quantas letras tem a palavra "Brasil"?', ['5', '6', '7'], 1, 'B-r-a-s-i-l. compr("Brasil") também dá 6.'],
    i: 'Texto é uma sequência de caracteres numerados a partir de 1, e as funções prontas medem, recortam e transformam esse texto.',
    an: 'É um trem de vagões numerados: compr conta os vagões, e copia desengata alguns a partir de um vagão escolhido.',
    ex: ['Pegando as iniciais de "Ana Lima"', [
      ['Primeira letra', 'copia("Ana Lima", 1, 1) → "A"'],
      ['Primeira letra do sobrenome', 'posição 5 → copia("Ana Lima", 5, 1) → "L"'],
      ['Junte', '"A" + "L" → "AL"']
    ]],
    er: ['ultima <- copia(p, compr(p) + 1, 1)', 'ultima <- copia(p, compr(p), 1)', 'A última posição é igual ao comprimento. Depois dela não há nada.'],
    c: [['maiusc("oi") devolve…', ['"oi"', '"OI"', '"Oi"'], 1, 'Converte tudo para maiúsculas.']],
    r: ['compr(s) = tamanho; copia(s, ini, n) = recorte.', 'maiusc/minusc mudam a caixa; + junta textos.', 'Uma letra: copia(s, i, 1).']
  });
  A('f35', {
    p: ['Para olhar cada letra de uma palavra, usamos…', ['Um se', 'Um laço de 1 até compr(p)', 'Um escolha', 'Um vetor de 26 posições'], 1, 'Cada volta do laço olha uma letra.'],
    i: 'Percorra o texto com um laço, pegue cada letra com copia e conte as que passam no teste.',
    an: 'É revisar uma prova letra por letra com um marca-texto, marcando só as vogais.',
    ex: ['Contar quantas letras "a" há em "banana"', [
      ['Inicialize', '~~~\ncont <- 0\n~~~'],
      ['Percorra e teste', '~~~\npara i de 1 ate compr(p) faca\n   se copia(p, i, 1) = "a" entao\n      cont <- cont + 1\n   fimse\nfimpara\n~~~'],
      ['Resultado', 'banana → 3']
    ]],
    er: ['se letra = "a" ou "e" ou "i" entao', 'se (letra = "a") ou (letra = "e") ou (letra = "i") entao', 'Cada comparação precisa estar completa. "e" sozinho não é uma condição.'],
    c: [['Qual alternativa pega a letra da posição i?', ['p[i]', 'copia(p, i, 1)', 'letra(p, i)'], 1, 'No Portugol, textos usam copia.']],
    r: ['Laço de 1 até compr(p).', 'letra <- copia(p, i, 1).', 'Contador + condição completa com ou.']
  });
  A('f36', {
    p: ['"roma" ao contrário é…', ['amor', 'orma', 'maro'], 0, 'Lendo da última letra para a primeira.'],
    i: 'Para montar um texto novo, comece com "" e vá concatenando as letras na ordem desejada.',
    an: 'É montar um colar conta por conta: você começa com o fio vazio e vai enfiando uma conta de cada vez.',
    ex: ['Repetir uma palavra 3 vezes com traços', [
      ['Comece vazio', '~~~\nr <- ""\n~~~'],
      ['Acumule texto', '~~~\npara i de 1 ate 3 faca\n   r <- r + p + "-"\nfimpara\n~~~'],
      ['Resultado com p = "oi"', 'oi-oi-oi-']
    ]],
    er: ['r <- ""\npara i de compr(p) ate 1 passo -1 faca\n   r <- copia(p, i, 1)\nfimpara', 'r <- ""\npara i de compr(p) ate 1 passo -1 faca\n   r <- r + copia(p, i, 1)\nfimpara', 'Sem o r + …, cada volta apaga o que foi montado e sobra só a última letra.'],
    c: [['O neutro da concatenação (como o 0 na soma) é…', ['0', '" "', '"" (texto vazio)'], 2, 'Juntar "" não muda o texto.']],
    r: ['Acumulador de texto começa com "".', 'r <- r + pedaço.', 'Percorra na ordem que você quer montar.']
  });
  A('f37', {
    p: ['Para saber quantos estão acima da média, quantas vezes você precisa olhar os números?', ['Uma', 'Duas: uma para a média, outra para comparar'], 1, 'Só se sabe a média depois de ver todos.'],
    i: 'Alguns problemas pedem duas passadas: a primeira calcula um resumo (a média) e a segunda usa esse resumo.',
    an: 'O professor só sabe quem ficou acima da média da turma depois de corrigir todas as provas.',
    ex: ['Quantos valores são iguais ao maior?', [
      ['Passada 1: ache o maior', '~~~\nmaior <- v[1]\npara i de 2 ate 5 faca\n   se v[i] > maior entao\n      maior <- v[i]\n   fimse\nfimpara\n~~~'],
      ['Passada 2: conte os iguais', '~~~\ncont <- 0\npara i de 1 ate 5 faca\n   se v[i] = maior entao\n      cont <- cont + 1\n   fimse\nfimpara\n~~~']
    ]],
    er: ['// dentro do mesmo laço da leitura:\nse v[i] > media entao', '// laço 1: leia e some; calcule a média\n// laço 2: compare com a média', 'Durante a leitura a média ainda não existe: ela só fica pronta depois que todos foram lidos.'],
    c: [['Por que este problema precisa de vetor?', ['Para ficar bonito', 'Para rever os valores na segunda passada', 'Não precisa'], 1, 'Sem guardar, os valores se perdem depois de lidos.']],
    r: ['1ª passada: calcule o resumo.', '2ª passada: compare cada um com ele.', 'Vetores permitem revisitar os dados.']
  });
  A('f38', {
    p: ['Você calcula a área de um terreno em 5 lugares do programa. O ideal é…', ['Copiar a fórmula 5 vezes', 'Criar uma função area e chamá-la 5 vezes'], 1, 'Se a fórmula mudar, você corrige num lugar só.'],
    i: 'Funções e procedimentos dão nome a um pedaço de código para reutilizá-lo; a função devolve um valor, o procedimento só executa.',
    an: 'É uma receita de bolo no caderno: você escreve uma vez e "chama" toda vez que quiser um bolo.',
    ex: ['Função que calcula o triplo', [
      ['Cabeçalho: nome, parâmetros e tipo de retorno', '~~~\nfuncao triplo(n: inteiro): inteiro\n~~~'],
      ['Corpo com retorne', '~~~\ninicio\n   retorne n * 3\nfimfuncao\n~~~'],
      ['Chamada no programa principal', '~~~\nescreval(triplo(5))   // 15\n~~~']
    ]],
    er: ['funcao dobro(n: inteiro): inteiro\ninicio\n   escreval(n * 2)\nfimfuncao', 'funcao dobro(n: inteiro): inteiro\ninicio\n   retorne n * 2\nfimfuncao', 'Função devolve o valor com retorne, e quem chamou decide o que fazer com ele. Mostrar na tela é outra coisa.'],
    c: [['Variáveis declaradas dentro de uma função existem…', ['No programa todo', 'Só dentro da função'], 1, 'Isso é o escopo local.']],
    r: ['funcao nome(params): tipo … retorne … fimfuncao.', 'procedimento executa sem devolver valor.', 'Escreva uma vez, use várias (DRY).']
  });
  A('f39', {
    p: ['A função quadrado é escrita antes ou depois do inicio do programa principal?', ['Depois do fimalgoritmo', 'Antes do inicio principal (depois do var)', 'Dentro do inicio principal'], 1, 'Subprogramas ficam entre a seção var e o inicio.'],
    i: 'O programa com função tem duas partes: a definição da função (antes do inicio principal) e o uso dela (dentro do inicio principal).',
    an: 'Primeiro você ensina a receita (definição); depois você pede o prato (chamada).',
    ex: ['Ordem das peças', [
      ['Cabeçalho do algoritmo e var', 'algoritmo, var, x: inteiro'],
      ['Definição completa da função', 'funcao … inicio … retorne … fimfuncao'],
      ['Programa principal', 'inicio, leia(x), escreval(quadrado(x)), fimalgoritmo']
    ]],
    er: ['inicio\n   escreval(quadrado(x))\nfuncao quadrado(...)', 'funcao quadrado(n: inteiro): inteiro\ninicio\n   retorne n * n\nfimfuncao\ninicio\n   escreval(quadrado(x))', 'A função precisa estar definida antes do programa principal começar.'],
    c: [['Uma função tem quantos "inicio"?', ['Nenhum', 'Um próprio, além do inicio do programa'], 1, 'Cada função tem o seu bloco inicio … fimfuncao.']],
    r: ['Definição antes, uso depois.', 'A função tem o seu próprio inicio e fimfuncao.', 'Chamar = usar o nome com os valores entre parênteses.']
  });
  A('f40', {
    p: ['Em area(b, h), b e h são chamados de…', ['Retornos', 'Parâmetros', 'Constantes'], 1, 'São os valores que a função recebe.'],
    i: 'Uma boa função recebe tudo de que precisa por parâmetros e devolve o resultado com retorne.',
    an: 'É uma calculadora de bolso especializada: você digita os números (parâmetros) e ela devolve o resultado (retorno).',
    ex: ['Função perimetro(b, h: real): real', [
      ['Cabeçalho', '~~~\nfuncao perimetro(b, h: real): real\n~~~'],
      ['Corpo', '~~~\ninicio\n   retorne 2 * (b + h)\nfimfuncao\n~~~'],
      ['Uso', '~~~\nleia(x, y)\nescreval(perimetro(x, y))\n~~~']
    ]],
    er: ['funcao area(base, altura: real)\ninicio\n   retorne base * altura\nfimfuncao', 'funcao area(base, altura: real): real\ninicio\n   retorne base * altura\nfimfuncao', 'Toda função precisa declarar o tipo do valor que devolve, depois dos dois-pontos.'],
    c: [['Os nomes dos parâmetros precisam ser iguais aos das variáveis passadas na chamada?', ['Sim', 'Não: a posição é o que importa'], 1, 'area(b, h) pode receber area(x, y).']],
    r: ['Parâmetros entram; retorne devolve.', 'Declare o tipo de retorno.', 'Os nomes dentro e fora podem ser diferentes.']
  });
  A('f41', {
    p: ['Uma função pode devolver VERDADEIRO ou FALSO?', ['Não', 'Sim, com tipo de retorno logico'], 1, 'E isso deixa o código muito legível.'],
    i: 'Funções lógicas deixam o programa parecido com uma frase: se ehPrimo(n) entao.',
    an: 'É ter um especialista para consultar: você pergunta "esse número é primo?" e ele só responde sim ou não.',
    ex: ['Função ehPar(n): logico', [
      ['Cabeçalho', '~~~\nfuncao ehPar(n: inteiro): logico\n~~~'],
      ['Devolva a própria comparação', '~~~\ninicio\n   retorne n mod 2 = 0\nfimfuncao\n~~~'],
      ['Use como condição', '~~~\nse ehPar(x) entao\n   escreval("par")\nfimse\n~~~']
    ]],
    er: ['se n mod 2 = 0 entao\n   retorne verdadeiro\nsenao\n   retorne falso\nfimse', 'retorne n mod 2 = 0', 'O primeiro funciona, mas é longo: a comparação já é VERDADEIRO ou FALSO e pode ser devolvida direto.'],
    c: [['Variáveis auxiliares da função (como um contador) devem ser declaradas…', ['Na var global', 'Na var da própria função'], 1, 'Assim elas não interferem no resto do programa.']],
    r: ['Tipo de retorno logico para perguntas de sim/não.', 'retorne a comparação diretamente.', 'Variáveis auxiliares na var local.']
  });
  A('f42', {
    p: ['Uma função que chama a si mesma, sem nenhuma condição de parada, vai…', ['Terminar normalmente', 'Chamar-se para sempre até estourar a pilha'], 1, 'Toda recursão precisa de um caso base.'],
    i: 'Recursão é resolver um problema chamando a mesma função para uma versão menor dele, até chegar num caso base que se resolve direto.',
    an: 'São as bonecas russas: você abre uma, dentro há outra menor… até chegar na menorzinha, que não abre (o caso base).',
    ex: ['Soma de 1 até n, recursiva', [
      ['Caso base', 'soma(0) = 0'],
      ['Passo recursivo', 'soma(n) = n + soma(n - 1)'],
      ['Em Portugol', '~~~\nfuncao soma(n: inteiro): inteiro\ninicio\n   se n = 0 entao\n      retorne 0\n   fimse\n   retorne n + soma(n - 1)\nfimfuncao\n~~~'],
      ['Desenrolando soma(3)', '3 + soma(2) = 3 + 2 + soma(1) = 3 + 2 + 1 + 0 = 6']
    ]],
    er: ['funcao fib(k: inteiro): inteiro\ninicio\n   retorne fib(k - 1) + fib(k - 2)\nfimfuncao', 'funcao fib(k: inteiro): inteiro\ninicio\n   se k < 2 entao\n      retorne k\n   fimse\n   retorne fib(k - 1) + fib(k - 2)\nfimfuncao', 'Sem caso base a função nunca para de se chamar.'],
    c: [['Qual é o caso base do Fibonacci?', ['fib(10)', 'fib(0) = 0 e fib(1) = 1', 'Não tem'], 1, 'Os dois primeiros valores são dados diretamente.']],
    r: ['Recursão = caso base + passo recursivo.', 'Cada chamada resolve um problema menor.', 'Sem caso base: estouro de pilha.']
  });
  A('f43', {
    p: ['Para pôr 3, 1, 2 em ordem crescente, qual a primeira troca de vizinhos?', ['Trocar 3 e 1', 'Trocar 1 e 2', 'Nenhuma'], 0, '3 > 1: estão fora de ordem.'],
    i: 'O Bubble Sort compara vizinhos e troca os que estão fora de ordem; a cada passada, o maior "borbulha" para o fim.',
    an: 'É organizar alunos por altura trocando de lugar só com quem está ao lado, até ninguém mais precisar trocar.',
    ex: ['Bubble Sort em 3, 1, 2', [
      ['Passada 1, par (1,2)', '3 > 1 → troca → 1, 3, 2'],
      ['Passada 1, par (2,3)', '3 > 2 → troca → 1, 2, 3 (o 3 chegou ao fim)'],
      ['Passada 2', '1 < 2: nada a trocar. Ordenado!'],
      ['A troca em código', '~~~\naux <- v[j]\nv[j] <- v[j + 1]\nv[j + 1] <- aux\n~~~']
    ]],
    er: ['para j de 1 ate 5 faca\n   se v[j] > v[j + 1] entao ...', 'para j de 1 ate 5 - i faca\n   se v[j] > v[j + 1] entao ...', 'Com j indo até 5, o código acessa v[6], que não existe. O limite precisa deixar espaço para o j + 1.'],
    c: [['Quantas comparações faz o Bubble Sort, aproximadamente, com n itens?', ['n', 'n²', 'log n'], 1, 'Laços aninhados: cerca de n × n. É lento para listas grandes.']],
    r: ['Compare vizinhos e troque com aux.', 'Laço de fora = passadas; de dentro = pares.', 'Simples, mas O(n²).']
  });
  A('f44', {
    p: ['Procurando um nome numa lista, você encontrou na posição 2. Precisa olhar o resto?', ['Sim', 'Não, pode parar'], 1, 'Parar assim que encontrar economiza trabalho.'],
    i: 'A busca linear olha elemento por elemento; guarde a posição encontrada e use interrompa para sair do laço na hora.',
    an: 'É procurar uma chave nas gavetas, uma por uma: achou, para de abrir gavetas.',
    ex: ['Existe algum número negativo?', [
      ['Sinal de "não achei"', '~~~\nachou <- falso\n~~~'],
      ['Procure e pare ao achar', '~~~\npara i de 1 ate 5 faca\n   se v[i] < 0 entao\n      achou <- verdadeiro\n      interrompa\n   fimse\nfimpara\n~~~'],
      ['Decida depois do laço', '~~~\nse achou entao escreval("SIM") senao escreval("NAO") fimse\n~~~']
    ]],
    er: ['para i de 1 ate 5 faca\n   se v[i] = x entao\n      escreval(i)\n   senao\n      escreval("NAO ENCONTRADO")\n   fimse\nfimpara', 'pos <- 0\npara i de 1 ate 5 faca\n   se v[i] = x entao\n      pos <- i\n      interrompa\n   fimse\nfimpara\n// decida depois do laço', 'No código errado, cada elemento diferente imprime "NAO ENCONTRADO". Só dá para afirmar isso depois de olhar todos.'],
    c: [['O que interrompa faz?', ['Encerra o programa', 'Sai do laço atual', 'Pula uma volta'], 1, 'O programa continua depois do fimpara.']],
    r: ['Variável sinal: pos <- 0 ou achou <- falso.', 'interrompa sai do laço ao encontrar.', 'A conclusão "não encontrado" vem depois do laço.']
  });
  A('f45', {
    p: ['Um caixa eletrônico mostra o menu de novo depois de cada operação. Que estrutura faz isso?', ['Um se', 'Um laço principal que repete até a opção "sair"', 'Uma função recursiva', 'Um vetor'], 1, 'Programas interativos vivem dentro de um laço principal.'],
    i: 'Programas interativos têm um laço principal: ler a opção, executar e repetir até o usuário escolher sair.',
    an: 'É o atendente da lanchonete: "o que vai ser?", prepara, e pergunta de novo até você dizer "só isso".',
    ex: ['Mini menu: 1 = dobrar, 2 = triplicar, 0 = sair', [
      ['Laço principal', '~~~\nrepita\n   leia(op)\n~~~'],
      ['Ignore a saída e trate as opções', '~~~\n   se op <> 0 entao\n      leia(x)\n      escolha op\n      caso 1\n         escreval(x * 2)\n      caso 2\n         escreval(x * 3)\n      outrocaso\n         escreval("OPCAO INVALIDA")\n      fimescolha\n   fimse\n~~~'],
      ['Condição de saída', '~~~\nate op = 0\n~~~']
    ]],
    er: ['caso 4\n   escreval(a / b)', 'caso 4\n   se b = 0 entao\n      escreval("ERRO")\n   senao\n      escreval(a / b)\n   fimse', 'Dividir por zero derruba o programa. Programas reais verificam as entradas perigosas antes.'],
    c: [['Planeje antes de digitar: qual a primeira coisa dentro do repita?', ['Ler a opção', 'Ler a e b', 'Mostrar o resultado'], 0, 'Só depois de saber a opção você decide o que mais ler.']],
    r: ['Laço principal: repita … ate op = 0.', 'escolha para as opções; outrocaso para inválidas.', 'Trate entradas perigosas (divisão por zero).']
  });
  A('f46', {
    l: 'js',
    p: ['Em JavaScript, como se escreve "x recebe 5"?', ['x <- 5', 'let x = 5;', 'x == 5', 'x := 5'], 1, 'let cria a variável; = atribui.'],
    i: 'JavaScript usa a mesma lógica que você já domina; só muda o vocabulário: chaves no lugar de fimse e fimpara, = para atribuir e === para comparar.',
    an: 'É como aprender a dirigir com câmbio manual e depois pegar um carro automático: as regras do trânsito são as mesmas.',
    ex: ['Traduzindo um programa de Portugol para JS', [
      ['Portugol', '~~~\nse n mod 2 = 0 entao\n   escreval("PAR")\nsenao\n   escreval("IMPAR")\nfimse\n~~~'],
      ['JavaScript', '~~~js\nif (n % 2 === 0) {\n  console.log("PAR");\n} else {\n  console.log("IMPAR");\n}\n~~~'],
      ['O que mudou', 'se → if, entao → {, senao → } else {, fimse → }, mod → %, = → ===, escreval → console.log']
    ]],
    er: ['if (x = 10) {\n  console.log("dez");\n}', 'if (x === 10) {\n  console.log("dez");\n}', 'Um = sozinho ATRIBUI (x passa a valer 10 e o if é sempre verdadeiro). Para comparar, use ===.'],
    c: [['Qual é o equivalente de "para i de 1 ate 5 faca"?', ['for (i = 1 to 5)', 'for (let i = 1; i <= 5; i++) {', 'loop i 1 5'], 1, 'Início; condição para continuar; incremento.']],
    r: ['Blocos com chaves { }.', '= atribui; === compara.', 'console.log mostra valores.']
  });
  A('f47', {
    p: ['O que a palavra return faz numa função?', ['Mostra o valor na tela', 'Devolve o valor para quem chamou e encerra a função', 'Reinicia a função'], 1, 'É o retorne do Portugol.'],
    i: 'Uma função JS recebe parâmetros entre parênteses, faz o trabalho entre chaves e devolve o resultado com return.',
    an: 'É uma máquina de vender: você coloca a moeda (parâmetro) e ela devolve o produto (return).',
    ex: ['function triplo(n)', [
      ['Declare com function', '~~~js\nfunction triplo(n) {\n~~~'],
      ['Devolva o resultado', '~~~js\n  return n * 3;\n}\n~~~'],
      ['Teste mentalmente', 'triplo(4) → 12; triplo(-1) → -3']
    ]],
    er: ['function soma(a, b) {\n  console.log(a + b);\n}', 'function soma(a, b) {\n  return a + b;\n}', 'console.log só mostra; a função devolveria undefined. Os testes conferem o valor devolvido.'],
    c: [['Se a função não tiver return, ela devolve…', ['0', 'undefined', 'null', 'Erro'], 1, 'É por isso que o jogo avisa "faltou o return?".']],
    r: ['function nome(params) { … }.', 'return devolve e encerra.', 'console.log não é return.']
  });
  A('f48', {
    p: ['Qual é o resultado de 7 % 2 em JavaScript?', ['3', '1', '3.5'], 1, '% é o mod do Portugol: o resto.'],
    i: 'if/else escolhe entre caminhos; o operador ternário condição ? a : b faz o mesmo numa expressão curta.',
    an: 'O ternário é a pergunta rápida do dia a dia: "tá chovendo? então guarda-chuva, senão boné".',
    ex: ['function sinal(n): "POSITIVO", "NEGATIVO" ou "ZERO"', [
      ['Primeiro caso', '~~~js\nif (n > 0) return "POSITIVO";\n~~~'],
      ['Segundo caso', '~~~js\nif (n < 0) return "NEGATIVO";\n~~~'],
      ['O que sobrou', '~~~js\nreturn "ZERO";\n~~~\nComo cada return encerra a função, nem precisa de else.']
    ]],
    er: ['if (n % 2 == 0) return "PAR"', 'if (n % 2 === 0) return "PAR";', 'Prefira === (compara valor e tipo). O == converte tipos e causa surpresas.'],
    c: [['O que devolve (n > 10 ? "alto" : "baixo") com n = 10?', ['"alto"', '"baixo"'], 1, '10 > 10 é falso.']],
    r: ['if (cond) { … } else { … }.', 'cond ? valorSim : valorNao.', 'return encerra a função: dispensa else depois.']
  });
  A('f49', {
    p: ['Em for (let i = 1; i <= 3; i++), quantas voltas acontecem?', ['2', '3', '4'], 1, 'i vale 1, 2 e 3.'],
    i: 'O for tem três partes: onde começa, até quando continua e como muda a cada volta.',
    an: 'É a esteira da academia programada: velocidade inicial, tempo total e quanto acelerar a cada minuto.',
    ex: ['Somar de 1 até n', [
      ['Acumulador', '~~~js\nlet soma = 0;\n~~~'],
      ['Laço', '~~~js\nfor (let i = 1; i <= n; i++) {\n  soma += i;   // mesmo que soma = soma + i\n}\n~~~'],
      ['Devolva', '~~~js\nreturn soma;\n~~~']
    ]],
    er: ['for (let i = 1; i < n; i++) f *= i;', 'for (let i = 1; i <= n; i++) f *= i;', 'Com < em vez de <=, o próprio n fica de fora (o famoso erro de "um a menos").'],
    c: [['f *= i é o mesmo que…', ['f = i', 'f = f * i', 'f = f + i'], 1, 'Operadores compostos: += -= *= /=.']],
    r: ['for (início; condição; passo) { … }.', 'i++ soma 1; += e *= acumulam.', 'Cuidado com < e <=.']
  });
  A('f50', {
    p: ['Em const v = [10, 20, 30], quanto é v.length?', ['2', '3', '30'], 1, 'length conta os elementos.'],
    i: 'Arrays guardam listas; o for…of percorre cada elemento sem você precisar lidar com índices.',
    an: 'O for…of é como passar a mão em cada fruta da fruteira, uma por uma, sem se importar com a posição.',
    ex: ['Somar os elementos de um array', [
      ['Acumulador', '~~~js\nlet s = 0;\n~~~'],
      ['Percorra cada valor', '~~~js\nfor (const x of v) {\n  s += x;\n}\n~~~'],
      ['Devolva', '~~~js\nreturn s;   // [1, 2, 3] → 6\n~~~']
    ]],
    er: ['let m = 0;\nfor (const x of v) if (x > m) m = x;', 'let m = v[0];\nfor (const x of v) if (x > m) m = x;', 'O mesmo erro do Portugol: com todos negativos, 0 venceria sem estar na lista.'],
    c: [['O último elemento de um array v é…', ['v[v.length]', 'v[v.length - 1]', 'v[-1]'], 1, 'Os índices começam em 0, então o último é length - 1.']],
    r: ['Índices de 0 a length - 1.', 'for (const x of v) percorre os valores.', 'push adiciona no fim.']
  });
  A('f51', {
    p: ['"Oi".toLowerCase() devolve…', ['"OI"', '"oi"', '"Oi"'], 1, 'Converte para minúsculas.'],
    i: 'Strings são percorríveis como arrays de letras e têm métodos prontos para transformar e testar o texto.',
    an: 'Uma string é uma fileira de letras de Scrabble: dá para contar, olhar uma por uma e trocar por maiúsculas.',
    ex: ['Contar espaços numa frase', [
      ['Contador', '~~~js\nlet c = 0;\n~~~'],
      ['Percorra as letras', '~~~js\nfor (const l of frase) {\n  if (l === " ") c++;\n}\n~~~'],
      ['Devolva', '~~~js\nreturn c;\n~~~']
    ]],
    er: ['if ("aeiou".includes(l)) c++;   // "A" não conta', 'for (const l of texto.toLowerCase()) {\n  if ("aeiou".includes(l)) c++;\n}', 'Comparações de texto diferenciam maiúsculas de minúsculas. Normalize antes de comparar.'],
    c: [['"abc".includes("b") devolve…', ['true', 'false', '1'], 0, 'includes responde se o trecho existe no texto.']],
    r: ['for (const letra of texto).', 'toLowerCase/toUpperCase normalizam.', 'includes testa se um trecho existe.']
  });
  A('f52', {
    p: ['Como pegar o nome de const p = { nome: "Ana", idade: 20 }?', ['p[nome]', 'p.nome', 'p->nome'], 1, 'Ponto + nome da propriedade.'],
    i: 'Objetos agrupam dados relacionados em pares chave: valor e podem ser devolvidos por funções.',
    an: 'É uma ficha de cadastro: cada campo tem um rótulo (chave) e o que foi preenchido (valor).',
    ex: ['function criarPonto(x, y) que devolve também a distância até a origem', [
      ['Calcule o derivado', '~~~js\nconst d = Math.sqrt(x * x + y * y);\n~~~'],
      ['Monte o objeto', '~~~js\nreturn { x: x, y: y, distancia: d };\n~~~'],
      ['Atalho', 'Quando a variável tem o mesmo nome da chave: { x, y, distancia: d }']
    ]],
    er: ['return { nome: nome, media: media, aprovado: "media >= 7" };', 'return { nome: nome, media: media, aprovado: media >= 7 };', 'Com aspas, "media >= 7" vira um texto. Sem aspas, é uma comparação que dá true ou false.'],
    c: [['Como somar todos os itens de notas para a média?', ['notas.sum()', 'Um laço com acumulador', 'notas + notas'], 1, 'Depois divida por notas.length.']],
    r: ['{ chave: valor, ... }.', 'obj.chave lê; obj.chave = x altera.', 'Funções podem devolver objetos inteiros.']
  });
  A('f53', {
    p: ['[1, 2, 3, 4].filter(n => n > 2) devolve…', ['[3, 4]', '[1, 2]', '2'], 0, 'filter mantém só quem passa no teste.'],
    i: 'filter escolhe os elementos que passam num teste; map transforma cada elemento; juntos, formam uma "linha de produção".',
    an: 'filter é a peneira; map é a máquina que embala cada item que passou.',
    ex: ['Nomes em maiúsculas das pessoas com mais de 18', [
      ['Filtre', '~~~js\npessoas.filter(p => p.idade > 18)\n~~~'],
      ['Transforme', '~~~js\n  .map(p => p.nome.toUpperCase())\n~~~'],
      ['Resultado', '[{nome: "ana", idade: 20}, {nome: "bia", idade: 15}] → ["ANA"]']
    ]],
    er: ['alunos.map(a => a.media >= 7)', 'alunos.filter(a => a.media >= 7).map(a => a.nome)', 'map com uma comparação devolve [true, false, …]. Para escolher, use filter; para extrair o nome, use map.'],
    c: [['O que significa a => a.nome?', ['Uma comparação', 'Uma função curta que recebe a e devolve a.nome', 'Um objeto'], 1, 'É uma arrow function.']],
    r: ['filter(teste) escolhe.', 'map(transformação) converte.', 'Arrow function: x => expressão.']
  });
  A('f54', {
    p: ['Um saque maior que o saldo deve…', ['Deixar o saldo negativo', 'Ser ignorado (recusado)', 'Zerar o saldo'], 1, 'Regras de negócio protegem o sistema.'],
    i: 'Programas reais processam uma lista de eventos mantendo um estado e aplicam as regras de negócio a cada evento.',
    an: 'É o extrato bancário: cada linha (evento) altera o saldo (estado), mas só se passar pelas regras do banco.',
    ex: ['Contador de estoque', [
      ['Estado inicial', '~~~js\nlet estoque = 0;\n~~~'],
      ['Percorra os eventos', '~~~js\nfor (const ev of eventos) {\n~~~'],
      ['Aplique as regras', '~~~js\n  if (ev.tipo === "entrada") estoque += ev.qtd;\n  else if (ev.tipo === "venda" && ev.qtd <= estoque) estoque -= ev.qtd;\n}\nreturn estoque;\n~~~']
    ]],
    er: ['if (op.tipo === "saque") saldo -= op.valor;', 'if (op.tipo === "saque" && op.valor <= saldo) saldo -= op.valor;', 'Sem checar o saldo, o caixa "empresta" dinheiro que não existe.'],
    c: [['Para pular para a próxima volta do laço, use…', ['break', 'continue', 'return'], 1, 'break sai do laço; continue pula para a próxima volta.']],
    r: ['Estado + lista de eventos.', 'Cada evento passa pelas regras.', 'continue pula; break sai.']
  });
  A('f55', {
    p: ['Procurar um nome num dicionário de 1000 páginas abrindo sempre no meio leva quantos passos, no máximo?', ['1000', 'Cerca de 10', '500'], 1, 'Cada passo corta pela metade: 1000 → 500 → 250… ≈ 10 passos.'],
    i: 'Big O mede como o trabalho cresce quando a entrada cresce: é o que diz se o programa aguenta 1 milhão de dados.',
    an: 'Achar uma pessoa numa fila chamando um por um (O(n)) versus num prédio pelo número do apartamento (O(1)).',
    ex: ['Classificando três trechos de código', [
      ['Acesso direto', 'v[5] → O(1): não depende do tamanho.'],
      ['Um laço pela lista', 'for (const x of v) → O(n)'],
      ['Laço dentro de laço', 'for … for … → O(n²): com 1 milhão, 1 trilhão de passos']
    ]],
    er: ['// "rodou rápido com 10 itens, então está ótimo"', '// teste também com 100 mil itens e pense no Big O', 'Quase tudo é rápido com poucos dados. O problema aparece quando o volume cresce.'],
    c: [['Qual cresce mais devagar?', ['O(n²)', 'O(n)', 'O(log n)'], 2, 'Dobrar os dados acrescenta só um passo.']],
    r: ['O(1) < O(log n) < O(n) < O(n log n) < O(n²).', 'Laços aninhados costumam ser O(n²).', 'Busca binária: O(log n), exige dados ordenados.']
  });
  A('f56', {
    p: ['A busca binária funciona numa lista desordenada?', ['Sim', 'Não'], 1, 'Ela descarta metades com base na ordem.'],
    i: 'Compare com o elemento do meio: se for menor que o alvo, descarte a metade esquerda; se for maior, a direita; repita.',
    an: 'É o jogo "pensei num número de 1 a 100": você chuta 50, ouve "mais alto", chuta 75…',
    ex: ['Achar 7 em [1, 3, 5, 7, 9]', [
      ['Limites', 'ini = 0, fim = 4'],
      ['Meio 2 → v[2] = 5', '5 < 7 → ini = 3'],
      ['Meio 3 → v[3] = 7', 'Achou: devolve 3'],
      ['Fórmula do meio', '~~~js\nconst meio = Math.floor((ini + fim) / 2);\n~~~']
    ]],
    er: ['if (v[meio] < x) ini = meio;', 'if (v[meio] < x) ini = meio + 1;', 'Sem o + 1, o meio pode ser revisitado para sempre: laço infinito.'],
    c: [['Quando parar sem achar?', ['Quando ini > fim', 'Depois de 10 voltas', 'Quando meio = 0'], 0, 'O intervalo de busca ficou vazio: devolva -1.']],
    r: ['while (ini <= fim) com meio = Math.floor((ini + fim) / 2).', 'Mova ini = meio + 1 ou fim = meio - 1.', 'Não achou: -1.']
  });
  A('f57', {
    p: ['"(]" está balanceado?', ['Sim', 'Não: o ( foi fechado com ]'], 1, 'O fechamento precisa combinar com a abertura mais recente.'],
    i: 'Uma pilha guarda as aberturas; cada fechamento precisa combinar com o topo da pilha, e no fim a pilha tem de estar vazia.',
    an: 'É uma pilha de pratos: você só pode tirar o de cima, o último que colocou.',
    ex: ['Analisando "([])"', [
      ['( → empilha', 'pilha: ('],
      ['[ → empilha', 'pilha: ( ['],
      ['] → topo é [, combina → desempilha', 'pilha: ('],
      [') → topo é (, combina → desempilha', 'pilha vazia → balanceado']
    ]],
    er: ['return true;   // depois do laço, sempre', 'return pilha.length === 0;', '"((" passa no laço sem erro, mas sobram aberturas: precisa conferir se a pilha esvaziou.'],
    c: [['pilha.pop() faz o quê?', ['Tira e devolve o topo', 'Tira o primeiro', 'Esvazia tudo'], 0, 'LIFO: o último que entrou sai primeiro.']],
    r: ['Abertura → push; fechamento → pop e confere o par.', 'Par errado ou pilha vazia no fechamento → false.', 'No fim: pilha vazia → true.']
  });
  A('f58', {
    p: ['Para calcular fib(5) recursivamente, quantas vezes fib(2) é calculado?', ['1', '3', '10'], 1, 'As chamadas se repetem muito. Com n maior, explode.'],
    i: 'Memoização guarda resultados já calculados para não refazer o mesmo trabalho.',
    an: 'É anotar a tabuada num caderno: em vez de recalcular 7 × 8 toda vez, você consulta a anotação.',
    ex: ['Fibonacci iterativo guardando só os dois últimos', [
      ['Comece com fib(0) e fib(1)', '~~~js\nlet a = 0, b = 1;\n~~~'],
      ['Avance n vezes', '~~~js\nfor (let i = 0; i < n; i++) [a, b] = [b, a + b];\n~~~'],
      ['Resultado', '~~~js\nreturn a;   // O(n) em vez de O(2ⁿ)\n~~~']
    ]],
    er: ['const memo = {};\nfunction fib(n) {\n  if (n < 2) return n;\n  return fib(n - 1) + fib(n - 2);\n}', 'const memo = {};\nfunction fib(n) {\n  if (n < 2) return n;\n  if (n in memo) return memo[n];\n  return memo[n] = fib(n - 1) + fib(n - 2);\n}', 'Criar o memo não basta: é preciso consultar antes e gravar depois.'],
    c: [['Qual técnica troca memória por tempo?', ['Memoização', 'Recursão sem caso base', 'Bubble sort'], 0, 'Gasta espaço para guardar e ganha velocidade.']],
    r: ['Subproblemas repetidos → guarde as respostas.', 'Consulte o memo antes; grave depois.', 'Ou faça iterativo, guardando só o necessário.']
  });
  A('f59', {
    p: ['Para contar quantas vezes cada palavra aparece, qual estrutura ajuda mais?', ['Um array de números', 'Um objeto/Map palavra → contagem', 'Uma string'], 1, 'Acesso direto pela chave.'],
    i: 'Um hash map (objeto ou Map) associa chaves a valores com acesso imediato, perfeito para contagens.',
    an: 'É o placar de um torneio: cada nome tem sua linha e você só soma um ponto na linha certa.',
    ex: ['Contar as letras de "banana"', [
      ['Objeto vazio', '~~~js\nconst c = {};\n~~~'],
      ['Some 1 na chave', '~~~js\nfor (const l of "banana") c[l] = (c[l] || 0) + 1;\n~~~'],
      ['Resultado', '{ b: 1, a: 3, n: 2 }']
    ]],
    er: ['cont[p] = cont[p] + 1;', 'cont[p] = (cont[p] || 0) + 1;', 'Na primeira vez cont[p] é undefined, e undefined + 1 vira NaN. O || 0 resolve.'],
    c: [['"  a  b ".split(" ") gera strings vazias?', ['Sim', 'Não'], 0, 'Espaços seguidos geram "". Filtre-as.']],
    r: ['obj[chave] = (obj[chave] || 0) + 1.', 'split(" ") quebra em palavras.', 'Normalize com toLowerCase e ignore vazios.']
  });
  A('f60', {
    l: 'sh',
    p: ['Você estragou o código que funcionava ontem. Com Git, dá para voltar?', ['Não', 'Sim, para qualquer commit salvo'], 1, 'Cada commit é uma foto do projeto.'],
    i: 'Git guarda fotos (commits) do seu projeto e permite trabalhar em linhas paralelas (branches) sem perder nada.',
    an: 'É o "salvar jogo" de um videogame: você pode voltar a qualquer ponto salvo e testar caminhos diferentes.',
    ex: ['Fluxo de um dia de trabalho', [
      ['Veja o que mudou', '~~~sh\ngit status\n~~~'],
      ['Prepare e salve', '~~~sh\ngit add .\ngit commit -m "Adiciona tela de login"\n~~~'],
      ['Envie para o GitHub', '~~~sh\ngit push\n~~~']
    ]],
    er: ['git commit -m "mudanças"', 'git commit -m "Corrige cálculo da média com notas vazias"', 'A mensagem é para o "você do futuro" e para o time: diga o que mudou e por quê.'],
    c: [['Para testar uma ideia sem mexer na versão principal, você cria…', ['Um commit', 'Uma branch', 'Um push'], 1, 'Depois, se der certo, faz o merge.']],
    r: ['commit = foto do projeto, com mensagem.', 'branch = linha paralela; merge = juntar.', 'push envia; pull baixa.']
  });
  A('f61', {
    l: 'js',
    p: ['Você muda uma função e quer ter certeza de que nada quebrou. O mais confiável é…', ['Testar na mão de novo', 'Ter testes automatizados e rodá-los', 'Torcer'], 1, 'Testes automáticos conferem tudo em segundos.'],
    i: 'Testes automatizados verificam o código por você, e código limpo é aquele que outra pessoa entende rápido.',
    an: 'Os testes são o checklist do piloto antes de decolar: rápido, sempre igual e pega o que a memória esquece.',
    ex: ['Um teste unitário de verdade', [
      ['Arrange (prepare)', '~~~js\nconst notas = [8, 6];\n~~~'],
      ['Act (execute)', '~~~js\nconst m = media(notas);\n~~~'],
      ['Assert (confira)', '~~~js\nif (m !== 7) throw new Error("esperava 7, veio " + m);\n~~~']
    ]],
    er: ['function f(a) { return a.filter(x => x.m >= 7); }', 'function aprovados(alunos) {\n  return alunos.filter(aluno => aluno.media >= 7);\n}', 'Os dois fazem o mesmo, mas o segundo se explica sozinho. Nomes claros são a forma mais barata de documentação.'],
    c: [['No TDD, você escreve primeiro…', ['O código', 'O teste'], 1, 'Vermelho → verde → refatorar.']],
    r: ['Teste: prepare, execute, confira.', 'TDD: teste antes do código.', 'Nomes claros, funções pequenas, sem repetição.']
  });
  A('f62', {
    l: 'sql',
    p: ['Ao abrir um app de banco no celular, onde estão os dados do seu saldo?', ['No celular', 'No servidor (back-end), num banco de dados', 'No navegador'], 1, 'O app pede os dados ao servidor por uma API.'],
    i: 'Um app tem front-end (a tela), back-end (o servidor com as regras) e banco de dados; eles conversam por APIs sobre HTTP.',
    an: 'Um restaurante: o salão (front-end), a cozinha (back-end), a despensa (banco de dados) e o garçom levando pedidos (API).',
    ex: ['O caminho de um clique em "ver alunos"', [
      ['O front-end pede', 'GET /api/alunos'],
      ['O back-end consulta o banco', '~~~sql\nSELECT nome FROM alunos;\n~~~'],
      ['A resposta volta', 'HTTP 200 com os dados em JSON; a tela desenha a lista.']
    ]],
    er: ['-- buscar alunos aprovados\nSELECT nome FROM alunos WHERE media >= 7 OR;', 'SELECT nome FROM alunos WHERE media >= 7;', 'SQL tem gramática rígida: cada condição precisa estar completa.'],
    c: [['O status HTTP 500 indica…', ['Sucesso', 'Não encontrado', 'Erro no servidor'], 2, '200 OK, 404 não encontrado, 500 erro do servidor.']],
    r: ['Front-end: tela. Back-end: regras. Banco: dados.', 'API: GET busca, POST cria, PUT atualiza, DELETE apaga.', 'SQL consulta bancos relacionais.']
  });
  A('f63', {
    l: 'js',
    p: ['O que mais diferencia um programador sênior?', ['Digitar rápido', 'Decorar comandos', 'Tomar boas decisões e ajudar o time'], 2, 'Senioridade é julgamento, não sintaxe.'],
    i: 'Paradigmas são estilos de organizar código (estruturado, orientado a objetos, funcional), e a arquitetura é a escolha consciente entre eles.',
    an: 'São estilos de cozinha: a mesma refeição pode ser feita de jeitos diferentes, e o chef escolhe o melhor para cada ocasião.',
    ex: ['O mesmo problema em dois estilos', [
      ['Estruturado', '~~~js\nlet total = 0;\nfor (const p of precos) total += p;\n~~~'],
      ['Funcional', '~~~js\nconst total = precos.reduce((s, p) => s + p, 0);\n~~~'],
      ['Orientado a objetos', '~~~js\nclass Carrinho { total() { /* ... */ } }\n~~~']
    ]],
    er: ['// uma classe Sistema que faz tudo: login, vendas, relatórios, e-mails...', '// classes pequenas, cada uma com uma responsabilidade', 'A "classe que faz tudo" (God object) vira um nó que ninguém consegue mexer sem quebrar algo.'],
    c: [['Uma função pura…', ['Sempre devolve o mesmo resultado para a mesma entrada e não altera nada fora dela', 'Não tem parâmetros', 'Só trabalha com números'], 0, 'Por isso é fácil de testar.']],
    r: ['Estruturado, OO e funcional são estilos complementares.', 'Encapsulamento, herança, polimorfismo, abstração.', 'Sênior = boas decisões + trade-offs + ensinar.']
  });
  A('f64', {
    p: ['Em algarismos romanos, por que 4 é IV e não IIII?', ['Erro histórico', 'Regra de subtração: I antes de V tira 1', 'É abreviação'], 1, 'Os casos de subtração (IV, IX, XL, XC, CD, CM) são o truque do problema.'],
    i: 'Com uma tabela de valores do maior para o menor (incluindo os casos especiais), basta subtrair o maior possível repetidamente.',
    an: 'É dar troco com o menor número de cédulas: use a maior possível enquanto couber, depois passe para a próxima.',
    ex: ['Convertendo 1994', [
      ['Tabela', '1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I'],
      ['Pegue os maiores possíveis', '1994 − 1000 (M) = 994 − 900 (CM) = 94 − 90 (XC) = 4 − 4 (IV) = 0'],
      ['Junte os símbolos', 'M + CM + XC + IV = MCMXCIV']
    ]],
    er: ['const t = [[1000,"M"],[500,"D"],[100,"C"],[50,"L"],[10,"X"],[5,"V"],[1,"I"]];', 'const t = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];', 'Sem os seis casos de subtração na tabela, 4 viraria IIII e 9 viraria VIIII.'],
    c: [['Antes de digitar um problema difícil, o melhor é…', ['Começar a digitar e ver no que dá', 'Descrever o algoritmo e fazer um teste de mesa com um exemplo'], 1, 'As ferramentas manuais da Fase 1 continuam valendo no chefão.']],
    r: ['Tabela do maior para o menor, com os casos especiais.', 'Enquanto n >= valor: acrescente o símbolo e subtraia.', 'Planeje com um exemplo antes de digitar.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
