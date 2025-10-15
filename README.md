# Random Parfum

Aplicação React + JSON Server que exibe um perfume aleatório a cada acesso.

## Tecnologias

- **Front-end:** Vite • React • TypeScript • shadcn-ui • Tailwind CSS  
- **Back-end leve:** JSON Server  
- **Conteinerização:** Docker / Docker Compose  

## Como rodar localmente

### Pré-requisitos

- Node.js (>= 14) e npm  
- Docker (opcional, mas recomendado para o JSON Server)

### 1. Clone o repositório

```bash
git clone https://github.com/jvictormo/random-parfum
cd random-parfum
```

### 2. Instale as dependências do front-end

```bash
npm install
```

### 3. Inicie o front-end

```bash
npm run dev
```

### 3. Inicie o JSON Server em Docker

```bash
docker compose up -d
```