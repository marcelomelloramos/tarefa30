
# Tarefa 30 — Pipeline CI/CD com GitHub Actions

Projeto desenvolvido para a atividade prática do
curso Full Stack da EBAC.

## Aplicação

Gerenciador de tarefas desenvolvido com Next.js 15,
React e TypeScript.

O projeto foi reaproveitado da Tarefa 26 e recebeu
uma pipeline de Integração Contínua e Entrega Contínua.

## Site publicado

https://marcelomelloramos.github.io/tarefa30/

O link estará disponível após a primeira publicação
bem-sucedida no GitHub Pages.

## Tecnologias

- Next.js 15
- React
- TypeScript
- Jest
- React Testing Library
- ESLint
- GitHub Actions
- GitHub Pages

## Funcionalidades

- Listagem inicial de tarefas.
- Formulário para adicionar tarefas.
- Validação de entrada.
- Contador por hook personalizado.
- Testes unitários automatizados.

As tarefas adicionadas ficam temporariamente no
estado do navegador e não são persistidas.

## Instalação

Execute:

    npm ci

## Ambiente de desenvolvimento

    npm run dev

Acesse http://localhost:3000

## Executar validações

Lint:

    npm run lint

Testes:

    npm test

Cobertura:

    npm run test:coverage

Compilação:

    npm run build

## Pipeline CI/CD

Arquivo:

    .github/workflows/main.yml

A pipeline é executada automaticamente em:

- Push na branch main.
- Pull Request direcionado à branch main.

### Integração Contínua (CI)

O job de CI executa:

1. Checkout do repositório.
2. Configuração do Node.js 22.
3. Instalação com npm ci.
4. Validação com ESLint.
5. Testes unitários com Jest.
6. Compilação com Next.js.

### Entrega Contínua (CD)

Após a aprovação do CI, em pushes na main,
o job de deploy:

1. Instala as dependências.
2. Gera a exportação estática do Next.js.
3. Envia os arquivos da pasta out.
4. Publica automaticamente no GitHub Pages.

## Segurança

O deploy utiliza o GITHUB_TOKEN temporário
fornecido automaticamente pelo GitHub Actions.

As permissões são limitadas ao necessário
para realizar a publicação.

Nenhum token pessoal é incluído no código.

## Resultados anteriores

O projeto original da Tarefa 26 obteve:

- 12 testes aprovados.
- 5 suítes aprovadas.
- 100% de cobertura nos arquivos avaliados.
- Compilação de produção concluída com sucesso.

A execução da pipeline da Tarefa 30 poderá
ser acompanhada na aba Actions do GitHub.

## Autor

Marcelo Mello Ramos

## Curso

EBAC — Full Stack
