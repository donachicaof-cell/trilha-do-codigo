/* Trilha Avançada — parte 1: Portugol avançado, JavaScript profissional, estruturas de dados,
   algoritmos avançados e programação assíncrona. */
(function (G) {
  const { DIAS, FASES } = G.TRILHA;
  const R = String.raw;
  const T = (nome, vars, corpo) => `algoritmo "${nome}"\nvar\n${vars ? '   ' + vars.split('\n').join('\n   ') + '\n' : ''}inicio\n${corpo ? '   ' + corpo.split('\n').join('\n   ') + '\n' : '   \n'}fimalgoritmo`;
  let k = FASES.filter(f => f.dia >= 9).length;
  const add = (dia, o) => FASES.push(Object.assign({ dia, id: 'a' + (++k) }, o));

  DIAS.push(
    { n: 9, nome: 'Portugol avançado', sub: 'Matrizes, bases numéricas, CPF, recursão clássica e o jogo da velha' },
    { n: 10, nome: 'JavaScript profissional', sub: 'Escopo, closures, funções de alta ordem, imutabilidade, erros, regex e classes' },
    { n: 11, nome: 'Estruturas de dados', sub: 'Lista ligada, pilha, fila, hash, árvore, heap, trie e cache LRU' },
    { n: 12, nome: 'Algoritmos avançados', sub: 'Merge sort, janela deslizante, BFS, DFS, Dijkstra, grafos, programação dinâmica e backtracking' },
    { n: 13, nome: 'Assíncrono e concorrência', sub: 'Event loop, Promises, async/await, retry, debounce e limite de concorrência' }
  );

  /* ================= A1 — PORTUGOL AVANÇADO ================= */
  add(9, {
    titulo: 'Matrizes', tipo: 'quiz',
    licao: R`Uma **matriz** é um vetor com duas dimensões: linhas e colunas, como uma planilha ou um tabuleiro.

~~~
var
   m: vetor[1..3, 1..3] de inteiro
inicio
   m[2, 3] <- 7      // linha 2, coluna 3
~~~

Para percorrer uma matriz usamos **dois laços aninhados**: o de fora anda pelas linhas e o de dentro pelas colunas.

~~~
para i de 1 ate 3 faca
   para j de 1 ate 3 faca
      escreva(m[i, j], " ")
   fimpara
   escreval("")
fimpara
~~~

A **diagonal principal** são as posições em que linha = coluna: m[1,1], m[2,2], m[3,3]. Imagens digitais, planilhas, mapas de jogos e tabuleiros são matrizes.`,
    qs: [
      { q: 'Em m: vetor[1..4, 1..5] de real, quantos valores cabem?', o: ['9', '20', '45', '5'], a: 1, e: '4 linhas × 5 colunas = 20 posições.' },
      { q: 'm[3, 1] é…', o: ['Linha 1, coluna 3', 'Linha 3, coluna 1', 'O terceiro valor do vetor', 'Um erro'], a: 1, e: 'O primeiro índice é a linha; o segundo, a coluna.' },
      { q: 'Quais posições formam a diagonal principal de uma matriz 3×3?', o: ['m[1,3], m[2,2], m[3,1]', 'm[1,1], m[2,2], m[3,3]', 'm[1,1], m[1,2], m[1,3]', 'Só m[3,3]'], a: 1, e: 'Na principal, linha = coluna. A outra (m[1,3], m[2,2], m[3,1]) é a diagonal secundária: linha + coluna = 4.' },
      { q: 'Uma foto de 1000 × 800 pixels guardada numa matriz tem quantas posições?', o: ['1800', '800 mil', '1 milhão', '8 mil'], a: 1, e: '1000 × 800 = 800.000 pixels.' }
    ]
  });
  add(9, {
    titulo: 'Soma da diagonal', tipo: 'codigo',
    licao: R`Para ler uma matriz inteira, use dois laços: o de fora para as linhas e o de dentro para as colunas. Assim os valores entram "linha por linha".

Para a diagonal principal basta **um** laço, porque linha e coluna são iguais: {{m[i, i]}}.`,
    enun: 'Leia uma matriz 3×3 de inteiros (linha por linha) e mostre a soma da diagonal principal.\n\nExemplo: 1 2 3 / 4 5 6 / 7 8 9 → 15',
    inicial: T('diagonal', 'm: vetor[1..3, 1..3] de inteiro\ni, j, soma: inteiro', ''),
    sol: T('diagonal', 'm: vetor[1..3, 1..3] de inteiro\ni, j, soma: inteiro', 'para i de 1 ate 3 faca\n   para j de 1 ate 3 faca\n      leia(m[i, j])\n   fimpara\nfimpara\nsoma <- 0\npara i de 1 ate 3 faca\n   soma <- soma + m[i, i]\nfimpara\nescreval(soma)'),
    testes: [[1, 2, 3, 4, 5, 6, 7, 8, 9], [2, 9, 9, 9, 3, 9, 9, 9, 4], [-1, 0, 0, 0, -1, 0, 0, 0, -1]], dica: 'Leia com dois laços (i e j). Depois some m[i, i] para i de 1 a 3.'
  });
  add(9, {
    titulo: 'Matriz transposta', tipo: 'codigo',
    licao: R`A **transposta** de uma matriz troca linhas por colunas: a linha 1 vira a coluna 1. Em vez de criar outra matriz, basta inverter a ordem dos laços na hora de mostrar: o laço de fora passa a andar pelas **colunas**.

~~~
para j de 1 ate 3 faca        // colunas por fora
   para i de 1 ate 2 faca     // linhas por dentro
      escreva(m[i, j], " ")
   fimpara
   escreval("")
fimpara
~~~`,
    enun: 'Leia uma matriz 2×3 (2 linhas e 3 colunas) e mostre a transposta, que é 3×2: cada linha numa linha da tela, com os valores separados por espaço.\n\nExemplo: 1 2 3 / 4 5 6 → 1 4 / 2 5 / 3 6',
    inicial: T('transposta', 'm: vetor[1..2, 1..3] de inteiro\ni, j: inteiro', ''),
    sol: T('transposta', 'm: vetor[1..2, 1..3] de inteiro\ni, j: inteiro', 'para i de 1 ate 2 faca\n   para j de 1 ate 3 faca\n      leia(m[i, j])\n   fimpara\nfimpara\npara j de 1 ate 3 faca\n   para i de 1 ate 2 faca\n      escreva(m[i, j], " ")\n   fimpara\n   escreval("")\nfimpara'),
    testes: [[1, 2, 3, 4, 5, 6], [7, 0, -1, 2, 8, 5]], dica: 'Leia normalmente (i por fora, j por dentro). Para mostrar, coloque j por fora e i por dentro.'
  });
  add(9, {
    titulo: 'Decimal para binário', tipo: 'codigo',
    licao: R`O computador guarda tudo em **binário** (base 2): só 0 e 1. Cada posição vale o dobro da anterior: 1, 2, 4, 8, 16…

**1010** em binário = 8 + 0 + 2 + 0 = **10** em decimal.

Para converter de decimal para binário: divida por 2 repetidamente e guarde os **restos**. Lidos de trás para frente, eles formam o número.

10 ÷ 2 = 5 resto **0** → 5 ÷ 2 = 2 resto **1** → 2 ÷ 2 = 1 resto **0** → 1 ÷ 2 = 0 resto **1** → lendo de baixo para cima: **1010**

Dica de Portugol: {{numpcarac(x)}} transforma um número em texto, e {{texto <- novo + texto}} coloca algo **na frente**.`,
    enun: 'Leia um inteiro n (0 ou maior) e mostre-o em binário.\n\nExemplos: 10 → 1010, 0 → 0, 255 → 11111111',
    inicial: T('binario', 'n: inteiro\nr: caractere', 'leia(n)\n'),
    sol: T('binario', 'n: inteiro\nr: caractere', 'leia(n)\nse n = 0 entao\n   r <- "0"\nsenao\n   r <- ""\n   enquanto n > 0 faca\n      r <- numpcarac(n mod 2) + r\n      n <- n div 2\n   fimenquanto\nfimse\nescreval(r)'),
    testes: [[10], [0], [255], [1], [6], [1024]], dica: 'Enquanto n > 0: r <- numpcarac(n mod 2) + r e n <- n div 2. Trate o 0 separadamente.'
  });
  add(9, {
    titulo: 'MDC: o algoritmo de Euclides', tipo: 'codigo',
    licao: R`O **algoritmo de Euclides** tem mais de 2.300 anos e ainda é usado em criptografia. Ele calcula o maior divisor comum (MDC) com uma ideia simples:

- mdc(a, 0) = a
- mdc(a, b) = mdc(b, a mod b)

Exemplo: mdc(48, 18) = mdc(18, 12) = mdc(12, 6) = mdc(6, 0) = **6**.

É uma definição **recursiva**: perfeita para uma função que chama a si mesma.`,
    enun: 'Crie a função recursiva **mdc(a, b: inteiro): inteiro**. Leia dois números e mostre o MDC deles.\n\nExemplo: 48 e 18 → 6',
    inicial: 'algoritmo "euclides"\nvar\n   x, y: inteiro\n\n// funcao mdc aqui\n\ninicio\n   leia(x, y)\n   \nfimalgoritmo',
    sol: 'algoritmo "euclides"\nvar\n   x, y: inteiro\nfuncao mdc(a, b: inteiro): inteiro\ninicio\n   se b = 0 entao\n      retorne a\n   fimse\n   retorne mdc(b, a mod b)\nfimfuncao\ninicio\n   leia(x, y)\n   escreval(mdc(x, y))\nfimalgoritmo',
    testes: [[48, 18], [17, 5], [100, 75], [7, 0], [1071, 462]], req: ['funcao'], dica: 'se b = 0 entao retorne a fimse; retorne mdc(b, a mod b)'
  });
  add(9, {
    titulo: 'Validar CPF de verdade', tipo: 'codigo',
    licao: R`Os dois últimos dígitos do CPF são **dígitos verificadores**: são calculados a partir dos 9 primeiros para detectar erros de digitação. Esse é o algoritmo oficial:

1. **1º dígito**: multiplique os 9 primeiros dígitos por 10, 9, 8, …, 2 e some. Calcule resto = soma mod 11. Se resto < 2, o dígito é 0; senão, é 11 − resto.
2. **2º dígito**: o mesmo, mas com os 10 primeiros dígitos e pesos 11, 10, …, 2.
3. CPFs com todos os dígitos iguais (111.111.111-11) são inválidos.

Para pegar o dígito da posição i do texto: {{caracpnum(copia(cpf, i, 1))}}.

Validações como essa (CNPJ, cartão de crédito, código de barras) aparecem em quase todo sistema brasileiro.`,
    enun: 'Leia um CPF com 11 dígitos, só números (ex: 52998224725), e escreva **VALIDO** ou **INVALIDO**.',
    inicial: T('cpf', 'cpf: caractere\ni, soma, resto, d1, d2: inteiro', 'leia(cpf)\n'),
    sol: 'algoritmo "cpf"\nvar\n   cpf: caractere\n   i, soma, resto, d1, d2: inteiro\n   iguais: logico\nfuncao dig(p: inteiro): inteiro\ninicio\n   retorne int(caracpnum(copia(cpf, p, 1)))\nfimfuncao\ninicio\n   leia(cpf)\n   iguais <- verdadeiro\n   para i de 2 ate 11 faca\n      se copia(cpf, i, 1) <> copia(cpf, 1, 1) entao\n         iguais <- falso\n      fimse\n   fimpara\n   soma <- 0\n   para i de 1 ate 9 faca\n      soma <- soma + dig(i) * (11 - i)\n   fimpara\n   resto <- soma mod 11\n   se resto < 2 entao\n      d1 <- 0\n   senao\n      d1 <- 11 - resto\n   fimse\n   soma <- 0\n   para i de 1 ate 10 faca\n      soma <- soma + dig(i) * (12 - i)\n   fimpara\n   resto <- soma mod 11\n   se resto < 2 entao\n      d2 <- 0\n   senao\n      d2 <- 11 - resto\n   fimse\n   se (compr(cpf) = 11) e (nao iguais) e (d1 = dig(10)) e (d2 = dig(11)) entao\n      escreval("VALIDO")\n   senao\n      escreval("INVALIDO")\n   fimse\nfimalgoritmo',
    testes: [['52998224725'], ['52998224726'], ['11144477735'], ['11111111111'], ['12345678909'], ['12345678900']],
    dica: 'Calcule d1 com pesos (11 - i) para i de 1 a 9, e d2 com pesos (12 - i) para i de 1 a 10. Compare com os dígitos 10 e 11.'
  });
  add(9, {
    titulo: 'Torre de Hanói', tipo: 'codigo',
    licao: R`Na **Torre de Hanói**, você move n discos do pino A para o pino C, um por vez, nunca colocando um disco maior sobre um menor.

A solução recursiva é elegante:
1. Leve n−1 discos de A para B (usando C como apoio)
2. Leve o maior disco de A para C
3. Leve os n−1 discos de B para C (usando A como apoio)

O número de movimentos é 2ⁿ − 1. Com 64 discos, levaria mais de 500 bilhões de anos movendo um por segundo: é o exemplo clássico de crescimento **exponencial**.

Procedimentos também podem receber vários parâmetros: {{procedimento hanoi(k: inteiro; origem, destino, aux: caractere)}}.`,
    enun: 'Leia n e mostre os movimentos para levar n discos do pino A para o pino C, usando B como auxiliar, um por linha, no formato **A -> C**.\n\nExemplo com n = 2: A -> B / A -> C / B -> C',
    inicial: 'algoritmo "hanoi"\nvar\n   n: inteiro\n\n// procedimento hanoi aqui\n\ninicio\n   leia(n)\n   \nfimalgoritmo',
    sol: 'algoritmo "hanoi"\nvar\n   n: inteiro\nprocedimento hanoi(k: inteiro; origem, destino, aux: caractere)\ninicio\n   se k > 0 entao\n      hanoi(k - 1, origem, aux, destino)\n      escreval(origem, " -> ", destino)\n      hanoi(k - 1, aux, destino, origem)\n   fimse\nfimprocedimento\ninicio\n   leia(n)\n   hanoi(n, "A", "C", "B")\nfimalgoritmo',
    testes: [[1], [2], [3], [4]], req: ['procedimento'], dica: 'se k > 0: hanoi(k - 1, origem, aux, destino); escreval(origem, " -> ", destino); hanoi(k - 1, aux, destino, origem)'
  });
  add(9, {
    titulo: 'Ordenação por seleção', tipo: 'prever',
    licao: R`A **ordenação por seleção** procura o menor elemento do trecho que falta e o troca com a primeira posição desse trecho. Depois repete a partir da próxima posição.

Faça o **teste de mesa** com o vetor 4 1 3 2: anote o vetor depois de cada volta do laço de fora e conte quantas trocas de verdade acontecem (só conta quando menor <> i).`,
    codigo: T('selecao', 'v: vetor[1..4] de inteiro\ni, j, menor, aux, trocas: inteiro', 'v[1] <- 4\nv[2] <- 1\nv[3] <- 3\nv[4] <- 2\ntrocas <- 0\npara i de 1 ate 3 faca\n   menor <- i\n   para j de i + 1 ate 4 faca\n      se v[j] < v[menor] entao\n         menor <- j\n      fimse\n   fimpara\n   se menor <> i entao\n      aux <- v[i]\n      v[i] <- v[menor]\n      v[menor] <- aux\n      trocas <- trocas + 1\n   fimse\nfimpara\npara i de 1 ate 4 faca\n   escreva(v[i], " ")\nfimpara\nescreval("")\nescreval("trocas: ", trocas)')
  });
  add(9, {
    titulo: 'Busca binária em Portugol', tipo: 'codigo',
    licao: R`Você fez a busca binária em JavaScript no Mundo Sênior. Agora, em Portugol, com índices começando em 1:

- ini <- 1, fim <- n
- enquanto ini <= fim: meio <- (ini + fim) div 2
- se v[meio] = x: achou
- se v[meio] < x: a resposta está à direita (ini <- meio + 1)
- senão: está à esquerda (fim <- meio - 1)

A cada volta, metade do vetor é descartada: com 1 milhão de itens, bastam cerca de 20 comparações.`,
    enun: 'Leia 8 números em **ordem crescente** e depois um valor x. Use busca binária para mostrar a posição de x (de 1 a 8) ou **NAO ENCONTRADO**.',
    inicial: T('binaria', 'v: vetor[1..8] de inteiro\ni, x, ini, fim, meio, pos: inteiro', ''),
    sol: T('binaria', 'v: vetor[1..8] de inteiro\ni, x, ini, fim, meio, pos: inteiro', 'para i de 1 ate 8 faca\n   leia(v[i])\nfimpara\nleia(x)\nini <- 1\nfim <- 8\npos <- 0\nenquanto (ini <= fim) e (pos = 0) faca\n   meio <- (ini + fim) div 2\n   se v[meio] = x entao\n      pos <- meio\n   senao\n      se v[meio] < x entao\n         ini <- meio + 1\n      senao\n         fim <- meio - 1\n      fimse\n   fimse\nfimenquanto\nse pos = 0 entao\n   escreval("NAO ENCONTRADO")\nsenao\n   escreval(pos)\nfimse'),
    testes: [[2, 4, 6, 8, 10, 12, 14, 16, 12], [2, 4, 6, 8, 10, 12, 14, 16, 5], [1, 2, 3, 4, 5, 6, 7, 8, 1], [1, 2, 3, 4, 5, 6, 7, 8, 8], [10, 20, 30, 40, 50, 60, 70, 80, 90]],
    dica: 'Use ini, fim e meio <- (ini + fim) div 2. Pare quando achar (pos <> 0) ou quando ini > fim.'
  });
  add(9, {
    titulo: 'CHEFÃO: jogo da velha', tipo: 'codigo', chefe: true,
    licao: R`**Chefão do Portugol avançado.** Você vai ler um tabuleiro de jogo da velha numa matriz de caracteres e descobrir quem venceu.

São 8 jeitos de vencer: 3 linhas, 3 colunas e 2 diagonais. Use um laço para testar linhas e colunas juntas, e depois as diagonais.

Cuidado com o caso-limite: três casas vazias ("-") alinhadas não são vitória de ninguém.`,
    enun: 'Leia o tabuleiro 3×3 linha por linha, cada casa com **X**, **O** ou **-** (vazia). Escreva **X** ou **O** se alguém fez uma linha, coluna ou diagonal, ou **NINGUEM**.',
    inicial: T('velha', 't: vetor[1..3, 1..3] de caractere\ni, j: inteiro\nvenc: caractere', ''),
    sol: T('velha', 't: vetor[1..3, 1..3] de caractere\ni, j: inteiro\nvenc: caractere', 'para i de 1 ate 3 faca\n   para j de 1 ate 3 faca\n      leia(t[i, j])\n   fimpara\nfimpara\nvenc <- "NINGUEM"\npara i de 1 ate 3 faca\n   se (t[i, 1] <> "-") e (t[i, 1] = t[i, 2]) e (t[i, 2] = t[i, 3]) entao\n      venc <- t[i, 1]\n   fimse\n   se (t[1, i] <> "-") e (t[1, i] = t[2, i]) e (t[2, i] = t[3, i]) entao\n      venc <- t[1, i]\n   fimse\nfimpara\nse (t[2, 2] <> "-") e (((t[1, 1] = t[2, 2]) e (t[2, 2] = t[3, 3])) ou ((t[1, 3] = t[2, 2]) e (t[2, 2] = t[3, 1]))) entao\n   venc <- t[2, 2]\nfimse\nescreval(venc)'),
    testes: [['X', 'X', 'X', 'O', 'O', '-', '-', '-', '-'], ['O', 'X', '-', 'O', 'X', '-', 'O', '-', 'X'], ['X', 'O', '-', 'O', 'X', '-', '-', '-', 'X'], ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'], ['-', '-', 'O', '-', 'O', '-', 'O', 'X', 'X'], ['-', '-', '-', '-', '-', '-', '-', '-', '-']],
    dica: 'No laço i de 1 a 3, teste a linha i (t[i,1], t[i,2], t[i,3]) e a coluna i (t[1,i], t[2,i], t[3,i]). Depois as duas diagonais, que passam por t[2,2].'
  });

  /* ================= A2 — JAVASCRIPT PROFISSIONAL ================= */
  add(10, {
    titulo: 'Escopo, tipos e referências', tipo: 'quiz', lang: 'js',
    licao: R`- {{const}}: não pode ser reatribuída (mas o **conteúdo** de um objeto const pode mudar!)
- {{let}}: pode mudar; só existe dentro do bloco { } onde foi criada (escopo de bloco)
- {{var}}: o jeito antigo, com escopo de função e "hoisting". Evite.

**Primitivos** (number, string, boolean, null, undefined, bigint, symbol) são copiados por **valor**. **Objetos** (incluindo arrays e funções) são copiados por **referência**: duas variáveis podem apontar para o mesmo objeto.

~~~js
const a = [1, 2];
const b = a;        // b aponta para o MESMO array
b.push(3);          // a também tem 3 itens agora!
const c = [...a];   // cópia (rasa) com spread
~~~

Igualdade: {{===}} compara valor e tipo; {{==}} converte os tipos antes ({{0 == "0"}} é true). Use sempre {{===}}.

Valores **falsy** (viram false num if): false, 0, "", null, undefined e NaN. Todo o resto é **truthy**, inclusive "0" e [].`,
    qs: [
      { q: 'Depois de const v = [1]; v.push(2); o que acontece?', o: ['Erro, porque v é const', 'v passa a ser [1, 2]', 'v continua [1]', 'v vira 2'], a: 1, e: 'const impede reatribuir a variável (v = …), mas não impede mudar o conteúdo do array.' },
      { q: 'Qual destes valores é truthy?', o: ['0', '""', '"0"', 'null'], a: 2, e: 'Qualquer string não vazia é truthy, mesmo "0".' },
      { q: '0 == "" é…', o: ['true', 'false', 'um erro'], a: 0, e: 'Com ==, os dois viram 0. Por isso se usa ===.' },
      { q: 'Em let x = 1; { let x = 2; } console.log(x), o que aparece?', o: ['1', '2', 'undefined', 'Erro'], a: 0, e: 'O let de dentro só existe no bloco; o de fora continua valendo 1.' },
      { q: 'function f(lista) { lista.push(9); } — depois de f(meus), o array meus…', o: ['Continua igual', 'Ganha o 9, porque a função recebeu uma referência ao mesmo array', 'Vira undefined', 'Dá erro'], a: 1, e: 'Objetos são passados por referência: a função mexe no mesmo array. Isso causa muitos bugs; por isso se valoriza a imutabilidade.' }
    ]
  });
  add(10, {
    titulo: 'Referência ou cópia?', tipo: 'preverjs',
    licao: R`Antes de rodar, preveja cada linha que o console.log vai mostrar. Pense: essa variável é um **primitivo** (copiado) ou um **objeto** (compartilhado)?`,
    codigo: R`const a = [1, 2];
const b = a;
b.push(3);
const c = [...a];
c.push(4);
console.log(a.length, b.length, c.length);

let x = 5;
let y = x;
y++;
console.log(x, y);

const p = { nome: "Ana" };
const q = p;
q.nome = "Bia";
console.log(p.nome);

console.log(0 === "0", 0 == "0", Boolean("0"));`
  });
  add(10, {
    titulo: 'Closures', tipo: 'js',
    licao: R`Uma **closure** é uma função que "lembra" das variáveis do lugar onde foi criada, mesmo depois que aquele lugar terminou de executar.

~~~js
function criarSaudacao(nome) {
  return function () {
    return "Olá, " + nome;   // lembra de nome
  };
}
const oi = criarSaudacao("Ana");
oi(); // "Olá, Ana"
~~~

Closures permitem **estado privado**: ninguém de fora consegue mexer na variável, só a função. Elas estão por trás de React hooks, event listeners e de muitos padrões de projeto.

Parâmetro com valor padrão: {{function f(x = 0)}}`,
    enun: R`Escreva **function criarContador(inicio)**, que devolve uma função. Cada vez que a função devolvida é chamada, ela retorna o próximo número, começando em inicio + 1. Se inicio não for informado, comece do 0. Contadores diferentes não podem interferir um no outro.`,
    inicial: 'function criarContador(inicio = 0) {\n  \n}',
    sol: R`function criarContador(inicio = 0) {
  let n = inicio;
  return function () {
    n++;
    return n;
  };
}`,
    casos: [
      ['Primeira chamada', 'const c = criarContador(10); return c();', 11],
      ['Três chamadas', 'const c = criarContador(10); c(); c(); return c();', 13],
      ['Sem valor inicial', 'const c = criarContador(); return [c(), c()];', [1, 2]],
      ['Independentes', 'const a = criarContador(); const b = criarContador(100); a(); a(); return [a(), b()];', [3, 101]],
      ['Devolve uma função', 'return typeof criarContador(0);', 'function']
    ],
    dica: 'Guarde let n = inicio; e devolva function () { n++; return n; }.'
  });
  add(10, {
    titulo: 'Funções de alta ordem', tipo: 'js',
    licao: R`Uma **função de alta ordem** recebe ou devolve outras funções. {{map}}, {{filter}} e {{reduce}} são as mais usadas:

~~~js
[1, 2, 3].map(x => x * 2);           // [2, 4, 6]
[1, 2, 3].filter(x => x > 1);        // [2, 3]
[1, 2, 3].reduce((acc, x) => acc + x, 0); // 6
~~~

Um sênior sabe o que acontece por dentro. Neste desafio você vai **reconstruir** as três, usando só laços.`,
    enun: R`Sem usar .map, .filter nem .reduce, escreva **meuMap(lista, fn)**, **meuFilter(lista, fn)** e **meuReduce(lista, fn, inicial)**, que funcionam como os originais. Em meuMap e meuFilter, fn recebe (elemento, índice). Em meuReduce, fn recebe (acumulador, elemento, índice).`,
    inicial: 'function meuMap(lista, fn) {\n  \n}\n\nfunction meuFilter(lista, fn) {\n  \n}\n\nfunction meuReduce(lista, fn, inicial) {\n  \n}',
    sol: R`function meuMap(lista, fn) {
  const r = [];
  for (let i = 0; i < lista.length; i++) r.push(fn(lista[i], i));
  return r;
}
function meuFilter(lista, fn) {
  const r = [];
  for (let i = 0; i < lista.length; i++) if (fn(lista[i], i)) r.push(lista[i]);
  return r;
}
function meuReduce(lista, fn, inicial) {
  let acc = inicial;
  for (let i = 0; i < lista.length; i++) acc = fn(acc, lista[i], i);
  return acc;
}`,
    proibido: ['.map(', '.filter(', '.reduce('],
    casos: [
      ['meuMap dobra', 'return meuMap([1, 2, 3], x => x * 2);', [2, 4, 6]],
      ['meuMap com índice', 'return meuMap(["a", "b"], (x, i) => x + i);', ['a0', 'b1']],
      ['meuFilter pares', 'return meuFilter([1, 2, 3, 4, 5, 6], x => x % 2 === 0);', [2, 4, 6]],
      ['meuReduce soma', 'return meuReduce([1, 2, 3, 4], (acc, x) => acc + x, 0);', 10],
      ['meuReduce monta objeto', 'return meuReduce(["a", "b", "a"], (acc, x) => { acc[x] = (acc[x] || 0) + 1; return acc; }, {});', { a: 2, b: 1 }],
      ['Não altera a lista', 'const l = [1, 2]; meuMap(l, x => x * 10); meuFilter(l, x => false); return l;', [1, 2]]
    ],
    dica: 'Crie um array vazio, percorra com for (let i = 0; ...) e use push. No reduce, acc começa em inicial e vira acc = fn(acc, lista[i], i).'
  });
  add(10, {
    titulo: 'reduce na prática: agrupar', tipo: 'js',
    licao: R`Relatórios vivem de **agrupar** dados: vendas por mês, alunos por turma, pedidos por status. O padrão com reduce:

~~~js
const porCidade = alunos.reduce((grupos, aluno) => {
  const k = aluno.cidade;
  if (!grupos[k]) grupos[k] = [];
  grupos[k].push(aluno);
  return grupos;
}, {});
~~~

O acumulador começa como um objeto vazio e vai ganhando uma "gaveta" para cada valor da chave. Acessar uma propriedade com nome dinâmico usa colchetes: {{obj[chave]}}.`,
    enun: R`Escreva **function agruparPor(lista, chave)**, que recebe uma lista de objetos e devolve um objeto em que cada valor da chave aponta para a lista (na ordem original) dos objetos com aquele valor.`,
    inicial: 'function agruparPor(lista, chave) {\n  \n}',
    sol: R`function agruparPor(lista, chave) {
  return lista.reduce((grupos, item) => {
    const k = item[chave];
    (grupos[k] = grupos[k] || []).push(item);
    return grupos;
  }, {});
}`,
    casos: [
      ['Por cidade', 'const r = agruparPor([{ nome: "Ana", cidade: "Recife" }, { nome: "Bia", cidade: "Natal" }, { nome: "Caio", cidade: "Recife" }], "cidade"); return { Recife: r.Recife.map(x => x.nome), Natal: r.Natal.map(x => x.nome) };', { Recife: ['Ana', 'Caio'], Natal: ['Bia'] }],
      ['Chave numérica', 'const r = agruparPor([{ n: 1, t: "a" }, { n: 2, t: "b" }, { n: 1, t: "c" }], "n"); return [r[1].length, r[2].length];', [2, 1]],
      ['Lista vazia', 'return agruparPor([], "x");', {}],
      ['Mantém a ordem', 'const r = agruparPor([{ g: "x", v: 1 }, { g: "x", v: 2 }, { g: "x", v: 3 }], "g"); return r.x.map(o => o.v);', [1, 2, 3]],
      ['Guarda os objetos inteiros', 'const a = { g: 1 }; return agruparPor([a], "g")[1][0] === a;', true]
    ],
    dica: 'Use reduce com {} como valor inicial. Para cada item: k = item[chave]; crie grupos[k] = [] se não existir; dê push no item.'
  });
  add(10, {
    titulo: 'Imutabilidade, spread e desestruturação', tipo: 'js',
    licao: R`**Desestruturação** tira valores de objetos e arrays:

~~~js
const { nome, idade } = pessoa;
const [primeiro, ...resto] = [10, 20, 30];  // 10 e [20, 30]
~~~

**Spread** copia e combina:

~~~js
const novo = { ...pessoa, idade: 20 };   // cópia com idade trocada
const mais = [...lista, 4];              // cópia com um item a mais
~~~

**Imutabilidade** é não alterar dados existentes: você cria versões novas. Isso evita bugs de "quem mudou isso?" e é a base do React e do Redux.`,
    enun: R`Escreva duas funções **sem modificar os objetos recebidos**:
- **atualizar(obj, mudancas)**: devolve um novo objeto com as propriedades de obj sobrescritas pelas de mudancas.
- **adicionarItem(carrinho, item)**: carrinho é { itens: [...], total }. Devolva um novo carrinho com item no fim de itens e total somado a item.preco.`,
    inicial: 'function atualizar(obj, mudancas) {\n  \n}\n\nfunction adicionarItem(carrinho, item) {\n  \n}',
    sol: R`function atualizar(obj, mudancas) {
  return { ...obj, ...mudancas };
}
function adicionarItem(carrinho, item) {
  return { ...carrinho, itens: [...carrinho.itens, item], total: carrinho.total + item.preco };
}`,
    casos: [
      ['atualizar junta', 'return atualizar({ nome: "Ana", idade: 19 }, { idade: 20 });', { nome: 'Ana', idade: 20 }],
      ['atualizar não altera o original', 'const o = { a: 1 }; atualizar(o, { a: 2, b: 3 }); return o;', { a: 1 }],
      ['atualizar cria um objeto novo', 'const o = { a: 1 }; return atualizar(o, {}) !== o;', true],
      ['adicionarItem', 'const c = adicionarItem({ itens: [], total: 0 }, { nome: "Livro", preco: 30 }); return [c.itens.length, c.total];', [1, 30]],
      ['Carrinho original intacto', 'const c0 = { itens: [{ nome: "Caneta", preco: 2 }], total: 2 }; const c1 = adicionarItem(c0, { nome: "Lápis", preco: 1 }); return [c0.itens.length, c0.total, c1.itens.length, c1.total, c0.itens !== c1.itens];', [1, 2, 2, 3, true]]
    ],
    dica: 'return { ...obj, ...mudancas }; e, no carrinho, itens: [...carrinho.itens, item].'
  });
  add(10, {
    titulo: 'Erros e exceções', tipo: 'js',
    licao: R`Programas profissionais **falham de forma controlada**:

~~~js
function dividir(a, b) {
  if (b === 0) throw new Error("Divisão por zero");
  return a / b;
}

try {
  dividir(1, 0);
} catch (e) {
  console.log(e.message);  // "Divisão por zero"
} finally {
  // roda sempre, com ou sem erro
}
~~~

Valide as entradas logo no começo da função (**fail fast**). Tratar mal situações excepcionais é tão grave que virou uma categoria nova do OWASP Top 10:2025: **Mishandling of Exceptional Conditions**.`,
    enun: R`Escreva **function sacar(saldo, valor)**, que devolve o novo saldo.
- Se valor não for um número maior que zero, lance um Error com a mensagem **Valor inválido**.
- Se valor for maior que o saldo, lance um Error com a mensagem **Saldo insuficiente**.`,
    inicial: 'function sacar(saldo, valor) {\n  \n}',
    sol: R`function sacar(saldo, valor) {
  if (typeof valor !== "number" || !(valor > 0)) throw new Error("Valor inválido");
  if (valor > saldo) throw new Error("Saldo insuficiente");
  return saldo - valor;
}`,
    casos: [
      ['Saque normal', 'return sacar(100, 30);', 70],
      ['Saldo insuficiente', 'try { sacar(50, 80); return "não lançou erro"; } catch (e) { return e.message; }', 'Saldo insuficiente'],
      ['Valor negativo', 'try { sacar(50, -5); return "não lançou erro"; } catch (e) { return e.message; }', 'Valor inválido'],
      ['Valor zero', 'try { sacar(50, 0); return "não lançou erro"; } catch (e) { return e.message; }', 'Valor inválido'],
      ['Texto no lugar de número', 'try { sacar(50, "10"); return "não lançou erro"; } catch (e) { return e.message; }', 'Valor inválido'],
      ['É um Error de verdade', 'try { sacar(1, 2); } catch (e) { return e instanceof Error; } return false;', true],
      ['Sacar tudo', 'return sacar(40, 40);', 0]
    ],
    dica: 'Primeiro: if (typeof valor !== "number" || valor <= 0) throw new Error("Valor inválido"); depois teste o saldo.'
  });
  add(10, {
    titulo: 'Expressões regulares', tipo: 'js',
    licao: R`Uma **expressão regular** (regex) descreve um padrão de texto:

- {{\d}} um dígito, {{\w}} letra/dígito/_, {{.}} qualquer caractere
- {{+}} um ou mais, {{*}} zero ou mais, {{?}} opcional; um número entre chaves, como {5}, repete exatamente 5 vezes
- {{^}} início do texto, {{$}} fim do texto
- {{[abc]}} um entre a, b, c; {{[^abc]}} qualquer um menos esses
- Flags: {{g}} (todas as ocorrências), {{i}} (ignora maiúsculas)

~~~js
/^\d{3}$/.test("123");          // true
"a1b22".match(/\d+/g);          // ["1", "22"]
"oi oi".replace(/oi/g, "olá");  // "olá olá"
~~~

Regex valida formulários, extrai dados de textos e alimenta buscas e editores.`,
    enun: R`Escreva:
- **validarCEP(texto)**: true para CEPs no formato 12345-678 ou 12345678, e false para qualquer outra coisa.
- **extrairHashtags(texto)**: um array com as hashtags do texto (ex: "#js"), na ordem em que aparecem. As hashtags podem ter letras acentuadas.`,
    inicial: 'function validarCEP(texto) {\n  \n}\n\nfunction extrairHashtags(texto) {\n  \n}',
    sol: R`function validarCEP(texto) {
  return /^\d{5}-?\d{3}$/.test(texto);
}
function extrairHashtags(texto) {
  return texto.match(/#[\wÀ-ÿ]+/g) || [];
}`,
    casos: [
      ['CEP com hífen', 'return validarCEP("01001-000");', true],
      ['CEP sem hífen', 'return validarCEP("01001000");', true],
      ['CEP curto', 'return validarCEP("0100-000");', false],
      ['CEP com letra', 'return validarCEP("01A01-000");', false],
      ['CEP comprido demais', 'return validarCEP("01001-0000");', false],
      ['Hashtags', 'return extrairHashtags("Aprendendo #js e #regex hoje!");', ['#js', '#regex']],
      ['Sem hashtags', 'return extrairHashtags("nada aqui");', []],
      ['Hashtag com acento', 'return extrairHashtags("Viva a #educação!");', ['#educação']]
    ],
    dica: 'CEP: /^\\d{5}-?\\d{3}$/. Hashtags: texto.match(/#[\\wÀ-ÿ]+/g) || [] (match devolve null quando não acha).'
  });
  add(10, {
    titulo: 'Classes e herança', tipo: 'js',
    licao: R`Classes são moldes para criar objetos com dados e comportamentos:

~~~js
class Conta {
  constructor(titular) {
    this.titular = titular;
    this.saldo = 0;
  }
  depositar(v) { this.saldo += v; return this; }   // devolver this permite encadear
  get descricao() { return this.titular + ": " + this.saldo; }  // getter: usa como propriedade
  static nova(titular) { return new Conta(titular); }          // método da classe
}

class Poupanca extends Conta {
  constructor(titular, taxa) {
    super(titular);        // chama o constructor da classe mãe
    this.taxa = taxa;
  }
}
~~~

Pilares da POO: **encapsulamento**, **herança**, **polimorfismo** e **abstração**.`,
    enun: R`Crie **class Retangulo** com constructor(largura, altura), um getter **area** e o método **escalar(fator)**, que multiplica as duas medidas e devolve o próprio objeto. Adicione o método estático **Retangulo.ehQuadrado(r)**, que devolve true se largura === altura. Crie **class Quadrado extends Retangulo**, com constructor(lado).`,
    inicial: 'class Retangulo {\n  constructor(largura, altura) {\n    \n  }\n}\n\nclass Quadrado extends Retangulo {\n  \n}',
    sol: R`class Retangulo {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }
  get area() {
    return this.largura * this.altura;
  }
  escalar(fator) {
    this.largura *= fator;
    this.altura *= fator;
    return this;
  }
  static ehQuadrado(r) {
    return r.largura === r.altura;
  }
}
class Quadrado extends Retangulo {
  constructor(lado) {
    super(lado, lado);
  }
}`,
    casos: [
      ['Área', 'return new Retangulo(3, 4).area;', 12],
      ['area é um getter', 'const d = Object.getOwnPropertyDescriptor(Retangulo.prototype, "area"); return !!d && typeof d.get;', 'function'],
      ['Escalar encadeado', 'return new Retangulo(1, 2).escalar(3).area;', 18],
      ['Quadrado herda', 'const q = new Quadrado(5); return [q.area, q instanceof Retangulo];', [25, true]],
      ['Método estático', 'return [Retangulo.ehQuadrado(new Quadrado(2)), Retangulo.ehQuadrado(new Retangulo(2, 3))];', [true, false]]
    ],
    dica: 'get area() { return this.largura * this.altura; } e, no Quadrado, constructor(lado) { super(lado, lado); }'
  });
  add(10, {
    titulo: 'CHEFÃO: igualdade profunda', tipo: 'js', chefe: true,
    licao: R`**Chefão do JavaScript profissional.** {{===}} compara objetos por **referência**: {{[1] === [1]}} é false. Bibliotecas de testes precisam comparar por **estrutura**, entrando recursivamente em arrays e objetos.

Pense nos casos-limite antes de escrever: null (que tem typeof "object"!), array comparado com objeto, chaves a mais, NaN (que é diferente de si mesmo com ===).`,
    enun: R`Escreva **function igualProfundo(a, b)**, que devolve true se a e b têm a mesma estrutura e os mesmos valores, comparando arrays e objetos recursivamente, em qualquer profundidade. Primitivos são comparados com ===, mas NaN deve ser considerado igual a NaN.`,
    inicial: 'function igualProfundo(a, b) {\n  \n}',
    sol: R`function igualProfundo(a, b) {
  if (a === b) return true;
  if (typeof a === "number" && typeof b === "number" && isNaN(a) && isNaN(b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && igualProfundo(a[k], b[k]));
}`,
    casos: [
      ['Primitivos', 'return [igualProfundo(1, 1), igualProfundo("a", "b"), igualProfundo(1, "1")];', [true, false, false]],
      ['Objetos iguais em outra ordem', 'return igualProfundo({ a: 1, b: { c: [1, 2] } }, { b: { c: [1, 2] }, a: 1 });', true],
      ['Diferença lá no fundo', 'return igualProfundo({ a: { b: { c: 1 } } }, { a: { b: { c: 2 } } });', false],
      ['Chave a mais', 'return igualProfundo({ a: 1 }, { a: 1, b: undefined });', false],
      ['Array contra objeto', 'return igualProfundo([1, 2], { 0: 1, 1: 2 });', false],
      ['null', 'return [igualProfundo(null, null), igualProfundo(null, {}), igualProfundo({}, null)];', [true, false, false]],
      ['NaN', 'return igualProfundo([NaN], [NaN]);', true],
      ['Tamanhos diferentes', 'return igualProfundo([1, 2, 3], [1, 2]);', false]
    ],
    dica: 'Ordem: se a === b, true. Trate NaN. Se algum não for objeto (ou for null), false. Compare Array.isArray, a quantidade de chaves e, para cada chave, chame igualProfundo recursivamente.'
  });

  /* ================= A3 — ESTRUTURAS DE DADOS ================= */
  add(11, {
    titulo: 'Escolhendo a estrutura certa', tipo: 'quiz', lang: 'js',
    licao: R`Escolher a estrutura de dados certa costuma importar mais do que otimizar o código.

- **Array**: acessar por índice O(1); inserir no início O(n); procurar um valor O(n)
- **Lista ligada**: inserir no início O(1); chegar ao k-ésimo item O(n)
- **Pilha** (LIFO, o último a entrar sai primeiro) e **Fila** (FIFO, o primeiro a entrar sai primeiro): O(1)
- **Hash** (Map, Set, objeto): buscar, inserir e apagar em O(1) na média
- **Árvore binária de busca** balanceada: buscar e inserir em O(log n), mantendo tudo ordenado
- **Heap**: pegar o menor em O(1) e inserir/remover em O(log n): é a fila de prioridade
- **Grafo**: nós ligados por arestas (mapas, redes sociais, dependências)

Pergunte sempre: **qual operação meu programa faz mais vezes?**`,
    qs: [
      { q: 'Você precisa checar rapidamente se um CPF já foi cadastrado entre 1 milhão. Qual estrutura?', o: ['Array', 'Set (hash)', 'Pilha', 'Lista ligada'], a: 1, e: 'Um Set responde "existe?" em O(1) na média; num array seria O(n).' },
      { q: 'Um sistema de atendimento chama sempre quem chegou primeiro. Qual estrutura?', o: ['Pilha', 'Fila', 'Árvore', 'Set'], a: 1, e: 'Primeiro a entrar, primeiro a sair: FIFO.' },
      { q: 'O botão "desfazer" de um editor usa…', o: ['Fila', 'Pilha', 'Heap', 'Grafo'], a: 1, e: 'Desfaz-se a última ação primeiro: LIFO.' },
      { q: 'Um pronto-socorro atende primeiro os casos mais graves, não quem chegou antes. Qual estrutura?', o: ['Fila comum', 'Heap (fila de prioridade)', 'Pilha', 'Array ordenado por chegada'], a: 1, e: 'O heap entrega sempre o de maior prioridade em O(log n).' },
      { q: 'Um mapa de estradas entre cidades é naturalmente um…', o: ['Grafo', 'Pilha', 'Set', 'Texto'], a: 0, e: 'Cidades são nós; estradas são arestas (com pesos = distâncias).' }
    ]
  });
  add(11, {
    titulo: 'Lista ligada', tipo: 'js',
    licao: R`Numa **lista ligada**, cada nó guarda um valor e uma referência para o próximo nó. A lista só conhece a **cabeça** (o primeiro nó).

~~~js
// cabeça → [1 | •] → [2 | •] → [3 | null]
const no = { valor: 1, proximo: null };
~~~

- Inserir no início é O(1): o novo nó aponta para a cabeça antiga.
- Percorrer: {{for (let a = this.cabeca; a; a = a.proximo)}}
- Remover: faça o nó anterior "pular" o nó removido: {{anterior.proximo = anterior.proximo.proximo}}

Listas ligadas aparecem em filas, no histórico do navegador e dentro de outras estruturas, como tabelas hash e o cache LRU.`,
    enun: R`Crie **class ListaLigada** com:
- **adicionarNoInicio(v)** e **adicionarNoFim(v)**
- **remover(v)**: remove a primeira ocorrência e devolve true, ou false se não achar
- **paraArray()**: os valores em ordem
- a propriedade **tamanho**

Guarde os elementos em nós ligados (não num array).`,
    inicial: 'class ListaLigada {\n  constructor() {\n    this.cabeca = null;\n    this.tamanho = 0;\n  }\n}',
    sol: R`class ListaLigada {
  constructor() {
    this.cabeca = null;
    this.tamanho = 0;
  }
  adicionarNoInicio(v) {
    this.cabeca = { valor: v, proximo: this.cabeca };
    this.tamanho++;
  }
  adicionarNoFim(v) {
    const no = { valor: v, proximo: null };
    if (!this.cabeca) this.cabeca = no;
    else {
      let a = this.cabeca;
      while (a.proximo) a = a.proximo;
      a.proximo = no;
    }
    this.tamanho++;
  }
  remover(v) {
    if (!this.cabeca) return false;
    if (this.cabeca.valor === v) {
      this.cabeca = this.cabeca.proximo;
      this.tamanho--;
      return true;
    }
    let a = this.cabeca;
    while (a.proximo && a.proximo.valor !== v) a = a.proximo;
    if (!a.proximo) return false;
    a.proximo = a.proximo.proximo;
    this.tamanho--;
    return true;
  }
  paraArray() {
    const r = [];
    for (let a = this.cabeca; a; a = a.proximo) r.push(a.valor);
    return r;
  }
}`,
    casos: [
      ['Começa vazia', 'const l = new ListaLigada(); return [l.tamanho, l.paraArray()];', [0, []]],
      ['Início e fim', 'const l = new ListaLigada(); l.adicionarNoFim(2); l.adicionarNoInicio(1); l.adicionarNoFim(3); return [l.paraArray(), l.tamanho];', [[1, 2, 3], 3]],
      ['Remover do meio', 'const l = new ListaLigada(); [1, 2, 3].forEach(x => l.adicionarNoFim(x)); return [l.remover(2), l.paraArray(), l.tamanho];', [true, [1, 3], 2]],
      ['Remover a cabeça', 'const l = new ListaLigada(); [1, 2].forEach(x => l.adicionarNoFim(x)); l.remover(1); return l.paraArray();', [2]],
      ['Remover o último', 'const l = new ListaLigada(); [1, 2, 3].forEach(x => l.adicionarNoFim(x)); l.remover(3); l.adicionarNoFim(4); return l.paraArray();', [1, 2, 4]],
      ['Remover inexistente', 'const l = new ListaLigada(); l.adicionarNoFim(1); return [l.remover(9), l.tamanho];', [false, 1]],
      ['Remover de lista vazia', 'return new ListaLigada().remover(1);', false],
      ['Usa nós ligados', 'const l = new ListaLigada(); l.adicionarNoFim(7); l.adicionarNoFim(8); return !!l.cabeca && l.cabeca.proximo && l.cabeca.proximo.valor;', 8]
    ],
    dica: 'No remover, trate a cabeça separadamente. Para os outros, ande com a até que a.proximo seja o nó procurado e faça a.proximo = a.proximo.proximo.'
  });
  add(11, {
    titulo: 'Pilha: desfazer e refazer', tipo: 'js',
    licao: R`O "desfazer/refazer" de qualquer editor usa **duas pilhas**:

- Antes de cada mudança, empilhe o estado atual em **historico**.
- **Desfazer**: empilhe o estado atual em **desfeitos** e volte para o topo de historico.
- **Refazer**: o caminho inverso.
- Uma mudança nova **limpa** a pilha de refazer (o futuro antigo deixa de existir).

Em JS, um array com {{push}} e {{pop}} é uma pilha perfeita.`,
    enun: R`Crie **class Editor** com a propriedade **texto** (começa ""), **escrever(s)** (acrescenta s ao fim do texto), **desfazer()** e **refazer()**. Desfazer ou refazer sem nada para fazer não pode dar erro. Escrever algo novo apaga o que havia para refazer.`,
    inicial: 'class Editor {\n  constructor() {\n    this.texto = "";\n  }\n}',
    sol: R`class Editor {
  constructor() {
    this.texto = "";
    this.historico = [];
    this.desfeitos = [];
  }
  escrever(s) {
    this.historico.push(this.texto);
    this.texto += s;
    this.desfeitos = [];
  }
  desfazer() {
    if (!this.historico.length) return;
    this.desfeitos.push(this.texto);
    this.texto = this.historico.pop();
  }
  refazer() {
    if (!this.desfeitos.length) return;
    this.historico.push(this.texto);
    this.texto = this.desfeitos.pop();
  }
}`,
    casos: [
      ['Escrever', 'const e = new Editor(); e.escrever("Olá"); e.escrever(" mundo"); return e.texto;', 'Olá mundo'],
      ['Desfazer', 'const e = new Editor(); e.escrever("a"); e.escrever("b"); e.desfazer(); return e.texto;', 'a'],
      ['Desfazer duas vezes e refazer', 'const e = new Editor(); e.escrever("a"); e.escrever("b"); e.escrever("c"); e.desfazer(); e.desfazer(); e.refazer(); return e.texto;', 'ab'],
      ['Nada para desfazer', 'const e = new Editor(); e.desfazer(); e.refazer(); return e.texto;', ''],
      ['Escrever apaga o refazer', 'const e = new Editor(); e.escrever("a"); e.escrever("b"); e.desfazer(); e.escrever("x"); e.refazer(); return e.texto;', 'ax'],
      ['Desfazer tudo', 'const e = new Editor(); e.escrever("1"); e.escrever("2"); e.desfazer(); e.desfazer(); e.desfazer(); return e.texto;', '']
    ],
    dica: 'Use dois arrays: historico e desfeitos. escrever: push do texto atual em historico e zere desfeitos.'
  });
  add(11, {
    titulo: 'Fila com duas pilhas', tipo: 'js',
    licao: R`{{array.shift()}} (tirar do início) é O(n): todos os outros itens andam uma posição. Com 100 mil itens, isso pesa.

Truque clássico: uma **fila com duas pilhas**. Enfileirar = push na pilha de **entrada**. Para desenfileirar, se a pilha de **saída** estiver vazia, despeje toda a entrada nela (a ordem se inverte!) e dê pop.

Cada item é movido no máximo uma vez, então o custo **amortizado** de cada operação é O(1). Análise amortizada olha o custo médio numa sequência longa, não o pior caso de uma operação isolada.`,
    enun: R`Crie **class Fila** com **enfileirar(v)**, **desenfileirar()** (devolve o primeiro, ou undefined se estiver vazia), **espiar()** (vê o primeiro sem tirar) e **tamanho**. Use duas pilhas (arrays só com push e pop): não vale usar shift, unshift nem splice. O último teste faz 200 mil operações.`,
    inicial: 'class Fila {\n  constructor() {\n    this.entrada = [];\n    this.saida = [];\n  }\n}',
    sol: R`class Fila {
  constructor() {
    this.entrada = [];
    this.saida = [];
  }
  get tamanho() {
    return this.entrada.length + this.saida.length;
  }
  passar() {
    if (!this.saida.length) while (this.entrada.length) this.saida.push(this.entrada.pop());
  }
  enfileirar(v) {
    this.entrada.push(v);
  }
  desenfileirar() {
    this.passar();
    return this.saida.pop();
  }
  espiar() {
    this.passar();
    return this.saida[this.saida.length - 1];
  }
}`,
    proibido: ['.shift(', '.unshift(', '.splice('],
    casos: [
      ['Ordem FIFO', 'const f = new Fila(); f.enfileirar(1); f.enfileirar(2); f.enfileirar(3); return [f.desenfileirar(), f.desenfileirar()];', [1, 2]],
      ['Misturando operações', 'const f = new Fila(); f.enfileirar("a"); f.enfileirar("b"); f.desenfileirar(); f.enfileirar("c"); return [f.espiar(), f.tamanho, f.desenfileirar(), f.desenfileirar()];', ['b', 2, 'b', 'c']],
      ['Vazia', 'const f = new Fila(); return [f.desenfileirar() === undefined, f.tamanho];', [true, 0]],
      ['200 mil operações', 'const f = new Fila(); let s = 0; for (let i = 0; i < 100000; i++) f.enfileirar(i); for (let i = 0; i < 100000; i++) s += f.desenfileirar(); return s;', 4999950000]
    ],
    dica: 'Ao desenfileirar ou espiar: se saida estiver vazia, faça while (entrada.length) saida.push(entrada.pop()). Depois use o topo de saida.'
  });
  add(11, {
    titulo: 'Hash map: soma de dois', tipo: 'js',
    licao: R`Um **hash map** encontra um valor pela chave em O(1) na média. Em JS: {{Map}} (chave → valor) e {{Set}} (só chaves).

~~~js
const m = new Map();
m.set("Ana", 19);
m.has("Ana");   // true
m.get("Ana");   // 19
~~~

Problema famoso de entrevista: achar dois números que somam um alvo. A força bruta testa todos os pares (O(n²)). Com um Map, você guarda os números já vistos e, para cada número, pergunta: **"o que falta para o alvo já apareceu?"** Isso é O(n).`,
    enun: R`Escreva **function doisSoma(nums, alvo)**, que devolve os índices [i, j] (com i < j) de dois números do array cuja soma é alvo, ou null se não existir. Use um Map: o último teste tem 100 mil números, e O(n²) não termina a tempo.`,
    inicial: 'function doisSoma(nums, alvo) {\n  const vistos = new Map();\n  \n}',
    sol: R`function doisSoma(nums, alvo) {
  const vistos = new Map();
  for (let j = 0; j < nums.length; j++) {
    const falta = alvo - nums[j];
    if (vistos.has(falta)) return [vistos.get(falta), j];
    if (!vistos.has(nums[j])) vistos.set(nums[j], j);
  }
  return null;
}`,
    casos: [
      ['Exemplo', 'return doisSoma([2, 7, 11, 15], 9);', [0, 1]],
      ['No meio', 'return doisSoma([3, 2, 4], 6);', [1, 2]],
      ['Números repetidos', 'return doisSoma([3, 3], 6);', [0, 1]],
      ['Não existe', 'return doisSoma([1, 2, 3], 100);', null],
      ['100 mil números', 'const v = []; for (let i = 0; i < 100000; i++) v.push(i * 2); const alvo = 399990; const r = doisSoma(v, alvo); return !!r && r[0] < r[1] && v[r[0]] + v[r[1]] === alvo;', true]
    ],
    dica: 'Para cada j: falta = alvo - nums[j]. Se vistos.has(falta), devolva [vistos.get(falta), j]. Senão, vistos.set(nums[j], j).'
  });
  add(11, {
    titulo: 'Árvore binária de busca', tipo: 'js',
    licao: R`Numa **árvore binária de busca** (ABB), cada nó tem até dois filhos e vale a regra: tudo à **esquerda** é menor, tudo à **direita** é maior.

~~~js
//        50
//      /    \
//    30      70
//   /  \    /  \
//  20  40  60  80
~~~

- **Buscar/inserir**: compare e desça para um lado. Com a árvore equilibrada, O(log n).
- Se os dados chegarem já ordenados (1, 2, 3, 4…), a árvore vira uma "linha" e tudo fica O(n). Árvores AVL e rubro-negras se rebalanceiam para evitar isso.
- Percurso **em ordem** (esquerda → nó → direita) devolve os valores ordenados.
- **Altura**: 1 + a maior altura entre os dois filhos (árvore vazia = 0).

Bancos de dados usam árvores parecidas (B-trees) nos índices.`,
    enun: R`Crie **class ABB** com:
- **inserir(v)** (ignora valores repetidos) e **contem(v)**
- **emOrdem()**: array com os valores em ordem crescente
- **altura()**: árvore vazia = 0; só a raiz = 1
- **minimo()**: o menor valor (undefined se vazia)`,
    inicial: 'class ABB {\n  constructor() {\n    this.raiz = null;\n  }\n}',
    sol: R`class ABB {
  constructor() {
    this.raiz = null;
  }
  inserir(v) {
    const no = { v, esq: null, dir: null };
    if (!this.raiz) { this.raiz = no; return; }
    let a = this.raiz;
    while (true) {
      if (v === a.v) return;
      const lado = v < a.v ? "esq" : "dir";
      if (!a[lado]) { a[lado] = no; return; }
      a = a[lado];
    }
  }
  contem(v) {
    let a = this.raiz;
    while (a) {
      if (v === a.v) return true;
      a = v < a.v ? a.esq : a.dir;
    }
    return false;
  }
  emOrdem() {
    const r = [];
    const visitar = n => { if (!n) return; visitar(n.esq); r.push(n.v); visitar(n.dir); };
    visitar(this.raiz);
    return r;
  }
  altura(n = this.raiz) {
    return n ? 1 + Math.max(this.altura(n.esq), this.altura(n.dir)) : 0;
  }
  minimo() {
    let a = this.raiz;
    if (!a) return undefined;
    while (a.esq) a = a.esq;
    return a.v;
  }
}`,
    casos: [
      ['Em ordem', 'const t = new ABB(); [50, 30, 70, 20, 40, 60, 80].forEach(x => t.inserir(x)); return t.emOrdem();', [20, 30, 40, 50, 60, 70, 80]],
      ['Busca', 'const t = new ABB(); [5, 3, 8].forEach(x => t.inserir(x)); return [t.contem(8), t.contem(4)];', [true, false]],
      ['Altura equilibrada', 'const t = new ABB(); [50, 30, 70, 20, 40, 60, 80].forEach(x => t.inserir(x)); return t.altura();', 3],
      ['Altura degenerada', 'const t = new ABB(); [1, 2, 3, 4, 5].forEach(x => t.inserir(x)); return t.altura();', 5],
      ['Vazia', 'const t = new ABB(); return [t.altura(), t.emOrdem(), t.contem(1), t.minimo() === undefined];', [0, [], false, true]],
      ['Repetidos e mínimo', 'const t = new ABB(); [7, 3, 7, 9, 3, 1].forEach(x => t.inserir(x)); return [t.emOrdem(), t.minimo()];', [[1, 3, 7, 9], 1]]
    ],
    dica: 'Para emOrdem e altura, recursão é natural: visitar(esq), registrar o nó, visitar(dir). Para altura: n ? 1 + Math.max(altura(esq), altura(dir)) : 0.'
  });
  add(11, {
    titulo: 'Heap: fila de prioridade', tipo: 'js',
    licao: R`Um **min-heap** é uma árvore em que cada pai é menor ou igual aos filhos, então o menor está sempre no topo. Ele é guardado num **array**:

- filhos do índice i: {{2*i + 1}} e {{2*i + 2}}
- pai do índice i: {{Math.floor((i - 1) / 2)}}

**Inserir**: coloque no fim e "suba" trocando com o pai enquanto for menor. **Extrair o mínimo**: tire a raiz, coloque o último elemento no lugar e "desça" trocando com o menor filho. As duas são O(log n).

Heaps estão no Dijkstra, em agendadores de tarefas e em problemas de "os k maiores".`,
    enun: R`Crie **class MinHeap** com **inserir(v)**, **extrairMin()** (remove e devolve o menor, ou undefined se vazio), **espiar()** e **tamanho**. Use um array como árvore e não use .sort: o último teste ordena 50 mil números com o seu heap.`,
    inicial: 'class MinHeap {\n  constructor() {\n    this.a = [];\n  }\n}',
    sol: R`class MinHeap {
  constructor() {
    this.a = [];
  }
  get tamanho() {
    return this.a.length;
  }
  espiar() {
    return this.a[0];
  }
  inserir(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  extrairMin() {
    const a = this.a;
    if (!a.length) return undefined;
    const min = a[0], ult = a.pop();
    if (a.length) {
      a[0] = ult;
      let i = 0;
      while (true) {
        const e = 2 * i + 1, d = e + 1;
        let m = i;
        if (e < a.length && a[e] < a[m]) m = e;
        if (d < a.length && a[d] < a[m]) m = d;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return min;
  }
}`,
    proibido: ['.sort('],
    casos: [
      ['Menor primeiro', 'const h = new MinHeap(); [5, 3, 8, 1, 9].forEach(x => h.inserir(x)); return [h.espiar(), h.extrairMin(), h.extrairMin(), h.tamanho];', [1, 1, 3, 3]],
      ['Vazio', 'return new MinHeap().extrairMin() === undefined;', true],
      ['Repetidos', 'const h = new MinHeap(); [2, 2, 1, 1].forEach(x => h.inserir(x)); const r = []; while (h.tamanho) r.push(h.extrairMin()); return r;', [1, 1, 2, 2]],
      ['Ordena 50 mil', 'const h = new MinHeap(); let x = 12345; const v = []; for (let i = 0; i < 50000; i++) { x = (x * 48271) % 2147483647; v.push(x % 100000); h.inserir(v[i]); } const r = []; while (h.tamanho) r.push(h.extrairMin()); v.sort((a, b) => a - b); return r.length === v.length && r.every((y, i) => y === v[i]);', true]
    ],
    dica: 'Inserir: push e, enquanto o pai (i - 1) >> 1 for maior, troque e suba. Extrair: guarde a[0], ponha o último na raiz e desça trocando com o menor filho.'
  });
  add(11, {
    titulo: 'Trie: autocompletar', tipo: 'js',
    licao: R`Uma **trie** (árvore de prefixos) guarda palavras letra por letra. Palavras com o mesmo começo compartilham o mesmo caminho:

~~~js
// raiz → c → a → s → a*  → c → o*
//                  ↘ o*
// (* = aqui termina uma palavra)
~~~

Para autocompletar, ande até o nó do prefixo e colete todas as palavras abaixo dele. O custo depende do tamanho do prefixo, não de quantas palavras existem. Teclados de celular e corretores ortográficos usam essa ideia.`,
    enun: R`Crie **class Trie** com **inserir(palavra)**, **existe(palavra)** (true só se a palavra inteira foi inserida) e **comPrefixo(prefixo)**, que devolve todas as palavras inseridas que começam com o prefixo, em ordem alfabética.`,
    inicial: 'class Trie {\n  constructor() {\n    this.raiz = { filhos: {}, fim: false };\n  }\n}',
    sol: R`class Trie {
  constructor() {
    this.raiz = { filhos: {}, fim: false };
  }
  inserir(palavra) {
    let n = this.raiz;
    for (const c of palavra) n = n.filhos[c] || (n.filhos[c] = { filhos: {}, fim: false });
    n.fim = true;
  }
  buscarNo(p) {
    let n = this.raiz;
    for (const c of p) {
      n = n.filhos[c];
      if (!n) return null;
    }
    return n;
  }
  existe(palavra) {
    const n = this.buscarNo(palavra);
    return !!(n && n.fim);
  }
  comPrefixo(prefixo) {
    const r = [], n = this.buscarNo(prefixo);
    const visitar = (no, s) => {
      if (no.fim) r.push(s);
      for (const c of Object.keys(no.filhos).sort()) visitar(no.filhos[c], s + c);
    };
    if (n) visitar(n, prefixo);
    return r;
  }
}`,
    casos: [
      ['Prefixo "cas"', 'const t = new Trie(); ["casa", "casaco", "caso", "carro", "cavalo", "bola"].forEach(p => t.inserir(p)); return t.comPrefixo("cas");', ['casa', 'casaco', 'caso']],
      ['Prefixo "ca"', 'const t = new Trie(); ["casa", "casaco", "caso", "carro", "cavalo", "bola"].forEach(p => t.inserir(p)); return t.comPrefixo("ca");', ['carro', 'casa', 'casaco', 'caso', 'cavalo']],
      ['existe', 'const t = new Trie(); ["casa", "casaco", "bola"].forEach(p => t.inserir(p)); return [t.existe("casa"), t.existe("cas"), t.existe("bolas")];', [true, false, false]],
      ['Sem resultados', 'const t = new Trie(); t.inserir("casa"); return t.comPrefixo("x");', []],
      ['Prefixo vazio', 'const t = new Trie(); ["b", "a", "c"].forEach(p => t.inserir(p)); return t.comPrefixo("");', ['a', 'b', 'c']]
    ],
    dica: 'Cada nó: { filhos: {}, fim: false }. Para comPrefixo, ache o nó do prefixo e faça uma busca recursiva acumulando as letras; no fim, ordene.'
  });
  add(11, {
    titulo: 'CHEFÃO: cache LRU', tipo: 'js', chefe: true,
    licao: R`**Chefão das estruturas de dados.** Caches estão em todo lugar: no processador, no navegador, nas CDNs, no Redis. Quando o cache enche, alguém precisa sair. A política **LRU** (Least Recently Used) remove o item **usado há mais tempo**.

O desafio clássico de entrevista: obter e guardar em **O(1)**. A solução de livro usa um hash + uma lista duplamente ligada. Em JavaScript, o {{Map}} ajuda muito: ele **lembra a ordem de inserção**. Para marcar um item como recém-usado, apague e insira de novo. O mais antigo é o primeiro: {{mapa.keys().next().value}}.`,
    enun: R`Crie **class CacheLRU** com constructor(capacidade), **obter(chave)** (devolve o valor, ou -1 se não existir; conta como uso) e **guardar(chave, valor)** (insere ou atualiza; também conta como uso). Quando passar da capacidade, remova o item usado há mais tempo. As operações devem ser O(1): o último teste faz 200 mil operações.`,
    inicial: 'class CacheLRU {\n  constructor(capacidade) {\n    this.cap = capacidade;\n    this.mapa = new Map();\n  }\n}',
    sol: R`class CacheLRU {
  constructor(capacidade) {
    this.cap = capacidade;
    this.mapa = new Map();
  }
  obter(chave) {
    if (!this.mapa.has(chave)) return -1;
    const v = this.mapa.get(chave);
    this.mapa.delete(chave);
    this.mapa.set(chave, v);
    return v;
  }
  guardar(chave, valor) {
    if (this.mapa.has(chave)) this.mapa.delete(chave);
    this.mapa.set(chave, valor);
    if (this.mapa.size > this.cap) this.mapa.delete(this.mapa.keys().next().value);
  }
}`,
    casos: [
      ['Clássico', 'const c = new CacheLRU(2); c.guardar(1, 1); c.guardar(2, 2); const a = c.obter(1); c.guardar(3, 3); const b = c.obter(2); c.guardar(4, 4); return [a, b, c.obter(1), c.obter(3), c.obter(4)];', [1, -1, -1, 3, 4]],
      ['Atualizar conta como uso', 'const c = new CacheLRU(2); c.guardar("a", 1); c.guardar("b", 2); c.guardar("a", 10); c.guardar("c", 3); return [c.obter("a"), c.obter("b"), c.obter("c")];', [10, -1, 3]],
      ['Capacidade 1', 'const c = new CacheLRU(1); c.guardar(1, "x"); c.guardar(2, "y"); return [c.obter(1), c.obter(2)];', [-1, 'y']],
      ['Obter conta como uso', 'const c = new CacheLRU(2); c.guardar(1, 1); c.guardar(2, 2); c.obter(1); c.guardar(3, 3); return [c.obter(1), c.obter(2), c.obter(3)];', [1, -1, 3]],
      ['200 mil operações', 'const c = new CacheLRU(1000); let s = 0; for (let i = 0; i < 100000; i++) { c.guardar(i, i); if (c.obter(i - 500) !== -1) s++; } return s;', 99302]
    ],
    dica: 'obter: se existir, apague e insira de novo (vai para o fim). guardar: apague se existir, insira, e se mapa.size > cap apague mapa.keys().next().value.'
  });

  /* ================= A4 — ALGORITMOS AVANÇADOS ================= */
  const VALIDA_ORDEM = p => `const p = ${JSON.stringify(p)}; const r = ordemDeEstudo(p); if (!Array.isArray(r)) return "não devolveu um array"; const pos = new Map(r.map((x, i) => [x, i])); const todas = new Set(Object.keys(p).concat(...Object.values(p))); if (r.length !== todas.size || pos.size !== todas.size) return "faltam ou sobram disciplinas"; for (const [d, reqs] of Object.entries(p)) for (const q of reqs) if (pos.get(q) > pos.get(d)) return q + " deveria vir antes de " + d; return "ok";`;
  add(12, {
    titulo: 'Estratégias de algoritmos', tipo: 'quiz', lang: 'js',
    licao: R`Problemas difíceis costumam cair em algumas estratégias conhecidas:

- **Força bruta**: testar tudo. Simples, mas pode ser lento demais.
- **Dividir e conquistar**: quebrar em partes menores, resolver e juntar (merge sort, busca binária).
- **Guloso**: escolher sempre o que parece melhor agora. Rápido, mas nem sempre dá a resposta ótima.
- **Programação dinâmica**: quando os subproblemas se repetem, guarde as respostas (memoização ou tabela).
- **Backtracking**: tentar uma escolha e voltar atrás quando ela não leva a uma solução (sudoku, labirintos).
- **Grafos**: BFS (busca em largura: menor caminho quando todos os passos custam igual), DFS (busca em profundidade: explorar tudo) e Dijkstra (menor caminho com custos positivos).

Reconhecer a estratégia certa é metade da solução, e é isso que entrevistas técnicas avaliam.`,
    qs: [
      { q: 'O merge sort divide o array ao meio, ordena cada metade e junta. Essa estratégia é…', o: ['Gulosa', 'Dividir e conquistar', 'Backtracking', 'Força bruta'], a: 1, e: 'Divide em subproblemas menores, resolve e combina.' },
      { q: 'Para o menor número de passos num labirinto (todos os passos custam igual), use…', o: ['DFS', 'BFS', 'Ordenação', 'Árvore'], a: 1, e: 'A BFS explora por camadas: a primeira vez que chega ao destino é pelo caminho mais curto.' },
      { q: 'Com moedas de 1, 3 e 4, o troco de 6 pelo método guloso (sempre a maior moeda) dá 4 + 1 + 1 = 3 moedas, mas o ótimo é 3 + 3. Isso mostra que…', o: ['O guloso sempre acerta', 'O guloso nem sempre é ótimo; programação dinâmica resolve', 'É preciso usar BFS', 'O problema é impossível'], a: 1, e: 'Com as moedas do real o guloso funciona, mas não com qualquer conjunto.' },
      { q: 'Programação dinâmica é útil quando…', o: ['Os mesmos subproblemas se repetem', 'O array está ordenado', 'Só existe uma solução', 'Não há recursão'], a: 0, e: 'Você calcula cada subproblema uma vez e reaproveita.' },
      { q: 'Resolver um sudoku tentando números e voltando quando dá errado é…', o: ['Backtracking', 'Busca binária', 'Hash', 'Heap'], a: 0, e: 'Tentar, testar, desfazer e tentar a próxima opção.' }
    ]
  });
  add(12, {
    titulo: 'Merge sort', tipo: 'js',
    licao: R`O **merge sort** ordena em O(n log n) sempre, mesmo no pior caso:

1. Se o array tem 0 ou 1 elemento, já está ordenado.
2. Divida ao meio e ordene cada metade (recursão).
3. **Intercale** as duas metades ordenadas: compare as "frentes" e pegue a menor, até acabar.

Comparando: com 200 mil números, um O(n²) faz cerca de 40 bilhões de passos; o merge sort faz uns 3,5 milhões. Ele também é **estável** (iguais mantêm a ordem original), o que importa ao ordenar registros por mais de um critério.`,
    enun: R`Escreva **function mergeSort(v)**, que devolve um **novo** array ordenado (crescente), sem alterar o original e sem usar .sort. O último teste ordena 200 mil números: algoritmos O(n²) não terminam a tempo.`,
    inicial: 'function mergeSort(v) {\n  if (v.length <= 1) return v.slice();\n  \n}',
    sol: R`function mergeSort(v) {
  if (v.length <= 1) return v.slice();
  const meio = v.length >> 1;
  const a = mergeSort(v.slice(0, meio)), b = mergeSort(v.slice(meio));
  const r = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) r.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) r.push(a[i++]);
  while (j < b.length) r.push(b[j++]);
  return r;
}`,
    proibido: ['.sort('],
    casos: [
      ['Pequeno', 'return mergeSort([5, 2, 9, 1, 5, 6]);', [1, 2, 5, 5, 6, 9]],
      ['Vazio e unitário', 'return [mergeSort([]), mergeSort([7])];', [[], [7]]],
      ['Negativos', 'return mergeSort([3, -1, 0, -10, 8]);', [-10, -1, 0, 3, 8]],
      ['Não altera o original', 'const v = [3, 1, 2]; mergeSort(v); return v;', [3, 1, 2]],
      ['200 mil números', 'let x = 7; const v = []; for (let i = 0; i < 200000; i++) { x = (x * 48271) % 2147483647; v.push(x % 1000000); } const r = mergeSort(v); const ok = v.slice().sort((a, b) => a - b); return r.length === ok.length && r.every((y, i) => y === ok[i]);', true]
    ],
    dica: 'meio = v.length >> 1; ordene v.slice(0, meio) e v.slice(meio) recursivamente; intercale com dois índices i e j.'
  });
  add(12, {
    titulo: 'Janela deslizante', tipo: 'js',
    licao: R`A técnica da **janela deslizante** troca laços aninhados (O(n²)) por um único passeio (O(n)). Você mantém uma "janela" [ini, i] que satisfaz uma regra e, quando a regra quebra, avança o ini.

Exemplo: maior trecho sem letras repetidas. Guarde num Map a última posição em que cada letra apareceu. Se a letra atual já apareceu **dentro** da janela, mova ini para logo depois dessa aparição.

~~~js
// "abcabcbb"
//  [abc]     → tamanho 3
//   [bca]    → a se repetiu: ini pulou para depois do primeiro a
~~~`,
    enun: R`Escreva **function maiorSemRepetir(s)**, que devolve o tamanho do maior trecho contínuo de s sem caracteres repetidos. Ex: "abcabcbb" → 3 ("abc").`,
    inicial: 'function maiorSemRepetir(s) {\n  \n}',
    sol: R`function maiorSemRepetir(s) {
  const ultimo = new Map();
  let ini = 0, melhor = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (ultimo.has(c) && ultimo.get(c) >= ini) ini = ultimo.get(c) + 1;
    ultimo.set(c, i);
    melhor = Math.max(melhor, i - ini + 1);
  }
  return melhor;
}`,
    casos: [
      ['abcabcbb', 'return maiorSemRepetir("abcabcbb");', 3],
      ['bbbbb', 'return maiorSemRepetir("bbbbb");', 1],
      ['pwwkew', 'return maiorSemRepetir("pwwkew");', 3],
      ['Vazia', 'return maiorSemRepetir("");', 0],
      ['abba', 'return maiorSemRepetir("abba");', 2],
      ['100 mil caracteres', 'let s = ""; const alf = "abcdefghijklmnopqrstuvwxyz"; for (let i = 0; i < 100000; i++) s += alf[(i * 7) % 26]; return maiorSemRepetir(s);', 26]
    ],
    dica: 'Map com a última posição de cada caractere. Se ultimo.get(c) >= ini, faça ini = ultimo.get(c) + 1. A resposta é o maior i - ini + 1.'
  });
  add(12, {
    titulo: 'BFS: menor caminho no labirinto', tipo: 'js',
    licao: R`A **busca em largura** (BFS) explora um grafo em "ondas": primeiro tudo a 1 passo, depois a 2 passos… Por isso, a primeira vez que alcança o destino é pelo **menor caminho** (quando todos os passos custam igual).

~~~js
const fila = [inicio];
const dist = { [inicio]: 0 };
for (let k = 0; k < fila.length; k++) {   // usar um índice evita o shift lento
  const atual = fila[k];
  for (const viz of vizinhos(atual)) {
    if (!(viz in dist)) {
      dist[viz] = dist[atual] + 1;
      fila.push(viz);
    }
  }
}
~~~

Numa grade, os vizinhos são as 4 casas em volta (cima, baixo, esquerda, direita) que estão livres.`,
    enun: R`Escreva **function menorCaminho(grade)**. grade é um array de strings em que "." é livre e "#" é parede. Saindo do canto superior esquerdo até o canto inferior direito, andando só na horizontal e na vertical, devolva o número mínimo de passos, ou -1 se não houver caminho.`,
    inicial: 'function menorCaminho(grade) {\n  \n}',
    sol: R`function menorCaminho(grade) {
  const L = grade.length, C = grade[0].length;
  if (grade[0][0] === "#" || grade[L - 1][C - 1] === "#") return -1;
  const dist = grade.map(l => Array(l.length).fill(-1));
  const fila = [[0, 0]];
  dist[0][0] = 0;
  for (let k = 0; k < fila.length; k++) {
    const [i, j] = fila[k];
    if (i === L - 1 && j === C - 1) return dist[i][j];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di, b = j + dj;
      if (a >= 0 && b >= 0 && a < L && b < C && grade[a][b] === "." && dist[a][b] < 0) {
        dist[a][b] = dist[i][j] + 1;
        fila.push([a, b]);
      }
    }
  }
  return -1;
}`,
    casos: [
      ['Livre 3x3', 'return menorCaminho(["...", "...", "..."]);', 4],
      ['Com paredes', 'return menorCaminho([".#...", ".#.#.", "...#."]);', 10],
      ['Sem saída', 'return menorCaminho([".#", "#."]);', -1],
      ['Uma casa só', 'return menorCaminho(["."]);', 0],
      ['Grade 200x200', 'const g = []; for (let i = 0; i < 200; i++) g.push(".".repeat(200)); return menorCaminho(g);', 398]
    ],
    dica: 'Use uma matriz dist preenchida com -1, uma fila começando em [0, 0] e um índice k para andar pela fila. Ao visitar um vizinho livre ainda não visto, dist = dist atual + 1.'
  });
  add(12, {
    titulo: 'DFS: contar ilhas', tipo: 'js',
    licao: R`A **busca em profundidade** (DFS) vai o mais fundo possível antes de voltar. Para contar ilhas: percorra o mapa; ao achar uma terra ainda não visitada, conte uma ilha nova e "inunde" (visite) todas as terras ligadas a ela.

É o mesmo algoritmo do **balde de tinta** dos editores de imagem (flood fill) e o jeito de achar **componentes conectados** em redes.

Cuidado: DFS recursiva em mapas enormes pode estourar a pilha de chamadas. Uma **pilha explícita** (um array com push/pop) resolve:

~~~js
const pilha = [[i, j]];
while (pilha.length) {
  const [a, b] = pilha.pop();
  // empilhe os vizinhos de terra ainda não visitados
}
~~~`,
    enun: R`Escreva **function contarIlhas(mapa)**. mapa é um array de strings com "1" (terra) e "0" (água). Uma ilha é um grupo de terras ligadas na horizontal ou na vertical (diagonal não conta). Devolva quantas ilhas existem. O último teste é um mapa 300×300: cuidado com recursão profunda demais.`,
    inicial: 'function contarIlhas(mapa) {\n  \n}',
    sol: R`function contarIlhas(mapa) {
  const L = mapa.length, C = L ? mapa[0].length : 0;
  const visto = mapa.map(l => Array(l.length).fill(false));
  let ilhas = 0;
  for (let i = 0; i < L; i++) for (let j = 0; j < C; j++) {
    if (mapa[i][j] !== "1" || visto[i][j]) continue;
    ilhas++;
    const pilha = [[i, j]];
    visto[i][j] = true;
    while (pilha.length) {
      const [a, b] = pilha.pop();
      for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) {
        if (x >= 0 && y >= 0 && x < L && y < C && mapa[x][y] === "1" && !visto[x][y]) {
          visto[x][y] = true;
          pilha.push([x, y]);
        }
      }
    }
  }
  return ilhas;
}`,
    casos: [
      ['Três ilhas', 'return contarIlhas(["11000", "11000", "00100", "00011"]);', 3],
      ['Uma grande', 'return contarIlhas(["11110", "11010", "11000", "00000"]);', 1],
      ['Diagonal não liga', 'return contarIlhas(["101", "010", "101"]);', 5],
      ['Sem terra', 'return contarIlhas(["000", "000"]);', 0],
      ['Mapa vazio', 'return contarIlhas([]);', 0],
      ['Mapa 300x300', 'const m = []; for (let i = 0; i < 300; i++) { let s = ""; for (let j = 0; j < 300; j++) s += (i % 2 === 0 || j === 0) ? "1" : "0"; m.push(s); } return contarIlhas(m);', 1]
    ],
    dica: 'Matriz visto. Para cada "1" não visitado: ilhas++ e use uma pilha para visitar todos os "1" vizinhos, marcando visto ao empilhar.'
  });
  add(12, {
    titulo: 'Dijkstra: menor caminho com custos', tipo: 'js',
    licao: R`Quando as estradas têm **custos diferentes** (distância, tempo, preço), a BFS não serve. O **algoritmo de Dijkstra** (1959) resolve para custos não negativos:

1. A distância até a origem é 0; até as outras, infinito.
2. Pegue a cidade **não finalizada** com menor distância conhecida e marque como finalizada.
3. Para cada vizinho dela, veja se passar por ela encurta o caminho: {{dist[u] + custo < dist[v]}}.
4. Repita até não restar cidade alcançável.

Com uma heap como fila de prioridade, ele roda em O((V + E) log V). GPS e protocolos de roteamento da internet usam variações dele.`,
    enun: R`Escreva **function dijkstra(grafo, origem)**. grafo é um objeto em que grafo.A = { B: 4, C: 1 } significa estrada de A para B com custo 4 e de A para C com custo 1. Devolva um objeto com a menor distância da origem até cada cidade alcançável (incluindo a origem, com 0).`,
    inicial: 'function dijkstra(grafo, origem) {\n  const dist = { [origem]: 0 };\n  \n  return dist;\n}',
    sol: R`function dijkstra(grafo, origem) {
  const dist = { [origem]: 0 }, feito = new Set();
  while (true) {
    let u = null;
    for (const v in dist) if (!feito.has(v) && (u === null || dist[v] < dist[u])) u = v;
    if (u === null) break;
    feito.add(u);
    for (const [v, custo] of Object.entries(grafo[u] || {})) {
      if (dist[v] === undefined || dist[u] + custo < dist[v]) dist[v] = dist[u] + custo;
    }
  }
  return dist;
}`,
    casos: [
      ['Exemplo', 'return dijkstra({ A: { B: 4, C: 1 }, C: { B: 2, D: 5 }, B: { D: 1 }, D: {} }, "A");', { A: 0, B: 3, C: 1, D: 4 }],
      ['Inalcançável fica de fora', 'return dijkstra({ A: { B: 1 }, B: {}, Z: { A: 1 } }, "A");', { A: 0, B: 1 }],
      ['Caminho longo mais barato', 'return dijkstra({ S: { T: 10, X: 1 }, X: { Y: 1 }, Y: { T: 1 } }, "S");', { S: 0, T: 3, X: 1, Y: 2 }],
      ['Sozinha', 'return dijkstra({ A: {} }, "A");', { A: 0 }],
      ['Mão dupla', 'return dijkstra({ A: { B: 2 }, B: { A: 2, C: 3 }, C: { B: 3 } }, "C");', { C: 0, B: 3, A: 5 }]
    ],
    dica: 'Repita: escolha o u não finalizado com menor dist; finalize; para cada vizinho v com custo, se dist[v] for undefined ou dist[u] + custo for menor, atualize.'
  });
  add(12, {
    titulo: 'Ordenação topológica', tipo: 'js',
    licao: R`Muitos problemas são **dependências**: disciplinas com pré-requisitos, tarefas de um projeto, pacotes do npm que precisam de outros pacotes. Isso é um grafo dirigido, e uma ordem que respeita todas as dependências é uma **ordenação topológica**.

**Algoritmo de Kahn**:
1. Conte quantos pré-requisitos cada item tem (o "grau de entrada").
2. Coloque numa fila todos os itens com zero pré-requisitos.
3. Tire um item da fila, ponha na resposta e "libere" quem dependia dele (diminua o grau). Quem chegar a zero entra na fila.
4. Se sobrar item sem entrar na resposta, existe um **ciclo** (A depende de B, que depende de A) e não há ordem possível.`,
    enun: R`Escreva **function ordemDeEstudo(prereqs)**. prereqs é um objeto em que prereqs["Algoritmos"] = ["Lógica"] significa que Lógica vem antes de Algoritmos. Devolva um array com todas as disciplinas (as chaves e os pré-requisitos) numa ordem válida, ou null se houver dependência circular.`,
    inicial: 'function ordemDeEstudo(prereqs) {\n  \n}',
    sol: R`function ordemDeEstudo(prereqs) {
  const grau = new Map(), saem = new Map();
  const no = x => { if (!grau.has(x)) { grau.set(x, 0); saem.set(x, []); } };
  for (const [d, reqs] of Object.entries(prereqs)) {
    no(d);
    for (const r of reqs) { no(r); saem.get(r).push(d); grau.set(d, grau.get(d) + 1); }
  }
  const fila = [...grau.keys()].filter(x => grau.get(x) === 0), ordem = [];
  for (let k = 0; k < fila.length; k++) {
    const x = fila[k];
    ordem.push(x);
    for (const y of saem.get(x)) {
      grau.set(y, grau.get(y) - 1);
      if (grau.get(y) === 0) fila.push(y);
    }
  }
  return ordem.length === grau.size ? ordem : null;
}`,
    casos: [
      ['Cadeia simples', VALIDA_ORDEM({ 'Algoritmos': ['Lógica'], 'Estruturas de Dados': ['Algoritmos'], 'Lógica': [] }), 'ok'],
      ['Vários pré-requisitos', VALIDA_ORDEM({ 'Banco de Dados': ['Lógica'], 'Back-end': ['JavaScript', 'Banco de Dados'], 'JavaScript': ['Lógica'], 'Projeto Final': ['Back-end', 'Front-end'], 'Front-end': ['JavaScript'] }), 'ok'],
      ['Pré-requisito que não é chave', VALIDA_ORDEM({ 'B': ['A'], 'C': ['A', 'B'] }), 'ok'],
      ['Ciclo', 'return ordemDeEstudo({ A: ["B"], B: ["C"], C: ["A"] });', null],
      ['Ciclo escondido', 'return ordemDeEstudo({ A: [], B: ["A", "D"], C: ["B"], D: ["C"] });', null]
    ],
    dica: 'Monte grau (quantos pré-requisitos) e saem (quem depende de quem). Comece pelos de grau 0 e vá liberando. Se a ordem final tiver menos itens que o total, há ciclo.'
  });
  add(12, {
    titulo: 'Programação dinâmica: troco mínimo', tipo: 'js',
    licao: R`**Programação dinâmica** (PD): resolva subproblemas menores, guarde as respostas numa tabela e monte a resposta final com elas.

Troco mínimo para o valor V: se você usar uma moeda m por último, precisa de 1 + (o mínimo para V − m). Então:

~~~js
dp[0] = 0
dp[v] = min( dp[v - m] + 1 )  para cada moeda m <= v
~~~

Calcule dp[1], dp[2], … até dp[valor]. São O(valor × moedas) passos, contra uma quantidade exponencial de combinações na força bruta.`,
    enun: R`Escreva **function trocoMinimo(moedas, valor)**, que devolve o menor número de moedas que somam exatamente valor (cada moeda pode ser usada várias vezes), ou -1 se for impossível.`,
    inicial: 'function trocoMinimo(moedas, valor) {\n  const dp = new Array(valor + 1).fill(Infinity);\n  dp[0] = 0;\n  \n}',
    sol: R`function trocoMinimo(moedas, valor) {
  const dp = new Array(valor + 1).fill(Infinity);
  dp[0] = 0;
  for (let v = 1; v <= valor; v++)
    for (const m of moedas) if (m <= v && dp[v - m] + 1 < dp[v]) dp[v] = dp[v - m] + 1;
  return dp[valor] === Infinity ? -1 : dp[valor];
}`,
    casos: [
      ['O guloso erra aqui', 'return trocoMinimo([1, 3, 4], 6);', 2],
      ['Centavos do real', 'return trocoMinimo([1, 5, 10, 25, 50, 100], 289);', 9],
      ['Impossível', 'return trocoMinimo([2], 3);', -1],
      ['Valor zero', 'return trocoMinimo([1, 2], 0);', 0],
      ['Valor grande', 'return trocoMinimo([7, 11, 13], 10000);', 770]
    ],
    dica: 'Para v de 1 até valor, para cada moeda m <= v: dp[v] = Math.min(dp[v], dp[v - m] + 1). No fim, Infinity significa impossível.'
  });
  add(12, {
    titulo: 'Programação dinâmica: mochila', tipo: 'js',
    licao: R`O **problema da mochila 0/1**: cada item tem peso e valor e pode ser levado **uma vez**. Qual o maior valor total sem passar da capacidade?

O guloso (pegar os mais valiosos primeiro) falha. Com PD, dp[c] é o melhor valor com capacidade c. Para cada item, percorra as capacidades **de trás para frente** (para não usar o mesmo item duas vezes):

~~~js
for (const { peso, valor } of itens)
  for (let c = capacidade; c >= peso; c--)
    dp[c] = Math.max(dp[c], dp[c - peso] + valor);
~~~

Variações da mochila aparecem em orçamento, alocação de recursos e carregamento de caminhões.`,
    enun: R`Escreva **function mochila(itens, capacidade)**. Cada item é { peso, valor } e só pode ser levado uma vez. Devolva o maior valor total possível sem ultrapassar a capacidade. O último teste tem 40 itens: testar todas as combinações (2⁴⁰) não termina.`,
    inicial: 'function mochila(itens, capacidade) {\n  const dp = new Array(capacidade + 1).fill(0);\n  \n}',
    sol: R`function mochila(itens, capacidade) {
  const dp = new Array(capacidade + 1).fill(0);
  for (const { peso, valor } of itens)
    for (let c = capacidade; c >= peso; c--) dp[c] = Math.max(dp[c], dp[c - peso] + valor);
  return dp[capacidade];
}`,
    casos: [
      ['Clássico', 'return mochila([{ peso: 1, valor: 1 }, { peso: 3, valor: 4 }, { peso: 4, valor: 5 }, { peso: 5, valor: 7 }], 7);', 9],
      ['Nada cabe', 'return mochila([{ peso: 10, valor: 100 }], 5);', 0],
      ['Cabe tudo', 'return mochila([{ peso: 1, valor: 2 }, { peso: 2, valor: 3 }], 10);', 5],
      ['Guloso por valor falha', 'return mochila([{ peso: 5, valor: 10 }, { peso: 4, valor: 7 }, { peso: 4, valor: 7 }], 8);', 14],
      ['40 itens', 'const it = []; for (let i = 1; i <= 40; i++) it.push({ peso: (i * 7) % 23 + 1, valor: (i * 13) % 29 + 1 }); return mochila(it, 100);', 322]
    ],
    dica: 'dp[c] = melhor valor com capacidade c. Para cada item, de c = capacidade até c = peso (decrescendo): dp[c] = Math.max(dp[c], dp[c - peso] + valor).'
  });
  add(12, {
    titulo: 'CHEFÃO: N rainhas', tipo: 'js', chefe: true,
    licao: R`**Chefão dos algoritmos.** Coloque n rainhas de xadrez num tabuleiro n×n sem que nenhuma ataque outra: nunca duas na mesma linha, coluna ou diagonal.

**Backtracking**: coloque uma rainha por linha. Em cada linha, tente cada coluna livre; se for válida, avance para a próxima linha; quando voltar, **desfaça** a escolha e tente a próxima coluna.

Truque para testar diagonais em O(1): na mesma diagonal "\" a diferença {{linha - coluna}} é igual; na diagonal "/" a soma {{linha + coluna}} é igual. Guarde colunas e diagonais ocupadas em Sets.`,
    enun: R`Escreva **function nRainhas(n)**, que devolve de quantas maneiras é possível colocar n rainhas num tabuleiro n×n sem que nenhuma ataque outra.`,
    inicial: 'function nRainhas(n) {\n  \n}',
    sol: R`function nRainhas(n) {
  const col = new Set(), d1 = new Set(), d2 = new Set();
  let total = 0;
  const colocar = linha => {
    if (linha === n) { total++; return; }
    for (let c = 0; c < n; c++) {
      if (col.has(c) || d1.has(linha + c) || d2.has(linha - c)) continue;
      col.add(c); d1.add(linha + c); d2.add(linha - c);
      colocar(linha + 1);
      col.delete(c); d1.delete(linha + c); d2.delete(linha - c);
    }
  };
  colocar(0);
  return total;
}`,
    casos: [
      ['n = 1', 'return nRainhas(1);', 1],
      ['n = 2 e 3 (impossível)', 'return [nRainhas(2), nRainhas(3)];', [0, 0]],
      ['n = 4', 'return nRainhas(4);', 2],
      ['n = 6', 'return nRainhas(6);', 4],
      ['n = 8 (o tabuleiro de xadrez)', 'return nRainhas(8);', 92],
      ['n = 10', 'return nRainhas(10);', 724]
    ],
    dica: 'Função recursiva colocar(linha): se linha === n, conte 1. Senão, para cada coluna c livre (col, linha + c e linha - c fora dos Sets), marque, chame colocar(linha + 1) e desmarque.'
  });

  /* ================= A5 — ASSÍNCRONO E CONCORRÊNCIA ================= */
  add(13, {
    titulo: 'Síncrono, assíncrono e o event loop', tipo: 'quiz', lang: 'js',
    licao: R`O JavaScript executa seu código numa **única thread principal**. Se ela ficar presa num laço pesado, a página congela. Para não travar enquanto espera rede, disco ou timers, o JS usa operações **assíncronas**: você pede algo e continua; quando fica pronto, um callback entra numa fila.

O **event loop** coordena tudo:
1. Roda o código síncrono até a pilha de chamadas esvaziar.
2. Esvazia **toda** a fila de **microtarefas** (callbacks de Promise, continuações de await, queueMicrotask).
3. Pega **uma** tarefa da fila de **tarefas** (setTimeout, cliques, mensagens) e volta ao passo 2.

Evolução da escrita assíncrona: callbacks → Promises → async/await (o mesmo mecanismo, com cara de código síncrono).

**Concorrência** é lidar com várias tarefas alternando entre elas; **paralelismo** é executar ao mesmo tempo de verdade (Web Workers, várias threads ou processadores).`,
    qs: [
      { q: 'No navegador, seu código JavaScript roda em…', o: ['Várias threads ao mesmo tempo', 'Uma thread principal, coordenada pelo event loop', 'Uma thread por função', 'Uma thread por variável'], a: 1, e: 'Por isso um laço pesado trava a página: não há outra thread para desenhar a tela.' },
      { q: 'Depois que o código síncrono termina, o que roda primeiro?', o: ['Um setTimeout(…, 0)', 'Um Promise.then', 'Os dois juntos', 'Depende do computador'], a: 1, e: 'Callbacks de Promise são microtarefas, e a fila de microtarefas é esvaziada antes da próxima tarefa, como um timer.' },
      { q: 'Um laço de 5 segundos no código principal…', o: ['Roda em paralelo', 'Trava a página até terminar', 'É ignorado', 'Vira assíncrono sozinho'], a: 1, e: 'Trabalho pesado deve ir para um Web Worker ou ser dividido em pedaços.' },
      { q: 'Concorrência e paralelismo…', o: ['São a mesma coisa', 'Concorrência é alternar entre tarefas; paralelismo é executar ao mesmo tempo de verdade', 'Paralelismo é sempre mais lento', 'Concorrência exige vários processadores'], a: 1, e: 'Um único garçom atendendo várias mesas é concorrência; vários garçons é paralelismo.' },
      { q: 'Uma condição de corrida (race condition) é…', o: ['Um laço infinito', 'Um bug em que o resultado depende da ordem em que tarefas concorrentes terminam', 'Um teste de velocidade', 'Um erro de sintaxe'], a: 1, e: 'Ex: duas compras simultâneas leem o mesmo estoque "1" e as duas vendem o último item.' }
    ]
  });
  add(13, {
    titulo: 'A ordem do event loop', tipo: 'preverjs',
    licao: R`Preveja a ordem dos logs. Use as regras:
1. Código síncrono primeiro, de cima para baixo.
2. Depois, **todas** as microtarefas (Promise.then e queueMicrotask), na ordem em que foram agendadas.
3. Por último, as tarefas (setTimeout), mesmo com 0 ms.`,
    codigo: R`console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
queueMicrotask(() => console.log("D"));
console.log("E");`
  });
  add(13, {
    titulo: 'async/await por dentro', tipo: 'preverjs',
    licao: R`Uma função async roda **sincronamente até o primeiro await**. Ali ela pausa e devolve o controle para quem a chamou. O resto continua depois, quando a espera termina.

Promise.all espera várias Promises **em paralelo** e devolve os resultados na ordem da lista, não na ordem em que terminaram.`,
    codigo: R`async function tarefa(nome, ms) {
  console.log("início " + nome);
  await new Promise(r => setTimeout(r, ms));
  console.log("fim " + nome);
  return nome;
}

async function principal() {
  console.log("1");
  const a = tarefa("lenta", 60);
  const b = tarefa("rápida", 10);
  console.log("2");
  const r = await Promise.all([a, b]);
  console.log(r.join(","));
}

principal();
console.log("3");`
  });
  add(13, {
    titulo: 'Promises na mão', tipo: 'js',
    licao: R`Uma **Promise** representa um valor que vai chegar no futuro. Ela termina **resolvida** (com um valor) ou **rejeitada** (com um erro).

~~~js
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("pronto"), 100);
});
p.then(v => console.log(v)).catch(e => console.log(e.message));

// com async/await:
async function f() {
  try {
    const v = await p;
  } catch (e) { /* rejeitou */ }
}
~~~

{{Promise.race([p1, p2])}} termina junto com a **primeira** que terminar, perfeito para impor um tempo limite.`,
    enun: R`Escreva:
- **esperar(ms)**: devolve uma Promise resolvida depois de ms milissegundos.
- **comTempoLimite(promessa, ms)**: resolve com o valor da promessa se ela terminar a tempo, ou rejeita com um Error de mensagem **tempo esgotado** se passar de ms. Se a promessa rejeitar antes, repasse o erro dela.`,
    inicial: 'function esperar(ms) {\n  \n}\n\nfunction comTempoLimite(promessa, ms) {\n  \n}',
    sol: R`function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function comTempoLimite(promessa, ms) {
  return Promise.race([
    promessa,
    new Promise((_, rejeitar) => setTimeout(() => rejeitar(new Error("tempo esgotado")), ms))
  ]);
}`,
    casos: [
      ['esperar devolve uma Promise', 'return esperar(1) instanceof Promise;', true],
      ['esperar espera', 'const t = Date.now(); await esperar(50); return Date.now() - t >= 40;', true],
      ['Chegou a tempo', 'return await comTempoLimite(esperar(10).then(() => "ok"), 300);', 'ok'],
      ['Atrasou', 'try { await comTempoLimite(esperar(400), 30); return "não rejeitou"; } catch (e) { return e.message; }', 'tempo esgotado'],
      ['Repassa o erro', 'try { await comTempoLimite(Promise.reject(new Error("falhou")), 100); return "não rejeitou"; } catch (e) { return e.message; }', 'falhou']
    ],
    dica: 'esperar: return new Promise(r => setTimeout(r, ms)). comTempoLimite: Promise.race entre a promessa e uma Promise que rejeita depois de ms.'
  });
  add(13, {
    titulo: 'Tentar de novo (retry)', tipo: 'js',
    licao: R`Redes falham. Um padrão profissional é **tentar de novo** algumas vezes antes de desistir, muitas vezes esperando cada vez mais entre as tentativas (**backoff exponencial**: 1 s, 2 s, 4 s…).

~~~js
for (let i = 0; i < tentativas; i++) {
  try {
    return await fn();     // deu certo: sai devolvendo
  } catch (e) {
    ultimoErro = e;        // guarda e tenta de novo
  }
}
throw ultimoErro;
~~~

Só faz sentido repetir operações **idempotentes**: as que podem rodar mais de uma vez sem estrago. Consultar um saldo, sim; cobrar um cartão, só com cuidado.`,
    enun: R`Escreva **async function tentarDeNovo(fn, tentativas)**. Ela chama a função assíncrona fn; se fn rejeitar, tenta de novo, até o total de tentativas. Devolva o primeiro resultado de sucesso. Se todas falharem, rejeite com o erro da última tentativa.`,
    inicial: 'async function tentarDeNovo(fn, tentativas) {\n  \n}',
    sol: R`async function tentarDeNovo(fn, tentativas) {
  let ultimoErro;
  for (let i = 0; i < tentativas; i++) {
    try {
      return await fn(i + 1);
    } catch (e) {
      ultimoErro = e;
    }
  }
  throw ultimoErro;
}`,
    casos: [
      ['Sucesso de primeira', 'let n = 0; const r = await tentarDeNovo(async () => { n++; return "ok"; }, 3); return [r, n];', ['ok', 1]],
      ['Falha 2 vezes, depois funciona', 'let n = 0; const r = await tentarDeNovo(async () => { n++; if (n < 3) throw new Error("falha " + n); return "ok"; }, 5); return [r, n];', ['ok', 3]],
      ['Sempre falha', 'let n = 0; try { await tentarDeNovo(async () => { n++; throw new Error("erro " + n); }, 4); return "não rejeitou"; } catch (e) { return [e.message, n]; }', ['erro 4', 4]],
      ['Respeita o limite', 'let n = 0; try { await tentarDeNovo(async () => { n++; throw new Error("x"); }, 2); } catch (e) {} return n;', 2]
    ],
    dica: 'Use for com try { return await fn(); } catch (e) { ultimoErro = e; } e, depois do laço, throw ultimoErro.'
  });
  add(13, {
    titulo: 'Seu próprio Promise.all', tipo: 'js',
    licao: R`{{Promise.all}} dispara tudo **ao mesmo tempo** e espera todas. Reconstruí-lo mostra como Promises funcionam:

- Crie uma Promise nova e, dentro dela, assine o then de cada item.
- Guarde cada resultado **no índice certo** (elas podem terminar fora de ordem).
- Conte quantas faltam; quando chegar a 0, resolva.
- Na primeira rejeição, rejeite tudo.
- {{Promise.resolve(x)}} transforma qualquer valor em Promise, assim números comuns também funcionam.`,
    enun: R`Escreva **function todas(promessas)**, que funciona como Promise.all, sem usar Promise.all, Promise.allSettled, Promise.race ou Promise.any. Ela devolve uma Promise com o array de resultados **na ordem da entrada**, rejeita assim que alguma rejeitar e resolve [] para lista vazia. Valores que não são Promise também devem funcionar.`,
    inicial: 'function todas(promessas) {\n  return new Promise((resolver, rejeitar) => {\n    \n  });\n}',
    sol: R`function todas(promessas) {
  return new Promise((resolver, rejeitar) => {
    const r = new Array(promessas.length);
    let faltam = promessas.length;
    if (faltam === 0) return resolver([]);
    promessas.forEach((p, i) => {
      Promise.resolve(p).then(v => {
        r[i] = v;
        if (--faltam === 0) resolver(r);
      }, rejeitar);
    });
  });
}`,
    proibido: ['Promise.all', 'Promise.race', 'Promise.any'],
    casos: [
      ['Ordem preservada', 'const atraso = (v, ms) => new Promise(r => setTimeout(() => r(v), ms)); return await todas([atraso("a", 40), atraso("b", 5), atraso("c", 20)]);', ['a', 'b', 'c']],
      ['Lista vazia', 'return await todas([]);', []],
      ['Valores comuns', 'return await todas([1, Promise.resolve(2), 3]);', [1, 2, 3]],
      ['Rejeita', 'try { await todas([Promise.resolve(1), Promise.reject(new Error("ops"))]); return "não rejeitou"; } catch (e) { return e.message; }', 'ops'],
      ['Em paralelo, não em série', 'const atraso = ms => new Promise(r => setTimeout(r, ms)); const t = Date.now(); await todas([atraso(100), atraso(100), atraso(100)]); return Date.now() - t < 250;', true]
    ],
    dica: 'Dentro do new Promise: um array r, um contador faltam e, para cada p no índice i, Promise.resolve(p).then(v => { r[i] = v; if (--faltam === 0) resolver(r); }, rejeitar).'
  });
  add(13, {
    titulo: 'Debounce', tipo: 'js',
    licao: R`Numa busca que consulta a API a cada letra digitada, "programação" dispara 11 requisições. Com **debounce**, a função só roda quando o usuário **para de digitar** por alguns milissegundos.

A ideia combina closure e timer: cada chamada **cancela** o timer anterior ({{clearTimeout}}) e agenda um novo.

O primo do debounce é o **throttle**, que garante no máximo uma execução a cada X ms. Ele é útil em eventos de rolagem e redimensionamento.`,
    enun: R`Escreva **function debounce(fn, ms)**, que devolve uma nova função. Chamadas seguidas da nova função fazem fn rodar uma única vez, ms milissegundos depois da **última** chamada, com os argumentos da última chamada.`,
    inicial: 'function debounce(fn, ms) {\n  let timer = null;\n  return function (...args) {\n    \n  };\n}',
    sol: R`function debounce(fn, ms) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), ms);
  };
}`,
    casos: [
      ['Várias chamadas, uma execução', 'const chamadas = []; const d = debounce(x => chamadas.push(x), 30); d(1); d(2); d(3); await new Promise(r => setTimeout(r, 90)); return chamadas;', [3]],
      ['Ainda não rodou', 'let n = 0; const d = debounce(() => n++, 80); d(); await new Promise(r => setTimeout(r, 10)); return n;', 0],
      ['Pausas longas rodam de novo', 'const chamadas = []; const d = debounce(x => chamadas.push(x), 20); d("a"); await new Promise(r => setTimeout(r, 70)); d("b"); await new Promise(r => setTimeout(r, 70)); return chamadas;', ['a', 'b']],
      ['Vários argumentos', 'let r = null; const d = debounce((a, b) => { r = a + b; }, 10); d(1, 2); d(5, 5); await new Promise(r2 => setTimeout(r2, 50)); return r;', 10]
    ],
    dica: 'Dentro da função devolvida: clearTimeout(timer); timer = setTimeout(() => fn(...args), ms);'
  });
  add(13, {
    titulo: 'Paginação assíncrona', tipo: 'js',
    licao: R`APIs reais não devolvem 1 milhão de registros de uma vez: elas **paginam**. Cada resposta traz um pedaço e um indicador da próxima página (ou um "cursor").

~~~js
let pagina = 1;
while (pagina !== null) {
  const resposta = await buscarPagina(pagina);
  // use resposta.itens
  pagina = resposta.proxima;
}
~~~

Note que o await dentro do while busca **uma página de cada vez**: é sequencial de propósito, porque você só sabe qual é a próxima depois de receber a atual.`,
    enun: R`Escreva **async function buscarTodos(buscarPagina)**. buscarPagina(n) é uma função assíncrona (como uma API) que devolve { itens: [...], proxima: número ou null }. Comece na página 1, siga proxima até ela ser null e devolva todos os itens juntos, em ordem.`,
    inicial: 'async function buscarTodos(buscarPagina) {\n  const todos = [];\n  \n  return todos;\n}',
    sol: R`async function buscarTodos(buscarPagina) {
  const todos = [];
  let pagina = 1;
  while (pagina !== null && pagina !== undefined) {
    const r = await buscarPagina(pagina);
    todos.push(...r.itens);
    pagina = r.proxima;
  }
  return todos;
}`,
    casos: [
      ['Três páginas', 'const api = async n => { await new Promise(r => setTimeout(r, 5)); const p = { 1: { itens: ["a", "b"], proxima: 2 }, 2: { itens: ["c"], proxima: 3 }, 3: { itens: ["d", "e"], proxima: null } }; return p[n]; }; return await buscarTodos(api);', ['a', 'b', 'c', 'd', 'e']],
      ['Página única', 'return await buscarTodos(async () => ({ itens: [1, 2, 3], proxima: null }));', [1, 2, 3]],
      ['Segue o cursor', 'const vistas = []; const api = async n => { vistas.push(n); return n === 1 ? { itens: [1], proxima: 5 } : { itens: [2], proxima: null }; }; const r = await buscarTodos(api); return [r, vistas];', [[1, 2], [1, 5]]],
      ['Sem itens', 'return await buscarTodos(async () => ({ itens: [], proxima: null }));', []]
    ],
    dica: 'let pagina = 1; while (pagina !== null) { const r = await buscarPagina(pagina); todos.push(...r.itens); pagina = r.proxima; }'
  });
  add(13, {
    titulo: 'CHEFÃO: limite de concorrência', tipo: 'js', chefe: true,
    licao: R`**Chefão do assíncrono.** Disparar 1.000 requisições ao mesmo tempo derruba servidores e estoura limites de API. Fazer uma por vez é lento demais. O equilíbrio é um **pool**: no máximo N tarefas em andamento ao mesmo tempo.

Uma solução elegante: crie N "trabalhadores" assíncronos. Cada um pega a próxima tarefa livre, espera ela terminar e pega outra, até acabar a lista. Como o JS tem uma thread só, {{const i = proxima++}} nunca é executado por dois trabalhadores ao mesmo tempo, então não há corrida.`,
    enun: R`Escreva **async function executarComLimite(tarefas, limite)**. tarefas é um array de funções que devolvem Promises. Execute todas, mas nunca mais do que limite ao mesmo tempo. Devolva os resultados na mesma ordem das tarefas. Se alguma falhar, rejeite com o erro dela.`,
    inicial: 'async function executarComLimite(tarefas, limite) {\n  const resultados = new Array(tarefas.length);\n  \n  return resultados;\n}',
    sol: R`async function executarComLimite(tarefas, limite) {
  const resultados = new Array(tarefas.length);
  let proxima = 0;
  async function trabalhador() {
    while (proxima < tarefas.length) {
      const i = proxima++;
      resultados[i] = await tarefas[i]();
    }
  }
  const n = Math.min(limite, tarefas.length);
  await Promise.all(Array.from({ length: n }, () => trabalhador()));
  return resultados;
}`,
    casos: [
      ['Ordem e limite', 'let ativas = 0, pico = 0; const t = (v, ms) => async () => { ativas++; pico = Math.max(pico, ativas); await new Promise(r => setTimeout(r, ms)); ativas--; return v; }; const r = await executarComLimite([t(1, 30), t(2, 10), t(3, 20), t(4, 5), t(5, 15)], 2); return [r, pico];', [[1, 2, 3, 4, 5], 2]],
      ['Limite maior que a lista', 'return await executarComLimite([async () => "a", async () => "b"], 10);', ['a', 'b']],
      ['Lista vazia', 'return await executarComLimite([], 3);', []],
      ['Usa o paralelismo', 'const t = () => new Promise(r => setTimeout(() => r(1), 60)); const ini = Date.now(); await executarComLimite([t, t, t, t], 4); return Date.now() - ini < 180;', true],
      ['Erro', 'try { await executarComLimite([async () => 1, async () => { throw new Error("quebrou"); }], 2); return "não rejeitou"; } catch (e) { return e.message; }', 'quebrou']
    ],
    dica: 'Crie um contador proxima. Cada trabalhador faz: while (proxima < tarefas.length) { const i = proxima++; resultados[i] = await tarefas[i](); }. Rode min(limite, n) trabalhadores com Promise.all.'
  });
})(typeof window !== 'undefined' ? window : globalThis);
