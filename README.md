# Sassy-Divos
Primeiro projeto de FrontEnd dos Divos do LIA

---------------------------
TRABALHANDO AGORA
---------------------------
PRIMEIRA SPRINT: 25/11 a 28/11
- Davi:
  - Criar tabela e componentes dinâmicos usando React;
  - Criar versão inicial das funções de adicionar e remover elementos da tabela
- Giovana:
  - Estudar SASS;
  - Estilização da página da tabela, usando uma tabela estática como referência
- Letícia:
  - Estudar SASS;
  - Criar página inicial, com menu e direcionamento para a página da tabela

---------------------------
PLANEJAMENTO
---------------------------
- PÁGINA INICIAL
  - Menu para acessar a tabela
PRAZO DE CONCULÃO ESTIMADO: 6 SEMANAS
- TABELA 
  - Atrinbutos padrão do filme (foto, nome, duração, ano...)
  - Funções (editar, excluir)
  - Modal de edição, que abre quando a função "editar" for acionada
  - Menu dropdown (?) com os atributos que podem ser acrescentados
  - Cada filme vai ter uma página com detalhes, acessível por um botão na tabela
  - Menu com a opção de voltar para a página inicial
- REQUISIÇÕES À API
  - Baixar todos os dados de uma vez (?)
  - Salvar os dados em um ,json e editar localmente (?)
- ESTILOS USANDO SASS
  - ?
- (...)

---------------------------
INSTRUÇÕES DO PROJETO
---------------------------
## IMPORTANTE

### DOC DO REACT

https://react.dev/

Procurem também pela playlist de React do Matheus Battisti:
https://www.youtube.com/@MatheusBattisti

(o nome da playlist é curso de React)

Abaixo seguirá um link de como escrever boas mensagens de commit.

https://www.freecodecamp.org/portuguese/news/como-escrever-boas-mensagens-de-commit-um-guia-pratico-do-git/

https://www.conventionalcommits.org/en/v1.0.0/

Abaixo segue um link de um pequeno estudo de como funcionam e como usar os comandos do git, além da documentação

https://learngitbranching.js.org/?locale=pt_BR

https://git-scm.com/docs

É importante que vocês separem as atividades de vocês entre branchs diferentes e que cada uma delas especifique bem em qual task você está trabalhando

Exemplo: 

feat/modal - (em relação ao feat e outros prefixos vocês vão entender lendo o primeiro link que passei para vocês | é importante que antes do nome da Task de vocês também tenha o prefixo correto em relação a atividade de cada um)

Por favor, atribuam o PR - Pull Request - a todos os membros da equipe para revisão. Assim que for aprovado por todos, podem prosseguir com o merge. É importante que cada membro da equipe, antes de aprovar o PR, revise se o código está realmente funcionando.

## Projeto:

Desenvolvam uma aplicação web responsiva seguindo os seguintes tópicos:

1. Tabela Dinâmica
    
    ![Captura de tela de 2024-09-24 07-22-34.png](https://prod-files-secure.s3.us-west-2.amazonaws.com/9866fd84-c73c-4362-94d6-994b535171e0/19aa7d0e-594a-4683-bc34-4d2e3c8b383c/Captura_de_tela_de_2024-09-24_07-22-34.png)
    
    1. Criar uma tabela que suporte a adição dinâmica de atributos (ex: id, nome, idade)
    2. Adicionar uma coluna de ações (actions) com botões para editar e deletar itens dessa tabela
    3. Garantir que a tabela atualize seu layout de acordo com a quantidade de atributos
2. Modais
    1. Implementação de modais para:
        1. Edição: Permitir a atualização dos itens da tabela
        2. Deleção: Deletar itens da tabela
3. Menu lateral com rotas
    1. Desenvolver um menu lateral que servirá como a tabela principal da navegação
    2. Configurar o menu lateral para permitir a navegação entre diferentes páginas, como:
        1. Página Inicial
        2. Página da Tabela
    3. Configurar rotas para garantir uma navegação funcional entre as páginas

## Tecnologias Utilizadas

ReactJS, SASS, Typescript

para criar o projeto React com o template do typescript, vocês podem usar o comando

npx create-react-app <nome_do_projeto> --template typescript

ou

npx create-react-app .  --template typescript

Vocês podem usar o . para criar o projeto typescript a partir do arquivo atual, sem ter que criar outro.

Abaixo vou deixar um exemplo de como está sendo estruturado o projeto

### Padrão de Estruturação do Projeto

/
|— public/
|   |— index.html
|   |— favicon.icon
|— src/                   # onde fica todo o código fonte do projeto.

> |   |— assets
|   |— components/
|   |   |— input/
|   |   |— button/
|   |   |— themes/
|   |   |— context/
|   |— pages/             # páginas da aplicação.
|   |   |— admin/
|   |   |— auth/
|   |— services/          # armazena a função que faz a requisição com a API.
|   |   |__ api.js
|   |— routes/            # local onde serão definidas as rotas das páginas.
├── package.json           # dependências instaladas no projeto.
├── .gitignore             # arquivos e diretórios que não serão versionados no git
└── [README.md](http://readme.md/)              # arquivo de documentação do projeto.
>
