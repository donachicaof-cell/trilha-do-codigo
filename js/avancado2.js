/* Trilha Avançada — parte 2: bancos de dados e SQL, ferramentas do profissional (terminal, Git, npm, DevOps),
   arquitetura/segurança/sistemas e o mundo Ultra: compiladores e interpretadores. */
(function (G) {
  const { DIAS, FASES, GLOSSARIO } = G.TRILHA;
  const R = String.raw;
  let k = FASES.filter(f => f.dia >= 9).length;
  const add = (dia, o) => FASES.push(Object.assign({ dia, id: 'a' + (++k) }, o));

  DIAS.push(
    { n: 14, nome: 'Bancos de dados e SQL', sub: 'SELECT, filtros, agregações, GROUP BY, JOINs, subconsultas e alterações num banco de verdade' },
    { n: 15, nome: 'Ferramentas do profissional', sub: 'Terminal, Git, GitHub, npm, Docker, CI/CD e TDD' },
    { n: 16, nome: 'Arquitetura, segurança e sistemas', sub: 'SOLID, padrões de projeto, OWASP Top 10, rate limiting, system design e um roteador HTTP' },
    { n: 17, nome: 'Ultra: compiladores', sub: 'Léxico, parser, AST, memória e a sua própria linguagem de programação' }
  );

  /* ================= A6 — BANCOS DE DADOS E SQL ================= */
  add(14, {
    titulo: 'O modelo relacional', tipo: 'quiz', lang: 'sql',
    licao: R`Quase todo sistema guarda dados num **banco de dados**. O modelo mais usado é o **relacional**: os dados ficam em **tabelas** (linhas e colunas) que se relacionam entre si.

Nesta trilha você vai usar o banco de uma escola, que roda dentro do jogo:

- **cursos** (id, nome, area)
- **alunos** (id, nome, cidade, idade, curso_id)
- **notas** (aluno_id, disciplina, nota)

Conceitos-chave:
- **Chave primária** (PK): identifica cada linha de forma única. Ex: alunos.id
- **Chave estrangeira** (FK): aponta para a PK de outra tabela. Ex: alunos.curso_id → cursos.id
- **NULL**: ausência de valor (a aluna Iara não tem curso)
- **Normalização**: não repetir dados. Por isso o nome do curso fica só em cursos, e o aluno guarda só o id.

A linguagem é o **SQL**: SELECT para consultar; INSERT, UPDATE e DELETE para alterar; CREATE TABLE para criar tabelas.`,
    qs: [
      { q: 'Para que serve a chave primária (ex: alunos.id)?', o: ['Deixar a tabela mais bonita', 'Identificar cada linha de forma única', 'Guardar senhas', 'Ordenar a tabela'], a: 1, e: 'Dois alunos podem ter o mesmo nome, mas nunca o mesmo id.' },
      { q: 'alunos.curso_id aponta para cursos.id. Isso é uma…', o: ['Chave primária', 'Chave estrangeira', 'Coluna calculada', 'Tabela temporária'], a: 1, e: 'Chaves estrangeiras criam as relações entre as tabelas.' },
      { q: 'Qual comando SQL lê dados sem alterá-los?', o: ['UPDATE', 'SELECT', 'DELETE', 'INSERT'], a: 1, e: 'SELECT só consulta.' },
      { q: 'Por que não guardar o nome do curso dentro de cada aluno?', o: ['Porque SQL não aceita textos', 'Para evitar repetição e inconsistência: se o curso mudar de nome, muda num lugar só', 'Porque fica mais lento de digitar', 'Não há motivo'], a: 1, e: 'Isso é normalização: cada informação mora num lugar só.' },
      { q: 'O curso_id da Iara é NULL. Isso significa…', o: ['Curso número zero', 'Que ela não tem curso (valor ausente)', 'Um erro no banco', 'O curso "NULL"'], a: 1, e: 'NULL é "sem valor". Para testar use IS NULL, nunca = NULL.' }
    ]
  });
  add(14, {
    titulo: 'SELECT e WHERE', tipo: 'sql',
    licao: R`A consulta mais básica:

~~~sql
SELECT nome, cidade      -- quais colunas
FROM alunos              -- de qual tabela
WHERE idade >= 21;       -- quais linhas (filtro)
~~~

- {{SELECT *}} traz todas as colunas
- Textos ficam entre **aspas simples**: 'Recife'
- Comparações: = <> > < >= <= e também AND, OR, NOT
- {{LIKE 'A%'}}: começa com A ({{%}} = qualquer coisa; {{_}} = um caractere)
- {{IN ('Natal', 'Recife')}}, {{BETWEEN 18 AND 21}}, {{IS NULL}}

Toque em "Ver as tabelas do banco" para conhecer os dados.`,
    enun: 'Mostre **nome** e **idade** dos alunos que moram em **Recife**.',
    inicial: 'SELECT \nFROM alunos\nWHERE ',
    sol: "SELECT nome, idade FROM alunos WHERE cidade = 'Recife';",
    dica: "SELECT nome, idade FROM alunos WHERE cidade = 'Recife';"
  });
  add(14, {
    titulo: 'ORDER BY e LIMIT', tipo: 'sql',
    licao: R`Sem ORDER BY, o banco não garante nenhuma ordem.

~~~sql
SELECT nome, idade
FROM alunos
ORDER BY idade DESC, nome   -- DESC = decrescente; ASC (padrão) = crescente
LIMIT 5;                    -- só as 5 primeiras linhas
~~~

Ordenar por várias colunas serve para desempatar: se duas idades forem iguais, vale a ordem do nome. {{LIMIT 10 OFFSET 20}} pula 20 linhas e traz 10: é assim que se faz paginação.`,
    enun: 'Mostre **nome** e **idade** dos **3 alunos mais novos**, do mais novo para o mais velho.',
    inicial: 'SELECT nome, idade\nFROM alunos\n',
    sol: 'SELECT nome, idade FROM alunos ORDER BY idade LIMIT 3;', ordem: true,
    dica: 'ORDER BY idade (crescente) e LIMIT 3.'
  });
  add(14, {
    titulo: 'Contando e calculando', tipo: 'sql',
    licao: R`**Funções de agregação** resumem várias linhas num valor:

- {{COUNT(*)}}: quantidade de linhas ({{COUNT(coluna)}} ignora NULL)
- {{SUM}}, {{AVG}} (média), {{MIN}}, {{MAX}}
- {{ROUND(valor, 1)}}: arredonda para 1 casa
- {{AS}} dá um nome (apelido) para a coluna do resultado

~~~sql
SELECT COUNT(*) AS total, MAX(nota) AS maior
FROM notas
WHERE disciplina = 'Lógica';
~~~`,
    enun: 'Numa única consulta, mostre: o **total de alunos**, a **média de idade arredondada a 1 casa**, a **menor** e a **maior** idade.',
    inicial: 'SELECT \nFROM alunos;',
    sol: 'SELECT COUNT(*) AS total, ROUND(AVG(idade), 1) AS media, MIN(idade) AS mais_novo, MAX(idade) AS mais_velho FROM alunos;',
    dica: 'SELECT COUNT(*), ROUND(AVG(idade), 1), MIN(idade), MAX(idade) FROM alunos;'
  });
  add(14, {
    titulo: 'GROUP BY', tipo: 'sql',
    licao: R`**GROUP BY** junta as linhas que têm o mesmo valor e aplica a agregação em **cada grupo**:

~~~sql
SELECT disciplina, AVG(nota) AS media
FROM notas
GROUP BY disciplina;
-- uma linha por disciplina, cada uma com a sua média
~~~

Regra de ouro: toda coluna do SELECT que **não** está dentro de uma agregação precisa estar no GROUP BY.

Você pode ordenar pelo apelido de uma coluna: {{ORDER BY media DESC}}.`,
    enun: 'Mostre cada **cidade** e **quantos alunos** moram nela, da maior quantidade para a menor. Em caso de empate, ordene pela cidade em ordem alfabética.',
    inicial: 'SELECT cidade, \nFROM alunos\n',
    sol: 'SELECT cidade, COUNT(*) AS qtd FROM alunos GROUP BY cidade ORDER BY qtd DESC, cidade;', ordem: true,
    dica: 'GROUP BY cidade e ORDER BY COUNT(*) DESC, cidade.'
  });
  add(14, {
    titulo: 'HAVING', tipo: 'sql',
    licao: R`**WHERE** filtra **linhas antes** de agrupar. **HAVING** filtra **grupos depois** de agrupar, e por isso pode usar COUNT, AVG etc.

A ordem em que o banco executa uma consulta (diferente da ordem em que você escreve):

1. FROM e JOIN (de onde vêm os dados)
2. WHERE (filtra linhas)
3. GROUP BY (forma grupos)
4. HAVING (filtra grupos)
5. SELECT (calcula as colunas)
6. ORDER BY e LIMIT

~~~sql
SELECT cidade, COUNT(*) FROM alunos
GROUP BY cidade
HAVING COUNT(*) >= 3;
~~~`,
    enun: 'Usando a tabela **notas**, mostre o **aluno_id** e a **média das notas** (com ROUND de 2 casas) apenas dos alunos com média **maior ou igual a 7**.',
    inicial: 'SELECT aluno_id, \nFROM notas\n',
    sol: 'SELECT aluno_id, ROUND(AVG(nota), 2) AS media FROM notas GROUP BY aluno_id HAVING AVG(nota) >= 7;',
    dica: 'GROUP BY aluno_id e HAVING AVG(nota) >= 7.'
  });
  add(14, {
    titulo: 'JOIN', tipo: 'sql',
    licao: R`**JOIN** combina linhas de tabelas diferentes usando a relação entre elas (FK = PK):

~~~sql
SELECT a.nome, c.nome
FROM alunos a                     -- "a" é um apelido para alunos
JOIN cursos c ON a.curso_id = c.id;
~~~

O **INNER JOIN** (ou só JOIN) mantém apenas as linhas que têm par nas duas tabelas. Como a Iara não tem curso, ela fica de fora.

Quando duas tabelas têm colunas com o mesmo nome (id, nome), use o apelido para dizer de qual tabela é cada uma: a.nome, c.nome.`,
    enun: 'Mostre o **nome de cada aluno** e o **nome do seu curso** (só alunos que têm curso).',
    inicial: 'SELECT a.nome, c.nome\nFROM alunos a\n',
    sol: 'SELECT a.nome, c.nome FROM alunos a JOIN cursos c ON a.curso_id = c.id;',
    dica: 'JOIN cursos c ON a.curso_id = c.id'
  });
  add(14, {
    titulo: 'LEFT JOIN', tipo: 'sql',
    licao: R`O **LEFT JOIN** mantém **todas** as linhas da tabela da esquerda. Quando não há par na tabela da direita, as colunas dela vêm como NULL.

~~~sql
SELECT a.nome, c.nome
FROM alunos a
LEFT JOIN cursos c ON a.curso_id = c.id;
-- a Iara aparece, com o curso NULL
~~~

Truque clássico para achar "órfãos" (registros sem par): faça LEFT JOIN e filtre WHERE coluna_da_direita IS NULL.`,
    enun: 'Liste o **nome dos cursos** que **não têm nenhum aluno** matriculado.',
    inicial: 'SELECT c.nome\nFROM cursos c\n',
    sol: 'SELECT c.nome FROM cursos c LEFT JOIN alunos a ON a.curso_id = c.id WHERE a.id IS NULL;',
    dica: 'FROM cursos c LEFT JOIN alunos a ON a.curso_id = c.id WHERE a.id IS NULL'
  });
  add(14, {
    titulo: 'Subconsultas', tipo: 'sql',
    licao: R`Uma **subconsulta** é um SELECT dentro de outro:

~~~sql
-- como valor (precisa devolver um único valor)
SELECT nome FROM alunos
WHERE idade = (SELECT MAX(idade) FROM alunos);

-- como lista, com IN
SELECT nome FROM alunos
WHERE id IN (SELECT aluno_id FROM notas WHERE nota = 10);
~~~

Assim a consulta continua certa mesmo quando os dados mudam. Escrever o número na mão ("idade > 22.9") quebraria no dia seguinte.`,
    enun: 'Mostre o **nome** dos alunos com **idade acima da média** de idade de todos os alunos. Calcule a média com uma subconsulta (não escreva o número na mão).',
    inicial: 'SELECT nome\nFROM alunos\nWHERE ',
    sol: 'SELECT nome FROM alunos WHERE idade > (SELECT AVG(idade) FROM alunos);',
    exige: { re: /select[\s\S]+select/i, msg: 'Use uma subconsulta: um SELECT dentro do outro, como (SELECT AVG(idade) FROM alunos).' },
    dica: 'WHERE idade > (SELECT AVG(idade) FROM alunos)'
  });
  add(14, {
    titulo: 'INSERT, UPDATE e DELETE', tipo: 'sql',
    licao: R`Comandos que **alteram** dados:

~~~sql
INSERT INTO notas (aluno_id, disciplina, nota) VALUES (9, 'Lógica', 7.5);

UPDATE notas SET nota = nota + 1
WHERE disciplina = 'Português' AND nota < 6;

DELETE FROM notas WHERE aluno_id = 4;
~~~

**Perigo:** UPDATE ou DELETE **sem WHERE** altera **todas** as linhas da tabela. Profissionais rodam antes um SELECT com o mesmo WHERE para conferir o que será afetado, e usam **transações** (BEGIN ... COMMIT ou ROLLBACK) para poder voltar atrás.

Aqui, o banco volta ao original a cada execução: pode testar sem medo. Separe os comandos com ponto e vírgula.`,
    enun: 'Faça três alterações na tabela **notas**:\n1. Some **0.5** a todas as notas de **Lógica** menores que **5**.\n2. Apague a nota de **Português** do aluno **9**.\n3. Insira a nota **8** em **Banco de Dados** para o aluno **9**.',
    inicial: '-- 1) UPDATE\n\n-- 2) DELETE\n\n-- 3) INSERT\n',
    sol: "UPDATE notas SET nota = nota + 0.5 WHERE disciplina = 'Lógica' AND nota < 5;\nDELETE FROM notas WHERE aluno_id = 9 AND disciplina = 'Português';\nINSERT INTO notas (aluno_id, disciplina, nota) VALUES (9, 'Banco de Dados', 8);",
    verifica: 'SELECT aluno_id, disciplina, nota FROM notas ORDER BY aluno_id, disciplina, nota;', ordem: true,
    dica: "UPDATE notas SET nota = nota + 0.5 WHERE disciplina = 'Lógica' AND nota < 5; depois DELETE ... WHERE aluno_id = 9 AND disciplina = 'Português'; e INSERT INTO notas VALUES (9, 'Banco de Dados', 8);"
  });
  add(14, {
    titulo: 'Índices, transações e segurança', tipo: 'quiz', lang: 'sql',
    licao: R`- **Índice**: como o índice de um livro. Deixa buscas e JOINs muito mais rápidos, mas ocupa espaço e deixa INSERT e UPDATE um pouco mais lentos. Crie índices nas colunas que você mais filtra.
- **Transação**: um grupo de comandos que acontece por inteiro ou não acontece. Numa transferência, tirar de uma conta e pôr na outra precisam andar juntos. Propriedades **ACID**: Atomicidade, Consistência, Isolamento e Durabilidade.
- **SQL injection** (injeção de SQL): montar SQL juntando texto digitado pelo usuário é perigoso.

~~~
"SELECT * FROM usuarios WHERE nome = '" + nome + "'"
-- se nome for:  ' OR '1'='1
-- a consulta vira: ... WHERE nome = '' OR '1'='1'  → devolve TODOS
~~~

A defesa é usar **consultas parametrizadas** ({{WHERE nome = ?}}), em que o banco trata o valor sempre como dado, nunca como código. Injeção é a categoria A05 do OWASP Top 10:2025.

- **NoSQL**: bancos de documentos (MongoDB), chave-valor (Redis) e grafos (Neo4j) trocam parte das garantias do modelo relacional por flexibilidade ou velocidade em casos específicos.`,
    qs: [
      { q: 'Uma consulta que filtra por email numa tabela de 10 milhões de usuários está lenta. O que mais ajuda?', o: ['Um índice na coluna email', 'Mais colunas', 'Tirar o WHERE', 'Usar LIMIT 1 em tudo'], a: 0, e: 'Com índice, o banco encontra a linha sem ler a tabela inteira.' },
      { q: 'Numa transferência, o sistema caiu depois de tirar o dinheiro de uma conta e antes de colocar na outra. Qual propriedade ACID evita o prejuízo?', o: ['Atomicidade', 'Durabilidade', 'Isolamento', 'Consistência de cores'], a: 0, e: 'Atomicidade: ou tudo acontece, ou nada acontece (rollback).' },
      { q: 'Qual é a defesa correta contra SQL injection?', o: ['Esconder o código-fonte', 'Consultas parametrizadas (prepared statements)', 'Usar só letras maiúsculas', 'Colocar o banco em outro país'], a: 1, e: 'Com parâmetros, o valor nunca é interpretado como SQL.' },
      { q: 'Um sistema faz 1 consulta para buscar 100 pedidos e depois 1 consulta por pedido para buscar o cliente: 101 consultas. Esse problema se chama…', o: ['N+1 consultas', 'Deadlock', 'Overflow', 'Cache'], a: 0, e: 'A solução costuma ser um JOIN ou buscar todos os clientes de uma vez com IN.' },
      { q: 'Um app precisa guardar o carrinho de compras temporário de milhões de usuários, com acesso muito rápido por chave. Uma boa escolha é…', o: ['Um banco chave-valor em memória, como o Redis', 'Uma planilha', 'Um arquivo de texto', 'Uma tabela sem chave primária'], a: 0, e: 'Cada estrutura de armazenamento é boa para um tipo de acesso.' }
    ]
  });
  add(14, {
    titulo: 'CHEFÃO: relatório por curso', tipo: 'sql', chefe: true,
    licao: R`**Chefão do SQL.** Um relatório de verdade junta três tabelas, agrupa, filtra grupos e ordena.

Armadilha: ao juntar alunos com notas, cada aluno aparece **uma vez por nota**. COUNT(*) contaria notas, não alunos. Para contar alunos sem repetir, use {{COUNT(DISTINCT a.id)}}.

Planeje antes de digitar: de quais tabelas vêm os dados? Qual a chave de cada JOIN? Agrupa por quê? O que vai no HAVING?`,
    enun: 'Para cada curso, mostre: o **nome do curso**, a **quantidade de alunos** e a **média das notas** desses alunos (ROUND com 2 casas). Mostre só cursos com média **maior ou igual a 7**, da maior média para a menor.',
    inicial: 'SELECT c.nome, \nFROM cursos c\nJOIN alunos a ON \nJOIN notas n ON \n',
    sol: 'SELECT c.nome, COUNT(DISTINCT a.id) AS alunos, ROUND(AVG(n.nota), 2) AS media FROM cursos c JOIN alunos a ON a.curso_id = c.id JOIN notas n ON n.aluno_id = a.id GROUP BY c.nome HAVING AVG(n.nota) >= 7 ORDER BY media DESC;',
    ordem: true,
    dica: 'JOIN alunos a ON a.curso_id = c.id, JOIN notas n ON n.aluno_id = a.id, GROUP BY c.nome, HAVING AVG(n.nota) >= 7, ORDER BY a média DESC. Conte alunos com COUNT(DISTINCT a.id).'
  });

  /* ================= A7 — FERRAMENTAS DO PROFISSIONAL ================= */
  add(15, {
    titulo: 'Terminal: o básico', tipo: 'cmd', cwd: '~',
    licao: R`Programadores passam muito tempo no **terminal** (linha de comando). É mais rápido que clicar, dá para automatizar e é o único jeito de mexer em servidores.

~~~sh
pwd               # mostra a pasta atual
ls                # lista o conteúdo (ls -la mostra ocultos e detalhes)
cd pasta          # entra na pasta   (cd .. volta uma pasta)
mkdir nome        # cria uma pasta
touch arq.txt     # cria um arquivo vazio
cat arq.txt       # mostra o conteúdo de um arquivo
cp a b  /  mv a b # copia  /  move ou renomeia
rm arq.txt        # apaga (não tem lixeira: cuidado!)
~~~

**..** é a pasta de cima; **.** é a pasta atual; **~** é a sua pasta pessoal. No teclado de um computador, a tecla Tab completa nomes e a seta para cima repete comandos anteriores.

Este terminal é uma **simulação**: ele aceita os comandos que resolvem cada passo.`,
    passos: [
      { p: 'Descubra em qual pasta você está.', r: [/^pwd$/], out: '/home/aluno', ex: 'pwd' },
      { p: 'Liste o que existe nesta pasta.', r: [/^ls( -[a-z]+)?$/], out: 'Documentos  Downloads  notas.txt', ex: 'ls' },
      { p: 'Crie uma pasta chamada projeto.', r: [/^mkdir projeto\/?$/], out: '', ex: 'mkdir projeto' },
      { p: 'Entre na pasta projeto.', r: [/^cd projeto\/?$/, /^cd \.\/projeto\/?$/], out: '', ex: 'cd projeto', cwd: '~/projeto' },
      { p: 'Crie um arquivo vazio chamado index.html.', r: [/^touch index\.html$/], out: '', ex: 'touch index.html' },
      { p: 'Mostre o conteúdo do arquivo notas.txt, que está na pasta de cima.', r: [/^cat \.\.\/notas\.txt$/, /^cat ~\/notas\.txt$/], out: 'Estudar Git amanhã', ex: 'cat ../notas.txt' },
      { p: 'Volte para a pasta de cima.', r: [/^cd \.\.\/?$/, /^cd ~?$/], out: '', ex: 'cd ..', cwd: '~' }
    ]
  });
  add(15, {
    titulo: 'Git: o primeiro commit', tipo: 'cmd', cwd: '~/projeto',
    licao: R`O **Git** guarda o histórico de cada mudança do seu código. Ele trabalha com três áreas:

1. **Pasta de trabalho**: onde você edita os arquivos
2. **Área de preparação (stage)**: o que vai entrar no próximo commit ({{git add}})
3. **Repositório**: o histórico de commits ({{git commit}})

~~~sh
git config --global user.name "Seu Nome"   # uma vez por computador
git init                    # transforma a pasta num repositório
git status                  # o que mudou? o que está no stage?
git add .                   # prepara todos os arquivos
git commit -m "mensagem"    # salva uma versão com descrição
git log --oneline           # histórico resumido
git diff                    # o que mudou linha a linha
~~~`,
    passos: [
      { p: 'Configure seu nome no Git com o nome Aluno (é feito uma vez por computador).', r: [/^git config --global user\.name ["'].+["']$/], out: '', ex: 'git config --global user.name "Aluno"' },
      { p: 'Transforme a pasta atual num repositório Git.', r: [/^git init$/], out: 'Initialized empty Git repository in /home/aluno/projeto/.git/', ex: 'git init' },
      { p: 'Veja o estado dos arquivos.', r: [/^git status$/], out: 'On branch main\nUntracked files:\n  index.html\n\nnothing added to commit but untracked files present', ex: 'git status' },
      { p: 'Coloque todos os arquivos na área de preparação.', r: [/^git add (\.|-A|--all|index\.html)$/], out: '', ex: 'git add .' },
      { p: 'Faça o commit com a mensagem Primeira versão.', r: [/^git commit -m ["'].+["']$/], out: '[main (root-commit) 3f2a9c1] Primeira versão\n 1 file changed, 12 insertions(+)', ex: 'git commit -m "Primeira versão"' },
      { p: 'Veja o histórico, uma linha por commit.', r: [/^git log --oneline$/], out: '3f2a9c1 (HEAD -> main) Primeira versão', ex: 'git log --oneline' }
    ]
  });
  add(15, {
    titulo: 'Git: branches e merge', tipo: 'cmd', cwd: '~/projeto',
    licao: R`Uma **branch** é uma linha de trabalho paralela. Você cria uma para cada funcionalidade, trabalha à vontade e, quando estiver pronta, **junta** (merge) na principal (main) sem ter bagunçado nada no caminho.

~~~sh
git switch -c tela-login    # cria e entra na branch (antigo: git checkout -b)
git branch                  # lista as branches (* = a atual)
git commit -am "mensagem"   # adiciona arquivos JÁ rastreados e faz commit
git switch main             # volta para a main
git merge tela-login        # traz as mudanças para a branch atual
git branch -d tela-login    # apaga a branch que já foi juntada
~~~

Quando a main não andou desde que a branch foi criada, o merge só "avança o ponteiro": é o **fast-forward**.`,
    passos: [
      { p: 'Crie uma branch chamada tela-login e mude para ela.', r: [/^git (switch -c|checkout -b) tela-login$/], out: "Switched to a new branch 'tela-login'", ex: 'git switch -c tela-login' },
      { p: 'Liste as branches para ver em qual você está.', r: [/^git branch$/], out: '  main\n* tela-login', ex: 'git branch' },
      { p: 'Você editou o index.html. Adicione os arquivos modificados e faça o commit em um único comando, com a mensagem Cria tela de login.', r: [/^git commit -a ?-?m ["'].+["']$/], out: '[tela-login 8b1e4d2] Cria tela de login\n 1 file changed, 30 insertions(+)', ex: 'git commit -am "Cria tela de login"' },
      { p: 'Volte para a branch main.', r: [/^git (switch|checkout) main$/], out: "Switched to branch 'main'", ex: 'git switch main' },
      { p: 'Junte a branch tela-login na main.', r: [/^git merge tela-login$/], out: 'Updating 3f2a9c1..8b1e4d2\nFast-forward\n index.html | 30 ++++++++++', ex: 'git merge tela-login' },
      { p: 'Apague a branch tela-login, que já foi juntada.', r: [/^git branch -d tela-login$/], out: 'Deleted branch tela-login (was 8b1e4d2).', ex: 'git branch -d tela-login' }
    ]
  });
  add(15, {
    titulo: 'GitHub: trabalhando com remoto', tipo: 'cmd', cwd: '~/projeto',
    licao: R`O **GitHub** guarda uma cópia do seu repositório na nuvem (o **remoto**, normalmente chamado origin). É por ele que times colaboram, e foi por ele que este jogo foi publicado.

~~~sh
git remote add origin https://github.com/usuario/projeto.git
git remote -v               # confere os remotos
git push -u origin main     # envia (o -u liga a branch local à remota)
git pull                    # baixa e junta as mudanças dos outros
git clone URL               # copia um repositório inteiro para o seu computador
~~~

Fluxo de time: crie uma branch, faça commits, dê push, abra um **pull request**, receba revisão (code review) e faça o merge.`,
    passos: [
      { p: 'Ligue o repositório local ao GitHub, com o nome origin, no endereço https://github.com/aluno/projeto.git', r: [/^git remote add origin https:\/\/github\.com\/aluno\/projeto(\.git)?$/], out: '', ex: 'git remote add origin https://github.com/aluno/projeto.git' },
      { p: 'Confira os remotos configurados.', r: [/^git remote -v$/], out: 'origin  https://github.com/aluno/projeto.git (fetch)\norigin  https://github.com/aluno/projeto.git (push)', ex: 'git remote -v' },
      { p: 'Envie a branch main pela primeira vez, já ligando ela ao remoto.', r: [/^git push (-u|--set-upstream) origin main$/], out: "To https://github.com/aluno/projeto.git\n * [new branch]      main -> main\nbranch 'main' set up to track 'origin/main'.", ex: 'git push -u origin main' },
      { p: 'Uma colega enviou mudanças. Baixe e junte na sua main.', r: [/^git pull( origin main)?$/], out: 'Updating 8b1e4d2..c41f0aa\nFast-forward\n README.md | 5 +++++', ex: 'git pull' },
      { p: 'Copie para o computador o repositório https://github.com/aluno/outro.git', r: [/^git clone https:\/\/github\.com\/aluno\/outro(\.git)?$/], out: "Cloning into 'outro'...\ndone.", ex: 'git clone https://github.com/aluno/outro.git' }
    ]
  });
  add(15, {
    titulo: 'Git no dia a dia', tipo: 'quiz',
    licao: R`- **Conflito de merge**: duas pessoas mudaram a mesma linha. O Git marca o trecho e você decide o que fica:

~~~
<<<<<<< HEAD
preco = 10
=======
preco = 12
>>>>>>> outra-branch
~~~

Edite, apague as marcas, depois {{git add}} e {{git commit}}.
- **.gitignore**: lista o que o Git deve ignorar (node_modules, .env com senhas, arquivos gerados).
- **Boa mensagem de commit**: curta, no imperativo, explica o quê e o porquê. Ex: "Corrige cálculo de frete para o Norte".
- **git revert** desfaz um commit criando outro commit (seguro, não reescreve o histórico). **git reset --hard** reescreve e pode perder trabalho.
- Senha que foi commitada continua no histórico, mesmo apagando o arquivo depois: troque a senha.`,
    qs: [
      { q: 'O que significam as marcas <<<<<<< e >>>>>>> dentro de um arquivo?', o: ['Um comentário do Git', 'Um conflito de merge: duas versões da mesma parte', 'Erro de sintaxe do JavaScript', 'Que o arquivo foi apagado'], a: 1, e: 'Você escolhe a versão certa (ou combina as duas) e remove as marcas.' },
      { q: 'Para o Git não enviar a pasta node_modules nem o arquivo .env, use…', o: ['git rm', '.gitignore', 'git stash', 'Um README'], a: 1, e: 'O .gitignore lista padrões de arquivos que nunca devem ir para o repositório.' },
      { q: 'Qual é a melhor mensagem de commit?', o: ['mudanças', 'aaaa', 'Corrige cálculo de desconto no carrinho', 'final final 2'], a: 2, e: 'Daqui a seis meses, você vai agradecer.' },
      { q: 'Um commit com bug já foi enviado e outras pessoas já baixaram. Como desfazer com segurança?', o: ['git reset --hard e push --force', 'git revert do commit', 'Apagar o repositório', 'Editar o histórico na mão'], a: 1, e: 'O revert cria um novo commit que desfaz o anterior, sem reescrever o histórico de ninguém.' },
      { q: 'Você commitou sem querer uma senha e depois apagou o arquivo. O que fazer?', o: ['Nada, já foi apagado', 'Trocar a senha imediatamente: ela continua no histórico', 'Renomear o repositório', 'Fazer outro commit'], a: 1, e: 'Qualquer pessoa com acesso ao histórico pode achá-la. Senha exposta é senha trocada.' }
    ]
  });
  add(15, {
    titulo: 'Node.js e npm', tipo: 'cmd', cwd: '~/api',
    licao: R`O **Node.js** roda JavaScript fora do navegador: servidores, APIs, ferramentas. O **npm** é o gerenciador de pacotes: baixa bibliotecas e cuida das versões.

~~~sh
npm init -y                     # cria o package.json (a "identidade" do projeto)
npm install express             # instala uma dependência
npm install --save-dev jest     # dependência só de desenvolvimento (testes)
npm test                        # roda o script "test" do package.json
node index.js                   # executa um arquivo com o Node
~~~

As bibliotecas ficam na pasta **node_modules** (que vai no .gitignore). O **package-lock.json** trava as versões exatas para todo mundo do time instalar a mesma coisa.`,
    passos: [
      { p: 'Crie o package.json aceitando as respostas padrão.', r: [/^npm init (-y|--yes)$/], out: 'Wrote to /home/aluno/api/package.json', ex: 'npm init -y' },
      { p: 'Instale a biblioteca express (servidor web).', r: [/^npm (install|i|add) express$/], out: 'added 65 packages in 3s', ex: 'npm install express' },
      { p: 'Instale o jest (testes) só como dependência de desenvolvimento.', r: [/^npm (install|i|add) (--save-dev|-D) jest$/, /^npm (install|i|add) jest (--save-dev|-D)$/], out: 'added 280 packages in 9s', ex: 'npm install --save-dev jest' },
      { p: 'Rode os testes do projeto.', r: [/^npm (test|t|run test)$/], out: 'PASS  soma.test.js\n  ✓ soma 2 + 2 (2 ms)\nTests: 1 passed, 1 total', ex: 'npm test' },
      { p: 'Inicie o servidor que está no arquivo index.js.', r: [/^node index(\.js)?$/], out: 'Servidor rodando em http://localhost:3000', ex: 'node index.js' }
    ]
  });
  add(15, {
    titulo: 'Deploy, Docker e CI/CD', tipo: 'quiz',
    licao: R`Código só gera valor quando chega aos usuários. O caminho profissional:

- **Ambientes**: desenvolvimento (sua máquina), homologação/staging (testes parecidos com o real) e produção (os usuários).
- **Variáveis de ambiente e segredos**: senhas e chaves ficam fora do código (arquivo .env local, cofres de segredos no servidor).
- **Docker**: empacota o app com tudo de que ele precisa. A **imagem** é a receita/molde; o **container** é a instância rodando. Acaba com o "na minha máquina funciona".
- **CI (integração contínua)**: a cada push, um servidor (ex: GitHub Actions) instala, compila e roda os testes automaticamente.
- **CD (entrega contínua)**: se tudo passar, o deploy acontece automaticamente.
- **Observabilidade**: logs, métricas e alertas mostram o que acontece em produção. Falhas de log e alerta são a categoria A09 do OWASP Top 10:2025.`,
    qs: [
      { q: 'No Docker, imagem e container são…', o: ['A mesma coisa', 'A imagem é o molde; o container é uma instância rodando a partir dela', 'O container é o molde; a imagem roda', 'Tipos de banco de dados'], a: 1, e: 'De uma imagem você pode subir vários containers iguais.' },
      { q: 'Integração contínua (CI) é…', o: ['Rodar build e testes automaticamente a cada mudança enviada', 'Trabalhar sem parar', 'Juntar todos os arquivos num só', 'Um tipo de banco de dados'], a: 0, e: 'Erros aparecem minutos depois do push, não semanas depois.' },
      { q: 'Onde guardar a senha do banco de dados de produção?', o: ['No código, numa constante', 'No README', 'Em variáveis de ambiente ou num cofre de segredos', 'Num comentário'], a: 2, e: 'Código vai para o Git; segredos não.' },
      { q: 'Depois de um deploy, usuários reclamam de lentidão. O que mais ajuda a achar a causa?', o: ['Adivinhar', 'Logs, métricas e alertas', 'Reiniciar o celular', 'Apagar o cache do navegador'], a: 1, e: 'Sem observabilidade você fica no escuro.' },
      { q: 'O deploy novo quebrou o login. Qual a primeira ação mais segura?', o: ['Corrigir às pressas direto em produção', 'Voltar para a versão anterior (rollback) e investigar com calma', 'Desligar o servidor', 'Esperar alguém reclamar mais'], a: 1, e: 'Primeiro restaure o serviço; depois descubra a causa.' }
    ]
  });
  add(15, {
    titulo: 'TDD: escreva o código a partir dos testes', tipo: 'js',
    licao: R`No **TDD** (desenvolvimento guiado por testes), o ciclo é:

1. **Vermelho**: escreva um teste que falha
2. **Verde**: escreva o código mínimo que faz o teste passar
3. **Refatore**: melhore o código com os testes garantindo que nada quebrou

Um teste no Jest, a ferramenta mais usada em JavaScript, se parece com isto:

~~~js
test("formata milhares", () => {
  expect(formatarMoeda(1234.5)).toBe("R$ 1.234,50");
});
~~~

Nesta fase os testes já existem: rode e vá fazendo um por um ficar verde.`,
    enun: R`Escreva **function formatarMoeda(valor)**, que formata números como reais: 1234.5 → "R$ 1.234,50". Arredonde para 2 casas. Negativos levam o sinal na frente: -10 → "-R$ 10,00".`,
    inicial: 'function formatarMoeda(valor) {\n  \n}',
    sol: R`function formatarMoeda(valor) {
  const negativo = valor < 0;
  const centavos = Math.round(Math.abs(valor) * 100);
  const inteiro = Math.floor(centavos / 100).toString();
  const resto = String(centavos % 100).padStart(2, "0");
  const milhar = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (negativo ? "-" : "") + "R$ " + milhar + "," + resto;
}`,
    casos: [
      ['Milhar', R`return String(formatarMoeda(1234.5)).replace(/ /g, " ");`, 'R$ 1.234,50'],
      ['Zero', R`return String(formatarMoeda(0)).replace(/ /g, " ");`, 'R$ 0,00'],
      ['Centavos', R`return String(formatarMoeda(0.5)).replace(/ /g, " ");`, 'R$ 0,50'],
      ['Milhões', R`return String(formatarMoeda(1234567.891)).replace(/ /g, " ");`, 'R$ 1.234.567,89'],
      ['Negativo', R`return String(formatarMoeda(-10)).replace(/ /g, " ");`, '-R$ 10,00'],
      ['Arredonda', R`return String(formatarMoeda(2.999)).replace(/ /g, " ");`, 'R$ 3,00'],
      ['Sem milhar', R`return String(formatarMoeda(999)).replace(/ /g, " ");`, 'R$ 999,00']
    ],
    dica: 'Trabalhe em centavos inteiros: Math.round(Math.abs(valor) * 100). Separe a parte inteira e os 2 dígitos finais. Para os pontos de milhar, use a regex /\\B(?=(\\d{3})+(?!\\d))/g ou um laço de 3 em 3.'
  });

  /* ================= A8 — ARQUITETURA, SEGURANÇA E SISTEMAS ================= */
  add(16, {
    titulo: 'SOLID', tipo: 'quiz', lang: 'js',
    licao: R`**SOLID** são cinco princípios para escrever código fácil de manter e mudar:

- **S — Responsabilidade única**: cada classe ou módulo tem um só motivo para mudar. Quem calcula o frete não envia e-mail.
- **O — Aberto/fechado**: aberto para extensão, fechado para modificação. Novo método de pagamento? Adicione uma classe nova, não mais um if gigante.
- **L — Substituição de Liskov**: uma subclasse deve funcionar onde a classe mãe funciona, sem surpresas.
- **I — Segregação de interfaces**: várias interfaces pequenas e específicas são melhores que uma enorme.
- **D — Inversão de dependência**: dependa de abstrações e receba as dependências de fora (**injeção de dependência**). Isso torna o código testável.

Dois termos que andam juntos: **baixo acoplamento** (as partes dependem pouco umas das outras) e **alta coesão** (cada parte faz uma coisa bem feita).`,
    qs: [
      { q: 'Uma classe Pedido calcula o total, salva no banco, gera PDF e envia e-mail. Qual princípio ela fere?', o: ['Responsabilidade única', 'Liskov', 'Segregação de interfaces', 'Nenhum'], a: 0, e: 'São quatro motivos diferentes para mudar a mesma classe.' },
      { q: 'Para aceitar Pix além de cartão, você cria uma classe PagamentoPix em vez de editar um if enorme. Isso segue…', o: ['Aberto/fechado', 'Responsabilidade única', 'DRY', 'KISS'], a: 0, e: 'Estendeu sem modificar o que já funcionava.' },
      { q: 'Em vez de criar o banco dentro da classe, ela recebe o banco no constructor. Isso é…', o: ['Herança múltipla', 'Injeção de dependência', 'Polimorfismo', 'Encapsulamento quebrado'], a: 1, e: 'Nos testes, você passa um banco falso, sem precisar de um banco de verdade.' },
      { q: 'Quadrado extends Retangulo, mas mudar só a largura de um Quadrado quebra quem esperava um Retangulo comum. Qual princípio está em risco?', o: ['Liskov', 'Aberto/fechado', 'Segregação de interfaces', 'Inversão de dependência'], a: 0, e: 'Subclasses não podem surpreender quem usa a classe mãe.' },
      { q: 'Baixo acoplamento significa…', o: ['As partes do sistema dependem pouco umas das outras', 'O código tem poucas linhas', 'Não usar funções', 'Usar só uma classe'], a: 0, e: 'Assim você muda uma parte sem quebrar as outras.' }
    ]
  });
  add(16, {
    titulo: 'Padrões de projeto', tipo: 'quiz', lang: 'js',
    licao: R`**Padrões de projeto** são soluções testadas para problemas que se repetem. O livro clássico de 1994 ("Gang of Four") os divide em três grupos:

- **Criação**: Singleton (uma única instância), Factory (uma função decide qual objeto criar), Builder (monta objetos complexos passo a passo)
- **Estrutura**: Adapter (adapta uma interface a outra), Decorator (acrescenta comportamento sem mudar a classe), Facade (uma porta simples para um sistema complexo)
- **Comportamento**: Observer (avisa os interessados quando algo muda), Strategy (troca o algoritmo em tempo de execução), Command (transforma ações em objetos: base do desfazer)

E padrões de **arquitetura**: MVC (Model–View–Controller), camadas (controller → service → repository), monólito e microsserviços.

Antipadrões a evitar: "God object" (classe que faz tudo), código espaguete e copiar e colar.`,
    qs: [
      { q: 'Uma planilha recalcula todos os gráficos quando uma célula muda. Os gráficos "assinam" mudanças. Que padrão é esse?', o: ['Observer', 'Singleton', 'Adapter', 'Builder'], a: 0, e: 'Quem muda avisa todos os inscritos: é a base de eventos e de frameworks reativos.' },
      { q: 'Um app calcula frete por PAC, SEDEX ou transportadora, escolhendo o algoritmo conforme a opção do usuário. Que padrão é esse?', o: ['Strategy', 'Facade', 'Decorator', 'Singleton'], a: 0, e: 'Cada forma de cálculo é uma estratégia intercambiável com a mesma interface.' },
      { q: 'Sua API nova devolve dados num formato diferente do que a tela espera, e você cria uma camada que converte um no outro. Isso é…', o: ['Adapter', 'Observer', 'Command', 'Builder'], a: 0, e: 'Como um adaptador de tomada.' },
      { q: 'No MVC, a parte que guarda dados e regras de negócio é…', o: ['Model', 'View', 'Controller', 'Router'], a: 0, e: 'A View mostra, o Controller recebe as ações e coordena, o Model guarda dados e regras.' },
      { q: 'Microsserviços sempre são melhores que um monólito?', o: ['Sim, sempre', 'Não: trazem independência entre times, mas também mais complexidade de rede, deploy e monitoramento', 'Só em celulares', 'Só para sites pequenos'], a: 1, e: 'Muitos produtos de sucesso começam como um monólito bem organizado.' }
    ]
  });
  add(16, {
    titulo: 'Observer: emissor de eventos', tipo: 'js',
    licao: R`O padrão **Observer** está em todo lugar: cliques no navegador ({{addEventListener}}), o EventEmitter do Node e as atualizações de estado dos frameworks.

~~~js
const e = new Emissor();
e.on("pedido", p => console.log("enviar e-mail para", p.cliente));
e.on("pedido", p => console.log("baixar estoque de", p.item));
e.emit("pedido", { cliente: "Ana", item: "livro" });
~~~

Quem emite não precisa conhecer quem escuta: isso é **baixo acoplamento**. Guarde, para cada evento, uma lista de funções.`,
    enun: R`Crie **class Emissor** com:
- **on(evento, fn)**: inscreve fn
- **off(evento, fn)**: cancela a inscrição
- **emit(evento, ...dados)**: chama, na ordem de inscrição, todas as funções daquele evento com os dados, e devolve quantas foram chamadas
- **once(evento, fn)**: fn roda só na primeira emissão`,
    inicial: 'class Emissor {\n  constructor() {\n    this.ouvintes = {};\n  }\n}',
    sol: R`class Emissor {
  constructor() {
    this.ouvintes = {};
  }
  on(evento, fn) {
    (this.ouvintes[evento] = this.ouvintes[evento] || []).push(fn);
    return this;
  }
  off(evento, fn) {
    this.ouvintes[evento] = (this.ouvintes[evento] || []).filter(f => f !== fn && f.original !== fn);
    return this;
  }
  once(evento, fn) {
    const embrulho = (...dados) => {
      this.off(evento, embrulho);
      fn(...dados);
    };
    embrulho.original = fn;
    return this.on(evento, embrulho);
  }
  emit(evento, ...dados) {
    const lista = (this.ouvintes[evento] || []).slice();
    lista.forEach(f => f(...dados));
    return lista.length;
  }
}`,
    casos: [
      ['on e emit', 'const e = new Emissor(); const r = []; e.on("msg", x => r.push("a" + x)); e.on("msg", x => r.push("b" + x)); const n = e.emit("msg", 1); return [r, n];', [['a1', 'b1'], 2]],
      ['Vários dados', 'const e = new Emissor(); let s = 0; e.on("soma", (a, b, c) => { s = a + b + c; }); e.emit("soma", 1, 2, 3); return s;', 6],
      ['off', 'const e = new Emissor(); let n = 0; const f = () => n++; e.on("x", f); e.emit("x"); e.off("x", f); e.emit("x"); return n;', 1],
      ['Evento sem ouvintes', 'return new Emissor().emit("nada");', 0],
      ['once', 'const e = new Emissor(); let n = 0; e.once("x", () => n++); e.emit("x"); e.emit("x"); return n;', 1],
      ['Eventos separados', 'const e = new Emissor(); const r = []; e.on("a", () => r.push("a")); e.on("b", () => r.push("b")); e.emit("b"); return r;', ['b']]
    ],
    dica: 'this.ouvintes[evento] é uma lista de funções. Para once, inscreva uma função "embrulho" que se remove (off) e depois chama fn.'
  });
  add(16, {
    titulo: 'Composição: pipeline e middleware', tipo: 'js',
    licao: R`**Compor** funções é ligar a saída de uma na entrada da próxima, como numa linha de montagem:

~~~js
const limpar = s => s.trim();
const minusculas = s => s.toLowerCase();
const tratar = pipeline(limpar, minusculas);
tratar("  OLÁ ");   // "olá"
~~~

Servidores web usam uma variação, o **middleware**: cada função recebe a requisição e decide se chama a próxima com {{next()}}. É assim que o Express encadeia autenticação, logs e validação:

~~~js
function exigirLogin(req, next) {
  if (!req.usuario) return;   // para a cadeia aqui
  next();
}
~~~`,
    enun: R`Escreva:
- **pipeline(...funcoes)**: devolve uma função que recebe um valor e o passa por todas as funções, da primeira à última.
- **executarMiddlewares(middlewares, req)**: cada middleware é uma function (req, next). Chame o primeiro; quando ele chamar next(), chame o próximo. Se algum não chamar next, a cadeia para. Devolva req no final.`,
    inicial: 'function pipeline(...funcoes) {\n  \n}\n\nfunction executarMiddlewares(middlewares, req) {\n  \n}',
    sol: R`function pipeline(...funcoes) {
  return valor => funcoes.reduce((v, f) => f(v), valor);
}
function executarMiddlewares(middlewares, req) {
  const rodar = i => {
    if (i < middlewares.length) middlewares[i](req, () => rodar(i + 1));
  };
  rodar(0);
  return req;
}`,
    casos: [
      ['pipeline', 'const f = pipeline(x => x + 1, x => x * 10, String); return f(4);', '50'],
      ['pipeline vazio', 'return pipeline()(7);', 7],
      ['Middlewares em ordem', 'const ordem = []; const req = executarMiddlewares([(r, next) => { ordem.push(1); r.usuario = "ana"; next(); }, (r, next) => { ordem.push(2); next(); }], {}); return [ordem, req.usuario];', [[1, 2], 'ana']],
      ['Middleware que bloqueia', 'const r = executarMiddlewares([(req, next) => { req.log = true; next(); }, (req, next) => { req.bloqueado = true; }, (req, next) => { req.chegou = true; next(); }], {}); return [r.log, r.bloqueado, r.chegou === undefined];', [true, true, true]],
      ['Sem middlewares', 'return executarMiddlewares([], { ok: 1 });', { ok: 1 }]
    ],
    dica: 'pipeline: valor => funcoes.reduce((v, f) => f(v), valor). Middlewares: uma função rodar(i) que chama middlewares[i](req, () => rodar(i + 1)).'
  });
  add(16, {
    titulo: 'Segurança: OWASP Top 10:2025', tipo: 'quiz',
    licao: R`O **OWASP Top 10** é a referência mundial dos riscos mais críticos em aplicações web. A edição de 2025:

1. **A01 Controle de acesso quebrado**: acessar o que não devia (trocar o id na URL e ver o pedido de outra pessoa)
2. **A02 Configuração incorreta de segurança**: senhas padrão, portas abertas, erros detalhados expostos
3. **A03 Falhas na cadeia de suprimentos de software**: bibliotecas e ferramentas comprometidas (nova em 2025)
4. **A04 Falhas criptográficas**: dados sensíveis sem criptografia, algoritmos fracos
5. **A05 Injeção**: SQL injection, XSS, comandos do sistema
6. **A06 Design inseguro**: falhas na própria concepção do sistema
7. **A07 Falhas de autenticação**: senhas fracas, sessões mal protegidas
8. **A08 Falhas de integridade de software ou dados**: atualizações e dados sem verificação
9. **A09 Falhas de log e alerta de segurança**: ataques que ninguém percebe
10. **A10 Tratamento inadequado de condições excepcionais**: erros mal tratados (nova em 2025)

Boas práticas: valide toda entrada, escape toda saída, use consultas parametrizadas, guarde senhas com hash lento e sal (bcrypt, Argon2), use HTTPS, mantenha as dependências atualizadas e dê a cada usuário o **menor privilégio** necessário.`,
    qs: [
      { q: 'Qual é o risco nº 1 do OWASP Top 10:2025?', o: ['Injeção', 'Controle de acesso quebrado', 'XSS', 'Senhas fracas'], a: 1, e: 'Ex: trocar /pedidos/101 por /pedidos/102 na URL e ver o pedido de outra pessoa. O servidor sempre precisa checar a permissão.' },
      { q: 'Como guardar as senhas dos usuários?', o: ['Em texto puro', 'Criptografadas com uma chave escrita no código', 'Com hash lento e sal (bcrypt ou Argon2)', 'Com MD5'], a: 2, e: 'Hash lento e com sal torna o vazamento muito menos útil para um atacante.' },
      { q: 'Alguém escreve <script>roubar()</script> num comentário, e o código roda no navegador de quem lê. Isso é…', o: ['SQL injection', 'XSS (cross-site scripting)', 'DDoS', 'Phishing'], a: 1, e: 'É uma forma de injeção. A defesa é escapar o texto antes de mostrar.' },
      { q: 'Uma biblioteca do npm que seu projeto usa foi invadida e passou a roubar dados. Qual categoria, nova em 2025, trata disso?', o: ['Falhas na cadeia de suprimentos de software', 'Configuração incorreta', 'Falhas de log', 'Design inseguro'], a: 0, e: 'Seu sistema é tão seguro quanto as dependências que ele usa.' },
      { q: 'Mostrar o erro completo do servidor (stack trace) para o usuário é ruim porque…', o: ['Deixa a página feia', 'Revela detalhes internos que ajudam atacantes', 'Deixa o site lento', 'Não é ruim'], a: 1, e: 'Mostre uma mensagem genérica e registre os detalhes no log interno.' },
      { q: 'Princípio do menor privilégio:', o: ['Todo mundo é administrador', 'Cada usuário e sistema recebe só as permissões mínimas de que precisa', 'Usar senhas curtas', 'Desligar o antivírus'], a: 1, e: 'Se uma conta for invadida, o estrago fica limitado.' }
    ]
  });
  add(16, {
    titulo: 'Defesa contra XSS', tipo: 'js',
    licao: R`Se um texto digitado por um usuário for colocado direto no HTML, ele pode virar **código**. A defesa básica é **escapar** os caracteres especiais do HTML:

- & → &amp;
- < → &lt;
- > → &gt;
- " → &quot;
- ' → &#39;

A ordem importa: se você trocar < antes de &, o & do &lt; será trocado de novo e o texto vai aparecer estragado. Uma única passada com {{replace}} e uma tabela de trocas evita o problema.

Frameworks como React escapam automaticamente. Funções como {{innerHTML}} não: por isso esta página usa textContent ou escapa os textos.`,
    enun: R`Escreva **function escaparHTML(texto)**, que troca & por &amp;, < por &lt;, > por &gt;, " por &quot; e ' por &#39;.`,
    inicial: 'function escaparHTML(texto) {\n  \n}',
    sol: R`function escaparHTML(texto) {
  const tabela = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(texto).replace(/[&<>"']/g, c => tabela[c]);
}`,
    casos: [
      ['Script', R`return escaparHTML("<script>alert('x')</script>");`, '&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;'],
      ['& e <', 'return escaparHTML("Tom & Jerry <3");', 'Tom &amp; Jerry &lt;3'],
      ['Texto que já parece escapado', 'return escaparHTML("&lt;");', '&amp;lt;'],
      ['Aspas duplas', R`return escaparHTML("\"oi\"");`, '&quot;oi&quot;'],
      ['Texto comum', 'return escaparHTML("Olá, mundo!");', 'Olá, mundo!']
    ],
    dica: 'Use texto.replace(/[&<>"\']/g, c => tabela[c]) com um objeto tabela que diz a troca de cada caractere.'
  });
  add(16, {
    titulo: 'Rate limiting: balde de fichas', tipo: 'js',
    licao: R`APIs limitam quantas requisições cada cliente pode fazer (**rate limiting**) para se proteger de abuso e de ataques de negação de serviço.

O algoritmo do **balde de fichas** (token bucket):
- O balde tem uma **capacidade** e começa cheio.
- Cada requisição gasta 1 ficha. Sem fichas, a requisição é recusada (HTTP 429, "Too Many Requests").
- Fichas voltam continuamente, numa taxa fixa (ex: 1 por segundo), sem passar da capacidade.

Assim, rajadas curtas são permitidas, mas o ritmo médio fica controlado.

Repare que a função recebe o tempo como parâmetro em vez de chamar Date.now(): isso é **injeção de dependência**, e é o que torna o código testável.`,
    enun: R`Escreva **function criarLimitador(capacidade, fichasPorSegundo)**. Ela devolve uma função **permitir(agoraMs)**, que devolve true e gasta uma ficha se houver pelo menos uma, ou false se não houver. O balde começa cheio e é reabastecido continuamente (fichasPorSegundo), sem passar da capacidade. agoraMs é o tempo atual em milissegundos, passado pelos testes.`,
    inicial: 'function criarLimitador(capacidade, fichasPorSegundo) {\n  let fichas = capacidade;\n  return function permitir(agoraMs) {\n    \n  };\n}',
    sol: R`function criarLimitador(capacidade, fichasPorSegundo) {
  let fichas = capacidade, ultimo = null;
  return function permitir(agoraMs) {
    if (ultimo !== null) fichas = Math.min(capacidade, fichas + (agoraMs - ultimo) / 1000 * fichasPorSegundo);
    ultimo = agoraMs;
    if (fichas >= 1) {
      fichas -= 1;
      return true;
    }
    return false;
  };
}`,
    casos: [
      ['Rajada até a capacidade', 'const p = criarLimitador(3, 1); return [p(0), p(0), p(0), p(0)];', [true, true, true, false]],
      ['Reabastece com o tempo', 'const p = criarLimitador(2, 1); p(0); p(0); return [p(500), p(1000), p(1000)];', [false, true, false]],
      ['Não passa da capacidade', 'const p = criarLimitador(2, 10); p(0); return [p(10000), p(10000), p(10000)];', [true, true, false]],
      ['Taxa fracionária', 'const p = criarLimitador(1, 0.5); return [p(0), p(1000), p(2000)];', [true, false, true]]
    ],
    dica: 'Guarde fichas e o último tempo. A cada chamada: fichas = Math.min(capacidade, fichas + (agora - ultimo) / 1000 * taxa). Se fichas >= 1, gaste uma e devolva true.'
  });
  add(16, {
    titulo: 'System design', tipo: 'quiz',
    licao: R`**System design** é planejar sistemas que aguentam milhões de usuários. Quase tudo é uma questão de **trade-off** (ganhar algo abrindo mão de outra coisa).

- **Escala vertical** (máquina mais forte) tem limite. **Escala horizontal** (mais máquinas) exige servidores **sem estado**: a sessão fica num banco ou cache compartilhado.
- **Load balancer**: distribui as requisições entre os servidores.
- **Cache** (ex: Redis) e **CDN** (servidores espalhados pelo mundo): guardam respostas e arquivos perto do usuário. Dados lidos muito e alterados pouco são os melhores candidatos.
- **Banco de dados**: réplicas de leitura para ler mais rápido; **sharding** (dividir os dados entre várias máquinas) para crescer na escrita.
- **Filas de mensagens**: trabalho pesado (e-mails, vídeos) vai para uma fila e é processado em segundo plano por workers.
- **Teorema CAP**: quando a rede entre servidores falha, um sistema distribuído precisa escolher entre **consistência** (todos veem o mesmo dado) e **disponibilidade** (sempre responder).
- **Latência** é quanto demora uma resposta; **vazão** é quantas respostas por segundo o sistema aguenta.`,
    qs: [
      { q: 'Escalar horizontalmente é…', o: ['Comprar um servidor mais forte', 'Adicionar mais servidores e dividir a carga entre eles', 'Deixar a tela mais larga', 'Apagar dados antigos'], a: 1, e: 'Isso exige servidores sem estado e um load balancer na frente.' },
      { q: 'Para que serve um load balancer?', o: ['Distribuir as requisições entre vários servidores', 'Criptografar senhas', 'Guardar o banco de dados', 'Compilar o código'], a: 0, e: 'Ele também tira de circulação os servidores que estão com problema.' },
      { q: 'O app consulta milhões de vezes por dia a mesma lista de produtos, que quase nunca muda. O que mais ajuda?', o: ['Cache (ex: Redis) e CDN', 'Mais colunas no banco', 'Tirar os índices', 'Um servidor só'], a: 0, e: 'Responder da memória é ordens de grandeza mais rápido que ir ao banco.' },
      { q: 'Pelo teorema CAP, durante uma falha de rede entre servidores, o sistema precisa escolher entre…', o: ['Velocidade e custo', 'Consistência e disponibilidade', 'Frontend e backend', 'SQL e NoSQL'], a: 1, e: 'Um banco pode recusar escritas para não divergir (consistência) ou aceitar e reconciliar depois (disponibilidade).' },
      { q: 'Após um cadastro em massa, é preciso enviar 10 mil e-mails sem travar o servidor. Use…', o: ['Um laço síncrono no servidor web', 'Uma fila de mensagens processada por workers em segundo plano', 'Um alert() para cada e-mail', 'Recarregar a página'], a: 1, e: 'A requisição responde na hora e o trabalho pesado acontece em paralelo.' },
      { q: 'Um encurtador de links com 100 milhões de acessos por dia e poucas criações: o sistema é…', o: ['De muita leitura: cache é essencial', 'De muita escrita', 'Sem tráfego', 'Impossível de construir'], a: 0, e: 'Entender a proporção de leituras e escritas guia as escolhas de arquitetura.' }
    ]
  });
  add(16, {
    titulo: 'Encurtador de links: base 62', tipo: 'js',
    licao: R`O encurtador de links (como o bit.ly) é um exercício clássico de system design. Cada link recebe um número (id) no banco, e o código curto é esse número escrito em **base 62**: 0–9, a–z, A–Z.

- Com 7 caracteres existem 62⁷ ≈ 3,5 trilhões de códigos.
- Para converter para base 62: divida por 62 repetidamente, guardando os restos (igual ao decimal → binário, com 62 no lugar de 2!).
- Para voltar: {{n = n * 62 + valorDoCaractere}} para cada caractere, da esquerda para a direita.`,
    enun: R`Use o alfabeto "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" (o "0" vale 0 e o "Z" vale 61) e escreva **paraBase62(n)** e **deBase62(s)**. paraBase62(0) é "0". As duas funções devem ser inversas uma da outra.`,
    inicial: 'const ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";\n\nfunction paraBase62(n) {\n  \n}\n\nfunction deBase62(s) {\n  \n}',
    sol: R`const ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function paraBase62(n) {
  if (n === 0) return "0";
  let s = "";
  while (n > 0) {
    s = ALFABETO[n % 62] + s;
    n = Math.floor(n / 62);
  }
  return s;
}
function deBase62(s) {
  let n = 0;
  for (const c of s) n = n * 62 + ALFABETO.indexOf(c);
  return n;
}`,
    casos: [
      ['Pequenos', 'return [paraBase62(0), paraBase62(9), paraBase62(10), paraBase62(61), paraBase62(62)];', ['0', '9', 'a', 'Z', '10']],
      ['125', 'return paraBase62(125);', '21'],
      ['Volta', 'return [deBase62("Z"), deBase62("10"), deBase62("21")];', [61, 62, 125]],
      ['Ida e volta', 'for (const n of [1, 999, 123456789, 3521614606207]) if (deBase62(paraBase62(n)) !== n) return "falhou em " + n; return "ok";', 'ok'],
      ['7 caracteres', 'return paraBase62(3521614606207);', 'ZZZZZZZ']
    ],
    dica: 'paraBase62: enquanto n > 0, s = ALFABETO[n % 62] + s e n = Math.floor(n / 62). deBase62: n = n * 62 + ALFABETO.indexOf(c).'
  });
  add(16, {
    titulo: 'CHEFÃO: roteador HTTP', tipo: 'js', chefe: true,
    licao: R`**Chefão da arquitetura.** Todo framework web tem um **roteador**: ele recebe o método HTTP e o caminho e decide qual função responde.

~~~js
r.adicionar("GET", "/alunos/:id", params => buscar(params.id));
r.lidar("GET", "/alunos/42");   // chama o handler com { id: "42" }
~~~

Convenções **REST**: GET /alunos (listar), GET /alunos/:id (ver um), POST /alunos (criar), PUT /alunos/:id (atualizar), DELETE /alunos/:id (apagar).

Status HTTP: **404** quando nenhuma rota tem aquele caminho; **405** quando o caminho existe, mas não para aquele método.

Dica: quebre caminhos em partes com {{split("/")}} e ignore partes vazias. As partes que começam com ":" são parâmetros.`,
    enun: R`Crie **class Roteador** com **adicionar(metodo, padrao, handler)** e **lidar(metodo, caminho)**. Padrões podem ter parâmetros, como /alunos/:id. lidar procura a primeira rota com o mesmo método cujo padrão combina com o caminho (mesmo número de partes; partes fixas iguais) e devolve handler(params), em que params tem os valores dos parâmetros. Se nenhum padrão combinar com o caminho, devolva { status: 404 }. Se combinar, mas só com outros métodos, devolva { status: 405 }. Barras sobrando no fim do caminho não importam.`,
    inicial: 'class Roteador {\n  constructor() {\n    this.rotas = [];\n  }\n  adicionar(metodo, padrao, handler) {\n    \n  }\n  lidar(metodo, caminho) {\n    \n  }\n}',
    sol: R`class Roteador {
  constructor() {
    this.rotas = [];
  }
  adicionar(metodo, padrao, handler) {
    this.rotas.push({ metodo: metodo.toUpperCase(), partes: padrao.split("/").filter(Boolean), handler });
  }
  combinar(partes, caminho) {
    const c = caminho.split("/").filter(Boolean);
    if (c.length !== partes.length) return null;
    const params = {};
    for (let i = 0; i < partes.length; i++) {
      if (partes[i].startsWith(":")) params[partes[i].slice(1)] = c[i];
      else if (partes[i] !== c[i]) return null;
    }
    return params;
  }
  lidar(metodo, caminho) {
    let existeCaminho = false;
    for (const r of this.rotas) {
      const params = this.combinar(r.partes, caminho);
      if (!params) continue;
      existeCaminho = true;
      if (r.metodo === metodo.toUpperCase()) return r.handler(params);
    }
    return { status: existeCaminho ? 405 : 404 };
  }
}`,
    casos: (() => {
      const S = 'const r = new Roteador(); r.adicionar("GET", "/alunos", () => ({ status: 200, lista: true })); r.adicionar("GET", "/alunos/:id", p => ({ status: 200, id: p.id })); r.adicionar("POST", "/alunos", () => ({ status: 201 })); r.adicionar("GET", "/cursos/:curso/alunos/:id", p => p); ';
      return [
        ['Rota fixa', S + 'return r.lidar("GET", "/alunos");', { status: 200, lista: true }],
        ['Parâmetro', S + 'return r.lidar("GET", "/alunos/42");', { status: 200, id: '42' }],
        ['Outro método, mesmo caminho', S + 'return r.lidar("POST", "/alunos");', { status: 201 }],
        ['Dois parâmetros', S + 'return r.lidar("GET", "/cursos/3/alunos/7");', { curso: '3', id: '7' }],
        ['404', S + 'return r.lidar("GET", "/professores");', { status: 404 }],
        ['405', S + 'return r.lidar("DELETE", "/alunos/1");', { status: 405 }],
        ['Barra no fim', S + 'return r.lidar("GET", "/alunos/5/");', { status: 200, id: '5' }]
      ];
    })(),
    dica: 'Guarde cada rota com as partes do padrão (split("/") sem vazios). Para combinar: mesmo tamanho; parte com ":" vira parâmetro; parte fixa tem de ser igual. Marque se algum caminho combinou para decidir entre 404 e 405.'
  });

  /* ================= A9 — ULTRA: COMPILADORES ================= */
  add(17, {
    titulo: 'Como uma linguagem funciona por dentro', tipo: 'quiz', lang: 'js',
    licao: R`Toda linguagem de programação passa por um caminho parecido:

1. **Análise léxica** (scanner): transforma o texto em **tokens**. "x = 3 + 4" vira [nome x] [=] [número 3] [+] [número 4].
2. **Análise sintática** (parser): organiza os tokens numa **AST** (árvore sintática abstrata), seguindo uma gramática com precedência.
3. **Análise semântica**: confere tipos, se as variáveis existem, escopos.
4. **Execução**:
   - um **interpretador tree-walk** percorre a árvore executando cada nó, ou
   - um **compilador** gera bytecode para uma **máquina virtual** (Java, Python) ou código de máquina (C, Rust, Go).
   - motores como o V8 (Chrome e Node) usam **JIT**: compilam em tempo de execução os trechos mais usados.

O Portugol deste jogo roda num interpretador tree-walk escrito em JavaScript (o arquivo js/portugol.js). Neste mundo você vai construir as mesmas peças. Para ir além: o livro gratuito "Crafting Interpreters", de Robert Nystrom, constrói duas linguagens completas do zero.`,
    qs: [
      { q: 'Transformar "x = 3 + 4" em [nome x] [=] [número 3] [+] [número 4] é a fase de…', o: ['Análise léxica (tokenização)', 'Execução', 'Otimização', 'Deploy'], a: 0, e: 'O scanner agrupa caracteres em tokens com tipo e valor.' },
      { q: 'A árvore que representa a estrutura de "3 + 4 * 2" se chama…', o: ['Árvore binária de busca', 'AST (árvore sintática abstrata)', 'Heap', 'Trie'], a: 1, e: 'Cada operação é um nó, com os operandos como filhos.' },
      { q: 'Na AST de 3 + 4 * 2, qual operação fica mais embaixo (é calculada primeiro)?', o: ['3 + 4', '4 * 2', 'As duas no mesmo nível', 'Nenhuma'], a: 1, e: 'A multiplicação tem maior precedência: ela vira filha do +.' },
      { q: 'O V8 compila durante a execução os trechos de código mais usados. Isso se chama…', o: ['JIT (compilação just-in-time)', 'Linter', 'Minificação', 'Transpilação'], a: 0, e: 'Por isso JavaScript moderno é tão rápido.' },
      { q: 'O interpretador de Portugol deste jogo percorre a árvore do seu programa executando cada nó. Ele é um…', o: ['Compilador para código de máquina', 'Interpretador tree-walk', 'Banco de dados', 'Sistema operacional'], a: 1, e: 'Simples de construir e ótimo para ensinar. Linguagens de produção costumam usar bytecode e JIT.' }
    ]
  });
  add(17, {
    titulo: 'Analisador léxico', tipo: 'js',
    licao: R`O **scanner** anda pelo texto caractere por caractere:

~~~js
while (i < codigo.length) {
  const c = codigo[i];
  if (c === " ") { i++; continue; }            // ignora espaço
  if (/[0-9]/.test(c)) { /* lê o número inteiro (com .) */ }
  else if (/[A-Za-z_]/.test(c)) { /* lê o nome inteiro */ }
  else if ("+-*/()=<>".includes(c)) { /* um operador */ }
  else throw new Error("Caractere inválido: " + c);
}
~~~

Regra do "maior pedaço possível" (maximal munch): "total2" é **um** nome, não "total" + "2". Já "2x" vira o número 2 e o nome x, porque nomes não podem começar com dígito.`,
    enun: R`Escreva **function tokenizar(codigo)**, que devolve um array de tokens { tipo, valor }:
- números: tipo "numero", valor number (aceite decimais, como 3.5)
- nomes: tipo "nome" (letras, dígitos e _, começando por letra ou _)
- operadores: tipo "op", um destes: + - * / ( ) = < >

Ignore espaços. Para qualquer outro caractere, lance um Error cuja mensagem contenha a palavra **inválido**.`,
    inicial: 'function tokenizar(codigo) {\n  const tokens = [];\n  let i = 0;\n  \n  return tokens;\n}',
    sol: R`function tokenizar(codigo) {
  const t = [];
  let i = 0;
  while (i < codigo.length) {
    const c = codigo[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < codigo.length && /[0-9.]/.test(codigo[j])) j++;
      t.push({ tipo: "numero", valor: parseFloat(codigo.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < codigo.length && /[A-Za-z0-9_]/.test(codigo[j])) j++;
      t.push({ tipo: "nome", valor: codigo.slice(i, j) });
      i = j;
      continue;
    }
    if ("+-*/()=<>".includes(c)) { t.push({ tipo: "op", valor: c }); i++; continue; }
    throw new Error("Caractere inválido: " + c);
  }
  return t;
}`,
    casos: [
      ['Expressão completa', 'return tokenizar("x = 3.5 * (y+2)");', [{ tipo: 'nome', valor: 'x' }, { tipo: 'op', valor: '=' }, { tipo: 'numero', valor: 3.5 }, { tipo: 'op', valor: '*' }, { tipo: 'op', valor: '(' }, { tipo: 'nome', valor: 'y' }, { tipo: 'op', valor: '+' }, { tipo: 'numero', valor: 2 }, { tipo: 'op', valor: ')' }]],
      ['Nome com dígitos', 'return tokenizar("total_2 < 10").map(t => t.tipo + ":" + t.valor);', ['nome:total_2', 'op:<', 'numero:10']],
      ['Só espaços', 'return tokenizar("   ");', []],
      ['Caractere inválido', 'try { tokenizar("a @ b"); return "não lançou"; } catch (e) { return /inválido/i.test(e.message); }', true],
      ['Número grudado em nome', 'return tokenizar("2x").map(t => t.tipo);', ['numero', 'nome']]
    ],
    dica: 'Um while com índice i. Para números e nomes, use um segundo índice j para ler o pedaço inteiro e depois pule i = j.'
  });
  add(17, {
    titulo: 'Avaliador com precedência', tipo: 'js',
    licao: R`Para calcular "2 + 3 * 4" corretamente, o parser segue uma **gramática** em que cada nível de precedência é uma função:

~~~
expressao → termo  (("+" | "-") termo)*
termo     → fator  (("*" | "/") fator)*
fator     → número | "-" fator | "(" expressao ")"
~~~

Cada regra vira uma função que chama a do nível de cima: isso é um **parser descendente recursivo**. O laço (o * da gramática) dá a **associatividade à esquerda**: 8 − 3 − 2 = (8 − 3) − 2 = 3.

Primeiro quebre o texto em tokens. Uma regex resolve: {{texto.match(/\d+(\.\d+)?|[-+*/()]|\S/g)}}. Depois use uma posição p e duas funções auxiliares: ver() (olha o token atual) e comer() (devolve o token atual e avança).`,
    enun: R`Escreva **function calcular(texto)**, que calcula expressões com números (inteiros ou decimais), + - * /, parênteses e sinal de menos (ex: -3 ou 2 * -(1 + 1)). Respeite precedência e associatividade (8 - 3 - 2 = 3). Lance um Error se a expressão for inválida. Não vale usar eval nem Function.`,
    inicial: 'function calcular(texto) {\n  const t = texto.match(/\\d+(\\.\\d+)?|[-+*/()]|\\S/g) || [];\n  let p = 0;\n  const ver = () => t[p], comer = () => t[p++];\n\n  function expressao() {\n    \n  }\n\n  return expressao();\n}',
    sol: R`function calcular(texto) {
  const t = texto.match(/\d+(\.\d+)?|[-+*/()]|\S/g) || [];
  let p = 0;
  const ver = () => t[p], comer = () => t[p++];
  function expressao() {
    let v = termo();
    while (ver() === "+" || ver() === "-") v = comer() === "+" ? v + termo() : v - termo();
    return v;
  }
  function termo() {
    let v = fator();
    while (ver() === "*" || ver() === "/") v = comer() === "*" ? v * fator() : v / fator();
    return v;
  }
  function fator() {
    const x = comer();
    if (x === "-") return -fator();
    if (x === "(") {
      const v = expressao();
      if (comer() !== ")") throw new Error("Faltou fechar o parêntese");
      return v;
    }
    if (x !== undefined && /^\d/.test(x)) return parseFloat(x);
    throw new Error("Expressão inválida perto de " + (x === undefined ? "o fim" : x));
  }
  const r = expressao();
  if (p < t.length) throw new Error("Sobrou " + t[p]);
  return r;
}`,
    proibido: ['eval', 'Function('],
    casos: [
      ['Precedência', 'return calcular("2 + 3 * (4 - 1)");', 11],
      ['Associatividade', 'return [calcular("8 - 3 - 2"), calcular("16 / 4 / 2")];', [3, 2]],
      ['Sinal de menos', 'return [calcular("-3 + 5"), calcular("2 * -(1 + 1)")];', [2, -4]],
      ['Decimais', 'return calcular("1.5 * 4");', 6],
      ['Parênteses aninhados', 'return calcular("((2))*((3+1))");', 8],
      ['Expressões inválidas', 'return ["2 +", "(1 + 2", "1 2", "*3", ""].map(s => { try { calcular(s); return "aceitou: " + s; } catch (e) { return "ok"; } });', ['ok', 'ok', 'ok', 'ok', 'ok']]
    ],
    dica: 'expressao chama termo e soma/subtrai em laço; termo chama fator e multiplica/divide em laço; fator trata número, "-" (recursivo) e "(" expressao ")". No fim, se sobrar token, lance erro.'
  });
  add(17, {
    titulo: 'Árvore sintática (AST)', tipo: 'js',
    licao: R`Calcular direto no parser funciona para uma calculadora, mas linguagens de verdade **separam** as etapas: o parser só monta a **árvore**, e outro passo a percorre. Assim dá para analisar, otimizar ou executar várias vezes a mesma árvore.

~~~js
// "1 + 2 * 3"
{ tipo: "bin", op: "+",
  esq: { tipo: "num", valor: 1 },
  dir: { tipo: "bin", op: "*",
         esq: { tipo: "num", valor: 2 },
         dir: { tipo: "num", valor: 3 } } }
~~~

O **avaliador** é recursivo: um número devolve o próprio valor; uma operação avalia os dois lados e aplica o operador. Parênteses não viram nós: eles só mudam o formato da árvore.`,
    enun: R`Escreva **function parsear(texto)** para expressões com inteiros, + - * / e parênteses, que devolve a AST: números viram { tipo: "num", valor } e operações viram { tipo: "bin", op, esq, dir }. Escreva também **function avaliar(no)**, que calcula o valor de uma AST.`,
    inicial: 'function parsear(texto) {\n  const t = texto.match(/\\d+|[-+*/()]|\\S/g) || [];\n  let p = 0;\n  \n}\n\nfunction avaliar(no) {\n  \n}',
    sol: R`function parsear(texto) {
  const t = texto.match(/\d+|[-+*/()]|\S/g) || [];
  let p = 0;
  const ver = () => t[p], comer = () => t[p++];
  function expressao() {
    let no = termo();
    while (ver() === "+" || ver() === "-") no = { tipo: "bin", op: comer(), esq: no, dir: termo() };
    return no;
  }
  function termo() {
    let no = fator();
    while (ver() === "*" || ver() === "/") no = { tipo: "bin", op: comer(), esq: no, dir: fator() };
    return no;
  }
  function fator() {
    const x = comer();
    if (x === "(") {
      const no = expressao();
      if (comer() !== ")") throw new Error("Faltou )");
      return no;
    }
    if (x !== undefined && /^\d+$/.test(x)) return { tipo: "num", valor: Number(x) };
    throw new Error("Inesperado: " + x);
  }
  const arvore = expressao();
  if (p < t.length) throw new Error("Sobrou " + t[p]);
  return arvore;
}
function avaliar(no) {
  if (no.tipo === "num") return no.valor;
  const a = avaliar(no.esq), b = avaliar(no.dir);
  return no.op === "+" ? a + b : no.op === "-" ? a - b : no.op === "*" ? a * b : a / b;
}`,
    casos: [
      ['Número', 'return parsear("42");', { tipo: 'num', valor: 42 }],
      ['Precedência', 'return parsear("1 + 2 * 3");', { tipo: 'bin', op: '+', esq: { tipo: 'num', valor: 1 }, dir: { tipo: 'bin', op: '*', esq: { tipo: 'num', valor: 2 }, dir: { tipo: 'num', valor: 3 } } }],
      ['Parênteses', 'return parsear("(1 + 2) * 3");', { tipo: 'bin', op: '*', esq: { tipo: 'bin', op: '+', esq: { tipo: 'num', valor: 1 }, dir: { tipo: 'num', valor: 2 } }, dir: { tipo: 'num', valor: 3 } }],
      ['Associatividade à esquerda', 'return parsear("8 - 3 - 2");', { tipo: 'bin', op: '-', esq: { tipo: 'bin', op: '-', esq: { tipo: 'num', valor: 8 }, dir: { tipo: 'num', valor: 3 } }, dir: { tipo: 'num', valor: 2 } }],
      ['avaliar', 'return [avaliar(parsear("2 * (3 + 4) - 10 / 5")), avaliar({ tipo: "bin", op: "*", esq: { tipo: "num", valor: 6 }, dir: { tipo: "num", valor: 7 } })];', [12, 42]]
    ],
    dica: 'Mesma estrutura do calcular, mas em vez de fazer a conta, crie o objeto: no = { tipo: "bin", op: comer(), esq: no, dir: termo() }.'
  });
  add(17, {
    titulo: 'Memória, execução e desempenho', tipo: 'quiz', lang: 'js',
    licao: R`- **Pilha (stack)**: guarda as chamadas de função em andamento e suas variáveis locais. Recursão sem fim a enche: é o **stack overflow**.
- **Heap**: onde moram objetos e arrays. As variáveis guardam **referências** para eles.
- **Garbage collector**: libera automaticamente os objetos que nada mais no programa consegue alcançar.
- **Vazamento de memória**: quando algo continua alcançável sem necessidade (listeners nunca removidos, caches que só crescem, timers esquecidos).
- **Desempenho**: meça antes de otimizar (**profiling**). O gargalo raramente está onde você imagina. Donald Knuth alertava que otimizar cedo demais causa mais problemas do que resolve.
- **Trade-off tempo × memória**: a memoização gasta memória para economizar tempo.`,
    qs: [
      { q: 'Objetos e arrays em JavaScript ficam guardados…', o: ['Na pilha de chamadas', 'No heap; as variáveis guardam referências para eles', 'No disco', 'No processador'], a: 1, e: 'Por isso duas variáveis podem apontar para o mesmo objeto.' },
      { q: 'O garbage collector libera um objeto quando…', o: ['Ele fica velho', 'Nada mais no programa consegue alcançá-lo', 'O usuário fecha uma aba qualquer', 'Ele tem mais de 1 MB'], a: 1, e: 'Alcançabilidade é o critério de quase todos os coletores modernos.' },
      { q: 'Um vazamento de memória comum em páginas web é…', o: ['Usar const', 'Adicionar event listeners e nunca removê-los', 'Usar funções pequenas', 'Escrever comentários'], a: 1, e: 'O listener mantém vivos os objetos que ele referencia.' },
      { q: 'Antes de otimizar um código lento, o certo é…', o: ['Reescrever tudo em outra linguagem', 'Medir (profiling) para achar o gargalo real', 'Remover os testes', 'Adicionar mais servidores'], a: 1, e: 'Otimize o que os números mostram, não o que parece lento.' },
      { q: 'Recursão sem caso base termina em…', o: ['Resultado zero', 'Stack overflow (estouro da pilha de chamadas)', 'Laço infinito silencioso', 'Nada acontece'], a: 1, e: 'Cada chamada ocupa espaço na pilha até não caber mais.' }
    ]
  });
  add(17, {
    titulo: 'CHEFÃO FINAL: sua própria linguagem', tipo: 'js', chefe: true,
    licao: R`**O desafio final.** Você vai criar o interpretador de uma linguagem chamada **Mini**: um comando por linha.

~~~
seja x = 10          → declara uma variável
x = x - 1            → atribui (a variável precisa existir)
mostre x * 2         → guarda o valor na saída
se x > 5             → bloco condicional
  mostre 1
senao
  mostre 0
fim
enquanto x > 0       → laço
  x = x - 1
fim
~~~

Expressões: números, variáveis, + - * / %, comparações == != < > <= >= (dão true ou false), parênteses e sinal de menos. Linhas vazias e a indentação não importam.

Estratégia: (1) quebre o texto em linhas; (2) monte uma árvore de comandos, em que se e enquanto guardam os comandos de dentro até o fim correspondente; (3) avalie expressões com um parser como o do calcular; (4) execute a árvore com um Map de variáveis.

Ao vencer este chefão, você terá construído, com as próprias mãos, as mesmas peças que fazem o Portugol deste jogo funcionar.`,
    enun: R`Escreva **function executar(programa)**, que roda um programa da linguagem Mini e devolve um array com tudo o que foi mostrado, em ordem. Usar uma variável não declarada (em expressões ou em atribuições) deve lançar um Error com o nome da variável na mensagem. Não vale usar eval nem Function.`,
    inicial: 'function executar(programa) {\n  const linhas = programa.split("\\n").map(l => l.trim()).filter(l => l !== "");\n  const vars = new Map();\n  const saida = [];\n  \n  return saida;\n}',
    sol: R`function executar(programa) {
  const linhas = programa.split("\n").map(l => l.trim()).filter(l => l !== "");
  let p = 0;
  function bloco(fins) {
    const cmds = [];
    while (p < linhas.length && !fins.includes(linhas[p])) cmds.push(comando());
    return cmds;
  }
  function comando() {
    const l = linhas[p++];
    let m;
    if ((m = l.match(/^seja\s+([A-Za-z_]\w*)\s*=(.+)$/))) return { k: "seja", nome: m[1], e: m[2] };
    if ((m = l.match(/^mostre\s+(.+)$/))) return { k: "mostre", e: m[1] };
    if ((m = l.match(/^se\s+(.+)$/))) {
      const entao = bloco(["senao", "fim"]);
      let senao = [];
      if (linhas[p] === "senao") { p++; senao = bloco(["fim"]); }
      if (linhas[p++] !== "fim") throw new Error("Faltou fim no se");
      return { k: "se", e: m[1], entao, senao };
    }
    if ((m = l.match(/^enquanto\s+(.+)$/))) {
      const corpo = bloco(["fim"]);
      if (linhas[p++] !== "fim") throw new Error("Faltou fim no enquanto");
      return { k: "enquanto", e: m[1], corpo };
    }
    if ((m = l.match(/^([A-Za-z_]\w*)\s*=(?!=)(.+)$/))) return { k: "atribui", nome: m[1], e: m[2] };
    throw new Error("Comando desconhecido: " + l);
  }
  const vars = new Map(), saida = [];
  function valor(texto) {
    const t = texto.match(/\d+(\.\d+)?|[A-Za-z_]\w*|==|!=|<=|>=|[-+*/%()<>]|\S/g) || [];
    let i = 0;
    const ver = () => t[i], comer = () => t[i++];
    function comparacao() {
      let a = soma();
      while (["==", "!=", "<", ">", "<=", ">="].includes(ver())) {
        const op = comer(), b = soma();
        a = op === "==" ? a === b : op === "!=" ? a !== b : op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
      }
      return a;
    }
    function soma() {
      let a = produto();
      while (ver() === "+" || ver() === "-") a = comer() === "+" ? a + produto() : a - produto();
      return a;
    }
    function produto() {
      let a = unario();
      while (["*", "/", "%"].includes(ver())) {
        const op = comer(), b = unario();
        a = op === "*" ? a * b : op === "/" ? a / b : a % b;
      }
      return a;
    }
    function unario() {
      if (ver() === "-") { comer(); return -unario(); }
      const x = comer();
      if (x === "(") {
        const v = comparacao();
        if (comer() !== ")") throw new Error("Faltou )");
        return v;
      }
      if (x !== undefined && /^\d/.test(x)) return parseFloat(x);
      if (x !== undefined && /^[A-Za-z_]/.test(x)) {
        if (!vars.has(x)) throw new Error("Variável não declarada: " + x);
        return vars.get(x);
      }
      throw new Error("Expressão inválida: " + texto);
    }
    const r = comparacao();
    if (i < t.length) throw new Error("Expressão inválida: " + texto);
    return r;
  }
  function rodar(cmds) {
    for (const c of cmds) {
      if (c.k === "seja") vars.set(c.nome, valor(c.e));
      else if (c.k === "atribui") {
        if (!vars.has(c.nome)) throw new Error("Variável não declarada: " + c.nome);
        vars.set(c.nome, valor(c.e));
      } else if (c.k === "mostre") saida.push(valor(c.e));
      else if (c.k === "se") rodar(valor(c.e) ? c.entao : c.senao);
      else if (c.k === "enquanto") {
        let guarda = 0;
        while (valor(c.e)) {
          if (++guarda > 100000) throw new Error("Laço infinito?");
          rodar(c.corpo);
        }
      }
    }
  }
  const prog = bloco([]);
  rodar(prog);
  return saida;
}`,
    proibido: ['eval', 'Function('],
    casos: [
      ['Precedência', R`return executar("seja x = 2 + 3 * 4\nmostre x");`, [14]],
      ['Fatorial com enquanto', R`return executar(["seja n = 5", "seja f = 1", "enquanto n > 1", "f = f * n", "n = n - 1", "fim", "mostre f"].join("\n"));`, [120]],
      ['se / senao e comparação', R`return executar(["seja x = 7", "se x % 2 == 0", "mostre 0", "senao", "mostre 1", "fim", "mostre x > 5"].join("\n"));`, [1, true]],
      ['Laço com se dentro', R`return executar(["seja i = 1", "seja s = 0", "enquanto i <= 10", "se i % 2 == 0", "s = s + i", "fim", "i = i + 1", "fim", "mostre s"].join("\n"));`, [30]],
      ['Sinal de menos e parênteses', R`return executar("mostre -(2 + 3) * 2\nmostre 10 / 4");`, [-10, 2.5]],
      ['Variável não declarada', 'try { executar("mostre y"); return "não lançou"; } catch (e) { return e.message.includes("y"); }', true],
      ['Atribuir sem declarar', 'try { executar("z = 1"); return "não lançou"; } catch (e) { return e.message.includes("z"); }', true],
      ['Linhas vazias e indentação', R`return executar("seja a = 1\n\n   se a == 1\n      mostre 100\n   fim\n");`, [100]]
    ],
    dica: 'Separe em duas fases: um parser de comandos (bloco/comando, que lê até "fim" ou "senao") e um executor recursivo rodar(cmds). Para as expressões, reaproveite o parser do calcular, acrescentando um nível para as comparações e a leitura de variáveis.'
  });

  /* ================= GLOSSÁRIO AVANÇADO ================= */
  GLOSSARIO.push(
    ['Closure', 'Função que lembra as variáveis do lugar onde foi criada, mesmo depois que ele terminou de executar.'],
    ['Hoisting', 'Comportamento do var e das declarações de função, que são "içados" para o topo do escopo.'],
    ['Função de alta ordem', 'Função que recebe ou devolve outras funções (map, filter, reduce).'],
    ['Imutabilidade', 'Não alterar dados existentes: criar versões novas (spread, map, filter).'],
    ['Desestruturação', 'Extrair valores de objetos e arrays: const { nome } = pessoa.'],
    ['Exceção', 'Erro lançado com throw e tratado com try/catch.'],
    ['Expressão regular', 'Padrão de texto para validar, buscar e substituir (regex).'],
    ['Callback', 'Função passada para ser chamada depois, quando algo acontecer.'],
    ['Promise', 'Objeto que representa um valor futuro: resolvida ou rejeitada.'],
    ['async/await', 'Sintaxe que deixa código com Promises parecido com código síncrono.'],
    ['Event loop', 'Mecanismo que executa o código síncrono, depois as microtarefas, depois as tarefas, em ciclo.'],
    ['Microtarefa', 'Callback de Promise ou de await: roda antes da próxima tarefa (como os timers).'],
    ['Condição de corrida', 'Bug em que o resultado depende da ordem em que tarefas concorrentes terminam.'],
    ['Debounce', 'Executar uma função só depois que as chamadas param por um tempo.'],
    ['Idempotência', 'Operação que pode ser repetida sem mudar o resultado além da primeira vez.'],
    ['Lista ligada', 'Sequência de nós em que cada nó aponta para o próximo.'],
    ['Árvore binária de busca', 'Árvore em que à esquerda ficam valores menores e à direita, maiores.'],
    ['Heap', 'Árvore guardada num array que entrega sempre o menor (ou o maior) em O(log n).'],
    ['Trie', 'Árvore de prefixos, usada para autocompletar.'],
    ['Grafo', 'Conjunto de nós ligados por arestas, com ou sem pesos e direção.'],
    ['BFS', 'Busca em largura: explora por camadas e acha o menor caminho sem pesos.'],
    ['DFS', 'Busca em profundidade: vai até o fim de um caminho antes de voltar.'],
    ['Dijkstra', 'Algoritmo de menor caminho em grafos com custos não negativos.'],
    ['Ordenação topológica', 'Ordem que respeita todas as dependências de um grafo sem ciclos.'],
    ['Programação dinâmica', 'Resolver subproblemas que se repetem uma vez só, guardando as respostas.'],
    ['Algoritmo guloso', 'Escolhe sempre a melhor opção do momento; rápido, mas nem sempre ótimo.'],
    ['Backtracking', 'Tentar uma escolha, testar e desfazer quando ela não leva a uma solução.'],
    ['Dividir e conquistar', 'Quebrar o problema em partes menores, resolver cada uma e combinar.'],
    ['Complexidade amortizada', 'Custo médio por operação numa sequência longa de operações.'],
    ['Cache LRU', 'Cache que, ao encher, remove o item usado há mais tempo.'],
    ['Chave primária', 'Coluna que identifica cada linha de uma tabela de forma única.'],
    ['Chave estrangeira', 'Coluna que aponta para a chave primária de outra tabela.'],
    ['JOIN', 'Combina linhas de tabelas relacionadas (INNER mantém só os pares; LEFT mantém tudo da esquerda).'],
    ['GROUP BY / HAVING', 'Agrupa linhas para agregar; HAVING filtra os grupos.'],
    ['Índice (banco)', 'Estrutura que acelera buscas numa coluna, ao custo de espaço e escrita.'],
    ['Transação / ACID', 'Grupo de comandos que acontece por inteiro ou não acontece: atomicidade, consistência, isolamento, durabilidade.'],
    ['Normalização', 'Organizar tabelas para não repetir dados.'],
    ['SQL injection', 'Ataque que insere comandos SQL por um campo de texto. Defesa: consultas parametrizadas.'],
    ['XSS', 'Injeção de scripts numa página vista por outras pessoas. Defesa: escapar a saída.'],
    ['OWASP Top 10', 'Lista de referência dos riscos mais críticos em aplicações web (edição 2025).'],
    ['Hash de senha', 'Transformação lenta, com sal e sem volta (bcrypt, Argon2) para guardar senhas.'],
    ['Menor privilégio', 'Dar a cada usuário ou sistema só as permissões de que ele precisa.'],
    ['Rate limiting', 'Limitar quantas requisições um cliente pode fazer por período.'],
    ['SOLID', 'Cinco princípios de design: responsabilidade única, aberto/fechado, Liskov, segregação de interfaces e inversão de dependência.'],
    ['Injeção de dependência', 'Receber as dependências de fora em vez de criá-las por dentro; facilita os testes.'],
    ['Padrão de projeto', 'Solução reutilizável para um problema recorrente de design (Observer, Strategy, Adapter…).'],
    ['Middleware', 'Função que processa uma requisição e decide se passa para a próxima.'],
    ['MVC', 'Arquitetura Model (dados e regras), View (tela) e Controller (ações).'],
    ['Monólito / microsserviços', 'Um único sistema implantado de uma vez, ou vários serviços pequenos e independentes.'],
    ['Escalabilidade', 'Capacidade de atender mais carga: vertical (máquina maior) ou horizontal (mais máquinas).'],
    ['Load balancer', 'Distribui as requisições entre vários servidores.'],
    ['CDN', 'Rede de servidores espalhados pelo mundo que entrega arquivos perto do usuário.'],
    ['Sharding / replicação', 'Dividir os dados entre máquinas / manter cópias dos dados em várias máquinas.'],
    ['Fila de mensagens', 'Fila em que tarefas são publicadas e processadas depois por workers.'],
    ['Teorema CAP', 'Durante uma falha de rede, um sistema distribuído escolhe entre consistência e disponibilidade.'],
    ['REST', 'Estilo de API com recursos em URLs e métodos HTTP (GET, POST, PUT, DELETE).'],
    ['Docker', 'Empacota uma aplicação e suas dependências em imagens que rodam como containers.'],
    ['CI/CD', 'Integração contínua (testar a cada mudança) e entrega contínua (deploy automático).'],
    ['Observabilidade', 'Logs, métricas e rastros que mostram o que acontece em produção.'],
    ['TDD', 'Desenvolvimento guiado por testes: teste falhando → código → refatoração.'],
    ['Token (compilador)', 'Menor pedaço com significado de um código: número, nome, operador.'],
    ['Lexer / scanner', 'Parte que transforma o texto em tokens.'],
    ['Parser', 'Parte que organiza os tokens numa árvore seguindo a gramática.'],
    ['AST', 'Árvore sintática abstrata: a estrutura do programa em forma de árvore.'],
    ['Bytecode / máquina virtual', 'Código intermediário executado por um programa (a VM), como no Java e no Python.'],
    ['JIT', 'Compilação durante a execução dos trechos de código mais usados.'],
    ['Stack / heap', 'Pilha de chamadas e área de objetos da memória.'],
    ['Garbage collector', 'Libera automaticamente a memória de objetos que não podem mais ser alcançados.'],
    ['Vazamento de memória', 'Memória que continua ocupada sem necessidade.'],
    ['Profiling', 'Medir onde o programa gasta tempo e memória antes de otimizar.']
  );
})(typeof window !== 'undefined' ? window : globalThis);
