# MovieCatalog

Sistema completo de gerenciamento de filmes com integração à API do TMDb, sistema de votação e controle de acesso por níveis.

## Índice

- [Características](#-características)
- [Demonstração](#-demonstração)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Uso](#-uso)
- [API TMDb](#-api-tmdb)
- [Arquitetura](#-arquitetura)
- [Tecnologias](#-tecnologias)

##  Características

### Autenticação e Autorização
- Sistema de login seguro
- Dois níveis de acesso: **USER** e **ADMIN**
- Proteção de rotas por permissão

### Gerenciamento de Usuários (ADMIN)
- Criar novos usuários
- Listar todos os usuários
- Excluir usuários
- Definir níveis de acesso

### Gerenciamento de Filmes
- **Busca integrada com TMDb API**
- Adicionar filmes do TMDb ao catálogo
- Visualização com detalhes completos
- Exclusão de filmes (apenas ADMIN)

### Sistema de Votação
- Votação de 0 a 4 estrelas
- Cada usuário pode votar uma vez por filme
- Cálculo automático da média de votos
- Visualização do próprio voto

### Filtros Avançados
- Busca por nome do filme
- Filtro por diretor
- Filtro por gênero
- Filtro por ator/atriz
- Combinação simultânea de filtros

### Persistência
- Armazenamento local dos dados
- Configurações salvas automaticamente

## Demonstração

### Tela de Login
```
Email: admin@movie.com
Senha: admin123
```
### Tela de Registro
```
Nome Completo: Seu nome completo
Email: seuemail@email.com
Senha: SuaSenha
Confirma senha: SuaSenha
```
### Dashboard Principal
- Visualização em grid responsivo
- Cards com informações dos filmes
- Sistema de votação interativo

## Pré-requisitos

- **Node.js** 16.x ou superior
- **npm** 8.x ou superior (ou yarn 1.x)
- Navegador moderno (Chrome, Firefox, Safari, Edge)

## Instalação

### 1. Clone ou crie o projeto

```bash
# Criar novo projeto React com Vite
npm create vite@latest movie-catalog-app -- --template react

# Entrar na pasta
cd movie-catalog-app
```

### 2. Instalar dependências

```bash
# Instalar todas as dependências
npm install

# Instalar apenas a biblioteca de ícones
npm install lucide-react
```

### 3. Executar o projeto

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
src/
├── App.jsx                          # Componente raiz
├── main.jsx                         # Entry point
│
├── contexts/
│   └── AuthContext.jsx              # Context de autenticação
│
├── services/
│   └── storageService.js            # Service do localStorage
│
├── hooks/
│   ├── useMovies.js                 # Hook de filmes
│   └── useVotes.js                  # Hook de votação
│   └── useUsers.js                  # Hook de users
|
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx               # Barra de navegação
│   │   └── MobileMenu.jsx           # Menu mobile
│   │
│   ├── auth/
│   │   └── LoginForm.jsx            # Formulário de login
│   │   └── RegisterForm.jsx         # Formulário de cadastro de usuário
|   |
│   │
│   ├── movies/
│   │   ├── MovieCard.jsx            # Card de filme
│   │   ├── MovieList.jsx            # Lista de filmes
│   │   ├── MovieFilters.jsx         # Filtros de busca
│   │   ├── RatingButtons.jsx        # Botões de votação
│   │   └── MovieForm.jsx            # Form de busca TMDb
│   │
│   ├── users/
│   │   ├── UserTable.jsx            # Tabela de usuários
│   │   └── UserForm.jsx             # Form de cadastro
│   │
│   └── ui/
│       ├── Button.jsx               # Botão reutilizável
│       ├── Input.jsx                # Input reutilizável
│       └── EmptyState.jsx           # Estado vazio
│
├── pages/
│   ├── Movies.jsx                   # Página de filmes
│   ├── AddMovie.jsx                 # Adicionar filme
│   ├── Users.jsx                    # Gerenciar usuários
│   ├── AddUser.jsx                  # Adicionar usuário
│   └── Settings.jsx                 # Configurações
│
└── styles/
    └── global.css                   # Estilos globais
```

## Uso

### Login
1. Acesse a aplicação
2. Use as credenciais:
   - **Email:** admin@movie.com
   - **Senha:** admin123

### Adicionar Filmes (ADMIN)
1. Clique em "Adicionar Filme"
2. Configure a API Key do TMDb (primeira vez)
3. Busque por um filme
4. Clique em "Adicionar ao Catálogo"

### Votar em Filmes
1. Acesse a lista de filmes
2. Clique nos números 0-4 para votar
3. Sua votação é salva automaticamente

### Gerenciar Usuários (ADMIN)
1. Clique em "Usuários"
2. Clique em "Novo Usuário"
3. Preencha os dados
4. Selecione o nível de acesso

## API TMDb

### Obter Chave da API

1. Acesse [TMDb](https://www.themoviedb.org/)
2. Crie uma conta gratuita
3. Vá em **Configurações → API**
4. Solicite uma chave de API (escolha Developer)
5. Cole a chave em **Configurações** no sistema

### Limites da API
- Gratuita para uso pessoal
- Limite de requisições por dia
- Dados em português (pt-BR)

## Arquitetura

### Padrões Utilizados

**Context API**
- Gerenciamento de estado global
- AuthContext para autenticação

**Custom Hooks**
- Lógica reutilizável
- Separação de concerns
- Facilita testes

**Component Composition**
- Componentes pequenos e focados
- Reutilização máxima
- Fácil manutenção

**Service Layer**
- Abstração do localStorage
- Facilita mudança para backend

### Fluxo de Dados

```
User Action → Page → Hook → Service → Storage
                ↓
            Component
```

## Tecnologias

- **React 18.2** - Framework JavaScript
- **Vite 4.4** - Build tool
- **Lucide React** - Ícones
- **CSS3** - Estilização
- **LocalStorage** - Persistência
- **TMDb API** - Dados de filmes

## Responsividade

- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)
- Mobile (320px+)

## Testes

```bash
# Executar testes (quando implementados)
npm run test

# Coverage
npm run test:coverage
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

## Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## Autor

Desenvolvido como exemplo de arquitetura React moderna e escalável.

## Utilitários

- [TMDb](https://www.themoviedb.org/) - API gratuita
- [Lucide](https://lucide.dev/) - ícones
- [Vite](https://vitejs.dev/) - ferramenta de build
