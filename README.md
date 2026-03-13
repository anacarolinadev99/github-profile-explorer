# GitHub Explorer

Aplicação React que permite buscar usuários do GitHub e explorar seus repositórios.

O projeto consome a API pública do GitHub e exibe informações do perfil e dos repositórios do usuário.

## Funcionalidades

• Buscar usuários do GitHub.
• Visualizar informações do perfil.
• Listar repositórios do usuário.
• Exibir linguagem principal dos repositórios.
• Mostrar números de estrelas.
• Mostrar números de forks.
• Ordenar repositórios por popularidade.
• Histórico de buscas.
• Estados de loading, error, empty.
• Layout responsivo (mobile/tablet/desktop)

## Tecnologias utilizadas

• React
• JavaScript
• CSS
• GitHub API
• Bootstrap Icons

## API

Os dados são obtidos através da API pública do GitHub.

Endpoints utilizados:

• https://api.github.com/users/(username)
• https://api.github.com/users/(username)/repos?per_page=100

## Responsividade

A aplicação foi construída com layout responsivo para diferentes tamanhos de tela.

Breakpoints utilizados:

• Mobile
• Tablet
• Desktop

## Aprendizados

Durante o desenvolvimento deste projeto foram praticados conceitos como:

• Consumo de APIs REST.
• Manipulação de estados no React.
• Tratamento de erros.
• Organização de componentes.
• Persistência de dados com localStorage.
• Responsividade com CSS.

## Como rodar o projeto

• Clone o repositório:
git clone https://github.com/anacarolinadev99/github-profile-explorer

• Entre na pasta do projeto:
cd github-profile-explorer

• Instale as dependências:
npm install

• Execute o projeto:
npm run dev

## Deploy

link: https://github-profile-explorer-beta.vercel.app/

## Preview

![Desktop Preview](./src/screenshots/preview-desktop.png)
![Desktop Preview 2](./src/screenshots/preview-desktop1.png)
![Mobile Preview](./src/screenshots/preview-mobile.png)
