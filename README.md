# KoDash - Backend

Este projeto é um template de painel administrativo desenvolvido para servir de base para novos projetos.

## 🚀 Tecnologias Utilizadas

- Node.js
- Express
- TypeScript
- Sequelize
- MySQL2
- Bcrypt
- JSON Web Token
- Dotenv
- CORS

## 🔧 Principais Funcionalidades
- [Frontend](https://github.com/VictorKobe7/kodash-frontend)
- Autenticação: Permite que o usuário já cadastrado realize o login para entrar na aplicação
- CRUD de usuários: Permite que um usuário com perfil Admin cadastre, visualize, altere e remova usuários
- Primeiro Acesso: Após o cadastro, o usuário deverá criar uma senha para acessar o sistema
- Cadastro de Perfil: Permite que o usuário com perfil Admin cadastre, visualize, altere e remova perfis
- Alteração de Senha: Permite que o próprio usuário altere sua senha
- Alteração de Dados do usuário: Permite que o próprio usuário altere seus dados cadastrais

## 💡 Próximos Passos

- Aprimorar a funcionalidade de Primeiro Acesso enviando um link seguro ao usuário para o cadastro da senha de acesso
- Adicionar CRUD de Projetos
- Adicionar rotas para exibição de gráficos na página inicial

## 📦 Dependências necessárias

- [Node.js](https://nodejs.org/) >= 20.11.0
- [Docker](https://www.docker.com/) >= 27.0.0 *(opcional, para rodar o banco de dados via container)*
- [Docker Compose](https://docs.docker.com/compose/) >= 2.27.0 *(opcional, para orquestrar serviços do Docker)*

> Crie os arquivos `.env` e `src/config/sequelize.json` de acordo com os respectivos arquivos de exemplo.

## ▶️ Executando a Aplicação

Para facilitar, o banco de dados roda em um container Docker. Execute os comandos abaixo na raiz do backend:

```bash
# Instalar as dependências
npm install

# Subir o container do MySQL via Docker
docker compose up -d

# Executar a migration (reset do banco)
npm run db:reset

# Executar o projeto em modo desenvolvimento
npm run dev
```

## 📄 Licença

MIT

## ✍️ Autor

Victor Kobe - [LinkedIn](https://www.linkedin.com/in/victor-kobe-36287a1a9/)
