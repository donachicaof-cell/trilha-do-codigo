/* Conteúdo da trilha: 7 dias + Mundo Sênior.
   Mini-markdown nas lições: ~~~ bloco de código ~~~, {{código}}, **negrito**, linhas com "- " viram lista. */
(function (G) {
  const T = (nome, vars, corpo) => `algoritmo "${nome}"\nvar\n${vars ? '   ' + vars.split('\n').join('\n   ') + '\n' : ''}inicio\n${corpo ? '   ' + corpo.split('\n').join('\n   ') + '\n' : '   \n'}fimalgoritmo`;

  const DIAS = [
    { n: 1, nome: 'Pensar como programador', sub: 'Algoritmo, fluxograma, pseudocódigo e seu primeiro programa' },
    { n: 2, nome: 'Variáveis e contas', sub: 'Tipos, atribuição, operadores, leitura e teste de mesa' },
    { n: 3, nome: 'Decisões', sub: 'se / senao, lógica booleana e escolha' },
    { n: 4, nome: 'Repetição', sub: 'para, enquanto, repita, contadores, acumuladores e bugs' },
    { n: 5, nome: 'Vetores e textos', sub: 'Guardar muitos valores e manipular palavras' },
    { n: 6, nome: 'Funções e algoritmos clássicos', sub: 'Modularizar, recursão, ordenar, buscar e o projeto final em Portugol' },
    { n: 7, nome: 'JavaScript: linguagem de verdade', sub: 'Traduzir tudo o que você sabe para uma linguagem usada no mercado' },
    { n: 8, nome: 'Mundo Sênior', sub: 'Complexidade, estruturas de dados, Git, testes, web, banco de dados e o chefão final' }
  ];

  const F = [];
  const add = (dia, o) => F.push(Object.assign({ dia, id: 'f' + (F.length + 1) }, o));

  /* ================= DIA 1 ================= */
  add(1, {
    titulo: 'O que é um algoritmo', tipo: 'quiz',
    licao: `Programar é **dar instruções tão claras que até uma máquina sem bom senso consegue seguir**.

Um **algoritmo** é uma sequência finita e ordenada de passos que resolve um problema. Uma receita de bolo é um algoritmo. O caminho de casa até a padaria também.

Um **programa** é um algoritmo escrito numa linguagem que o computador executa.

O computador é rápido, mas literal: se você esquecer um passo, ele não "adivinha". Por isso o segredo de programar não é decorar comandos — é **quebrar problemas em passos pequenos**.`,
    qs: [
      { q: 'Qual destas opções é um algoritmo?', o: ['Uma lista de compras', 'Os passos para trocar um pneu, em ordem', 'Uma foto de um carro', 'A palavra "pneu"'], a: 1, e: 'Algoritmo é uma sequência ordenada de passos que leva a um resultado. A lista de compras não diz o que fazer, nem em que ordem.' },
      { q: 'Por que o computador precisa de instruções tão detalhadas?', o: ['Porque ele é lento', 'Porque ele faz exatamente o que foi mandado, sem adivinhar', 'Porque ele só entende inglês', 'Porque ele tem pouca memória'], a: 1, e: 'O computador não tem bom senso: executa literalmente cada instrução. Passos faltando = resultado errado.' },
      { q: 'Um algoritmo precisa ser…', o: ['Infinito', 'Finito: ter um fim', 'Escrito em inglês', 'Escrito em uma única linha'], a: 1, e: 'Todo algoritmo termina depois de um número finito de passos. Um "algoritmo" que nunca termina é um bug (laço infinito).' }
    ]
  });
  add(1, {
    titulo: 'As 3 ferramentas manuais', tipo: 'quiz',
    licao: `Antes de digitar código, programadores usam **ferramentas manuais** para pensar. São três:

- **Descrição narrativa**: os passos em português comum. Fácil, mas pode ficar ambígua.
- **Fluxograma**: um desenho com formas padronizadas. Ótimo para ver os caminhos.
- **Pseudocódigo (Portugol)**: português estruturado, quase um programa. É o que você vai usar neste jogo.

Formas do fluxograma:
- **Oval**: início e fim
- **Retângulo**: um processamento (conta, atribuição)
- **Paralelogramo**: entrada ou saída de dados (ler, escrever)
- **Losango**: uma decisão (pergunta de sim ou não)

E uma quarta ferramenta que você vai usar muito: o **teste de mesa** — executar o algoritmo "no papel", anotando o valor de cada variável a cada passo.`,
    qs: [
      { q: 'No fluxograma, qual forma representa uma decisão (sim/não)?', o: ['Oval', 'Retângulo', 'Losango', 'Paralelogramo'], a: 2, e: 'O losango tem duas saídas: uma para "sim" (verdadeiro) e outra para "não" (falso).' },
      { q: 'Qual ferramenta escreve o algoritmo em português estruturado, quase como um programa?', o: ['Descrição narrativa', 'Pseudocódigo / Portugol', 'Fluxograma', 'Teste de mesa'], a: 1, e: 'Portugol é pseudocódigo em português. Ele tem regras (como um programa), mas palavras do nosso idioma.' },
      { q: 'O que é o teste de mesa?', o: ['Testar se a mesa aguenta o computador', 'Simular a execução no papel, anotando as variáveis a cada passo', 'Um tipo de fluxograma', 'Um comando do Portugol'], a: 1, e: 'É a principal ferramenta para encontrar erros de lógica sem computador. No Laboratório deste jogo, o botão "Teste de mesa" faz isso por você.' }
    ]
  });
  add(1, {
    titulo: 'Lendo um fluxograma', tipo: 'fluxo',
    licao: `Leia o fluxograma de cima para baixo. No losango, siga a seta **Sim** se a pergunta for verdadeira, ou **Não** se for falsa.

Esse é o mesmo raciocínio de todo programa com decisão.`,
    chart: [{ t: 'o', s: 'Início' }, { t: 'io', s: 'Ler nota' }, { t: 'd', s: 'nota >= 7 ?', y: [{ t: 'io', s: 'Escrever "Aprovado"' }], n: [{ t: 'io', s: 'Escrever "Reprovado"' }] }, { t: 'o', s: 'Fim' }],
    qs: [
      { q: 'Se a nota lida for 5, o que aparece?', o: ['Aprovado', 'Reprovado', 'Nada', 'Aprovado e Reprovado'], a: 1, e: '5 >= 7 é falso, então seguimos a seta "Não".' },
      { q: 'E se a nota for exatamente 7?', o: ['Aprovado', 'Reprovado', 'Dá erro', 'Depende'], a: 0, e: '7 >= 7 é verdadeiro (maior OU igual).' },
      { q: 'Qual forma é usada para "Ler nota"?', o: ['Losango', 'Paralelogramo (entrada/saída)', 'Oval', 'Retângulo'], a: 1, e: 'Ler e escrever são entrada e saída de dados: paralelogramo.' }
    ]
  });
  add(1, {
    titulo: 'A estrutura de todo algoritmo', tipo: 'parsons',
    licao: `Todo programa em Portugol (estilo VisuAlg) tem o mesmo esqueleto:

~~~
algoritmo "nome"
var
   // aqui você declara as variáveis
inicio
   // aqui ficam os comandos
fimalgoritmo
~~~

O comando {{escreval("texto")}} escreve um texto na tela e pula para a próxima linha. Já {{escreva}} escreve sem pular linha.

Os textos ficam **entre aspas**. Linhas que começam com {{//}} são comentários: o computador ignora.`,
    enun: 'Toque nas linhas na ordem certa para montar o programa que diz "Olá, mundo!".',
    linhas: ['algoritmo "ola"', 'var', 'inicio', '   escreval("Olá, mundo!")', 'fimalgoritmo']
  });
  add(1, {
    titulo: 'Seu primeiro programa', tipo: 'codigo',
    licao: `Agora é você quem digita. Use os botões acima do teclado para inserir símbolos como {{(}} {{"}} e {{<-}} mais rápido.

Lembre: o texto vai **entre aspas** e dentro dos **parênteses**.

~~~
escreval("Bom dia!")
~~~`,
    enun: 'Escreva um programa que mostre exatamente: **Olá, mundo!**',
    inicial: T('primeiro', '', ''),
    sol: T('primeiro', '', 'escreval("Olá, mundo!")'),
    testes: [[]], dica: 'Entre "inicio" e "fimalgoritmo", escreva: escreval("Olá, mundo!")'
  });
  add(1, {
    titulo: 'Várias linhas', tipo: 'codigo',
    licao: `Cada {{escreval}} gera uma linha. O computador executa os comandos **de cima para baixo**, um de cada vez. Essa é a **estrutura sequencial**, a mais básica de todas.

Dá para juntar textos e números com vírgula:

~~~
escreval("Tenho ", 30, " anos")
~~~

Isso mostra: Tenho 30 anos`,
    enun: 'Mostre estas três linhas, nesta ordem:\n\nPrimeiro passo\nSegundo passo\nPronto: 3 passos',
    inicial: T('sequencia', '', ''),
    sol: T('sequencia', '', 'escreval("Primeiro passo")\nescreval("Segundo passo")\nescreval("Pronto: ", 3, " passos")'),
    testes: [[]], dica: 'Use três comandos escreval, um embaixo do outro.'
  });

  /* ================= DIA 2 ================= */
  add(2, {
    titulo: 'Variáveis e tipos', tipo: 'quiz',
    licao: `Uma **variável** é uma caixinha com nome que guarda um valor na memória. Toda variável tem um **tipo**:

- {{inteiro}}: números sem vírgula (idade, quantidade) → 18, -3, 0
- {{real}}: números com casas decimais (preço, altura) → 9.90, 1.75
- {{caractere}}: textos → "Gabriel", "Crato"
- {{logico}}: VERDADEIRO ou FALSO

As variáveis são declaradas na seção {{var}}:

~~~
var
   idade: inteiro
   preco, altura: real
   nome: caractere
   aprovado: logico
~~~

Em Portugol o número decimal usa **ponto**: 9.90, não 9,90.`,
    qs: [
      { q: 'Qual o melhor tipo para guardar o preço 9.90?', o: ['inteiro', 'real', 'caractere', 'logico'], a: 1, e: 'Preço tem casas decimais: real.' },
      { q: 'Qual o melhor tipo para guardar o nome de uma cidade?', o: ['inteiro', 'real', 'caractere', 'logico'], a: 2, e: 'Textos são do tipo caractere.' },
      { q: 'Qual tipo guarda a resposta de "o aluno passou?"', o: ['inteiro', 'real', 'caractere', 'logico'], a: 3, e: 'Respostas sim/não são lógicas: VERDADEIRO ou FALSO.' },
      { q: 'Qual declaração está correta?', o: ['inteiro: idade', 'idade: inteiro', 'idade = inteiro', 'var idade inteiro'], a: 1, e: 'O formato é nome: tipo.' }
    ]
  });
  add(2, {
    titulo: 'Atribuição: preveja!', tipo: 'prever',
    licao: `Para **guardar** um valor numa variável usamos a seta {{<-}} (lê-se "recebe"):

~~~
x <- 5        // x recebe 5
x <- x + 1    // x recebe o valor atual de x mais 1 → 6
~~~

Atenção: a variável guarda **um valor por vez**. Quando recebe outro, o antigo some.

Neste tipo de fase você **prevê** o que o programa vai mostrar antes de rodar. Ler código antes de escrever é um dos métodos mais eficazes para aprender (método PRIMM: Prever, Rodar, Investigar, Modificar, Criar).`,
    codigo: T('atribuicao', 'x, y: inteiro', 'x <- 5\ny <- x * 2\nx <- y + 1\nescreval(x, " ", y)')
  });
  add(2, {
    titulo: 'Operadores aritméticos', tipo: 'quiz',
    licao: `Operadores do Portugol:

- {{+}} soma, {{-}} subtração, {{*}} multiplicação
- {{/}} divisão (resultado real): 7 / 2 = 3.5
- {{div}} divisão inteira: 7 div 2 = 3
- {{mod}} resto da divisão: 7 mod 2 = 1
- {{^}} potência: 2 ^ 3 = 8

**Precedência**: primeiro {{^}}, depois {{* / div mod}}, por último {{+ -}}. Parênteses mudam a ordem.

O {{mod}} é muito útil: {{n mod 2 = 0}} significa que n é **par**.`,
    qs: [
      { q: 'Quanto é 17 mod 5?', o: ['3', '2', '3.4', '12'], a: 1, e: '17 dividido por 5 dá 3 e sobra 2. O mod é o que sobra.' },
      { q: 'Quanto é 17 div 5?', o: ['3', '2', '3.4', '85'], a: 0, e: 'div é a parte inteira da divisão: 3.' },
      { q: 'Quanto é 2 + 3 * 4?', o: ['20', '14', '24', '9'], a: 1, e: 'Multiplicação primeiro: 3 * 4 = 12, depois 2 + 12 = 14.' },
      { q: 'Quanto é (2 + 3) * 4?', o: ['20', '14', '24', '9'], a: 0, e: 'Os parênteses vêm primeiro: 5 * 4 = 20.' }
    ]
  });
  add(2, {
    titulo: 'Lendo dados: soma', tipo: 'codigo',
    licao: `O comando {{leia(variavel)}} pega um valor digitado pelo usuário e guarda na variável.

~~~
var
   n: inteiro
inicio
   leia(n)
   escreval(n * 2)
fimalgoritmo
~~~

Neste jogo, os valores "digitados" vêm dos **testes automáticos**: o jogo roda seu programa várias vezes com entradas diferentes e confere a saída. No Laboratório, você mesmo coloca as entradas.

**Dica de ouro**: nas fases, mostre só o resultado pedido (não precisa escrever "Digite um número").`,
    enun: 'Leia dois números inteiros e mostre a **soma** deles.\n\nExemplo: entradas 3 e 4 → saída 7',
    inicial: T('soma', 'a, b: inteiro', ''),
    sol: T('soma', 'a, b: inteiro', 'leia(a)\nleia(b)\nescreval(a + b)'),
    testes: [[3, 4], [10, -2], [0, 0]], dica: 'leia(a), leia(b) e depois escreval(a + b).'
  });
  add(2, {
    titulo: 'Média de 3 notas', tipo: 'codigo',
    licao: `Cuidado com a precedência! {{a + b + c / 3}} divide só o c. O certo é {{(a + b + c) / 3}}.

E a divisão {{/}} gera um número **real** — então a variável que recebe a média precisa ser {{real}}. Se tentar guardar 6.5 numa variável inteira, o Portugol reclama.`,
    enun: 'Leia três notas (números reais) e mostre a média.\n\nExemplo: 7, 8, 9 → 8',
    inicial: T('media', 'n1, n2, n3, media: real', ''),
    sol: T('media', 'n1, n2, n3, media: real', 'leia(n1, n2, n3)\nmedia <- (n1 + n2 + n3) / 3\nescreval(media)'),
    testes: [[7, 8, 9], [5, 6, 8.5], [10, 10, 10]], dica: 'media <- (n1 + n2 + n3) / 3 — não esqueça os parênteses.'
  });
  add(2, {
    titulo: 'Teste de mesa: a troca', tipo: 'prever',
    licao: `Faça o **teste de mesa**: numa folha, crie uma coluna para cada variável (a, b, aux) e, linha por linha, anote o novo valor.

Esse programa usa uma variável **auxiliar** para trocar dois valores de lugar — um truque clássico. Por que precisa do aux? Porque se fizer {{a <- b}} direto, o valor antigo de a se perde.`,
    codigo: T('troca', 'a, b, aux: inteiro', 'a <- 1\nb <- 2\naux <- a\na <- b\nb <- aux\nescreval(a, " ", b)')
  });
  add(2, {
    titulo: 'Celsius para Fahrenheit', tipo: 'codigo',
    licao: `Programas transformam **entrada → processamento → saída**. Esse é o modelo mais básico da computação (IPO: Input, Process, Output).

Fórmula: F = C × 9 / 5 + 32`,
    enun: 'Leia uma temperatura em Celsius (real) e mostre em Fahrenheit.\n\nExemplo: 100 → 212',
    inicial: T('conversor', 'c, f: real', ''),
    sol: T('conversor', 'c, f: real', 'leia(c)\nf <- c * 9 / 5 + 32\nescreval(f)'),
    testes: [[0], [100], [37], [-40]], dica: 'f <- c * 9 / 5 + 32'
  });

  /* ================= DIA 3 ================= */
  add(3, {
    titulo: 'Verdadeiro ou falso', tipo: 'quiz',
    licao: `Toda decisão depende de uma **expressão lógica**, que dá VERDADEIRO ou FALSO.

Operadores relacionais: {{=}} igual, {{<>}} diferente, {{>}} {{<}} {{>=}} {{<=}}

Operadores lógicos:
- {{e}}: verdadeiro só se os **dois** lados forem verdadeiros
- {{ou}}: verdadeiro se **pelo menos um** lado for verdadeiro
- {{nao}}: inverte

Exemplo: {{(idade >= 18) e (temCNH = verdadeiro)}}

Isso se chama **álgebra booleana** (de George Boole) e está por trás de todo computador.`,
    qs: [
      { q: '(5 > 3) e (2 > 4) é…', o: ['VERDADEIRO', 'FALSO'], a: 1, e: '5 > 3 é verdadeiro, mas 2 > 4 é falso. Com "e", basta um falso para tudo ser falso.' },
      { q: '(5 > 3) ou (2 > 4) é…', o: ['VERDADEIRO', 'FALSO'], a: 0, e: 'Com "ou", basta um lado verdadeiro.' },
      { q: 'nao (10 = 10) é…', o: ['VERDADEIRO', 'FALSO'], a: 1, e: '10 = 10 é verdadeiro; o "nao" inverte para falso.' },
      { q: 'Como testar se x está entre 1 e 10 (inclusive)?', o: ['1 <= x <= 10', '(x >= 1) e (x <= 10)', '(x >= 1) ou (x <= 10)', 'x = 1 ate 10'], a: 1, e: 'Precisa das duas condições ao mesmo tempo: "e". Com "ou", qualquer número passaria.' }
    ]
  });
  add(3, {
    titulo: 'O comando se', tipo: 'prever',
    licao: `O {{se}} executa um bloco **só se** a condição for verdadeira. O {{senao}} é o caminho alternativo:

~~~
se condicao entao
   // caminho do SIM
senao
   // caminho do NÃO
fimse
~~~

É o losango do fluxograma em forma de texto. Repare na **indentação** (os espaços no começo da linha): ela não muda nada para o computador, mas deixa o código legível para humanos. Programadores profissionais indentam sempre.`,
    codigo: T('maioridade', 'idade: inteiro', 'idade <- 16\nse idade >= 18 entao\n   escreval("Maior de idade")\nsenao\n   escreval("Menor de idade")\nfimse\nescreval("Fim")')
  });
  add(3, {
    titulo: 'Par ou ímpar', tipo: 'codigo',
    licao: `Lembra do {{mod}}? Um número é par quando o resto da divisão por 2 é zero:

~~~
se n mod 2 = 0 entao
~~~`,
    enun: 'Leia um número inteiro e escreva **PAR** ou **IMPAR**.',
    inicial: T('paridade', 'n: inteiro', 'leia(n)\n'),
    sol: T('paridade', 'n: inteiro', 'leia(n)\nse n mod 2 = 0 entao\n   escreval("PAR")\nsenao\n   escreval("IMPAR")\nfimse'),
    testes: [[4], [7], [0], [-3]], dica: 'se n mod 2 = 0 entao escreval("PAR") senao escreval("IMPAR") fimse'
  });
  add(3, {
    titulo: 'O maior de dois', tipo: 'parsons',
    licao: `Em fases de **montar código** (problemas de Parsons), você foca na lógica sem se preocupar com digitação. Pesquisas mostram que esse tipo de exercício é uma ponte eficiente entre ler exemplos e escrever do zero.`,
    enun: 'Monte o programa que lê dois números e mostra o maior.',
    linhas: ['algoritmo "maior"', 'var', '   a, b: inteiro', 'inicio', '   leia(a, b)', '   se a > b entao', '      escreval(a)', '   senao', '      escreval(b)', '   fimse', 'fimalgoritmo'],
    entradas: [[3, 9], [8, 2]]
  });
  add(3, {
    titulo: 'Situação do aluno', tipo: 'codigo',
    licao: `Quando há mais de dois caminhos, colocamos um {{se}} dentro do {{senao}} (ses **aninhados**):

~~~
se media >= 7 entao
   escreval("Aprovado")
senao
   se media >= 5 entao
      escreval("Recuperação")
   senao
      escreval("Reprovado")
   fimse
fimse
~~~

Cada {{se}} precisa do seu próprio {{fimse}}.`,
    enun: 'Leia uma média (real) e escreva:\n- **Aprovado** se for 7 ou mais\n- **Recuperacao** se for 5 ou mais\n- **Reprovado** nos outros casos',
    inicial: T('situacao', 'media: real', 'leia(media)\n'),
    sol: T('situacao', 'media: real', 'leia(media)\nse media >= 7 entao\n   escreval("Aprovado")\nsenao\n   se media >= 5 entao\n      escreval("Recuperacao")\n   senao\n      escreval("Reprovado")\n   fimse\nfimse'),
    testes: [[8], [7], [5], [6.9], [3]], dica: 'Teste do maior para o menor: primeiro >= 7, depois >= 5.'
  });
  add(3, {
    titulo: 'escolha / caso', tipo: 'codigo',
    licao: `Quando você compara **uma variável com vários valores fixos**, o {{escolha}} é mais limpo que vários {{se}}:

~~~
escolha opcao
caso 1
   escreval("Um")
caso 2, 3
   escreval("Dois ou três")
caso 4..9
   escreval("Entre 4 e 9")
outrocaso
   escreval("Outro")
fimescolha
~~~`,
    enun: 'Leia um número de 1 a 7 e escreva o dia da semana (1 = Domingo, 2 = Segunda, 3 = Terca, 4 = Quarta, 5 = Quinta, 6 = Sexta, 7 = Sabado). Para qualquer outro número, escreva **Invalido**.',
    inicial: T('semana', 'd: inteiro', 'leia(d)\n'),
    sol: T('semana', 'd: inteiro', 'leia(d)\nescolha d\ncaso 1\n   escreval("Domingo")\ncaso 2\n   escreval("Segunda")\ncaso 3\n   escreval("Terca")\ncaso 4\n   escreval("Quarta")\ncaso 5\n   escreval("Quinta")\ncaso 6\n   escreval("Sexta")\ncaso 7\n   escreval("Sabado")\noutrocaso\n   escreval("Invalido")\nfimescolha'),
    testes: [[1], [4], [7], [9], [0]], dica: 'Use escolha d, um caso para cada número e outrocaso para "Invalido".'
  });
  add(3, {
    titulo: 'Ano bissexto', tipo: 'codigo',
    licao: `Hora de combinar operadores lógicos. Um ano é bissexto quando:
- é divisível por 4 **e** não é divisível por 100,
- **ou** é divisível por 400.

Traduzir regras em português para expressões lógicas é uma habilidade central de qualquer programador.`,
    enun: 'Leia um ano e escreva **SIM** se for bissexto ou **NAO** se não for.\n\nExemplos: 2024 → SIM, 1900 → NAO, 2000 → SIM',
    inicial: T('bissexto', 'ano: inteiro', 'leia(ano)\n'),
    sol: T('bissexto', 'ano: inteiro', 'leia(ano)\nse ((ano mod 4 = 0) e (ano mod 100 <> 0)) ou (ano mod 400 = 0) entao\n   escreval("SIM")\nsenao\n   escreval("NAO")\nfimse'),
    testes: [[2024], [1900], [2000], [2023]], dica: '((ano mod 4 = 0) e (ano mod 100 <> 0)) ou (ano mod 400 = 0)'
  });

  /* ================= DIA 4 ================= */
  add(4, {
    titulo: 'Três tipos de laço', tipo: 'quiz',
    licao: `Laços (ou loops) repetem um bloco de comandos.

~~~
para i de 1 ate 10 faca      // quando você SABE quantas vezes
   escreval(i)
fimpara

enquanto x > 0 faca          // testa ANTES; pode rodar 0 vezes
   x <- x - 1
fimenquanto

repita                       // testa DEPOIS; roda pelo menos 1 vez
   leia(senha)
ate senha = "1234"
~~~

Cada repetição se chama **iteração**.`,
    qs: [
      { q: 'Qual laço sempre executa pelo menos uma vez?', o: ['para', 'enquanto', 'repita ... ate'], a: 2, e: 'O repita testa a condição no final, então o bloco roda antes do primeiro teste.' },
      { q: 'Para mostrar os números de 1 a 100, o mais natural é…', o: ['para', 'enquanto', 'repita', 'se'], a: 0, e: 'Quando o número de repetições é conhecido, use para.' },
      { q: 'Quantas vezes "para i de 3 ate 7 faca" repete?', o: ['4', '5', '7', '3'], a: 1, e: '3, 4, 5, 6, 7: cinco vezes. (fim − início + 1)' }
    ]
  });
  add(4, {
    titulo: 'Contando com para', tipo: 'prever',
    licao: `No {{para}}, a variável de controle começa no valor inicial e aumenta 1 a cada volta (ou o valor do {{passo}}).

Use {{escreva}} (sem L) para continuar na mesma linha.`,
    codigo: T('contagem', 'i: inteiro', 'para i de 1 ate 5 faca\n   escreva(i, " ")\nfimpara\nescreval("")\npara i de 10 ate 1 passo -3 faca\n   escreva(i, " ")\nfimpara')
  });
  add(4, {
    titulo: 'Tabuada', tipo: 'codigo',
    licao: `Dentro do laço você pode usar a variável de controle em contas:

~~~
para i de 1 ate 3 faca
   escreval(i, " ao quadrado = ", i * i)
fimpara
~~~`,
    enun: 'Leia um número n e mostre a tabuada dele de 1 a 10 neste formato:\n\n5 x 1 = 5\n5 x 2 = 10\n…\n5 x 10 = 50',
    inicial: T('tabuada', 'n, i: inteiro', 'leia(n)\n'),
    sol: T('tabuada', 'n, i: inteiro', 'leia(n)\npara i de 1 ate 10 faca\n   escreval(n, " x ", i, " = ", n * i)\nfimpara'),
    testes: [[5], [9]], dica: 'escreval(n, " x ", i, " = ", n * i) dentro de um para i de 1 ate 10.'
  });
  add(4, {
    titulo: 'Acumulador: soma de 1 a n', tipo: 'codigo',
    licao: `Dois padrões que aparecem em quase todo programa:

- **Contador**: {{cont <- cont + 1}} — conta quantas vezes algo acontece
- **Acumulador**: {{soma <- soma + valor}} — vai somando valores

Sempre **inicialize** antes do laço ({{soma <- 0}}), senão você soma em cima de lixo. (Em produto, comece com 1!)`,
    enun: 'Leia n e mostre a soma 1 + 2 + … + n.\n\nExemplo: 5 → 15',
    inicial: T('somatorio', 'n, i, soma: inteiro', 'leia(n)\n'),
    sol: T('somatorio', 'n, i, soma: inteiro', 'leia(n)\nsoma <- 0\npara i de 1 ate n faca\n   soma <- soma + i\nfimpara\nescreval(soma)'),
    testes: [[5], [100], [1]], dica: 'soma <- 0 antes do laço; dentro: soma <- soma + i'
  });
  add(4, {
    titulo: 'Laço enquanto: preveja', tipo: 'prever',
    licao: `No {{enquanto}}, **você** é responsável por mudar a variável da condição. Faça o teste de mesa: x vale quanto em cada volta? Quando a condição fica falsa?`,
    codigo: T('regressiva', 'x: inteiro', 'x <- 10\nenquanto x > 0 faca\n   escreva(x, " ")\n   x <- x - 3\nfimenquanto\nescreval("")\nescreval("x terminou valendo ", x)')
  });
  add(4, {
    titulo: 'Fatorial', tipo: 'codigo',
    licao: `Fatorial de n (n!) é n × (n−1) × … × 1. Por definição, 0! = 1.

Para multiplicar acumulando, o acumulador começa em **1** (se começar em 0, tudo vira 0).`,
    enun: 'Leia n e mostre n! (fatorial).\n\nExemplo: 5 → 120',
    inicial: T('fatorial', 'n, i, f: inteiro', 'leia(n)\n'),
    sol: T('fatorial', 'n, i, f: inteiro', 'leia(n)\nf <- 1\npara i de 1 ate n faca\n   f <- f * i\nfimpara\nescreval(f)'),
    testes: [[5], [0], [10]], dica: 'f <- 1; para i de 1 ate n: f <- f * i'
  });
  add(4, {
    titulo: 'Sentinela: até digitar 0', tipo: 'codigo',
    licao: `Às vezes não sabemos quantos valores virão. Usamos um **valor sentinela** que sinaliza o fim (por exemplo, 0):

~~~
leia(x)
enquanto x <> 0 faca
   // processa x
   leia(x)
fimenquanto
~~~

Note o padrão: lê uma vez **antes** do laço e de novo **no final** de cada volta.`,
    enun: 'Leia números até aparecer o 0. Mostre a soma dos números lidos (sem contar o 0).\n\nExemplo: 5, 3, 2, 0 → 10',
    inicial: T('sentinela', 'x, soma: inteiro', ''),
    sol: T('sentinela', 'x, soma: inteiro', 'soma <- 0\nleia(x)\nenquanto x <> 0 faca\n   soma <- soma + x\n   leia(x)\nfimenquanto\nescreval(soma)'),
    testes: [[5, 3, 2, 0], [0], [10, -4, 1, 0]], dica: 'Leia antes do laço, some dentro e leia de novo no fim do laço.'
  });
  add(4, {
    titulo: 'Caça ao bug: laço infinito', tipo: 'codigo',
    licao: `**Depuração (debugging)** é encontrar e corrigir erros. O termo vem de 1947, quando acharam uma mariposa ("bug") presa num computador de Harvard.

Tipos de erro:
- **Sintaxe**: escreveu errado (o Portugol nem roda)
- **Execução**: roda mas quebra (divisão por zero)
- **Lógica**: roda, mas o resultado está errado — o mais difícil

O código abaixo deveria mostrar 1 2 3 4 5, mas trava. Rode, leia a mensagem de erro e conserte.`,
    enun: 'Conserte o programa para mostrar os números de 1 a 5, cada um em uma linha.',
    inicial: T('bug', 'i: inteiro', 'i <- 1\nenquanto i <= 5 faca\n   escreval(i)\nfimenquanto'),
    sol: T('bug', 'i: inteiro', 'i <- 1\nenquanto i <= 5 faca\n   escreval(i)\n   i <- i + 1\nfimenquanto'),
    testes: [[]], dica: 'A variável i nunca muda dentro do laço. Falta i <- i + 1.'
  });
  add(4, {
    titulo: 'Número primo', tipo: 'codigo',
    licao: `Um número é **primo** se tem exatamente dois divisores: 1 e ele mesmo. (1 não é primo.)

Estratégia: conte quantos divisores n tem, testando de 1 até n com {{mod}}. Se der 2, é primo.

Isso já é um **algoritmo de verdade**: combina laço, contador e decisão.`,
    enun: 'Leia n e escreva **PRIMO** ou **NAO PRIMO**.',
    inicial: T('primo', 'n, i, divisores: inteiro', 'leia(n)\n'),
    sol: T('primo', 'n, i, divisores: inteiro', 'leia(n)\ndivisores <- 0\npara i de 1 ate n faca\n   se n mod i = 0 entao\n      divisores <- divisores + 1\n   fimse\nfimpara\nse divisores = 2 entao\n   escreval("PRIMO")\nsenao\n   escreval("NAO PRIMO")\nfimse'),
    testes: [[7], [9], [2], [1], [97]], dica: 'Conte os i (de 1 a n) em que n mod i = 0. Primo tem exatamente 2.'
  });

  /* ================= DIA 5 ================= */
  add(5, {
    titulo: 'O que é um vetor', tipo: 'quiz',
    licao: `Imagine guardar as notas de 40 alunos. Criar 40 variáveis seria loucura. Um **vetor** (array) é uma variável com várias posições numeradas:

~~~
var
   notas: vetor[1..5] de real
inicio
   notas[1] <- 8.5
   notas[2] <- 7
~~~

O número entre colchetes é o **índice**. A força do vetor aparece com o laço:

~~~
para i de 1 ate 5 faca
   leia(notas[i])
fimpara
~~~

Atenção: em Portugol o vetor costuma começar em 1. Em JavaScript, Python e C, começa em **0**.`,
    qs: [
      { q: 'v: vetor[1..10] de inteiro — quantos valores cabem em v?', o: ['1', '9', '10', '11'], a: 2, e: 'Índices de 1 a 10: dez posições.' },
      { q: 'O que acontece em v[11] nesse vetor?', o: ['Cria a posição 11', 'Erro: índice fora dos limites', 'Volta para v[1]', 'Dá zero'], a: 1, e: 'Acessar fora dos limites é um dos bugs mais comuns da programação.' },
      { q: 'Todos os elementos de um vetor têm…', o: ['O mesmo tipo', 'Tipos diferentes', 'O mesmo valor', 'Nomes diferentes'], a: 0, e: 'Um vetor é homogêneo: todos os elementos são do mesmo tipo.' }
    ]
  });
  add(5, {
    titulo: 'Preencher e consultar', tipo: 'prever',
    licao: `Faça o teste de mesa: anote o valor de cada posição do vetor depois do primeiro laço. Depois descubra o que aparece.`,
    codigo: T('quadrados', 'v: vetor[1..5] de inteiro\ni, s: inteiro', 'para i de 1 ate 5 faca\n   v[i] <- i * i\nfimpara\ns <- 0\npara i de 1 ate 5 faca\n   s <- s + v[i]\nfimpara\nescreval(v[3], " ", s)')
  });
  add(5, {
    titulo: 'Ordem inversa', tipo: 'codigo',
    licao: `Para percorrer um vetor de trás para frente, use {{passo -1}}:

~~~
para i de 5 ate 1 passo -1 faca
~~~`,
    enun: 'Leia 5 números inteiros num vetor e mostre-os em ordem inversa (um por linha).\n\nExemplo: 1 2 3 4 5 → 5 4 3 2 1',
    inicial: T('inverso', 'v: vetor[1..5] de inteiro\ni: inteiro', ''),
    sol: T('inverso', 'v: vetor[1..5] de inteiro\ni: inteiro', 'para i de 1 ate 5 faca\n   leia(v[i])\nfimpara\npara i de 5 ate 1 passo -1 faca\n   escreval(v[i])\nfimpara'),
    testes: [[1, 2, 3, 4, 5], [9, -1, 0, 7, 3]], dica: 'Um laço de 1 a 5 com leia(v[i]); outro de 5 a 1 passo -1 com escreval(v[i]).'
  });
  add(5, {
    titulo: 'O maior do vetor', tipo: 'codigo',
    licao: `Algoritmo clássico para achar o maior:
1. Suponha que o **primeiro** é o maior.
2. Compare com cada um dos outros; se achar um maior, troque.

Não comece com {{maior <- 0}}: se todos forem negativos, dá errado! Esse cuidado com **casos-limite** separa iniciantes de profissionais.`,
    enun: 'Leia 6 números inteiros num vetor e mostre o maior deles.',
    inicial: T('maior', 'v: vetor[1..6] de inteiro\ni, maior: inteiro', ''),
    sol: T('maior', 'v: vetor[1..6] de inteiro\ni, maior: inteiro', 'para i de 1 ate 6 faca\n   leia(v[i])\nfimpara\nmaior <- v[1]\npara i de 2 ate 6 faca\n   se v[i] > maior entao\n      maior <- v[i]\n   fimse\nfimpara\nescreval(maior)'),
    testes: [[3, 9, 2, 7, 1, 5], [-5, -2, -9, -3, -8, -7], [4, 4, 4, 4, 4, 4]], dica: 'maior <- v[1]; depois, de 2 a 6: se v[i] > maior entao maior <- v[i]'
  });
  add(5, {
    titulo: 'Funções de texto', tipo: 'quiz',
    licao: `Textos (strings) também são sequências de caracteres. Funções úteis do Portugol:

- {{compr("casa")}} → 4 (comprimento)
- {{copia("Portugol", 1, 4)}} → "Port" (a partir da posição 1, pega 4 letras)
- {{maiusc("oi")}} → "OI" e {{minusc("OI")}} → "oi"
- {{"Bom" + " dia"}} → "Bom dia" (concatenação)

Para pegar **uma letra**: {{copia(palavra, i, 1)}}`,
    qs: [
      { q: 'compr("programar") vale…', o: ['8', '9', '10', '"programar"'], a: 1, e: 'p-r-o-g-r-a-m-a-r: 9 letras.' },
      { q: 'copia("Crato", 2, 3) vale…', o: ['"Cra"', '"rat"', '"ato"', '"ra"'], a: 1, e: 'Começa na posição 2 (r) e pega 3 letras: r, a, t.' },
      { q: 'Como pegar a última letra de uma palavra p?', o: ['copia(p, 1, 1)', 'copia(p, compr(p), 1)', 'p[0]', 'compr(p)'], a: 1, e: 'A última posição é igual ao comprimento.' }
    ]
  });
  add(5, {
    titulo: 'Contar vogais', tipo: 'codigo',
    licao: `Percorra o texto letra por letra:

~~~
para i de 1 ate compr(p) faca
   letra <- copia(p, i, 1)
   ...
fimpara
~~~`,
    enun: 'Leia uma palavra (em minúsculas, sem acento) e mostre quantas vogais ela tem.\n\nExemplo: programacao → 5',
    inicial: T('vogais', 'p, letra: caractere\ni, cont: inteiro', 'leia(p)\n'),
    sol: T('vogais', 'p, letra: caractere\ni, cont: inteiro', 'leia(p)\ncont <- 0\npara i de 1 ate compr(p) faca\n   letra <- copia(p, i, 1)\n   se (letra = "a") ou (letra = "e") ou (letra = "i") ou (letra = "o") ou (letra = "u") entao\n      cont <- cont + 1\n   fimse\nfimpara\nescreval(cont)'),
    testes: [['programacao'], ['crato'], ['xyz']], dica: 'Compare a letra com "a", "e", "i", "o", "u" usando ou.'
  });
  add(5, {
    titulo: 'Palavra ao contrário', tipo: 'codigo',
    licao: `Você pode **construir** um texto aos poucos, concatenando:

~~~
r <- ""
r <- r + "a"
~~~

Este é um padrão de acumulador, só que com texto.`,
    enun: 'Leia uma palavra e mostre-a ao contrário.\n\nExemplo: roma → amor',
    inicial: T('inverter', 'p, r: caractere\ni: inteiro', 'leia(p)\n'),
    sol: T('inverter', 'p, r: caractere\ni: inteiro', 'leia(p)\nr <- ""\npara i de compr(p) ate 1 passo -1 faca\n   r <- r + copia(p, i, 1)\nfimpara\nescreval(r)'),
    testes: [['roma'], ['abc'], ['a']], dica: 'Percorra de compr(p) até 1 com passo -1, concatenando copia(p, i, 1).'
  });
  add(5, {
    titulo: 'Acima da média', tipo: 'codigo',
    licao: `Muitos problemas exigem **duas passadas** pelo vetor: uma para calcular algo (a média) e outra para usar esse resultado. É exatamente por isso que precisamos guardar os valores num vetor.`,
    enun: 'Leia 5 números reais num vetor. Mostre quantos estão **acima** da média deles.\n\nExemplo: 2 4 6 8 10 (média 6) → 2',
    inicial: T('acima', 'v: vetor[1..5] de real\nsoma, media: real\ni, cont: inteiro', ''),
    sol: T('acima', 'v: vetor[1..5] de real\nsoma, media: real\ni, cont: inteiro', 'soma <- 0\npara i de 1 ate 5 faca\n   leia(v[i])\n   soma <- soma + v[i]\nfimpara\nmedia <- soma / 5\ncont <- 0\npara i de 1 ate 5 faca\n   se v[i] > media entao\n      cont <- cont + 1\n   fimse\nfimpara\nescreval(cont)'),
    testes: [[2, 4, 6, 8, 10], [1, 1, 1, 1, 10], [5, 5, 5, 5, 5]], dica: 'Primeiro laço: leia e some. Calcule a média. Segundo laço: conte v[i] > media.'
  });

  /* ================= DIA 6 ================= */
  add(6, {
    titulo: 'Funções e procedimentos', tipo: 'quiz',
    licao: `Programas grandes são divididos em pedaços com nome: **subprogramas**. Isso se chama **modularização** e é a base de todo software profissional.

- **Função**: calcula e **devolve** um valor ({{retorne}})
- **Procedimento**: executa uma ação, sem devolver valor

~~~
funcao dobro(n: inteiro): inteiro
inicio
   retorne n * 2
fimfuncao

procedimento linha()
inicio
   escreval("----------")
fimprocedimento
~~~

Ficam entre o {{var}} e o {{inicio}} do algoritmo. O que vai entre parênteses são os **parâmetros**. As variáveis declaradas dentro só existem lá dentro (**escopo local**).

Princípio DRY (Don't Repeat Yourself): se copiou e colou código, provavelmente devia ser uma função.`,
    qs: [
      { q: 'Qual a diferença principal entre função e procedimento?', o: ['Função é mais rápida', 'Função devolve um valor; procedimento não', 'Procedimento tem parâmetros; função não', 'Nenhuma'], a: 1, e: 'Função tem tipo de retorno e usa retorne.' },
      { q: 'Em "funcao area(b, h: real): real", b e h são…', o: ['Variáveis globais', 'Parâmetros', 'Retornos', 'Constantes'], a: 1, e: 'Parâmetros são os valores que a função recebe.' },
      { q: 'Uma variável declarada dentro de uma função…', o: ['Existe no programa todo', 'Só existe dentro da função (escopo local)', 'Vira global', 'Não pode ser usada'], a: 1, e: 'Escopo local evita que partes do programa interfiram umas nas outras.' }
    ]
  });
  add(6, {
    titulo: 'Montando uma função', tipo: 'parsons',
    licao: `Monte o programa que define uma função {{quadrado}} e a usa no programa principal.`,
    enun: 'Ordene as linhas: a função vem antes do "inicio" do algoritmo.',
    linhas: ['algoritmo "funcoes"', 'var', '   x: inteiro', 'funcao quadrado(n: inteiro): inteiro', 'inicio', '   retorne n * n', 'fimfuncao', 'inicio', '   leia(x)', '   escreval(quadrado(x))', 'fimalgoritmo'],
    entradas: [[4], [7]]
  });
  add(6, {
    titulo: 'Sua primeira função', tipo: 'codigo',
    licao: `Escreva funções pequenas e com nomes claros. Um bom nome dispensa comentário: {{ehPar(n)}} é melhor que {{f(n)}}.`,
    enun: 'Crie a função **area(b, h: real): real** que devolve a área de um retângulo. No programa principal, leia base e altura e mostre a área usando a função.\n\nExemplo: 3 e 4 → 12',
    inicial: 'algoritmo "area"\nvar\n   b, h: real\n\n// escreva a função aqui\n\ninicio\n   leia(b, h)\n   \nfimalgoritmo',
    sol: 'algoritmo "area"\nvar\n   b, h: real\nfuncao area(base, altura: real): real\ninicio\n   retorne base * altura\nfimfuncao\ninicio\n   leia(b, h)\n   escreval(area(b, h))\nfimalgoritmo',
    testes: [[3, 4], [2.5, 2], [10, 0]], req: ['funcao'], dica: 'funcao area(base, altura: real): real / inicio / retorne base * altura / fimfuncao'
  });
  add(6, {
    titulo: 'Função que responde sim/não', tipo: 'codigo',
    licao: `Funções podem devolver {{logico}}. Isso deixa o programa principal legível como uma frase:

~~~
se ehPrimo(n) entao
~~~

Reaproveite a lógica de primo do Dia 4 — agora empacotada numa função.`,
    enun: 'Crie a função **ehPrimo(n: inteiro): logico**. No programa principal, leia um número N e mostre todos os primos de 2 até N, separados por espaço.\n\nExemplo: 20 → 2 3 5 7 11 13 17 19',
    inicial: 'algoritmo "primos"\nvar\n   n, i: inteiro\n\n// funcao ehPrimo aqui\n\ninicio\n   leia(n)\n   \nfimalgoritmo',
    sol: 'algoritmo "primos"\nvar\n   n, i: inteiro\nfuncao ehPrimo(x: inteiro): logico\nvar\n   d, cont: inteiro\ninicio\n   cont <- 0\n   para d de 1 ate x faca\n      se x mod d = 0 entao\n         cont <- cont + 1\n      fimse\n   fimpara\n   retorne cont = 2\nfimfuncao\ninicio\n   leia(n)\n   para i de 2 ate n faca\n      se ehPrimo(i) entao\n         escreva(i, " ")\n      fimse\n   fimpara\nfimalgoritmo',
    testes: [[20], [2], [30]], req: ['funcao'], dica: 'Dentro da função, conte os divisores com variáveis locais (var dentro da função) e retorne cont = 2.'
  });
  add(6, {
    titulo: 'Recursão: Fibonacci', tipo: 'codigo',
    licao: `**Recursão** é quando uma função chama a si mesma. Toda recursão precisa de:
1. **Caso base**: quando parar
2. **Passo recursivo**: chamar a si mesma com um problema menor

Sequência de Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13… cada número é a soma dos dois anteriores.

~~~
fib(0) = 0
fib(1) = 1
fib(n) = fib(n-1) + fib(n-2)
~~~

Sem caso base, a função se chama para sempre (estouro de pilha / stack overflow).`,
    enun: 'Crie a função recursiva **fib(n: inteiro): inteiro**. Leia n e mostre fib(n).\n\nExemplo: 10 → 55',
    inicial: 'algoritmo "fibonacci"\nvar\n   n: inteiro\n\ninicio\n   leia(n)\n   \nfimalgoritmo',
    sol: 'algoritmo "fibonacci"\nvar\n   n: inteiro\nfuncao fib(k: inteiro): inteiro\ninicio\n   se k < 2 entao\n      retorne k\n   fimse\n   retorne fib(k - 1) + fib(k - 2)\nfimfuncao\ninicio\n   leia(n)\n   escreval(fib(n))\nfimalgoritmo',
    testes: [[10], [0], [1], [15]], req: ['funcao'], dica: 'se k < 2 entao retorne k fimse; depois retorne fib(k - 1) + fib(k - 2)'
  });
  add(6, {
    titulo: 'Ordenação: Bubble Sort', tipo: 'codigo',
    licao: `Ordenar é um dos problemas mais estudados da computação. O **Bubble Sort** (ordenação por bolha) é o mais simples:

Percorra o vetor comparando vizinhos. Se estiverem fora de ordem, **troque** (lembra da variável aux?). Repita isso várias vezes: a cada passada, o maior "borbulha" para o final.

~~~
para i de 1 ate 4 faca
   para j de 1 ate 5 - i faca
      se v[j] > v[j+1] entao
         // troca v[j] com v[j+1]
      fimse
   fimpara
fimpara
~~~

Isso é um **laço aninhado**: um laço dentro de outro.`,
    enun: 'Leia 5 inteiros num vetor, ordene em ordem crescente e mostre-os separados por espaço.\n\nExemplo: 5 3 8 1 4 → 1 3 4 5 8',
    inicial: T('bolha', 'v: vetor[1..5] de inteiro\ni, j, aux: inteiro', ''),
    sol: T('bolha', 'v: vetor[1..5] de inteiro\ni, j, aux: inteiro', 'para i de 1 ate 5 faca\n   leia(v[i])\nfimpara\npara i de 1 ate 4 faca\n   para j de 1 ate 5 - i faca\n      se v[j] > v[j + 1] entao\n         aux <- v[j]\n         v[j] <- v[j + 1]\n         v[j + 1] <- aux\n      fimse\n   fimpara\nfimpara\npara i de 1 ate 5 faca\n   escreva(v[i], " ")\nfimpara'),
    testes: [[5, 3, 8, 1, 4], [1, 2, 3, 4, 5], [9, 7, 5, 3, 1], [2, 2, 1, 1, 0]], dica: 'Use a troca com aux: aux <- v[j]; v[j] <- v[j + 1]; v[j + 1] <- aux'
  });
  add(6, {
    titulo: 'Busca linear', tipo: 'codigo',
    licao: `**Busca linear**: olhar elemento por elemento até achar. Simples e funciona sempre.

Use uma variável para lembrar a posição encontrada (começando em 0 = "não achei") e {{interrompa}} para sair do laço assim que encontrar.`,
    enun: 'Leia 5 inteiros num vetor e depois um valor x. Mostre a posição (1 a 5) da **primeira** ocorrência de x, ou **NAO ENCONTRADO**.',
    inicial: T('busca', 'v: vetor[1..5] de inteiro\ni, x, pos: inteiro', ''),
    sol: T('busca', 'v: vetor[1..5] de inteiro\ni, x, pos: inteiro', 'para i de 1 ate 5 faca\n   leia(v[i])\nfimpara\nleia(x)\npos <- 0\npara i de 1 ate 5 faca\n   se v[i] = x entao\n      pos <- i\n      interrompa\n   fimse\nfimpara\nse pos = 0 entao\n   escreval("NAO ENCONTRADO")\nsenao\n   escreval(pos)\nfimse'),
    testes: [[4, 8, 15, 16, 23, 15], [4, 8, 15, 16, 23, 42], [7, 7, 7, 7, 7, 7]], dica: 'pos <- 0; no laço, se v[i] = x entao pos <- i e interrompa.'
  });
  add(6, {
    titulo: 'PROJETO: Calculadora com menu', tipo: 'codigo', chefe: true,
    licao: `**Projeto final do Portugol.** Você vai juntar tudo: laço, leitura, escolha, decisão e tratamento de erro. É assim que programas reais funcionam: um **laço principal** que espera comandos até o usuário sair.

~~~
repita
   leia(op)
   escolha op
   caso 1
      ...
   fimescolha
ate op = 0
~~~

Planeje antes de digitar! Faça um fluxograma no papel.`,
    enun: 'Faça uma calculadora com menu. Repita:\n- Leia a opção (inteiro). Se for **0**, termine.\n- Senão, leia dois números reais a e b e mostre o resultado:\n  1 = soma, 2 = subtração, 3 = multiplicação, 4 = divisão\n- Na divisão por zero, mostre **ERRO**.\n- Opção inexistente: mostre **OPCAO INVALIDA** (mesmo assim leia a e b antes).\n\nExemplo: entradas 1, 2, 3, 3, 4, 5, 0 → 5 e 20',
    inicial: T('calculadora', 'op: inteiro\na, b: real', ''),
    sol: T('calculadora', 'op: inteiro\na, b: real', 'repita\n   leia(op)\n   se op <> 0 entao\n      leia(a, b)\n      escolha op\n      caso 1\n         escreval(a + b)\n      caso 2\n         escreval(a - b)\n      caso 3\n         escreval(a * b)\n      caso 4\n         se b = 0 entao\n            escreval("ERRO")\n         senao\n            escreval(a / b)\n         fimse\n      outrocaso\n         escreval("OPCAO INVALIDA")\n      fimescolha\n   fimse\nate op = 0'),
    testes: [[1, 2, 3, 3, 4, 5, 0], [4, 9, 2, 4, 1, 0, 0], [2, 10, 4, 7, 1, 1, 0], [0]], dica: 'repita ... ate op = 0. Dentro: leia(op); se op <> 0 entao leia(a, b) e use escolha op.'
  });

  /* ================= DIA 7 ================= */
  add(7, {
    titulo: 'De Portugol para JavaScript', tipo: 'quiz', lang: 'js',
    licao: `Você já sabe **lógica de programação** — a parte mais difícil. Agora é só trocar o vocabulário. JavaScript roda em todo navegador, em servidores (Node.js) e em apps.

~~~js
// Portugol                  JavaScript
// x <- 5                    let x = 5;
// escreval("Oi")            console.log("Oi");
// se x > 3 entao ... fimse  if (x > 3) { ... }
// senao                     } else {
// para i de 1 ate 10 faca   for (let i = 1; i <= 10; i++) {
// enquanto x > 0 faca       while (x > 0) {
// e / ou / nao              && / || / !
// =  (comparar)             ===
// <>                        !==
// mod                       %
// funcao f(n): inteiro      function f(n) { return ...; }
~~~

Diferenças importantes:
- Blocos ficam entre **chaves** em vez de fimse/fimpara
- **Não declara tipo**: {{let}} para variáveis, {{const}} para valores que não mudam
- Vetores (arrays) começam no índice **0**: {{[10, 20, 30][0]}} é 10
- Em JS, {{=}} atribui e {{===}} compara`,
    qs: [
      { q: 'Como se escreve "x <- 10" em JavaScript?', o: ['x <- 10', 'let x = 10;', 'x == 10', 'var x: 10'], a: 1, e: 'let declara a variável e = atribui.' },
      { q: 'Qual o equivalente a "(a > 0) e (b > 0)"?', o: ['a > 0 and b > 0', '(a > 0) && (b > 0)', '(a > 0) || (b > 0)', 'a > 0 & b > 0 fim'], a: 1, e: '&& é o "e" lógico; || é o "ou".' },
      { q: 'Em const nums = [5, 8, 2], quanto vale nums[1]?', o: ['5', '8', '2', 'erro'], a: 1, e: 'Arrays em JS começam em 0: nums[0] = 5, nums[1] = 8.' },
      { q: 'Qual comando substitui escreval?', o: ['print()', 'console.log()', 'echo', 'write()'], a: 1, e: 'console.log mostra valores no console.' }
    ]
  });
  add(7, {
    titulo: 'Sua primeira função JS', tipo: 'js',
    licao: `Em JavaScript quase tudo vira **função**. O jogo testa sua função chamando-a com vários valores:

~~~js
function dobro(n) {
  return n * 2;
}
~~~

Os pontos e vírgulas no fim das linhas são opcionais, mas é bom costume usar.`,
    enun: 'Escreva **function soma(a, b)** que devolve a soma de a e b.',
    inicial: 'function soma(a, b) {\n  \n}',
    sol: 'function soma(a, b) {\n  return a + b;\n}',
    fn: 'soma', testes: [[[2, 3], 5], [[-1, 1], 0], [[10, 0.5], 10.5]], dica: 'return a + b;'
  });
  add(7, {
    titulo: 'if / else', tipo: 'js',
    licao: `~~~js
if (n % 2 === 0) {
  return "PAR";
} else {
  return "IMPAR";
}
~~~

Ou, numa linha, com o **operador ternário**: {{condicao ? valorSim : valorNao}}`,
    enun: 'Escreva **function parOuImpar(n)** que devolve o texto "PAR" ou "IMPAR".',
    inicial: 'function parOuImpar(n) {\n  \n}',
    sol: 'function parOuImpar(n) {\n  return n % 2 === 0 ? "PAR" : "IMPAR";\n}',
    fn: 'parOuImpar', testes: [[[4], 'PAR'], [[7], 'IMPAR'], [[0], 'PAR'], [[-3], 'IMPAR']], dica: 'if (n % 2 === 0) return "PAR"; senão return "IMPAR".'
  });
  add(7, {
    titulo: 'Laço for', tipo: 'js',
    licao: `~~~js
for (let i = 1; i <= n; i++) {
  // i++ é o mesmo que i = i + 1
}
~~~

As três partes: **início**; **condição para continuar**; **incremento**.`,
    enun: 'Escreva **function fatorial(n)** que devolve n! usando um laço for.',
    inicial: 'function fatorial(n) {\n  \n}',
    sol: 'function fatorial(n) {\n  let f = 1;\n  for (let i = 2; i <= n; i++) f *= i;\n  return f;\n}',
    fn: 'fatorial', testes: [[[5], 120], [[0], 1], [[1], 1], [[10], 3628800]], dica: 'let f = 1; for (let i = 1; i <= n; i++) { f = f * i; } return f;'
  });
  add(7, {
    titulo: 'Arrays', tipo: 'js',
    licao: `Arrays em JS são vetores turbinados: crescem sozinhos e têm métodos prontos.

~~~js
const v = [3, 9, 2];
v.length        // 3
v.push(7)       // adiciona no fim
for (const x of v) {  // percorre cada elemento
  console.log(x);
}
~~~

Faça na mão primeiro (com laço). Depois você vai conhecer {{Math.max(...v)}}, mas um sênior sabe o que acontece por baixo.`,
    enun: 'Escreva **function maior(v)** que recebe um array de números e devolve o maior. Use um laço.',
    inicial: 'function maior(v) {\n  \n}',
    sol: 'function maior(v) {\n  let m = v[0];\n  for (const x of v) if (x > m) m = x;\n  return m;\n}',
    fn: 'maior', testes: [[[[3, 9, 2, 7]], 9], [[[-5, -2, -9]], -2], [[[42]], 42]], dica: 'let m = v[0]; for (const x of v) { if (x > m) m = x; } return m;'
  });
  add(7, {
    titulo: 'Strings em JS', tipo: 'js',
    licao: `Strings em JS também podem ser percorridas:

~~~js
for (const letra of "casa") { ... }
"casa".length      // 4
"Casa".toLowerCase()  // "casa"
"aeiou".includes("e") // true
~~~`,
    enun: 'Escreva **function contarVogais(texto)** que devolve quantas vogais (a, e, i, o, u — maiúsculas ou minúsculas) o texto tem.',
    inicial: 'function contarVogais(texto) {\n  \n}',
    sol: 'function contarVogais(texto) {\n  let c = 0;\n  for (const l of texto.toLowerCase()) if ("aeiou".includes(l)) c++;\n  return c;\n}',
    fn: 'contarVogais', testes: [[['programacao'], 5], [['CRATO'], 2], [['xyz'], 0], [['Ola Mundo'], 4]], dica: 'Converta para minúsculas, percorra com for...of e use "aeiou".includes(letra).'
  });
  add(7, {
    titulo: 'Objetos', tipo: 'js',
    licao: `**Objetos** agrupam dados relacionados com nomes (chaves). É como uma ficha:

~~~js
const aluno = { nome: "Ana", notas: [8, 6, 10] };
aluno.nome        // "Ana"
aluno.notas[0]    // 8
~~~

Quase todo dado do mundo real (um usuário, um produto, um pedido) vira um objeto. É a porta de entrada para a **Programação Orientada a Objetos**.`,
    enun: 'Escreva **function resumo(nome, notas)** que devolve um objeto { nome, media, aprovado }, onde media é a média das notas e aprovado é true se media >= 7.',
    inicial: 'function resumo(nome, notas) {\n  \n}',
    sol: 'function resumo(nome, notas) {\n  let s = 0;\n  for (const n of notas) s += n;\n  const media = s / notas.length;\n  return { nome: nome, media: media, aprovado: media >= 7 };\n}',
    fn: 'resumo', testes: [[['Ana', [8, 6, 10]], { nome: 'Ana', media: 8, aprovado: true }], [['Bia', [5, 6]], { nome: 'Bia', media: 5.5, aprovado: false }], [['Caio', [7]], { nome: 'Caio', media: 7, aprovado: true }]], dica: 'Some as notas, divida por notas.length e devolva { nome: nome, media: media, aprovado: media >= 7 }.'
  });
  add(7, {
    titulo: 'filter e map', tipo: 'js',
    licao: `Métodos de array que profissionais usam o tempo todo:

~~~js
const nums = [1, 2, 3, 4];
nums.filter(n => n % 2 === 0)  // [2, 4]  mantém os que passam no teste
nums.map(n => n * 10)          // [10, 20, 30, 40]  transforma cada um
~~~

{{n => n * 10}} é uma **arrow function** (função curta). Esse estilo é a **programação funcional**.`,
    enun: 'Escreva **function aprovados(alunos)** que recebe um array de objetos { nome, media } e devolve um array só com os **nomes** de quem tem media >= 7.',
    inicial: 'function aprovados(alunos) {\n  \n}',
    sol: 'function aprovados(alunos) {\n  return alunos.filter(a => a.media >= 7).map(a => a.nome);\n}',
    fn: 'aprovados', testes: [[[[{ nome: 'Ana', media: 8 }, { nome: 'Bia', media: 5 }, { nome: 'Caio', media: 7 }]], ['Ana', 'Caio']], [[[{ nome: 'Davi', media: 2 }]], []], [[[]], []]], dica: 'alunos.filter(a => a.media >= 7).map(a => a.nome)'
  });
  add(7, {
    titulo: 'PROJETO: Caixa eletrônico', tipo: 'js', chefe: true,
    licao: `**Projeto final do JavaScript.** Programas reais processam listas de eventos e mantêm um **estado** (aqui, o saldo).

Pense antes: o que acontece num saque maior que o saldo? E num valor negativo? Tratar esses casos é o que torna um software confiável.`,
    enun: 'Escreva **function caixa(operacoes)**. Cada operação é um objeto { tipo, valor } com tipo "deposito" ou "saque". Comece com saldo 0 e devolva o saldo final.\n\nRegras:\n- Ignore operações com valor menor ou igual a 0\n- Ignore saques maiores que o saldo atual\n- Ignore tipos desconhecidos',
    inicial: 'function caixa(operacoes) {\n  let saldo = 0;\n  \n  return saldo;\n}',
    sol: 'function caixa(operacoes) {\n  let saldo = 0;\n  for (const op of operacoes) {\n    if (op.valor <= 0) continue;\n    if (op.tipo === "deposito") saldo += op.valor;\n    else if (op.tipo === "saque" && op.valor <= saldo) saldo -= op.valor;\n  }\n  return saldo;\n}',
    fn: 'caixa', testes: [
      [[[{ tipo: 'deposito', valor: 100 }, { tipo: 'saque', valor: 30 }]], 70],
      [[[{ tipo: 'saque', valor: 50 }, { tipo: 'deposito', valor: 20 }]], 20],
      [[[{ tipo: 'deposito', valor: -10 }, { tipo: 'pix', valor: 99 }, { tipo: 'deposito', valor: 5 }]], 5],
      [[[{ tipo: 'deposito', valor: 50 }, { tipo: 'saque', valor: 50 }, { tipo: 'saque', valor: 1 }]], 0]
    ], dica: 'Percorra com for...of. Use continue para pular valores <= 0. Só subtraia no saque se op.valor <= saldo.'
  });

  /* ================= MUNDO SÊNIOR ================= */
  add(8, {
    titulo: 'Complexidade: Big O', tipo: 'quiz', lang: 'js',
    licao: `Um programador sênior não pergunta só "funciona?", mas **"funciona com 1 milhão de dados?"**.

A notação **Big O** descreve como o tempo cresce quando a entrada cresce:
- **O(1)** constante: acessar v[5]
- **O(log n)** logarítmico: busca binária (divide o problema ao meio a cada passo)
- **O(n)** linear: percorrer um array uma vez
- **O(n²)** quadrático: dois laços aninhados (Bubble Sort)

Com n = 1.000.000: O(log n) ≈ 20 passos; O(n) = 1 milhão; O(n²) = 1 trilhão.`,
    qs: [
      { q: 'Qual a complexidade do Bubble Sort que você fez?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 3, e: 'Dois laços aninhados sobre os n elementos: ≈ n × n comparações.' },
      { q: 'A busca binária só funciona se o array estiver…', o: ['Vazio', 'Ordenado', 'Com números pares', 'Com menos de 100 itens'], a: 1, e: 'Ela descarta metade dos dados a cada passo comparando com o meio — só faz sentido se estiver ordenado.' },
      { q: 'Achar o maior de um array com um laço é…', o: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], a: 1, e: 'Você olha cada elemento uma vez.' }
    ]
  });
  add(8, {
    titulo: 'Busca binária', tipo: 'js',
    licao: `Como procurar uma palavra no dicionário: abra no meio. A palavra vem antes? Descarte a metade de cima. Repita.

~~~js
let ini = 0, fim = v.length - 1;
while (ini <= fim) {
  const meio = Math.floor((ini + fim) / 2);
  // compare v[meio] com x e mova ini ou fim
}
~~~`,
    enun: 'Escreva **function buscaBinaria(v, x)**: v é um array **ordenado**. Devolva o índice de x em v, ou -1 se não existir. (Os testes incluem um array de 1 milhão de itens com tempo limitado.)',
    inicial: 'function buscaBinaria(v, x) {\n  \n}',
    sol: 'function buscaBinaria(v, x) {\n  let ini = 0, fim = v.length - 1;\n  while (ini <= fim) {\n    const meio = Math.floor((ini + fim) / 2);\n    if (v[meio] === x) return meio;\n    if (v[meio] < x) ini = meio + 1; else fim = meio - 1;\n  }\n  return -1;\n}',
    fn: 'buscaBinaria', testes: [[[[1, 3, 5, 7, 9, 11], 7], 3], [[[1, 3, 5, 7, 9, 11], 4], -1], [[[2], 2], 0], [[[], 5], -1], [['__BIG__', 777777], 777777]],
    dica: 'Se v[meio] < x, a resposta está à direita: ini = meio + 1. Senão, fim = meio - 1.'
  });
  add(8, {
    titulo: 'Pilha: parênteses balanceados', tipo: 'js',
    licao: `**Estruturas de dados** são formas de organizar informação. Uma **pilha** (stack) funciona como pilha de pratos: o último que entra é o primeiro que sai (LIFO).

~~~js
const pilha = [];
pilha.push("(");   // empilha
pilha.pop();       // desempilha e devolve o topo
~~~

Editores de código usam pilhas para checar se você fechou todos os parênteses — e o próprio computador usa uma pilha para controlar chamadas de função (a "call stack").`,
    enun: 'Escreva **function balanceado(s)** que devolve true se todos os ( [ { em s forem fechados na ordem correta, e false caso contrário. Ignore outros caracteres.\n\nExemplos: "([]{})" → true, "([)]" → false, "((" → false',
    inicial: 'function balanceado(s) {\n  const pilha = [];\n  \n}',
    sol: 'function balanceado(s) {\n  const pilha = [];\n  const par = { ")": "(", "]": "[", "}": "{" };\n  for (const c of s) {\n    if ("([{".includes(c)) pilha.push(c);\n    else if (c in par) { if (pilha.pop() !== par[c]) return false; }\n  }\n  return pilha.length === 0;\n}',
    fn: 'balanceado', testes: [[['([]{})'], true], [['([)]'], false], [['(('], false], [['se (x > 0) { v[1] }'], true], [[')('], false], [[''], true]],
    dica: 'Empilhe ( [ {. Ao ver um fechamento, desempilhe e confira se combina. No fim, a pilha precisa estar vazia.'
  });
  add(8, {
    titulo: 'Memoização', tipo: 'js',
    licao: `O fib recursivo do Dia 6 recalcula os mesmos valores milhões de vezes: é **O(2ⁿ)**. fib(50) levaria horas!

**Memoização**: guardar resultados já calculados num objeto ou Map e reutilizar. Isso é a base da **programação dinâmica**.

~~~js
const memo = {};
function f(n) {
  if (n in memo) return memo[n];
  // ... calcula
  memo[n] = resultado;
  return resultado;
}
~~~`,
    enun: 'Escreva **function fib(n)** que calcule fib(70) em menos de 2 segundos. fib(0) = 0, fib(1) = 1.',
    inicial: 'function fib(n) {\n  \n}',
    sol: 'function fib(n) {\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}',
    fn: 'fib', testes: [[[0], 0], [[1], 1], [[10], 55], [[50], 12586269025], [[70], 190392490709135]],
    dica: 'Use memoização (um objeto memo) ou um laço guardando só os dois últimos valores.'
  });
  add(8, {
    titulo: 'Hash map: frequência de palavras', tipo: 'js',
    licao: `Um **hash map** (em JS, um objeto ou Map) encontra um valor pela chave em O(1). É uma das ferramentas mais usadas em entrevistas e no dia a dia.

~~~js
const cont = {};
cont["casa"] = (cont["casa"] || 0) + 1;
~~~

{{texto.split(" ")}} quebra um texto em palavras.`,
    enun: 'Escreva **function frequencia(texto)** que devolve um objeto com quantas vezes cada palavra aparece. Converta para minúsculas e ignore espaços extras.\n\nExemplo: "o rato e o Gato" → { o: 2, rato: 1, e: 1, gato: 1 }',
    inicial: 'function frequencia(texto) {\n  const cont = {};\n  \n  return cont;\n}',
    sol: 'function frequencia(texto) {\n  const cont = {};\n  for (const p of texto.toLowerCase().split(" ")) if (p) cont[p] = (cont[p] || 0) + 1;\n  return cont;\n}',
    fn: 'frequencia', testes: [[['o rato e o Gato'], { o: 2, rato: 1, e: 1, gato: 1 }], [['  ola   ola '], { ola: 2 }], [[''], {}]],
    dica: 'texto.toLowerCase().split(" "), pule strings vazias, e use cont[p] = (cont[p] || 0) + 1.'
  });
  add(8, {
    titulo: 'Git e trabalho em equipe', tipo: 'quiz',
    licao: `**Git** é o sistema de controle de versão usado por praticamente todas as empresas. Ele guarda o histórico de cada mudança.

- **commit**: uma "foto" salva do código com uma mensagem
- **branch**: uma linha paralela de trabalho (testar uma ideia sem estragar a principal)
- **merge**: juntar uma branch na outra
- **push / pull**: enviar / baixar mudanças de um servidor (GitHub, GitLab)
- **pull request**: pedir que colegas revisem sua mudança antes do merge (**code review**)

Comandos do dia a dia:
~~~
git status
git add arquivo.js
git commit -m "Corrige cálculo da média"
git push
~~~`,
    qs: [
      { q: 'O que é um commit?', o: ['Um erro', 'Um registro salvo do estado do código, com mensagem', 'Um servidor', 'Uma linguagem'], a: 1, e: 'Commits formam o histórico do projeto e permitem voltar no tempo.' },
      { q: 'Para testar uma ideia sem mexer na versão principal, você cria…', o: ['Um commit', 'Uma branch', 'Um push', 'Um bug'], a: 1, e: 'Branches isolam o trabalho até ele estar pronto para o merge.' },
      { q: 'Para que serve o code review (revisão de código)?', o: ['Deixar o código mais lento', 'Colegas encontrarem problemas e compartilharem conhecimento antes do merge', 'Apagar o histórico', 'Compilar'], a: 1, e: 'Revisar e ser revisado é uma das maiores fontes de aprendizado de um dev.' }
    ]
  });
  add(8, {
    titulo: 'Testes e código limpo', tipo: 'quiz',
    licao: `Você passou a semana sendo corrigido por **testes automatizados** — é exatamente assim no mercado.

- **Teste unitário**: verifica uma função isolada (como os deste jogo)
- **TDD** (Test-Driven Development): escreve o teste **antes** do código
- **Refatorar**: melhorar a estrutura do código sem mudar o que ele faz

Princípios de código limpo:
- Nomes que explicam: {{calcularMedia}}, não {{cm}}
- Funções pequenas que fazem **uma** coisa
- **DRY**: não repita código
- **KISS**: mantenha simples
- Trate os casos-limite (lista vazia, zero, negativo)`,
    qs: [
      { q: 'No TDD, o que vem primeiro?', o: ['O código', 'O teste', 'O deploy', 'A documentação'], a: 1, e: 'Escreve o teste (que falha), depois o código mínimo que passa, depois refatora.' },
      { q: 'Refatorar significa…', o: ['Adicionar funcionalidades', 'Melhorar a estrutura sem mudar o comportamento', 'Apagar o projeto', 'Mudar de linguagem'], a: 1, e: 'Os testes garantem que o comportamento continua igual depois da refatoração.' },
      { q: 'Qual nome de função é melhor?', o: ['f2', 'fazTudo', 'calcularFrete', 'x'], a: 2, e: 'O nome diz exatamente o que a função faz.' }
    ]
  });
  add(8, {
    titulo: 'Web, APIs e banco de dados', tipo: 'quiz',
    licao: `Como um app de verdade funciona:

- **Front-end**: o que roda no navegador/celular — HTML (estrutura), CSS (aparência), JavaScript (comportamento)
- **Back-end**: o servidor, que guarda dados e regras (Node.js, Python, Java, PHP…)
- **API**: o "cardápio" de pedidos que o front pode fazer ao back, geralmente via **HTTP**: GET (buscar), POST (criar), PUT (atualizar), DELETE (apagar)
- Códigos HTTP: **200** OK, **404** não encontrado, **500** erro no servidor
- **Banco de dados**: onde os dados moram. Os relacionais usam **SQL**:

~~~
SELECT nome FROM alunos WHERE media >= 7;
~~~`,
    qs: [
      { q: 'Qual parte cuida da aparência de uma página?', o: ['HTML', 'CSS', 'SQL', 'Git'], a: 1, e: 'HTML estrutura, CSS estiliza, JS dá comportamento.' },
      { q: 'O código HTTP 404 significa…', o: ['Tudo certo', 'Não encontrado', 'Erro no servidor', 'Sem internet'], a: 1, e: '404 = o recurso pedido não existe.' },
      { q: 'O que faz: SELECT nome FROM alunos WHERE media >= 7;', o: ['Apaga alunos', 'Lista os nomes dos alunos com média 7 ou mais', 'Cria a tabela alunos', 'Atualiza as médias'], a: 1, e: 'SELECT busca; FROM diz a tabela; WHERE filtra.' },
      { q: 'Para criar um novo usuário via API, o método HTTP típico é…', o: ['GET', 'POST', 'DELETE', 'PING'], a: 1, e: 'POST cria; GET só lê.' }
    ]
  });
  add(8, {
    titulo: 'Paradigmas e arquitetura', tipo: 'quiz',
    licao: `**Paradigmas** são estilos de programar:
- **Estruturado/imperativo**: sequência, decisão e repetição (tudo o que você fez em Portugol)
- **Orientado a objetos (POO)**: classes e objetos com dados + comportamentos. Pilares: encapsulamento, herança, polimorfismo, abstração
- **Funcional**: funções puras, sem alterar estado (map, filter)

O que faz um **sênior** não é saber mais comandos, é:
- Escolher a solução mais **simples** que resolve
- Pensar em **trade-offs** (rapidez × legibilidade × custo)
- Projetar sistemas que outras pessoas conseguem manter
- Ensinar e revisar o código do time`,
    qs: [
      { q: 'Em POO, "encapsulamento" significa…', o: ['Esconder detalhes internos e expor só o necessário', 'Copiar código', 'Rodar mais rápido', 'Usar só funções'], a: 0, e: 'O objeto protege seus dados e oferece métodos para usá-los.' },
      { q: 'Uma função pura…', o: ['Sempre devolve o mesmo resultado para a mesma entrada e não altera nada fora dela', 'Não tem parâmetros', 'Só usa números', 'Não tem return'], a: 0, e: 'Funções puras são fáceis de testar e de entender.' },
      { q: 'O que mais diferencia um sênior de um júnior?', o: ['Digitar mais rápido', 'Decorar mais comandos', 'Julgamento: escolher soluções simples, ver trade-offs e ajudar o time', 'Usar só uma linguagem'], a: 2, e: 'Senioridade é sobre decisões e impacto, não sobre sintaxe.' }
    ]
  });
  add(8, {
    titulo: 'CHEFÃO: números romanos', tipo: 'js', chefe: true,
    licao: `**O chefão final.** Sem lição nova: só você, um problema e tudo o que aprendeu.

Antes de digitar, use as ferramentas manuais: descreva o algoritmo em português, faça um teste de mesa com 1994 e só então codifique.

Pista de estratégia: uma tabela de valores do maior para o menor, incluindo os casos especiais (900 = CM, 400 = CD, 90 = XC, 40 = XL, 9 = IX, 4 = IV).`,
    enun: 'Escreva **function romano(n)** que converte um inteiro de 1 a 3999 para algarismos romanos.\n\nExemplos: 4 → "IV", 9 → "IX", 1994 → "MCMXCIV"',
    inicial: 'function romano(n) {\n  \n}',
    sol: 'function romano(n) {\n  const t = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];\n  let r = "";\n  for (const [v, s] of t) while (n >= v) { r += s; n -= v; }\n  return r;\n}',
    fn: 'romano', testes: [[[1], 'I'], [[4], 'IV'], [[9], 'IX'], [[58], 'LVIII'], [[1994], 'MCMXCIV'], [[3999], 'MMMCMXCIX'], [[2026], 'MMXXVI']],
    dica: 'Percorra a tabela [valor, símbolo] do maior para o menor; enquanto n >= valor, acrescente o símbolo e subtraia.'
  });

  /* ================= GLOSSÁRIO ================= */
  const GLOSSARIO = [
    ['Algoritmo', 'Sequência finita e ordenada de passos que resolve um problema.'],
    ['Programa', 'Algoritmo escrito numa linguagem que o computador executa.'],
    ['Linguagem de programação', 'Conjunto de regras (sintaxe) e significados (semântica) para escrever programas. Ex.: JavaScript, Python, C, Java.'],
    ['Portugol / pseudocódigo', 'Português estruturado usado para aprender lógica sem as complicações de uma linguagem real.'],
    ['Sintaxe', 'A "gramática" da linguagem: como escrever os comandos. Erro de sintaxe impede o programa de rodar.'],
    ['Semântica', 'O significado do que foi escrito: o que o comando realmente faz.'],
    ['Compilador', 'Traduz o código inteiro para linguagem de máquina antes de executar (C, Go, Rust).'],
    ['Interpretador', 'Lê e executa o código linha a linha (Python, JavaScript). Este jogo tem um interpretador de Portugol.'],
    ['Variável', 'Espaço na memória com nome, que guarda um valor que pode mudar.'],
    ['Constante', 'Valor com nome que não muda durante o programa (em JS: const).'],
    ['Tipo de dado', 'O tipo de valor que uma variável guarda: inteiro, real, texto (string), lógico (booleano).'],
    ['Atribuição', 'Guardar um valor numa variável: x <- 5 (Portugol), x = 5 (JS).'],
    ['Expressão', 'Combinação de valores, variáveis e operadores que resulta em um valor: (a + b) / 2.'],
    ['Operador lógico', 'e, ou, nao (&&, ||, ! em JS). Combinam condições.'],
    ['Booleano', 'Valor lógico: verdadeiro ou falso. Homenagem a George Boole.'],
    ['Estrutura sequencial', 'Comandos executados um após o outro, de cima para baixo.'],
    ['Estrutura condicional', 'Desvio de caminho conforme uma condição: se/senao, escolha (if/else, switch).'],
    ['Laço / loop', 'Estrutura de repetição: para, enquanto, repita (for, while, do-while).'],
    ['Iteração', 'Cada volta de um laço.'],
    ['Laço infinito', 'Laço cuja condição nunca fica falsa. Bug clássico.'],
    ['Contador', 'Variável que soma 1 a cada ocorrência: cont <- cont + 1.'],
    ['Acumulador', 'Variável que acumula valores: soma <- soma + x.'],
    ['Vetor / array', 'Variável com várias posições indexadas, todas do mesmo tipo (em JS, podem variar).'],
    ['Matriz', 'Vetor com duas dimensões (linhas e colunas): m[2, 3].'],
    ['Índice', 'Posição de um elemento no vetor. Em Portugol costuma começar em 1; em JS, em 0.'],
    ['String', 'Texto: sequência de caracteres.'],
    ['Concatenação', 'Juntar textos: "Bom" + " dia".'],
    ['Função', 'Subprograma que recebe parâmetros e devolve um valor.'],
    ['Procedimento', 'Subprograma que executa ações sem devolver valor.'],
    ['Parâmetro / argumento', 'Parâmetro é a variável na definição da função; argumento é o valor passado na chamada.'],
    ['Retorno', 'Valor que a função devolve (retorne / return).'],
    ['Escopo', 'Região do código onde uma variável existe (global ou local).'],
    ['Recursão', 'Função que chama a si mesma. Precisa de caso base.'],
    ['Pilha de chamadas', 'Estrutura que o computador usa para controlar as funções em execução. Estoura com recursão sem fim (stack overflow).'],
    ['Teste de mesa', 'Simular a execução no papel, anotando o valor das variáveis a cada passo.'],
    ['Fluxograma', 'Representação gráfica do algoritmo com formas padronizadas.'],
    ['Bug', 'Erro no programa. Pode ser de sintaxe, de execução ou de lógica.'],
    ['Depuração / debug', 'Processo de encontrar e corrigir bugs.'],
    ['Caso-limite', 'Entrada extrema que costuma quebrar programas: zero, negativo, lista vazia, valor máximo.'],
    ['Complexidade (Big O)', 'Como o tempo ou a memória crescem com o tamanho da entrada: O(1), O(log n), O(n), O(n²).'],
    ['Estrutura de dados', 'Forma de organizar dados: array, pilha, fila, lista ligada, árvore, grafo, hash map.'],
    ['Pilha (stack)', 'Último a entrar, primeiro a sair (LIFO).'],
    ['Fila (queue)', 'Primeiro a entrar, primeiro a sair (FIFO).'],
    ['Hash map / dicionário', 'Estrutura chave → valor com busca muito rápida.'],
    ['Objeto', 'Conjunto de dados (propriedades) e comportamentos (métodos) com nome.'],
    ['POO', 'Programação Orientada a Objetos: encapsulamento, herança, polimorfismo e abstração.'],
    ['Paradigma', 'Estilo de programar: imperativo, orientado a objetos, funcional.'],
    ['Biblioteca', 'Código pronto que você chama quando quer (ex.: uma biblioteca de gráficos).'],
    ['Framework', 'Estrutura pronta que chama o seu código e dita a organização do projeto (ex.: React, Django).'],
    ['API', 'Interface que define como um programa pede coisas a outro.'],
    ['HTTP', 'Protocolo da web. Métodos GET, POST, PUT, DELETE; códigos 200, 404, 500.'],
    ['Front-end / back-end', 'O que roda no navegador ou app / o que roda no servidor.'],
    ['Banco de dados', 'Sistema que guarda dados de forma organizada. SQL é a linguagem dos bancos relacionais.'],
    ['Git', 'Sistema de controle de versão: commits, branches, merges.'],
    ['IDE / editor', 'Programa para escrever código: VS Code, Portugol Studio, VisuAlg.'],
    ['Terminal', 'Interface de texto para dar comandos ao computador (ls, cd, git, node).'],
    ['Teste automatizado', 'Código que verifica se outro código funciona. Unitário, integração, ponta a ponta.'],
    ['Refatoração', 'Melhorar a estrutura do código sem mudar seu comportamento.'],
    ['Deploy', 'Colocar o software no ar para os usuários.']
  ];

  G.TRILHA = { DIAS, FASES: F, GLOSSARIO };
})(typeof window !== 'undefined' ? window : globalThis);
