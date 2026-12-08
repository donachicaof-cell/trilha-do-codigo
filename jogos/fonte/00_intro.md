# Como usar esta apostila {.nonum}

Esta apostila ensina a **criar jogos para celular**, a montar **mundos em 3D** e a desenhar **jogos educativos**, aqueles em que a pessoa aprende jogando. Cada exemplo roda aqui dentro: você toca em **Jogar**, mexe no código e vê o resultado na hora, sem instalar nada.

Ela continua o caminho que você já começou:

| Você já usou | O que aproveita aqui |
|---|---|
| [Trilha do Código](../) | Lógica, teste de mesa, Portugol e o começo do JavaScript. Também a ideia de fases, estrelas e XP, que você vai aprender a construir. |
| [Apostila de Programação](../apostila/) | Python (variáveis, if, laços, funções, classes), HTML, CSS e JavaScript ([cap. 18 a 20](../apostila/#cap-18)), Git e organização de projetos. |

Se em algum momento um assunto parecer rápido demais, volte a esses dois. As caixas **"Você já sabe"** mostram onde cada ideia apareceu antes.

## O que você vai construir

- Um **pega-estrelas** controlado pelo dedo, para aprender toque e colisão.
- Um **jogo de plataforma** com pulo e gravidade.
- **Caça-Números**: um jogo educativo de matemática completo, com fases, pontos, som e recorde.
- Um **Sistema Solar 3D** em que se toca nos planetas para aprender sobre eles e responder perguntas.
- O **Labirinto da Tabuada**: um labirinto 3D com joystick na tela e portas que só abrem com a resposta certa.
- O seu próprio jogo, transformado em **app para a tela inicial** do celular e publicado na internet.

## Por que JavaScript, Canvas e Three.js?

Existem muitas ferramentas para criar jogos (Unity, Godot, Unreal...). Esta apostila usa as tecnologias da web por quatro motivos:

1. **Rodam no navegador de qualquer celular**, até dentro deste app. Dá para estudar só com o telefone.
2. Você **já conhece o começo** do JavaScript, do HTML e do CSS.
3. Um jogo web vira **app de tela inicial** do mesmo jeito que esta apostila, e pode ser publicado de graça no GitHub Pages ou no itch.io.
4. O que você aprender (laço do jogo, colisão, vetores, câmera, luz, cena) vale para **qualquer motor de jogos**. A Parte 5 mostra a ponte para o **Godot** e o **Blender**, e como usar a **inteligência artificial** (gratuita e paga) para criar jogos sem perder o controle do projeto.

O **Canvas** é a "tela de pintura" do navegador, usada nos jogos 2D. O **Three.js** é uma biblioteca gratuita que desenha 3D no navegador. Os dois já estão guardados dentro do app e funcionam sem internet.

## Como ler esta apostila

Cada capítulo segue o mesmo caminho: **objetivos → explicação com exemplos que rodam → teste rápido → resumo → exercícios**. As caixas coloridas têm sempre o mesmo significado, e cada uma tem um rótulo escrito, para não depender só da cor.

> [!OBJETIVOS]
> Abre cada capítulo: o que você vai saber fazer ao terminar.

> [!PONTE]
> Liga o assunto ao que você já aprendeu na Trilha do Código ou na Apostila de Programação.

> [!DICA]
> Atalhos e jeitos mais fáceis de fazer algo.

> [!ATENCAO]
> Erros comuns e armadilhas. Leia com calma.

> [!EDUCA]
> Como usar aquele assunto num jogo que ensina alguma coisa.

> [!RESUMO]
> Fecha o capítulo com o que você precisa lembrar.

## Os botões dos exemplos

- **▶ Jogar** roda um exemplo de jogo no **palco**, logo abaixo do código. Toque no palco para jogar. **⛶ Tela cheia** abre o jogo ocupando a tela toda; para sair, toque em **✕ Sair da tela cheia** ou use o voltar do celular.
- **▶ Executar** roda um código de JavaScript puro e mostra o que ele escreveu no **console** (como o `escreva` do Portugol e o `print` do Python).
- **✎ Editar** deixa você mudar o exemplo. **↺ Restaurar** volta ao original. Suas mudanças ficam salvas no aparelho.
- Os exemplos de jogo mais longos começam com o código escondido: toque em **Ver o código** para ler.
- Só um jogo roda por vez, para economizar bateria. Quando você toca em Jogar num exemplo, o anterior pausa.

Os blocos de JavaScript de um mesmo capítulo funcionam como um caderno: o que um bloco cria (variáveis, funções) continua valendo nos próximos que você executar.

## Testes rápidos e exercícios

- **❓ Teste rápido**: perguntas de múltipla escolha no meio do capítulo. Errou? Tente de novo: a explicação aparece quando você acerta.
- Os exercícios têm três níveis:
  - [[Fixação]] perguntas para conferir se você entendeu;
  - [[Prática]] escrever e rodar código de verdade;
  - [[Desafio]] juntam vários assuntos. Se travar, siga em frente e volte depois.
- **✎ Resolver** abre um editor com o começo do código. **✓ Testar** roda **testes automáticos**, iguais aos da Trilha do Código: cada teste mostra o que era esperado e o que a sua função devolveu. Passou em todos? O exercício fica marcado como feito.
- **✎ Praticar** aparece nos exercícios de jogo: você edita e joga, e marca **✓ Feito** quando estiver satisfeito.
- **Ver resposta** mostra uma solução. Só olhe depois de tentar de verdade: errar e consertar é o que ensina.

## XP e níveis

Como na Trilha do Código, você ganha XP: **10** por exercício feito, **5** por capítulo lido e **2** por pergunta acertada de primeira. A cada 100 XP você sobe de nível. O placar fica na tela de início.

## Oficina

A **Oficina** (no sumário) é o seu espaço livre, com três modelos: **Jogo 2D**, **Jogo 3D** e **JavaScript**. Lá também tem o botão **⬇ Baixar**, que salva o seu jogo como um arquivo `.html` para abrir em qualquer navegador ou mandar para alguém.

## Do que você precisa

- **Só o celular** dá conta das Partes 1 a 4 inteiras. Um **teclado Bluetooth** deixa tudo bem mais confortável.
- Quando o editor estiver aberto, aparece uma **barra de símbolos** com `{ } ( ) ; < >` e outros, que são chatos de achar no teclado do celular.
- Na Parte 5, o capítulo de IA funciona no celular. Para o **Blender**, você vai precisar de um computador, mesmo que simples; o **Godot** tem editor para Android, mas um computador ajuda bastante.

## Ritmo sugerido

Cerca de **um capítulo por semana**, em 3 ou 4 sessões curtas: ler e rodar os exemplos, fazer o teste rápido, depois os exercícios. Nos capítulos de projeto, reserve duas semanas. Em uns 7 meses você chega ao fim com um jogo educativo 3D seu, publicado.

Regras de ouro, as mesmas de sempre:

1. **Digite e modifique** os exemplos. Mude um número e veja o que acontece: é o jeito mais rápido de entender.
2. **Erro não é fracasso.** A mensagem em vermelho diz o que aconteceu e em que linha.
3. **Comece pequeno.** Todo jogo grande é um jogo pequeno que foi crescendo.
