/* Aulas completas (método de 7 passos) — Trilha básica, missões f1 a f32.
   p: pergunta-desafio [q, opções, certa, explicação] · i: ideia em 1 frase · an: analogia
   ex: exemplo resolvido [título, [[subobjetivo, conteúdo], ...]] · er: erro comum [errado, certo, porquê]
   c: checagem [[q, opções, certa, explicação], ...] · r: resumo em 3 linhas */
(function (G) {
  const AU = G.TRILHA.AULAS = G.TRILHA.AULAS || {};
  const A = (id, o) => { AU[id] = o; };

  A('f1', {
    p: ['Um robô recebe a ordem "faça um café". O que provavelmente acontece?', ['Ele faz o café perfeito', 'Ele trava ou faz errado, porque faltam os passos', 'Ele pergunta o sabor', 'Ele pesquisa na internet'], 1, 'Máquinas não completam o que ficou subentendido. Elas precisam de cada passo.'],
    i: 'Programar é escrever passos tão claros e completos que uma máquina consegue seguir sem adivinhar nada.',
    an: 'É como ditar uma receita por telefone para alguém que nunca entrou numa cozinha: se você pular "ligue o fogo", a água nunca ferve.',
    ex: ['O algoritmo do café', [
      ['Defina o objetivo', 'Ter uma xícara de café pronta.'],
      ['Liste os passos em ordem', '1. Encher a chaleira · 2. Ligar o fogo · 3. Esperar ferver · 4. Colocar pó no filtro · 5. Despejar a água · 6. Servir'],
      ['Confira se termina', 'Depois do passo 6 o algoritmo acaba: ele é **finito**.']
    ]],
    er: ['1. Fazer café\n2. Servir', '1. Encher a chaleira\n2. Ligar o fogo\n3. Esperar ferver\n4. Passar o café no filtro\n5. Servir', 'O primeiro "algoritmo" esconde todo o trabalho dentro de "fazer café". Bons algoritmos quebram o problema em passos pequenos que não deixam dúvida.'],
    c: [['O que torna uma lista de passos um algoritmo?', ['Ser escrita em inglês', 'Ter passos ordenados que levam a um resultado e terminam', 'Ter mais de 10 passos', 'Usar o computador'], 1, 'Ordem, clareza e fim: essas são as marcas de um algoritmo.']],
    r: ['Algoritmo = passos ordenados e finitos que resolvem um problema.', 'Programa = algoritmo escrito numa linguagem que o computador executa.', 'A habilidade principal é quebrar problemas em passos pequenos.']
  });
  A('f2', {
    p: ['Antes de digitar código, programadores experientes costumam…', ['Digitar direto e ir corrigindo', 'Planejar no papel: passos, desenho ou pseudocódigo', 'Copiar da internet', 'Esperar a inspiração'], 1, 'Planejar antes economiza muito tempo de correção depois.'],
    i: 'Ferramentas manuais (descrição narrativa, fluxograma, pseudocódigo e teste de mesa) servem para pensar o programa antes de escrevê-lo.',
    an: 'É a planta da casa: ninguém começa a levantar paredes sem desenhar antes onde fica cada cômodo.',
    ex: ['O mesmo problema nas três ferramentas', [
      ['Descrição narrativa', 'Leia a nota. Se for 7 ou mais, diga "Aprovado"; senão, diga "Reprovado".'],
      ['Fluxograma', 'Oval "Início" → paralelogramo "Ler nota" → losango "nota >= 7?" → dois caminhos (Sim/Não) → oval "Fim".'],
      ['Pseudocódigo (Portugol)', '~~~\nleia(nota)\nse nota >= 7 entao\n   escreval("Aprovado")\nsenao\n   escreval("Reprovado")\nfimse\n~~~']
    ]],
    er: ['// fluxograma com retângulo para a pergunta\n[ nota >= 7 ? ]', '// pergunta (decisão) vai no losango\n< nota >= 7 ? >', 'Cada forma do fluxograma tem um significado. Decisões (perguntas de sim ou não) sempre vão no losango, com duas saídas.'],
    c: [['Qual forma do fluxograma representa ler ou escrever dados?', ['Oval', 'Losango', 'Paralelogramo', 'Retângulo'], 2, 'Entrada e saída de dados = paralelogramo.']],
    r: ['Narrativa: português comum. Fluxograma: desenho. Pseudocódigo: português estruturado.', 'Losango = decisão; paralelogramo = entrada/saída; oval = início/fim.', 'Teste de mesa = simular o programa no papel, anotando as variáveis.']
  });
  A('f3', {
    p: ['Num fluxograma, o que acontece ao chegar num losango?', ['O programa termina', 'Escolhe-se um caminho conforme a resposta (sim ou não)', 'Lê-se um dado', 'Repete-se tudo'], 1, 'O losango é uma pergunta com duas saídas.'],
    i: 'Ler um fluxograma é seguir as setas de cima para baixo e, em cada losango, escolher o caminho da resposta verdadeira.',
    an: 'É como uma placa de estrada com bifurcação: "Recife à esquerda, Natal à direita". Você segue só um dos lados.',
    ex: ['Seguindo o fluxograma com nota = 8', [
      ['Comece pelo Início', 'Entre pela oval de cima.'],
      ['Execute a entrada', '"Ler nota": a nota vale 8.'],
      ['Responda o losango', '8 >= 7? **Sim**. Siga a seta do Sim.'],
      ['Siga até o Fim', 'Escreve "Aprovado" e termina. O caminho do Não nem é visitado.']
    ]],
    er: ['nota = 7  →  7 > 7?  Não  →  "Reprovado"', 'nota = 7  →  7 >= 7?  Sim  →  "Aprovado"', 'Leia o operador com atenção: ">" é "maior que"; ">=" é "maior OU igual". Um sinal muda o caminho inteiro.'],
    c: [['No mesmo fluxograma, com nota = 6,9, o que aparece?', ['Aprovado', 'Reprovado'], 1, '6,9 não é maior nem igual a 7.']],
    r: ['Siga as setas de cima para baixo.', 'Em cada losango, só um caminho é seguido.', 'Atenção aos operadores: > e >= são diferentes.']
  });
  A('f4', {
    p: ['Em que ordem ficam as partes de um programa em Portugol?', ['inicio, var, algoritmo', 'algoritmo, var, inicio, fimalgoritmo', 'var, fimalgoritmo, inicio', 'Qualquer ordem'], 1, 'O esqueleto é sempre o mesmo, e a ordem importa.'],
    i: 'Todo programa em Portugol tem o mesmo esqueleto: nome, área de variáveis, área de comandos e o fim.',
    an: 'É como uma redação: título, lista de materiais (var), desenvolvimento (entre inicio e fimalgoritmo) e o ponto final.',
    ex: ['Montando o esqueleto', [
      ['Dê um nome', '~~~\nalgoritmo "ola"\n~~~'],
      ['Reserve a área de variáveis', '~~~\nvar\n~~~\n(pode ficar vazia por enquanto)'],
      ['Escreva os comandos entre inicio e fimalgoritmo', '~~~\ninicio\n   escreval("Olá!")\nfimalgoritmo\n~~~']
    ]],
    er: ['algoritmo "ola"\ninicio\n   escreval("Olá!")\nvar\nfimalgoritmo', 'algoritmo "ola"\nvar\ninicio\n   escreval("Olá!")\nfimalgoritmo', 'A seção var vem antes do inicio: o computador precisa conhecer as variáveis antes de começar a executar.'],
    c: [['Onde ficam os comandos que o computador executa?', ['Antes do var', 'Entre inicio e fimalgoritmo', 'Depois do fimalgoritmo', 'Dentro do nome'], 1, 'Tudo o que executa mora entre inicio e fimalgoritmo.']],
    r: ['Esqueleto: algoritmo → var → inicio → comandos → fimalgoritmo.', 'Textos ficam entre aspas e dentro de parênteses.', 'Linhas com // são comentários: o computador ignora.']
  });
  A('f5', {
    p: ['Qual linha mostra a palavra Oi na tela?', ['escreval(Oi)', 'escreval("Oi")', 'mostrar "Oi"', 'print Oi'], 1, 'Texto precisa de aspas; o comando é escreval com parênteses.'],
    i: 'O comando escreval mostra na tela o texto que está entre aspas e pula para a linha seguinte.',
    an: 'escreval é como o alto-falante do programa: tudo o que você coloca entre aspas, ele anuncia exatamente igual.',
    ex: ['Mostrar "Bom dia!"', [
      ['Escreva o esqueleto', '~~~\nalgoritmo "saudacao"\nvar\ninicio\n\nfimalgoritmo\n~~~'],
      ['Coloque o comando entre inicio e fimalgoritmo', '~~~\n   escreval("Bom dia!")\n~~~'],
      ['Confira os símbolos', 'Abre parêntese, abre aspas, texto, fecha aspas, fecha parêntese.']
    ]],
    er: ['escreval("Olá, mundo!)', 'escreval("Olá, mundo!")', 'Toda aspa aberta precisa ser fechada. O erro "Texto sem aspas de fechamento" aponta exatamente isso.'],
    c: [['O que aparece na tela com escreval("2 + 2")?', ['4', '2 + 2', 'Erro', 'Nada'], 1, 'Entre aspas é texto: aparece exatamente como foi escrito, sem fazer a conta.']],
    r: ['escreval("texto") mostra o texto e pula linha.', 'Texto sempre entre aspas; comando sempre com parênteses.', 'Use os botões de símbolo acima do teclado para digitar mais rápido.']
  });
  A('f6', {
    p: ['Com escreval("A") e depois escreval("B"), o que aparece?', ['AB na mesma linha', 'A numa linha e B na de baixo', 'Só B', 'BA'], 1, 'Cada escreval termina pulando linha, e os comandos rodam em ordem.'],
    i: 'O computador executa os comandos um por um, de cima para baixo; cada escreval gera uma linha.',
    an: 'É como uma fila de banco: o primeiro da fila é atendido primeiro, sem furar a ordem.',
    ex: ['Juntando texto e número', [
      ['Uma linha por comando', '~~~\nescreval("Linha 1")\nescreval("Linha 2")\n~~~'],
      ['Misture texto e número com vírgulas', '~~~\nescreval("Tenho ", 3, " gatos")\n~~~\nMostra: Tenho 3 gatos'],
      ['Cuide dos espaços', 'Os espaços ficam dentro das aspas: "Tenho " e " gatos".']
    ]],
    er: ['escreval("Pronto:" 3 "passos")', 'escreval("Pronto: ", 3, " passos")', 'Para juntar partes no mesmo escreval, separe cada uma com vírgula.'],
    c: [['Como mostrar "Escreva" e "sem pular" na MESMA linha?', ['Dois escreval', 'escreva("Escreva ") e depois escreval("sem pular")', 'Usar ponto e vírgula', 'Não é possível'], 1, 'escreva (sem L) não pula linha.']],
    r: ['Estrutura sequencial: os comandos rodam de cima para baixo.', 'escreval pula linha; escreva continua na mesma.', 'Vírgulas juntam textos e números no mesmo comando.']
  });
  A('f7', {
    p: ['Para guardar o preço R$ 4,50 num programa, qual tipo combina?', ['inteiro', 'real', 'caractere', 'logico'], 1, 'Tem casas decimais, então é real.'],
    i: 'Variável é um espaço com nome na memória, e o tipo diz que tipo de valor cabe nele.',
    an: 'Pense em potes etiquetados na cozinha: o pote "açúcar" guarda açúcar. A etiqueta é o nome; o formato do pote é o tipo.',
    ex: ['Declarando as variáveis de um cadastro', [
      ['Liste o que precisa guardar', 'Nome, idade, altura e se é estudante.'],
      ['Escolha o tipo de cada um', 'nome → caractere · idade → inteiro · altura → real · estudante → logico'],
      ['Escreva na seção var', '~~~\nvar\n   nome: caractere\n   idade: inteiro\n   altura: real\n   estudante: logico\n~~~']
    ]],
    er: ['var\n   altura: inteiro\ninicio\n   altura <- 1.75', 'var\n   altura: real\ninicio\n   altura <- 1.75', 'inteiro não guarda casas decimais. Número com ponto (1.75) precisa de real.'],
    c: [['Qual declaração está escrita do jeito certo?', ['inteiro: idade', 'idade: inteiro', 'idade = inteiro', 'idade inteiro'], 1, 'O formato é nome: tipo.']],
    r: ['Variável = espaço com nome para guardar um valor.', 'Tipos: inteiro, real, caractere (texto) e logico (VERDADEIRO/FALSO).', 'Declare na seção var, no formato nome: tipo. Decimais usam ponto.']
  });
  A('f8', {
    p: ['Depois de x <- 5 e x <- 8, quanto vale x?', ['5', '8', '13', '5 e 8'], 1, 'A variável guarda um valor por vez: o novo substitui o antigo.'],
    i: 'A seta <- coloca o valor da direita dentro da variável da esquerda, apagando o que havia antes.',
    an: 'É como uma lousa: para escrever um número novo, você apaga o antigo.',
    ex: ['Acompanhando x e y linha a linha', [
      ['x <- 5', 'x = 5'],
      ['y <- x * 2', 'Pega o valor atual de x (5) e calcula: y = 10'],
      ['x <- y + 1', 'Agora x = 11 (o 5 foi apagado)'],
      ['Leia o resultado', 'escreval(x, " ", y) mostra: 11 10']
    ]],
    er: ['5 <- x', 'x <- 5', 'A variável fica sempre à esquerda da seta; o valor, à direita. Leia como "x recebe 5".'],
    c: [['x <- 3, depois x <- x + 1. Quanto vale x?', ['3', '4', '1', 'Erro'], 1, 'O lado direito usa o valor atual (3) e soma 1.']],
    r: ['<- significa "recebe".', 'A variável guarda um valor por vez.', 'Para prever, anote o valor de cada variável a cada linha.']
  });
  A('f9', {
    p: ['Quanto sobra quando você divide 10 balas entre 3 crianças igualmente?', ['0', '1', '3', '3,33'], 1, 'Cada uma recebe 3 e sobra 1. Esse "sobra" é o mod.'],
    i: 'Além de + - * /, o Portugol tem div (parte inteira da divisão) e mod (o resto), e respeita a precedência das operações.',
    an: 'div e mod são a divisão da escola primária: "10 dividido por 3 dá 3 e sobra 1".',
    ex: ['Calculando 2 + 17 mod 5 * 2', [
      ['Faça mod, * e / primeiro (da esquerda para a direita)', '17 mod 5 = 2 → 2 * 2 = 4'],
      ['Depois + e -', '2 + 4 = 6'],
      ['Use parênteses para mudar a ordem', '(2 + 17) mod 5 = 19 mod 5 = 4']
    ]],
    er: ['media <- n1 + n2 / 2', 'media <- (n1 + n2) / 2', 'Sem parênteses, só n2 é dividido. Parênteses obrigam a soma a acontecer antes.'],
    c: [['Como saber se um número n é par?', ['n div 2 = 0', 'n mod 2 = 0', 'n / 2 = 0', 'n = par'], 1, 'Se o resto da divisão por 2 é zero, é par.']],
    r: ['/ dá resultado real; div dá a parte inteira; mod dá o resto.', 'Ordem: ^, depois * / div mod, depois + -.', 'n mod 2 = 0 → n é par.']
  });
  A('f10', {
    p: ['Para o usuário digitar a idade, que comando usamos?', ['escreval(idade)', 'leia(idade)', 'idade <- leia', 'digite idade'], 1, 'leia recebe o valor digitado e guarda na variável.'],
    i: 'O padrão de quase todo programa é entrada → processamento → saída: leia, calcule e mostre.',
    an: 'É uma máquina de suco: entra a fruta (leia), a máquina processa (conta) e sai o suco (escreval).',
    ex: ['Programa que dobra um número', [
      ['Declare as variáveis', '~~~\nvar\n   n: inteiro\n~~~'],
      ['Entrada', '~~~\nleia(n)\n~~~'],
      ['Processamento e saída', '~~~\nescreval(n * 2)\n~~~\nCom 7 digitado, mostra 14.']
    ]],
    er: ['leia(a, b)\nescreval("a + b")', 'leia(a, b)\nescreval(a + b)', 'Com aspas, "a + b" é só texto. Sem aspas, é uma conta com os valores das variáveis.'],
    c: [['Nos desafios, os valores do leia vêm de onde?', ['Do teclado na hora', 'Dos testes automáticos (ou do campo Entradas, no Laboratório)', 'Do nada', 'De um arquivo'], 1, 'O jogo roda seu programa várias vezes com entradas diferentes.']],
    r: ['leia(variavel) guarda o valor digitado.', 'Entrada → processamento → saída.', 'Nos desafios, mostre só o resultado pedido.']
  });
  A('f11', {
    p: ['Qual é a média de 5, 6 e 10 calculada por 5 + 6 + 10 / 3?', ['7', '14,33', '21', '3'], 1, 'Sem parênteses, só o 10 é dividido: 5 + 6 + 3,33 = 14,33. Errado!'],
    i: 'Média é a soma dividida pela quantidade, e a soma precisa estar entre parênteses; o resultado da divisão é real.',
    an: 'Dividir a conta do restaurante: primeiro soma tudo, depois divide pelo número de pessoas.',
    ex: ['Média de duas notas', [
      ['Declare como real', '~~~\nvar\n   n1, n2, media: real\n~~~'],
      ['Leia as notas', '~~~\nleia(n1, n2)\n~~~'],
      ['Some entre parênteses e divida', '~~~\nmedia <- (n1 + n2) / 2\nescreval(media)\n~~~']
    ]],
    er: ['var\n   media: inteiro\n...\nmedia <- (n1 + n2) / 2', 'var\n   media: real\n...\nmedia <- (n1 + n2) / 2', 'A divisão / sempre gera real (6.5). Uma variável inteira não aceita guardá-lo.'],
    c: [['Qual expressão calcula a média de a, b e c?', ['a + b + c / 3', '(a + b + c) / 3', 'a + b + (c / 3)', '(a + b) + c / 3'], 1, 'A soma toda entre parênteses, depois a divisão.']],
    r: ['Média = (soma) / quantidade.', 'Os parênteses garantem que a soma venha antes.', 'Resultado de / é real: declare a variável como real.']
  });
  A('f12', {
    p: ['Para trocar o conteúdo de dois copos (suco e leite), você precisa de…', ['Nada, é só despejar', 'Um terceiro copo vazio', 'Dois copos novos', 'Misturar tudo'], 1, 'Sem um copo auxiliar, um dos líquidos se perde.'],
    i: 'Para trocar os valores de duas variáveis, guarde um deles numa variável auxiliar antes de sobrescrever.',
    an: 'Exatamente o problema dos copos: o copo vazio é a variável aux.',
    ex: ['Teste de mesa da troca (a = 1, b = 2)', [
      ['aux <- a', 'a = 1, b = 2, aux = 1'],
      ['a <- b', 'a = 2, b = 2, aux = 1'],
      ['b <- aux', 'a = 2, b = 1, aux = 1 → trocados!']
    ]],
    er: ['a <- b\nb <- a', 'aux <- a\na <- b\nb <- aux', 'No jeito errado, depois de a <- b os dois valem 2: o valor original de a se perdeu.'],
    c: [['Num teste de mesa, o que você anota?', ['Só a saída final', 'O valor de cada variável depois de cada linha', 'Quantas linhas tem o código', 'O nome do programa'], 1, 'É essa tabela que revela os erros de lógica.']],
    r: ['Troca: aux <- a; a <- b; b <- aux.', 'Teste de mesa: uma coluna por variável, uma linha por comando.', 'É a melhor ferramenta para achar erros de lógica.']
  });
  A('f13', {
    p: ['O que vem primeiro em 9 / 5 + 32?', ['A soma', 'A divisão', 'Tanto faz', 'Dá erro'], 1, 'Divisão tem prioridade sobre soma.'],
    i: 'Para transformar uma fórmula em código, troque cada símbolo matemático pelo operador e escreva da esquerda para a direita.',
    an: 'É traduzir uma frase: F = C × 9 ÷ 5 + 32 vira f <- c * 9 / 5 + 32.',
    ex: ['Converter metros em centímetros', [
      ['Identifique entrada e saída', 'Entrada: metros (real). Saída: centímetros.'],
      ['Traduza a fórmula', 'cm = m × 100 → cm <- m * 100'],
      ['Monte o programa', '~~~\nleia(m)\ncm <- m * 100\nescreval(cm)\n~~~']
    ]],
    er: ['f <- c x 9 / 5 + 32', 'f <- c * 9 / 5 + 32', 'O "×" da matemática é o * na programação. A letra x seria lida como uma variável.'],
    c: [['Com c = 100, quanto dá c * 9 / 5 + 32?', ['212', '180', '132', '100'], 0, '100 × 9 = 900; ÷ 5 = 180; + 32 = 212.']],
    r: ['× vira *, ÷ vira /.', 'Precedência segue a matemática da escola.', 'Teste a fórmula com um valor conhecido (100 °C = 212 °F).']
  });
  A('f14', {
    p: ['"Vou à praia se fizer sol E for sábado." Hoje faz sol, mas é terça. Você vai?', ['Sim', 'Não'], 1, 'Com "e", as duas condições precisam ser verdadeiras.'],
    i: 'Toda decisão do programa depende de uma expressão que dá VERDADEIRO ou FALSO, combinada com e, ou e nao.',
    an: 'e é um porteiro exigente (precisa de tudo); ou é um porteiro tranquilo (basta uma coisa).',
    ex: ['Avaliando (idade >= 18) e (temCNH = verdadeiro) para idade 20 e sem CNH', [
      ['Calcule cada lado', 'idade >= 18 → VERDADEIRO · temCNH = verdadeiro → FALSO'],
      ['Aplique o e', 'VERDADEIRO e FALSO → FALSO'],
      ['Conclua', 'Não pode dirigir. Com ou daria VERDADEIRO.']
    ]],
    er: ['se x > 1 e < 10 entao', 'se (x > 1) e (x < 10) entao', 'Cada lado do e precisa ser uma comparação completa, com a variável dos dois lados.'],
    c: [['nao (3 > 5) é…', ['VERDADEIRO', 'FALSO'], 0, '3 > 5 é falso; o nao inverte para verdadeiro.']],
    r: ['Relacionais: = <> > < >= <=.', 'e: tudo verdadeiro. ou: basta um. nao: inverte.', 'Use parênteses em cada comparação.']
  });
  A('f15', {
    p: ['Se idade vale 16, quantos dos blocos (o do se e o do senao) são executados?', ['Os dois', 'Só um', 'Nenhum', 'Depende do computador'], 1, 'Se/senao escolhe exatamente um caminho.'],
    i: 'O se executa um bloco só quando a condição é verdadeira; o senao é o caminho alternativo, e o código depois do fimse roda sempre.',
    an: 'É a bifurcação do fluxograma escrita em texto: o losango vira se, e as duas setas viram os dois blocos.',
    ex: ['Seguindo o programa com idade = 16', [
      ['Avalie a condição', 'idade >= 18 → 16 >= 18 → FALSO'],
      ['Pule para o senao', 'Mostra "Menor de idade"'],
      ['Continue depois do fimse', 'Mostra "Fim" (fica fora do se, roda sempre)']
    ]],
    er: ['se idade >= 18\n   escreval("Maior")\nfimse', 'se idade >= 18 entao\n   escreval("Maior")\nfimse', 'Depois da condição vem sempre a palavra entao. Sem ela o Portugol não sabe onde a condição termina.'],
    c: [['O que a indentação (espaços no começo da linha) muda no Portugol?', ['O resultado', 'Nada para o computador, mas deixa legível para humanos', 'A velocidade', 'Gera erro se faltar'], 1, 'É uma regra de boa escrita que todo profissional segue.']],
    r: ['se condição entao … senao … fimse.', 'Só um dos blocos roda.', 'O que vem depois do fimse roda sempre.']
  });
  A('f16', {
    p: ['Qual destes números é par?', ['7', '15', '0', '21'], 2, 'Zero dividido por 2 dá resto 0: é par.'],
    i: 'Combine leia, mod e se: n mod 2 = 0 decide entre PAR e IMPAR.',
    an: 'É repartir objetos em duplas: se não sobra ninguém sem par, o número é par.',
    ex: ['Positivo ou negativo', [
      ['Leia o número', '~~~\nleia(n)\n~~~'],
      ['Escreva a condição', '~~~\nse n >= 0 entao\n~~~'],
      ['Preencha os dois caminhos', '~~~\n   escreval("POSITIVO")\nsenao\n   escreval("NEGATIVO")\nfimse\n~~~']
    ]],
    er: ['se n mod 2 entao', 'se n mod 2 = 0 entao', 'n mod 2 é um número (0 ou 1), não um VERDADEIRO/FALSO. É preciso comparar: = 0.'],
    c: [['-3 mod 2 dá -1 aqui. Mesmo assim, o teste n mod 2 = 0 classifica -3 como…', ['PAR', 'IMPAR'], 1, '-1 é diferente de 0, então cai no senao.']],
    r: ['A condição precisa resultar em VERDADEIRO ou FALSO.', 'n mod 2 = 0 → par.', 'Teste também 0 e números negativos.']
  });
  A('f17', {
    p: ['Para mostrar o maior entre a e b, quantas comparações são necessárias?', ['Nenhuma', 'Uma', 'Duas', 'Três'], 1, 'Um único se a > b decide tudo.'],
    i: 'Montar código em ordem treina o raciocínio: estrutura primeiro (algoritmo, var, inicio), depois a lógica dentro.',
    an: 'É como montar um quebra-cabeça: comece pelas bordas (o esqueleto) e depois preencha o meio.',
    ex: ['Ordem de montagem', [
      ['Borda de cima', 'algoritmo → var → declarações → inicio'],
      ['Entrada', 'leia vem antes de qualquer comparação'],
      ['Decisão completa', 'se … entao → bloco → senao → bloco → fimse'],
      ['Borda de baixo', 'fimalgoritmo fecha tudo']
    ]],
    er: ['se a > b entao\n   escreval(a)\nleia(a, b)', 'leia(a, b)\nse a > b entao\n   escreval(a)', 'Não dá para comparar antes de ler: as variáveis ainda estariam vazias (valendo 0).'],
    c: [['O senao fica em qual posição?', ['Antes do se', 'Entre o bloco do se e o fimse', 'Depois do fimse', 'Antes do leia'], 1, 'Ele separa o caminho do SIM do caminho do NÃO.']],
    r: ['Monte o esqueleto primeiro.', 'Leia antes de usar.', 'se → bloco → senao → bloco → fimse.']
  });
  A('f18', {
    p: ['Média 6. Com as regras "≥ 7 aprovado, ≥ 5 recuperação", qual a situação?', ['Aprovado', 'Recuperação', 'Reprovado'], 1, '6 não chega a 7, mas é pelo menos 5.'],
    i: 'Com mais de dois caminhos, coloque um se dentro do senao e teste do maior limite para o menor.',
    an: 'É uma peneira com furos de tamanhos diferentes: quem não passa na primeira, tenta a próxima.',
    ex: ['Faixa etária: criança (< 12), adolescente (< 18), adulto', [
      ['Primeiro teste', '~~~\nse idade < 12 entao\n   escreval("Criança")\n~~~'],
      ['Senão, outro se', '~~~\nsenao\n   se idade < 18 entao\n      escreval("Adolescente")\n   senao\n      escreval("Adulto")\n   fimse\nfimse\n~~~'],
      ['Conte os fimse', 'Dois se, dois fimse.']
    ]],
    er: ['se media >= 5 entao\n   escreval("Recuperacao")\nsenao\n   se media >= 7 entao ...', 'se media >= 7 entao\n   escreval("Aprovado")\nsenao\n   se media >= 5 entao ...', 'Na ordem errada, uma média 9 também é ">= 5" e cai em Recuperação. Teste do limite mais alto para o mais baixo.'],
    c: [['Quantos fimse precisa um código com 3 se aninhados?', ['1', '2', '3', 'Nenhum'], 2, 'Cada se tem o seu fimse.']],
    r: ['Vários caminhos = se dentro do senao.', 'Teste do limite mais alto ao mais baixo.', 'Cada se tem o seu fimse.']
  });
  A('f19', {
    p: ['Para responder o nome do mês a partir de um número de 1 a 12, o mais limpo é…', ['12 se separados', 'Um escolha com 12 casos', 'Um laço', 'Uma conta'], 1, 'Comparar uma variável com valores fixos é o trabalho do escolha.'],
    i: 'O escolha compara uma variável com vários valores fixos e executa só o caso que combina; o outrocaso pega o resto.',
    an: 'É um elevador: você aperta o número do andar e ele para exatamente naquele.',
    ex: ['Menu de lanchonete', [
      ['Escolha pela variável', '~~~\nescolha opcao\n~~~'],
      ['Um caso por valor', '~~~\ncaso 1\n   escreval("Pastel")\ncaso 2\n   escreval("Suco")\n~~~'],
      ['O resto e o fim', '~~~\noutrocaso\n   escreval("Opção inválida")\nfimescolha\n~~~']
    ]],
    er: ['escolha d\ncaso d = 1\n   escreval("Domingo")', 'escolha d\ncaso 1\n   escreval("Domingo")', 'No caso vai só o valor. A comparação com d o escolha faz sozinho.'],
    c: [['Quando o outrocaso é executado?', ['Sempre', 'Quando nenhum caso combinou', 'Depois de cada caso', 'Nunca'], 1, 'É a rede de segurança para valores inesperados.']],
    r: ['escolha variavel … caso valor … outrocaso … fimescolha.', 'Vários valores no mesmo caso: caso 2, 3. Faixa: caso 4..9.', 'outrocaso trata o que não foi previsto.']
  });
  A('f20', {
    p: ['2100 será um ano bissexto?', ['Sim, é divisível por 4', 'Não, é divisível por 100 e não por 400', 'Sim, todo ano par é'], 1, 'A regra tem exceções, e o programa precisa de todas elas.'],
    i: 'Regras com exceções viram expressões lógicas com e, ou e parênteses bem colocados.',
    an: 'É ler o regulamento de um concurso: "pode participar quem tiver 18 anos E morar no estado, OU for convidado".',
    ex: ['Traduzindo a regra', [
      ['Parte 1: divisível por 4 e não por 100', '(ano mod 4 = 0) e (ano mod 100 <> 0)'],
      ['Parte 2: divisível por 400', '(ano mod 400 = 0)'],
      ['Junte com ou', '((ano mod 4 = 0) e (ano mod 100 <> 0)) ou (ano mod 400 = 0)'],
      ['Teste com casos-chave', '2024 sim · 1900 não · 2000 sim · 2023 não']
    ]],
    er: ['se ano mod 4 = 0 entao   // e o 1900?', 'se ((ano mod 4 = 0) e (ano mod 100 <> 0)) ou (ano mod 400 = 0) entao', 'A regra simples acerta quase sempre, mas erra nos anos de século. Casos-limite são onde mora o bug.'],
    c: [['<> significa…', ['Igual', 'Diferente', 'Maior', 'Menor'], 1, 'É o "≠" da matemática.']],
    r: ['Divida a regra em partes e traduza cada uma.', 'Junte com e/ou e muitos parênteses.', 'Teste os casos-limite (1900, 2000).']
  });
  A('f21', {
    p: ['Para mostrar os números de 1 a 1000, você escreveria 1000 escreval?', ['Sim', 'Não: usaria um laço'], 1, 'Laços repetem um bloco quantas vezes for preciso.'],
    i: 'Laços repetem comandos: para quando se sabe quantas vezes, enquanto quando depende de uma condição, repita quando deve rodar pelo menos uma vez.',
    an: 'para = "dê 10 voltas na quadra"; enquanto = "corra enquanto não cansar"; repita = "prove a comida e repita até acertar o sal".',
    ex: ['Escolhendo o laço certo', [
      ['Quantidade conhecida', 'Mostrar a tabuada de 1 a 10 → para'],
      ['Depende de algo que muda', 'Somar até o usuário digitar 0 → enquanto'],
      ['Precisa rodar ao menos uma vez', 'Pedir a senha até acertar → repita … ate']
    ]],
    er: ['repita\n   leia(senha)\nate senha <> "1234"', 'repita\n   leia(senha)\nate senha = "1234"', 'O ate diz quando PARAR. Repete-se até a senha ser igual, e não até ser diferente.'],
    c: [['O enquanto testa a condição…', ['Antes de cada volta (pode rodar 0 vezes)', 'Só no fim', 'Nunca'], 0, 'Se a condição já começar falsa, o bloco nem roda.']],
    r: ['para: número de voltas conhecido.', 'enquanto: testa antes; repita: testa depois.', 'Cada volta é uma iteração.']
  });
  A('f22', {
    p: ['Em para i de 1 ate 3, quais valores i assume?', ['0, 1, 2', '1, 2, 3', '1 e 3', '3, 2, 1'], 1, 'Começa no valor inicial e sobe de 1 em 1 até o final, inclusive.'],
    i: 'No para, a variável de controle começa no valor inicial e muda pelo passo (1, se não for dito) até passar do valor final.',
    an: 'É um contador de voltas na pista: ele marca 1, 2, 3… e para quando completa as voltas combinadas.',
    ex: ['Contagem regressiva de 10 a 0, de 5 em 5', [
      ['Defina início, fim e passo', 'de 10 ate 0 passo -5'],
      ['Escreva o laço', '~~~\npara i de 10 ate 0 passo -5 faca\n   escreva(i, " ")\nfimpara\n~~~'],
      ['Liste as voltas', 'i = 10, 5, 0 → mostra: 10 5 0']
    ]],
    er: ['para i de 10 ate 1 faca', 'para i de 10 ate 1 passo -1 faca', 'Para contar para trás, o passo precisa ser negativo; sem ele o laço nem começa.'],
    c: [['para i de 2 ate 10 passo 4: quais valores?', ['2, 6, 10', '2, 4, 6, 8, 10', '4, 8', '2, 6'], 0, '2, depois 6, depois 10.']],
    r: ['para i de início ate fim passo p faca … fimpara.', 'passo negativo conta para trás.', 'escreva sem L mantém tudo na mesma linha.']
  });
  A('f23', {
    p: ['Na tabuada do 7, o que muda de uma linha para a outra?', ['O 7', 'O multiplicador (1, 2, 3…)', 'Nada', 'O sinal de ='], 1, 'A parte que muda vira a variável do laço.'],
    i: 'Dentro do laço, use a variável de controle nas contas: ela muda sozinha a cada volta.',
    an: 'É um carimbo com uma parte ajustável: o formato é sempre "7 x _ = _", só o número do meio gira.',
    ex: ['Quadrados de 1 a 5', [
      ['Ache o que se repete', 'Cada linha: número ao quadrado.'],
      ['Ache o que muda', 'O número: vira i, de 1 a 5.'],
      ['Escreva', '~~~\npara i de 1 ate 5 faca\n   escreval(i, " ao quadrado = ", i * i)\nfimpara\n~~~']
    ]],
    er: ['para i de 1 ate 10 faca\nfimpara\nescreval(n, " x ", i, " = ", n * i)', 'para i de 1 ate 10 faca\n   escreval(n, " x ", i, " = ", n * i)\nfimpara', 'Só repete o que está entre faca e fimpara. Fora do laço, o comando roda uma vez.'],
    c: [['Quantas linhas mostra a tabuada de 1 a 10?', ['1', '9', '10', '11'], 2, 'Uma por volta: 10 voltas.']],
    r: ['Descubra o que se repete e o que muda.', 'O que muda vira a variável do laço.', 'O comando a repetir fica dentro do bloco.']
  });
  A('f24', {
    p: ['Para somar 1 + 2 + 3 + … + 100 com um laço, a variável soma deve começar em…', ['1', '0', '100', 'Tanto faz'], 1, 'Começar em 0 não altera a soma.'],
    i: 'Um acumulador começa com um valor neutro e, a cada volta, recebe ele mesmo mais o novo valor.',
    an: 'É um cofrinho: começa vazio e a cada dia você coloca mais uma moeda.',
    ex: ['Contar quantos pares existem de 1 a 10', [
      ['Inicialize o contador', '~~~\ncont <- 0\n~~~'],
      ['Percorra e teste', '~~~\npara i de 1 ate 10 faca\n   se i mod 2 = 0 entao\n      cont <- cont + 1\n   fimse\nfimpara\n~~~'],
      ['Mostre depois do laço', '~~~\nescreval(cont)   // 5\n~~~']
    ]],
    er: ['para i de 1 ate n faca\n   soma <- 0\n   soma <- soma + i\nfimpara', 'soma <- 0\npara i de 1 ate n faca\n   soma <- soma + i\nfimpara', 'Zerar dentro do laço apaga o acumulado a cada volta. Inicialize uma única vez, antes do laço.'],
    c: [['Qual é a diferença entre contador e acumulador?', ['Nenhuma', 'Contador soma 1; acumulador soma valores', 'Contador só funciona no para', 'Acumulador começa em 1'], 1, 'cont <- cont + 1 vs soma <- soma + valor.']],
    r: ['Contador: cont <- cont + 1.', 'Acumulador: soma <- soma + valor.', 'Inicialize antes do laço; mostre depois dele.']
  });
  A('f25', {
    p: ['Num enquanto x > 0 em que x diminui de 3 em 3 começando em 10, o laço termina?', ['Não, é infinito', 'Sim, quando x fica menor ou igual a 0'], 1, 'Como x muda a cada volta, a condição acaba falsa.'],
    i: 'No enquanto, é você quem muda a variável da condição; o laço para quando a condição fica falsa.',
    an: 'É encher um balde com uma caneca: enquanto não estiver cheio, despeje mais uma caneca.',
    ex: ['Teste de mesa de x <- 10; enquanto x > 0: x <- x - 4', [
      ['Volta 1', 'x = 10 > 0 → x vira 6'],
      ['Volta 2', '6 > 0 → x vira 2'],
      ['Volta 3', '2 > 0 → x vira -2'],
      ['Teste final', '-2 > 0 é falso → sai do laço, x termina valendo -2']
    ]],
    er: ['x <- 10\nenquanto x > 0 faca\n   escreval(x)\nfimenquanto', 'x <- 10\nenquanto x > 0 faca\n   escreval(x)\n   x <- x - 1\nfimenquanto', 'Sem mudar x, a condição é sempre verdadeira: laço infinito.'],
    c: [['Depois que um enquanto termina, a condição dele está…', ['Verdadeira', 'Falsa'], 1, 'É justamente por estar falsa que o laço parou.']],
    r: ['enquanto condição faca … fimenquanto.', 'Mude a variável da condição dentro do laço.', 'Ao sair, a condição é falsa.']
  });
  A('f26', {
    p: ['Para calcular 1 × 2 × 3 × 4, o acumulador deve começar em…', ['0', '1', '4', '10'], 1, 'Qualquer coisa vezes 0 dá 0. O neutro da multiplicação é 1.'],
    i: 'Fatorial é um acumulador de multiplicação: começa em 1 e multiplica por cada número de 1 até n.',
    an: 'O 0 é o elemento neutro da soma; o 1 é o neutro da multiplicação, porque multiplicar por 1 não muda nada.',
    ex: ['Potência 2 elevado a n, sem usar ^', [
      ['Comece no neutro', '~~~\np <- 1\n~~~'],
      ['Multiplique n vezes', '~~~\npara i de 1 ate n faca\n   p <- p * 2\nfimpara\n~~~'],
      ['Teste', 'n = 3 → 1·2·2·2 = 8; n = 0 → 1 (correto: 2⁰ = 1)']
    ]],
    er: ['f <- 0\npara i de 1 ate n faca\n   f <- f * i\nfimpara', 'f <- 1\npara i de 1 ate n faca\n   f <- f * i\nfimpara', 'Começando em 0, tudo vira 0.'],
    c: [['Quanto é 0! (fatorial de zero)?', ['0', '1', 'Não existe'], 1, 'Por definição, 0! = 1. Com f <- 1 e o laço não rodando, o código já acerta.']],
    r: ['Acumulador de produto começa em 1.', 'f <- f * i para i de 1 a n.', 'Confira o caso n = 0.']
  });
  A('f27', {
    p: ['Um caixa de supermercado passa produtos até o cliente dizer "acabou". Ele sabe antes quantos são?', ['Sim', 'Não, e por isso usa um sinal de fim'], 1, 'Esse sinal de fim é a sentinela.'],
    i: 'Quando não se sabe quantos valores virão, use um valor sentinela que marca o fim: leia antes do laço e de novo no fim de cada volta.',
    an: 'É o "câmbio, desligo" do rádio: um código combinado que avisa que a conversa acabou.',
    ex: ['Contar quantos números foram digitados até o -1', [
      ['Prepare', '~~~\ncont <- 0\nleia(x)\n~~~'],
      ['Processe enquanto não for a sentinela', '~~~\nenquanto x <> -1 faca\n   cont <- cont + 1\n   leia(x)\nfimenquanto\n~~~'],
      ['Mostre', '~~~\nescreval(cont)\n~~~']
    ]],
    er: ['enquanto x <> 0 faca\n   leia(x)\n   soma <- soma + x\nfimenquanto', 'leia(x)\nenquanto x <> 0 faca\n   soma <- soma + x\n   leia(x)\nfimenquanto', 'No jeito errado, o primeiro x é usado antes de ser lido, e a sentinela entra na soma. Leia antes do laço e no fim de cada volta.'],
    c: [['Se a primeira entrada já for a sentinela (0), quantas vezes o corpo do laço roda?', ['0', '1', 'Infinitas'], 0, 'O enquanto testa antes, então nem entra.']],
    r: ['Sentinela = valor que marca o fim.', 'Leia antes do laço e no fim de cada volta.', 'A sentinela não entra no cálculo.']
  });
  A('f28', {
    p: ['Um programa "travou" e o jogo avisa "passos demais". O suspeito número 1 é…', ['Um erro de aspas', 'Um laço infinito', 'Uma variável com nome grande', 'Falta de memória'], 1, 'Laço cuja condição nunca fica falsa.'],
    i: 'Depurar é investigar como um detetive: ler a mensagem de erro, reproduzir o problema, achar a causa e corrigir uma coisa de cada vez.',
    an: 'É o mecânico que escuta o barulho, testa uma peça de cada vez e só troca a que está com defeito.',
    ex: ['Investigando um laço que não para', [
      ['Leia a mensagem', '"Passos demais / laço infinito": olhe os laços.'],
      ['Ache a condição', 'enquanto i <= 5: quem muda o i?'],
      ['Faça o teste de mesa', 'i = 1, 1, 1, 1… nunca muda!'],
      ['Corrija e teste de novo', 'Acrescente i <- i + 1 dentro do laço.']
    ]],
    er: ['i <- 1\nenquanto i <= 5 faca\n   i <- i - 1\nfimenquanto', 'i <- 1\nenquanto i <= 5 faca\n   i <- i + 1\nfimenquanto', 'Mudar a variável na direção errada também gera laço infinito: ela precisa caminhar até tornar a condição falsa.'],
    c: [['Qual tipo de erro é o mais difícil de achar?', ['Sintaxe', 'Execução', 'Lógica (roda, mas o resultado está errado)'], 2, 'O programa não reclama: só você percebe que está errado.']],
    r: ['Erros: sintaxe, execução e lógica.', 'Leia a mensagem e a linha indicada.', 'Teste de mesa revela erros de lógica.']
  });
  A('f29', {
    p: ['Quantos divisores tem o número 7?', ['1', '2', '3', '7'], 1, '1 e 7. Por isso ele é primo.'],
    i: 'Para saber se n é primo, conte quantos números de 1 a n o dividem sem resto: primo tem exatamente 2.',
    an: 'É testar todas as chaves do molho numa fechadura e contar quantas abrem.',
    ex: ['Contar os divisores de 6', [
      ['Teste cada candidato', 'i de 1 até 6: 6 mod i = 0?'],
      ['Conte os que dividem', '1 ✓, 2 ✓, 3 ✓, 4 ✗, 5 ✗, 6 ✓ → 4 divisores'],
      ['Decida', '4 ≠ 2 → NAO PRIMO']
    ]],
    er: ['se divisores = 2 entao   // dentro do laço', '// depois do fimpara:\nse divisores = 2 entao', 'A decisão só pode ser tomada depois de contar tudo. Dentro do laço, a contagem ainda não terminou.'],
    c: [['O número 1 é primo?', ['Sim', 'Não: tem só 1 divisor'], 1, 'Primo precisa de exatamente dois divisores.']],
    r: ['Primo: exatamente 2 divisores.', 'Laço + mod + contador.', 'Decida depois do laço.']
  });
  A('f30', {
    p: ['Para guardar as notas de 40 alunos, o melhor é…', ['40 variáveis', 'Um vetor com 40 posições', 'Uma variável texto', 'Não guardar'], 1, 'O vetor guarda muitos valores do mesmo tipo com um só nome.'],
    i: 'Um vetor é uma variável com várias posições numeradas; o índice entre colchetes diz qual posição você quer.',
    an: 'É um prédio de apartamentos: um endereço (o nome do vetor) e vários números de apartamento (os índices).',
    ex: ['Guardar 3 temperaturas', [
      ['Declare', '~~~\ntemp: vetor[1..3] de real\n~~~'],
      ['Preencha com um laço', '~~~\npara i de 1 ate 3 faca\n   leia(temp[i])\nfimpara\n~~~'],
      ['Acesse uma posição', '~~~\nescreval(temp[2])\n~~~']
    ]],
    er: ['v: vetor[1..5] de inteiro\nv[6] <- 10', 'v: vetor[1..5] de inteiro\nv[5] <- 10', 'Só existem as posições de 1 a 5. Acessar fora dos limites é um dos bugs mais comuns.'],
    c: [['Em JavaScript, a primeira posição de um array é…', ['0', '1', '-1'], 0, 'No Portugol costuma ser 1; em JS, Python e C, é 0.']],
    r: ['Vetor = várias posições com um nome só.', 'v[i] acessa a posição i.', 'Laço + índice = percorrer o vetor inteiro.']
  });
  A('f31', {
    p: ['Depois de v[i] <- i * 2 para i de 1 a 3, quanto vale v[3]?', ['3', '6', '9', '2'], 1, '3 × 2 = 6.'],
    i: 'Num vetor preenchido por laço, cada posição guarda o valor calculado na volta correspondente.',
    an: 'É uma fileira de caixas numeradas em que você coloca, em cada caixa, o número dela vezes dois.',
    ex: ['Teste de mesa de v[i] <- i * i (i de 1 a 4)', [
      ['Volta 1', 'v[1] = 1'],
      ['Voltas 2 a 4', 'v[2] = 4, v[3] = 9, v[4] = 16'],
      ['Soma de todas', '1 + 4 + 9 + 16 = 30']
    ]],
    er: ['escreval(v)', 'para i de 1 ate 5 faca\n   escreva(v[i], " ")\nfimpara', 'No Portugol não dá para mostrar o vetor inteiro de uma vez: percorra com um laço.'],
    c: [['O que faz s <- s + v[i] dentro de um laço de 1 a 5?', ['Soma os índices', 'Soma os valores guardados no vetor', 'Copia o vetor'], 1, 'v[i] é o valor da posição i.']],
    r: ['Anote o vetor posição por posição.', 'v[i] é o valor; i é a posição.', 'Laços leem, preenchem e somam vetores.']
  });
  A('f32', {
    p: ['Para percorrer de 5 até 1, o para precisa de…', ['passo 1', 'passo -1', 'passo 0', 'Nada'], 1, 'O passo negativo faz a contagem descer.'],
    i: 'Para mostrar um vetor de trás para frente, percorra os índices do último ao primeiro com passo -1.',
    an: 'É ler uma fila de pessoas começando pelo último da fila.',
    ex: ['Mostrar só as posições pares de um vetor de 6', [
      ['Leia todos', '~~~\npara i de 1 ate 6 faca\n   leia(v[i])\nfimpara\n~~~'],
      ['Escolha os índices', 'De 2 até 6, de 2 em 2.'],
      ['Mostre', '~~~\npara i de 2 ate 6 passo 2 faca\n   escreval(v[i])\nfimpara\n~~~']
    ]],
    er: ['para i de 5 ate 1 faca\n   escreval(v[i])\nfimpara', 'para i de 5 ate 1 passo -1 faca\n   escreval(v[i])\nfimpara', 'Sem o passo -1, o laço testa 5 <= 1 logo de cara e não roda nenhuma vez.'],
    c: [['Precisamos de um vetor para inverter a ordem?', ['Não', 'Sim: é preciso guardar todos antes de mostrar o primeiro'], 1, 'O último só chega no fim, então é preciso guardar os valores.']],
    r: ['Leia tudo primeiro, depois mostre.', 'passo -1 percorre de trás para frente.', 'Vetores permitem "voltar" nos dados.']
  });
})(typeof window !== 'undefined' ? window : globalThis);
