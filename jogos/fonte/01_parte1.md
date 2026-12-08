# Parte 1 — JavaScript para jogos {.part}

# Do Portugol e do Python para o JavaScript

> [!OBJETIVOS]
> - Ler e escrever JavaScript usando o que você já sabe de Portugol e Python
> - Usar `let`, `const`, `if`, laços e funções
> - Trabalhar com listas (arrays) e objetos
> - Fugir dos erros mais comuns de quem vem do Python

## Mesmas ideias, outra escrita

Programar é sempre a mesma coisa: guardar valores, decidir, repetir e organizar em funções. O que muda de uma linguagem para outra é a **escrita**. Veja a mesma tarefa nas três linguagens que você já viu:

```portugol
var nome: caractere
var pontos: inteiro
nome <- "Ana"
pontos <- 80
se pontos >= 70 entao
   escreval(nome, " passou de fase!")
fimse
```

```python
nome = "Ana"
pontos = 80
if pontos >= 70:
    print(nome, "passou de fase!")
```

```js
const nome = "Ana";
let pontos = 80;
if (pontos >= 70) {
  console.log(nome, "passou de fase!");
}
```

Toque em **Executar** no bloco de JavaScript. O que aparece na saída é o **console**: o lugar onde o programa "fala" com você.

> [!PONTE]
> `console.log` é o `escreva` do Portugol e o `print` do Python. Na [Trilha do Código](../) você já viu as chaves `{ }` e o ponto e vírgula. No [cap. 20 da Apostila de Programação](../apostila/#cap-20) também.

A tabela abaixo resume as diferenças. Volte a ela sempre que precisar.

| Ideia | Portugol | Python | JavaScript |
|---|---|---|---|
| Mostrar | `escreva(x)` | `print(x)` | `console.log(x)` |
| Variável | `x <- 5` | `x = 5` | `let x = 5;` |
| Constante | — | (por convenção) `X = 5` | `const x = 5;` |
| Igual a | `=` | `==` | `===` |
| Diferente | `<>` | `!=` | `!==` |
| E / ou / não | `e` / `ou` / `nao` | `and` / `or` / `not` | `&&` / `\|\|` / `!` |
| Bloco | `entao ... fimse` | dois-pontos e recuo | `{ ... }` |
| Lista | vetor | `[1, 2, 3]` | `[1, 2, 3]` |
| Tamanho da lista | — | `len(lista)` | `lista.length` |
| Texto com valores | — | `f"Olá {nome}"` | `` `Olá ${nome}` `` |
| Nada | — | `None` | `null` (e `undefined`) |
| Verdadeiro/falso | `verdadeiro` | `True` | `true` |

## Variáveis: `let` e `const`

Em JavaScript você **declara** a variável na primeira vez que ela aparece:

- `const` para valores que **não mudam** depois de criados (a maioria!);
- `let` para valores que **vão mudar**, como a pontuação.

```js
const gravidade = 900;   // nunca muda durante o jogo
let vidas = 3;           // vai mudar
vidas = vidas - 1;
vidas -= 1;              // forma curta da linha de cima
vidas++;                 // soma 1
console.log("Vidas:", vidas);
```

> [!ATENCAO]
> Tentar mudar uma `const` dá erro: `TypeError: Assignment to constant variable`. E esquecer o `let` na primeira vez cria uma variável "solta", fonte de bugs difíceis. Regra prática: comece tudo com `const`; troque para `let` só quando precisar mudar o valor.

## Tipos de valores

```js
const vidas = 3;               // number (inteiro e decimal são o mesmo tipo)
const velocidade = 2.5;        // number
const nome = "Robô";           // string (texto)
const vivo = true;             // boolean
const inimigo = null;          // "nada, de propósito"
let alvo;                      // undefined: "ainda não recebeu valor"

console.log(typeof vidas, typeof nome, typeof vivo);
console.log("Pontos: " + 10 + 5);    // cuidado: vira texto "105"
console.log("Pontos: " + (10 + 5));  // 15
console.log(`Pontos: ${10 + 5}`);    // a forma mais clara
```

O texto entre **crases** (`` ` ``) é a *template string*, o f-string do JavaScript: tudo que estiver em `${ }` é calculado e colocado no texto.

Convertendo texto em número (como `int()` e `float()` do Python):

```js
console.log(Number("42") + 1);      // 43
console.log(parseInt("7 vidas"));   // 7
console.log(parseFloat("2.5"));     // 2.5
console.log(Number("abc"));         // NaN: "não é um número"
console.log(String(99) + "!");      // "99!"
```

## Decisões: `if`, `else if`, `else`

```js
const pontos = 72;
let estrelas;
if (pontos >= 90) {
  estrelas = 3;
} else if (pontos >= 70) {
  estrelas = 2;
} else if (pontos >= 50) {
  estrelas = 1;
} else {
  estrelas = 0;
}
console.log("Estrelas:", estrelas);
```

Use sempre **três iguais** (`===`) para comparar. O `==` com dois iguais converte tipos de um jeito estranho (`"5" == 5` é verdadeiro!). Com `===`, `"5" === 5` é falso, como você espera.

Para escolher entre dois valores numa linha só existe o **operador ternário**:

```js
const vidas = 0;
const mensagem = vidas > 0 ? "Continue!" : "Fim de jogo";
console.log(mensagem);
```

Leia assim: "vidas maior que zero? Então `Continue!`, senão `Fim de jogo`".

## Repetições

```js
// for clássico: começo; condição; passo
for (let i = 1; i <= 5; i++) {
  console.log("Fase", i);
}

// while: repete enquanto a condição for verdadeira
let energia = 10;
while (energia > 0) {
  energia -= 3;
}
console.log("Energia final:", energia);

// for...of: percorre cada item de uma lista (como o for do Python)
const itens = ["espada", "escudo", "poção"];
for (const item of itens) {
  console.log("Você tem:", item);
}
```

> [!PONTE]
> `for (let i = 1; i <= 5; i++)` é o `para i de 1 ate 5 faca` do Portugol e o `for i in range(1, 6)` do Python. `for (const item of itens)` é o `for item in itens` do Python.

## Funções

Duas escritas, que fazem a mesma coisa:

```js
function areaRetangulo(largura, altura) {
  return largura * altura;
}

const areaCirculo = (raio) => Math.PI * raio * raio;   // "arrow function"

console.log(areaRetangulo(4, 3));
console.log(areaCirculo(2).toFixed(2));   // toFixed: 2 casas decimais
```

A **arrow function** (`=>`) é muito usada em jogos, principalmente para passar uma função para outra, como em `addEventListener` (capítulo 6). Quando ela tem uma linha só, o `return` fica implícito.

Valores padrão funcionam como no Python:

```js
function saudar(nome = "jogador") {
  return `Bem-vindo, ${nome}!`;
}
console.log(saudar());
console.log(saudar("Lia"));
```

## Listas (arrays)

```js
const recordes = [120, 95, 300];
console.log(recordes[0]);          // primeiro: 120
console.log(recordes.length);      // tamanho: 3
recordes.push(210);                // adiciona no fim (append do Python)
const ultimo = recordes.pop();     // tira do fim
console.log(recordes, ultimo);
console.log(recordes.includes(95)); // está na lista? (o "in" do Python)
console.log(recordes.indexOf(300)); // em que posição? -1 se não achar
```

## Objetos

Um **objeto** junta vários valores com nome, como o dicionário do Python. Em jogos, quase tudo é um objeto:

```js
const jogador = {
  nome: "Lia",
  x: 50,
  y: 120,
  vidas: 3,
  itens: ["mapa"],
};

console.log(jogador.nome);       // ponto: forma mais comum
console.log(jogador["vidas"]);   // colchetes: também funciona
jogador.x += 10;                 // andou para a direita
jogador.pontos = 0;              // cria um campo novo
jogador.itens.push("chave");
console.log(jogador);
```

```quiz
? Qual das linhas compara corretamente se `vidas` é igual a zero?
- `if (vidas = 0)`
- `if (vidas == "0")`
+ `if (vidas === 0)`
> Um `=` só é **atribuição** (guarda o valor). Três iguais comparam valor **e** tipo, sem conversões surpresa.

? Você vai guardar a pontuação, que muda durante o jogo. Como declarar?
+ `let pontos = 0;`
- `const pontos = 0;`
- `pontos := 0;`
> `const` não pode ser mudada depois. Para algo que muda, use `let`.

? O que mostra `` console.log(`Fase ${2 + 1}`) ``?
- `Fase ${2 + 1}`
- `Fase 21`
+ `Fase 3`
> Dentro de crases, o que está em `${ }` é calculado antes de entrar no texto.

? Como se descobre o tamanho do array `inimigos`?
- `len(inimigos)`
+ `inimigos.length`
- `inimigos.size()`
> Em JavaScript o tamanho é a propriedade `length`, sem parênteses.
```

> [!RESUMO]
> - `console.log` mostra valores no console.
> - `const` para o que não muda, `let` para o que muda. Compare com `===` e `!==`.
> - `if / else if / else`, `for`, `while` e `for...of` funcionam como em Portugol e Python, com `{ }` no lugar do recuo.
> - Funções: `function nome(a) { return ... }` ou `const nome = (a) => ...`.
> - Arrays: `push`, `pop`, `length`, `includes`. Objetos: `obj.campo`.

## Exercícios {.exercicios}

**1.** [[Fixação]] Sem rodar, diga o que aparece no console:

```trecho
let vidas = 3;
vidas -= 1;
vidas++;
console.log(vidas > 2 ? "bem" : "cuidado");
```

~~~resposta
`vidas` começa em 3, vai para 2 com `-= 1`, e volta para 3 com `++`. Como `3 > 2` é verdadeiro, aparece **`bem`**.
~~~

**2.** [[Prática]] Escreva a função `dobro(n)`, que devolve o dobro de um número.

```inicio-js
function dobro(n) {
  // escreva aqui
}
```

```teste
igual(dobro(4), 8, "dobro(4) dá 8")
igual(dobro(0), 0, "dobro(0) dá 0")
igual(dobro(-3), -6, "funciona com negativos")
igual(dobro(2.5), 5, "funciona com decimais")
```

~~~resposta
```js
function dobro(n) {
  return n * 2;
}
```
~~~

**3.** [[Prática]] Escreva `maiorDeTres(a, b, c)`, que devolve o maior dos três números. Tente primeiro **sem** usar `Math.max`.

```inicio-js
function maiorDeTres(a, b, c) {

}
```

```teste
igual(maiorDeTres(1, 2, 3), 3, "o maior no fim")
igual(maiorDeTres(9, 2, 3), 9, "o maior no começo")
igual(maiorDeTres(1, 7, 3), 7, "o maior no meio")
igual(maiorDeTres(-5, -2, -9), -2, "todos negativos")
igual(maiorDeTres(4, 4, 1), 4, "empate")
```

~~~resposta
```js
function maiorDeTres(a, b, c) {
  let maior = a;
  if (b > maior) maior = b;
  if (c > maior) maior = c;
  return maior;
}
```

Depois de entender, saiba que existe o atalho `Math.max(a, b, c)`.
~~~

**4.** [[Prática]] A Trilha do Código dá estrelas conforme a nota. Escreva `estrelas(pontos)`: 90 ou mais dá 3, 70 ou mais dá 2, 50 ou mais dá 1, e abaixo disso, 0.

```inicio-js
function estrelas(pontos) {

}
```

```teste
igual(estrelas(100), 3, "100 pontos: 3 estrelas")
igual(estrelas(90), 3, "90 pontos: 3 estrelas (limite)")
igual(estrelas(89), 2, "89 pontos: 2 estrelas")
igual(estrelas(70), 2, "70 pontos: 2 estrelas")
igual(estrelas(50), 1, "50 pontos: 1 estrela")
igual(estrelas(12), 0, "12 pontos: nenhuma")
```

~~~resposta
```js
function estrelas(pontos) {
  if (pontos >= 90) return 3;
  if (pontos >= 70) return 2;
  if (pontos >= 50) return 1;
  return 0;
}
```

Quando a função dá `return`, ela termina ali. Por isso não precisa de `else` depois de cada `return`.
~~~

**5.** [[Prática]] Escreva `somaAte(n)`, que soma todos os números de 1 até `n` usando um laço. Exemplo: `somaAte(4)` é 1 + 2 + 3 + 4 = 10.

```inicio-js
function somaAte(n) {
  let soma = 0;

  return soma;
}
```

```teste
igual(somaAte(4), 10, "somaAte(4) é 10")
igual(somaAte(1), 1, "somaAte(1) é 1")
igual(somaAte(100), 5050, "somaAte(100) é 5050")
igual(somaAte(0), 0, "somaAte(0) é 0")
```

~~~resposta
```js
function somaAte(n) {
  let soma = 0;
  for (let i = 1; i <= n; i++) {
    soma += i;
  }
  return soma;
}
```
~~~

**6.** [[Prática]] Escreva `contarPares(lista)`, que conta quantos números pares há num array. (Lembre: um número é par quando `n % 2 === 0`.)

```inicio-js
function contarPares(lista) {

}
```

```teste
igual(contarPares([1, 2, 3, 4]), 2, "[1, 2, 3, 4] tem 2 pares")
igual(contarPares([]), 0, "lista vazia: 0")
igual(contarPares([7, 9, 11]), 0, "só ímpares: 0")
igual(contarPares([0, -2, 8]), 3, "zero e negativos pares contam")
```

~~~resposta
```js
function contarPares(lista) {
  let total = 0;
  for (const n of lista) {
    if (n % 2 === 0) total++;
  }
  return total;
}
```
~~~

**7.** [[Desafio]] Escreva `barraDeVida(vida, maximo)`, que devolve um texto com 10 quadradinhos: cheios (`█`) proporcionais à vida e vazios (`░`) no resto. Exemplo: `barraDeVida(30, 100)` devolve `"███░░░░░░░"`. Arredonde com `Math.round`. (Dica: `"█".repeat(3)` dá `"███"`.)

```inicio-js
function barraDeVida(vida, maximo) {

}
```

```teste
igual(barraDeVida(30, 100), "███░░░░░░░", "30 de 100")
igual(barraDeVida(100, 100), "██████████", "vida cheia")
igual(barraDeVida(0, 100), "░░░░░░░░░░", "sem vida")
igual(barraDeVida(5, 10), "█████░░░░░", "metade")
igual(barraDeVida(2, 3), "███████░░░", "2 de 3 arredonda para 7")
```

~~~resposta
```js
function barraDeVida(vida, maximo) {
  const cheios = Math.round((vida / maximo) * 10);
  return "█".repeat(cheios) + "░".repeat(10 - cheios);
}
console.log(barraDeVida(2, 3));
```
~~~

# Objetos, listas e classes para jogos

> [!OBJETIVOS]
> - Representar jogador, inimigos e itens como objetos
> - Percorrer e filtrar listas com `forEach`, `filter`, `map`, `find` e `some`
> - Criar classes com `constructor` e métodos
> - Sortear números e itens com `Math.random`

## Tudo no jogo é um objeto

Pense num jogo de nave. A nave tem posição, velocidade e vidas. Cada inimigo tem posição e tipo. Cada tiro tem posição e direção. Em JavaScript, cada uma dessas "coisas" vira um **objeto**, e coisas parecidas ficam juntas num **array**:

```js
const nave = { x: 160, y: 400, vidas: 3 };

const inimigos = [
  { x: 40,  y: 50, tipo: "meteoro", vida: 1 },
  { x: 120, y: 20, tipo: "disco",   vida: 2 },
  { x: 260, y: 80, tipo: "meteoro", vida: 0 },
];

console.log("Primeiro inimigo:", inimigos[0].tipo);
console.log("Quantos inimigos:", inimigos.length);
```

## Métodos de lista que você vai usar o tempo todo

Esses métodos recebem uma **função** e aplicam em cada item. Execute o bloco abaixo (ele usa o array `inimigos` do bloco anterior; execute aquele primeiro).

```js
// forEach: faz algo com cada item
inimigos.forEach((ini) => {
  ini.y += 10;   // todos descem 10
});

// filter: cria um array só com os itens que passam no teste
const vivos = inimigos.filter((ini) => ini.vida > 0);

// map: cria um array transformando cada item
const tipos = inimigos.map((ini) => ini.tipo);

// find: o primeiro item que passa no teste (ou undefined)
const disco = inimigos.find((ini) => ini.tipo === "disco");

// some: existe pelo menos um que passa no teste?
const temMeteoro = inimigos.some((ini) => ini.tipo === "meteoro");

console.log("Vivos:", vivos.length);
console.log("Tipos:", tipos);
console.log("Disco está em y =", disco.y);
console.log("Tem meteoro?", temMeteoro);
```

> [!DICA]
> O jeito mais limpo de **remover** do jogo os inimigos mortos ou as moedas já pegas é refazer o array com `filter`: `inimigos = inimigos.filter((i) => i.vida > 0);`. Por isso, arrays que mudam assim são declarados com `let`.

`reduce` junta todos os itens num valor só, como uma soma:

```js
const placar = [
  { nome: "Ana", pontos: 120 },
  { nome: "Bia", pontos: 340 },
  { nome: "Caio", pontos: 90 },
];
const total = placar.reduce((soma, j) => soma + j.pontos, 0);
console.log("Total de pontos:", total);

// ordenar do maior para o menor (sort muda o próprio array)
placar.sort((a, b) => b.pontos - a.pontos);
console.log("Campeã:", placar[0].nome);
```

## Classes: moldes para criar objetos

Quando você precisa de **muitos objetos do mesmo tipo**, uma classe evita repetição. Ela é um molde: diz que campos o objeto tem e o que ele sabe fazer.

```js
class Inimigo {
  constructor(x, y, vida = 1) {
    this.x = x;
    this.y = y;
    this.vida = vida;
  }

  levarDano(quanto) {
    this.vida -= quanto;
    if (this.vida < 0) this.vida = 0;
  }

  estaVivo() {
    return this.vida > 0;
  }
}

const slime = new Inimigo(10, 20, 3);
slime.levarDano(2);
console.log("Vida do slime:", slime.vida, "Vivo?", slime.estaVivo());
slime.levarDano(5);
console.log("Vida do slime:", slime.vida, "Vivo?", slime.estaVivo());
```

> [!PONTE]
> É a mesma ideia das classes do Python ([cap. 11 da Apostila de Programação](../apostila/#cap-11)). `constructor` é o `__init__`, `this` é o `self`, e você usa `new` para criar o objeto. Em JavaScript não se escreve `this` na lista de parâmetros dos métodos.

### Herança: um chefe é um inimigo especial

```js
class Chefe extends Inimigo {
  constructor(x, y) {
    super(x, y, 10);      // chama o constructor de Inimigo com vida 10
    this.furia = false;
  }

  levarDano(quanto) {
    super.levarDano(quanto);           // faz o que o Inimigo faz...
    if (this.vida <= 3) this.furia = true;  // ...e algo a mais
  }
}

const dragao = new Chefe(100, 50);
dragao.levarDano(8);
console.log("Vida:", dragao.vida, "Fúria:", dragao.furia);
console.log("É um Inimigo?", dragao instanceof Inimigo);
```

## Sorteios: `Math.random`

`Math.random()` devolve um número decimal **de 0 até quase 1**. A partir dele se faz qualquer sorteio:

```js
// inteiro de min até max (incluindo os dois)
function sortearEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// item aleatório de uma lista
function sortearItem(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

console.log("Dado:", sortearEntre(1, 6));
console.log("Prêmio:", sortearItem(["moeda", "gema", "coração"]));

// 20% de chance de algo acontecer
if (Math.random() < 0.2) {
  console.log("Item raro apareceu!");
} else {
  console.log("Nada de raro desta vez.");
}
```

`Math.floor` arredonda **para baixo**. Execute várias vezes para ver os sorteios mudando.

> [!EDUCA]
> Sortear é essencial em jogos educativos: contas diferentes a cada partida (`sortearEntre(2, 9) * sortearEntre(2, 9)`), ordem das alternativas embaralhada e perguntas variadas. Assim o aluno aprende o conteúdo, e não decora a posição da resposta.

## Copiar e guardar objetos

```js
const original = { x: 1, y: 2 };
const mesmo = original;           // NÃO copia: as duas variáveis apontam para o mesmo objeto
mesmo.x = 99;
console.log(original.x);          // 99!

const copia = { ...original };    // "espalha" os campos num objeto novo
copia.x = 5;
console.log(original.x, copia.x); // 99 5

// JSON: transformar em texto (para salvar) e voltar
const texto = JSON.stringify({ fase: 3, pontos: 1200 });
console.log(texto);
const devolta = JSON.parse(texto);
console.log(devolta.fase);
```

`JSON.stringify` e `JSON.parse` vão ser usados para **salvar o progresso** do jogador (capítulo 10).

```quiz
? Você quer um array só com as moedas que ainda **não** foram pegas. Qual método?
- `map`
+ `filter`
- `forEach`
> `filter` cria um array novo só com os itens que passam no teste: `moedas.filter((m) => !m.pega)`.

? Qual valor `Math.floor(Math.random() * 3)` **nunca** devolve?
- 0
- 2
+ 3
> `Math.random()` é sempre menor que 1, então `Math.random() * 3` é menor que 3, e o arredondamento para baixo dá 0, 1 ou 2.

? Numa classe, para que serve o `constructor`?
+ Preparar os campos de cada objeto novo criado com `new`
- Apagar o objeto quando ele morre no jogo
- Desenhar o objeto na tela
> O `constructor` roda uma vez, no momento do `new`, e é onde se dá o valor inicial de cada campo com `this.campo = ...`.

? Depois de `const b = a;` (sendo `a` um objeto), você muda `b.vida = 0`. O que acontece com `a.vida`?
- Continua com o valor antigo
+ Também vira 0
- Dá erro, porque `b` é `const`
> `b` e `a` são dois nomes para o **mesmo** objeto. Para copiar, use `{ ...a }`. E `const` impede trocar o objeto inteiro, não mudar os campos dele.
```

> [!RESUMO]
> - Objetos representam as coisas do jogo; arrays guardam grupos de coisas.
> - `forEach` percorre, `filter` seleciona, `map` transforma, `find` acha um, `some` pergunta se existe, `reduce` junta, `sort` ordena.
> - Classes são moldes: `constructor`, métodos e `this`; `extends` e `super` para especializar.
> - `Math.floor(Math.random() * (max - min + 1)) + min` sorteia inteiros.
> - `{ ...obj }` copia; `JSON.stringify` e `JSON.parse` transformam em texto e de volta.

## Exercícios {.exercicios}

**1.** [[Fixação]] Explique com suas palavras a diferença entre `forEach` e `map`.

~~~resposta
Os dois passam por todos os itens. O `forEach` só **faz algo** com cada um e não devolve nada (por exemplo, mover cada inimigo). O `map` **devolve um array novo** com o resultado da função para cada item (por exemplo, a lista dos nomes). Se você não vai usar o array resultante, use `forEach`.
~~~

**2.** [[Prática]] Escreva `vivos(inimigos)`, que devolve só os inimigos com `vida` maior que zero.

```inicio-js
function vivos(inimigos) {

}
```

```teste
igual(vivos([{ vida: 1 }, { vida: 0 }, { vida: 3 }]), [{ vida: 1 }, { vida: 3 }], "tira quem tem vida 0")
igual(vivos([]), [], "lista vazia")
igual(vivos([{ vida: -2 }]), [], "vida negativa também está morto")
```

~~~resposta
```js
function vivos(inimigos) {
  return inimigos.filter((i) => i.vida > 0);
}
```
~~~

**3.** [[Prática]] Escreva `nomesDosCampeoes(jogadores)`: recebe objetos `{ nome, pontos }` e devolve um array com os **nomes** de quem fez 100 pontos ou mais, na mesma ordem.

```inicio-js
function nomesDosCampeoes(jogadores) {

}
```

```teste
igual(nomesDosCampeoes([{ nome: "Ana", pontos: 150 }, { nome: "Bia", pontos: 80 }, { nome: "Caio", pontos: 100 }]), ["Ana", "Caio"], "Ana e Caio")
igual(nomesDosCampeoes([{ nome: "Davi", pontos: 3 }]), [], "ninguém")
```

~~~resposta
```js
function nomesDosCampeoes(jogadores) {
  return jogadores.filter((j) => j.pontos >= 100).map((j) => j.nome);
}
```

Dá para encadear: primeiro `filter`, depois `map` no resultado.
~~~

**4.** [[Prática]] Escreva `sortearEntre(min, max)`, que devolve um inteiro aleatório entre `min` e `max`, incluindo os dois. Os testes sorteiam muitas vezes e conferem os limites.

```inicio-js
function sortearEntre(min, max) {

}
```

```teste
const r = Array.from({ length: 2000 }, () => sortearEntre(3, 6))
verdade(r.every((n) => Number.isInteger(n)), "sempre devolve inteiros")
verdade(r.every((n) => n >= 3 && n <= 6), "sempre entre 3 e 6")
verdade(r.includes(3) && r.includes(6), "às vezes sai o 3 e às vezes o 6")
verdade([4, 5].every((n) => r.includes(n)), "os do meio também saem")
```

~~~resposta
```js
function sortearEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```
~~~

**5.** [[Prática]] Crie a classe `Contador` com o campo `valor` (começa em 0) e os métodos `somar(n)` e `zerar()`.

```inicio-js
class Contador {

}
```

```teste
const c = new Contador()
igual(c.valor, 0, "começa em zero")
c.somar(5)
igual(c.valor, 5, "somar(5) dá 5")
c.somar(2)
igual(c.valor, 7, "somar(2) dá 7")
c.zerar()
igual(c.valor, 0, "zerar volta a 0")
```

~~~resposta
```js
class Contador {
  constructor() {
    this.valor = 0;
  }
  somar(n) {
    this.valor += n;
  }
  zerar() {
    this.valor = 0;
  }
}
```
~~~

**6.** [[Desafio]] Escreva `embaralhar(lista)`, que devolve um **array novo** com os mesmos itens em ordem aleatória, sem mudar o original. Pesquise (ou peça para uma IA explicar) o algoritmo **Fisher-Yates**: ele é o jeito certo de embaralhar e vai ser usado no capítulo 23.

```inicio-js
function embaralhar(lista) {
  const copia = [...lista];
  // embaralhe a cópia aqui
  return copia;
}
```

```teste
const orig = [1, 2, 3, 4, 5]
const e = embaralhar(orig)
igual(orig, [1, 2, 3, 4, 5], "não muda a lista original")
igual([...e].sort(), [1, 2, 3, 4, 5], "tem exatamente os mesmos itens")
verdade(Array.from({ length: 30 }, () => embaralhar(orig).join()).some((t) => t !== "1,2,3,4,5"), "a ordem muda")
const primeiros = new Set(Array.from({ length: 300 }, () => embaralhar(orig)[0]))
igual(primeiros.size, 5, "qualquer item pode ficar em primeiro")
```

~~~resposta
```js
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];   // troca os dois de lugar
  }
  return copia;
}
console.log(embaralhar(["A", "B", "C", "D"]));
```

A ideia: de trás para frente, troque cada posição com uma posição sorteada entre o começo e ela mesma. `[a, b] = [b, a]` é o jeito curto de trocar dois valores.
~~~

# A matemática dos jogos

> [!OBJETIVOS]
> - Entender as coordenadas da tela (o y cresce para baixo!)
> - Calcular distância, direção e ângulo entre dois pontos
> - Usar seno e cosseno para movimentos circulares
> - Usar `clamp`, `lerp` e "mapear" para movimentos suaves e barras

Não se assuste com o título: jogos usam pouca matemática, mas usam **muito** as mesmas poucas coisas. Este capítulo junta todas elas, com exemplos que você toca e vê.

## Coordenadas da tela

A tela é uma grade de pixels. O ponto `(0, 0)` fica no **canto de cima, à esquerda**. O `x` cresce para a direita e o **`y` cresce para baixo**, ao contrário dos gráficos da escola.

Toque e arraste no palco abaixo para ver as coordenadas do seu dedo:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #fff; font-family: sans-serif; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; desenhar(); }
let dedo = { x: 120, y: 80 };

function desenhar() {
  ctx.clearRect(0, 0, L, A);
  // grade a cada 50 pixels
  ctx.strokeStyle = "#e3e6ef";
  ctx.fillStyle = "#8a90a6";
  ctx.font = "11px sans-serif";
  for (let x = 0; x < L; x += 50) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, A); ctx.stroke(); ctx.fillText(x, x + 2, 12); }
  for (let y = 50; y < A; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(L, y); ctx.stroke(); ctx.fillText(y, 2, y - 2); }
  // linhas até o dedo
  ctx.strokeStyle = "#4b2a8c";
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(dedo.x, 0); ctx.lineTo(dedo.x, dedo.y); ctx.lineTo(0, dedo.y); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#e17055";
  ctx.beginPath(); ctx.arc(dedo.x, dedo.y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1c2230";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText(`x = ${Math.round(dedo.x)}   y = ${Math.round(dedo.y)}`, Math.min(dedo.x + 14, L - 180), Math.max(dedo.y - 14, 40));
}
function mover(e) { dedo = { x: e.clientX, y: e.clientY }; desenhar(); }
tela.addEventListener("pointerdown", mover);
tela.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") mover(e); });
addEventListener("resize", ajustar);
ajustar();
</script>
</body>
</html>
```

Repare: arrastando para **baixo**, o `y` **aumenta**. Então, num jogo, "subir" é **diminuir** o `y`, e a gravidade **soma** no `y`.

## Distância entre dois pontos

É o teorema de Pitágoras: a diferença em `x` e a diferença em `y` formam os catetos de um triângulo.

```js
function distancia(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
}
console.log(distancia({ x: 0, y: 0 }, { x: 3, y: 4 }));   // 5
console.log(Math.hypot(3, 4));                            // atalho: também 5
```

Com a distância você responde perguntas como "o jogador está perto do baú?" e "a bala acertou o alvo?".

## Ângulos: graus e radianos

O JavaScript mede ângulos em **radianos**, não em graus. Uma volta inteira são 360 graus, que é igual a `2 × π` radianos (mais ou menos 6,28).

```js
const grausParaRad = (g) => (g * Math.PI) / 180;
const radParaGraus = (r) => (r * 180) / Math.PI;
console.log(grausParaRad(180));            // 3.14159... (meia volta)
console.log(radParaGraus(Math.PI / 2));    // 90
```

## Seno e cosseno: andar numa direção

Este é o truque mais útil do capítulo. Para um ângulo qualquer:

- `Math.cos(angulo)` diz **quanto andar em x**;
- `Math.sin(angulo)` diz **quanto andar em y**.

Multiplicando pelo raio (ou pela velocidade), você acha o ponto naquela direção. Repetindo com o ângulo aumentando, o objeto **gira em círculo**:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #0f1330; font-family: sans-serif; }
  canvas { display: block; touch-action: none; }
  label { position: fixed; left: 10px; bottom: 10px; color: white; font-size: 15px; background: rgba(0,0,0,.4); padding: 6px 10px; border-radius: 8px; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<label>Raio <input id="raio" type="range" min="20" max="180" value="100"> Velocidade <input id="vel" type="range" min="0" max="6" step="0.1" value="1.5"></label>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

let angulo = 0;
let antes = performance.now();
function quadro(agora) {
  const dt = (agora - antes) / 1000;
  antes = agora;
  const raio = Number(document.getElementById("raio").value);
  angulo += Number(document.getElementById("vel").value) * dt;

  const cx = L / 2, cy = A / 2 - 20;
  const x = cx + Math.cos(angulo) * raio;
  const y = cy + Math.sin(angulo) * raio;

  ctx.fillStyle = "#0f1330";
  ctx.fillRect(0, 0, L, A);
  ctx.strokeStyle = "rgba(255,255,255,.2)";
  ctx.beginPath(); ctx.arc(cx, cy, raio, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#ffd23f";                       // sol no centro
  ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#7f8cff";                     // o "cosseno" (x) e o "seno" (y)
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, cy); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = "#4dd0e1";                       // planeta
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "white";
  ctx.font = "15px sans-serif";
  const graus = ((angulo * 180 / Math.PI) % 360).toFixed(0);
  ctx.fillText(`ângulo: ${graus}°   cos: ${Math.cos(angulo).toFixed(2)}   sen: ${Math.sin(angulo).toFixed(2)}`, 10, 24);
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
</script>
</body>
</html>
```

Mexa nos controles de raio e velocidade. As linhas azuis mostram as duas partes do movimento: a horizontal é o cosseno, a vertical é o seno. É assim que se faz uma órbita, um inimigo que ronda, uma serra que gira.

## Para que lado fica o alvo? `Math.atan2`

O caminho inverso: dados dois pontos, qual é o ângulo de um para o outro? Use `Math.atan2(dy, dx)` (atenção: o **y vem primeiro**). Toque no palco: a seta sempre aponta para o seu dedo e anda até ele.

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #f6f4ee; font-family: sans-serif; }
  canvas { display: block; touch-action: none; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();

const nave = { x: 80, y: 80, angulo: 0, velocidade: 160 };
let alvo = { x: 250, y: 200 };
tela.addEventListener("pointerdown", (e) => { alvo = { x: e.clientX, y: e.clientY }; });
tela.addEventListener("pointermove", (e) => { if (e.buttons) alvo = { x: e.clientX, y: e.clientY }; });

let antes = performance.now();
function quadro(agora) {
  const dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;

  const dx = alvo.x - nave.x;
  const dy = alvo.y - nave.y;
  const dist = Math.hypot(dx, dy);
  nave.angulo = Math.atan2(dy, dx);              // direção até o alvo
  if (dist > 3) {                                // anda na direção do ângulo
    nave.x += Math.cos(nave.angulo) * nave.velocidade * dt;
    nave.y += Math.sin(nave.angulo) * nave.velocidade * dt;
  }

  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#e17055";
  ctx.beginPath(); ctx.arc(alvo.x, alvo.y, 8, 0, Math.PI * 2); ctx.fill();
  ctx.save();                                    // desenha a seta girada
  ctx.translate(nave.x, nave.y);
  ctx.rotate(nave.angulo);
  ctx.fillStyle = "#4b2a8c";
  ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-14, -12); ctx.lineTo(-6, 0); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#1c2230";
  ctx.font = "16px sans-serif";
  ctx.fillText(`distância: ${dist.toFixed(0)}   ângulo: ${(nave.angulo * 180 / Math.PI).toFixed(0)}°`, 10, 24);
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
</script>
</body>
</html>
```

> [!DICA]
> Outra forma de "andar até o alvo", sem ângulos: divida `dx` e `dy` pela distância. Isso dá um **vetor de tamanho 1** (chamado *normalizado*) que aponta para o alvo. Multiplique pela velocidade e pronto. As duas formas dão o mesmo resultado.

## Três funções que todo jogo tem

```js
// clamp: prende um valor entre um mínimo e um máximo
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

// lerp: o ponto a uma fração t do caminho entre a e b (t = 0 é a, t = 1 é b)
const lerp = (a, b, t) => a + (b - a) * t;

// mapear: converte um valor de uma faixa para outra
const mapear = (v, a1, b1, a2, b2) => a2 + ((v - a1) / (b1 - a1)) * (b2 - a2);

console.log(clamp(130, 0, 100));          // 100: a vida não passa do máximo
console.log(clamp(-5, 0, 100));           // 0
console.log(lerp(0, 200, 0.25));          // 50
console.log(mapear(75, 0, 100, 0, 300));  // 225: 75% da vida numa barra de 300 px
```

- **clamp** impede o jogador de sair da tela, a vida de passar do máximo, o volume de ficar negativo.
- **lerp** faz movimentos **suaves**: a câmera "persegue" o jogador andando um pedacinho do caminho a cada quadro, em vez de pular de uma vez.
- **mapear** transforma "vida de 0 a 100" em "largura de 0 a 300 pixels", ou "tempo de 0 a 10 segundos" em "cor de verde a vermelho".

Veja o `lerp` em ação. A bolinha azul vai direto até o dedo; a laranja segue com `lerp` e chega suave:

```jogo
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; overflow: hidden; background: #fff; font-family: sans-serif; }
  canvas { display: block; touch-action: none; }
  label { position: fixed; left: 10px; bottom: 10px; font-size: 15px; background: #eee; padding: 6px 10px; border-radius: 8px; }
</style>
</head>
<body>
<canvas id="tela"></canvas>
<label>Suavidade <input id="t" type="range" min="0.01" max="0.5" step="0.01" value="0.08"> <span id="v">0.08</span></label>
<script>
const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
let L, A;
function ajustar() { L = tela.width = innerWidth; A = tela.height = innerHeight; }
addEventListener("resize", ajustar);
ajustar();
const lerp = (a, b, t) => a + (b - a) * t;
let dedo = { x: 200, y: 150 };
const seguidor = { x: 40, y: 40 };
tela.addEventListener("pointerdown", (e) => { dedo = { x: e.clientX, y: e.clientY }; });
tela.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") dedo = { x: e.clientX, y: e.clientY }; });
function quadro() {
  const t = Number(document.getElementById("t").value);
  document.getElementById("v").textContent = t;
  seguidor.x = lerp(seguidor.x, dedo.x, t);
  seguidor.y = lerp(seguidor.y, dedo.y, t);
  ctx.clearRect(0, 0, L, A);
  ctx.fillStyle = "#3498db";
  ctx.beginPath(); ctx.arc(dedo.x, dedo.y, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e67e22";
  ctx.beginPath(); ctx.arc(seguidor.x, seguidor.y, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#333";
  ctx.fillText("Toque e arraste em qualquer lugar", 10, 20);
  requestAnimationFrame(quadro);
}
quadro();
</script>
</body>
</html>
```

```quiz
? Na tela do jogo, o personagem pula. O que acontece com o `y` dele no começo do pulo?
+ Diminui
- Aumenta
- Não muda
> O `y` cresce para baixo. Subir na tela é diminuir o `y`.

? O ponto `(30, 40)` está a que distância do ponto `(0, 0)`?
- 70
+ 50
- 35
> `Math.hypot(30, 40)` = raiz de (900 + 1600) = raiz de 2500 = 50.

? Para fazer um inimigo girar em círculo em volta de `(cx, cy)`, qual conta dá a posição x?
+ `cx + Math.cos(angulo) * raio`
- `cx + Math.sin(angulo) * raio`
- `cx + angulo * raio`
> O cosseno dá a parte horizontal do movimento. Para o y, use `cy + Math.sin(angulo) * raio`.

? `clamp(250, 0, 200)` devolve:
- 250
- 0
+ 200
> O valor passou do máximo, então fica preso em 200.
```

> [!RESUMO]
> - A origem `(0, 0)` é o canto de cima à esquerda; o `y` cresce para baixo.
> - Distância: `Math.hypot(dx, dy)`. Direção: `Math.atan2(dy, dx)`.
> - Andar num ângulo: `x += Math.cos(a) * vel`, `y += Math.sin(a) * vel`.
> - Ângulos em radianos: `graus * Math.PI / 180`.
> - `clamp` prende, `lerp` suaviza, `mapear` converte faixas.

## Exercícios {.exercicios}

**1.** [[Fixação]] Num celular deitado com tela de 800 × 400 pixels, quais as coordenadas do canto de baixo, à direita? E do centro?

~~~resposta
O canto de baixo à direita é `(800, 400)` (na prática, o último pixel é `(799, 399)`). O centro é `(400, 200)`: metade da largura e metade da altura.
~~~

**2.** [[Prática]] Escreva `distancia(a, b)` para dois pontos `{ x, y }`.

```inicio-js
function distancia(a, b) {

}
```

```teste
igual(distancia({ x: 0, y: 0 }, { x: 3, y: 4 }), 5, "de (0,0) a (3,4)")
igual(distancia({ x: 1, y: 1 }, { x: 1, y: 1 }), 0, "mesmo ponto")
igual(distancia({ x: 10, y: 5 }, { x: 4, y: -3 }), 10, "com negativos")
```

~~~resposta
```js
function distancia(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
```
~~~

**3.** [[Prática]] Escreva `clamp(v, min, max)`.

```inicio-js
function clamp(v, min, max) {

}
```

```teste
igual(clamp(5, 0, 10), 5, "dentro da faixa fica igual")
igual(clamp(-3, 0, 10), 0, "abaixo do mínimo")
igual(clamp(99, 0, 10), 10, "acima do máximo")
igual(clamp(0, 0, 10), 0, "no limite")
```

~~~resposta
```js
function clamp(v, min, max) {
  if (v < min) return min;
  if (v > max) return max;
  return v;
}
```

Ou numa linha: `Math.max(min, Math.min(max, v))`.
~~~

**4.** [[Prática]] Escreva `lerp(a, b, t)`.

```inicio-js
function lerp(a, b, t) {

}
```

```teste
igual(lerp(0, 100, 0), 0, "t = 0 dá a")
igual(lerp(0, 100, 1), 100, "t = 1 dá b")
igual(lerp(0, 100, 0.5), 50, "metade")
igual(lerp(10, 20, 0.3), 13, "30% do caminho de 10 a 20")
igual(lerp(100, 0, 0.25), 75, "funciona descendo")
```

~~~resposta
```js
function lerp(a, b, t) {
  return a + (b - a) * t;
}
```
~~~

**5.** [[Prática]] Escreva `pontoNoCirculo(cx, cy, raio, graus)`, que devolve `{ x, y }` do ponto no círculo naquele ângulo **em graus**. Arredonde `x` e `y` com `Math.round` (por causa das casas decimais do seno e do cosseno).

```inicio-js
function pontoNoCirculo(cx, cy, raio, graus) {

}
```

```teste
igual(pontoNoCirculo(0, 0, 10, 0), { x: 10, y: 0 }, "0 graus: à direita")
igual(pontoNoCirculo(0, 0, 10, 90), { x: 0, y: 10 }, "90 graus: embaixo (y cresce para baixo)")
igual(pontoNoCirculo(100, 50, 20, 180), { x: 80, y: 50 }, "180 graus: à esquerda do centro")
igual(pontoNoCirculo(0, 0, 10, 270), { x: 0, y: -10 }, "270 graus: em cima")
```

~~~resposta
```js
function pontoNoCirculo(cx, cy, raio, graus) {
  const a = (graus * Math.PI) / 180;
  return {
    x: Math.round(cx + Math.cos(a) * raio),
    y: Math.round(cy + Math.sin(a) * raio),
  };
}
```
~~~

**6.** [[Desafio]] Escreva `passoAte(de, para, velocidade)`, que devolve a nova posição `{ x, y }` depois de andar `velocidade` pixels de `de` em direção a `para`. Se o alvo estiver mais perto que `velocidade`, devolva exatamente a posição do alvo (para não passar dele).

```inicio-js
function passoAte(de, para, velocidade) {

}
```

```teste
igual(passoAte({ x: 0, y: 0 }, { x: 10, y: 0 }, 4), { x: 4, y: 0 }, "anda 4 para a direita")
igual(passoAte({ x: 0, y: 0 }, { x: 0, y: -20 }, 5), { x: 0, y: -5 }, "anda 5 para cima")
igual(passoAte({ x: 0, y: 0 }, { x: 3, y: 4 }, 10), { x: 3, y: 4 }, "não passa do alvo")
const p = passoAte({ x: 0, y: 0 }, { x: 30, y: 40 }, 5)
perto(p.x, 3, "na diagonal: x = 3")
perto(p.y, 4, "na diagonal: y = 4")
```

~~~resposta
```js
function passoAte(de, para, velocidade) {
  const dx = para.x - de.x;
  const dy = para.y - de.y;
  const dist = Math.hypot(dx, dy);
  if (dist <= velocidade) return { x: para.x, y: para.y };
  return {
    x: de.x + (dx / dist) * velocidade,
    y: de.y + (dy / dist) * velocidade,
  };
}
```

`dx / dist` e `dy / dist` formam o vetor normalizado (tamanho 1) que aponta para o alvo.
~~~
