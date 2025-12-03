# Travel Orders Management System

Sistema de gerenciamento de pedidos de viagens desenvolvido com **Laravel 11** (Backend API) e **Vue.js 3** (Frontend SPA).

## Pré-requisitos

- **Docker** e **Docker Compose**
- **Portas:** 80 (produção), 5173 (dev), 8000 (API), 3306 (DB)

## Instalação

### Opção 1: Automática (Recomendado)

```bash
chmod +x setup.sh
./setup.sh
```

Aguarde 40 segundos. Acesse: http://localhost

### Opção 2: Manual

#### Passo 1: Limpar ambiente (opcional)

```bash
docker-compose down -v
```

#### Passo 2: Configurar Frontend

```bash
# Entrar na pasta frontend
cd frontend

# Instalar dependências do Node.js
npm install

# Gerar build de produção (cria pasta dist/)
npm run build

# Voltar para raiz do projeto
cd ..
```

#### Passo 3: Configurar Backend

```bash
# Entrar na pasta backend
cd backend

# Criar arquivo de configuração do Laravel
cp .env.example .env

# Voltar para raiz do projeto
cd ..
```

#### Passo 4: Buildar containers Docker

```bash
docker-compose build
```

#### Passo 5: Configurar Laravel

```bash
# Instalar dependências do Composer (dentro do container)
docker-compose run --rm app composer install

# Configurar permissões de pastas
docker-compose run --rm app chmod -R 775 storage bootstrap/cache
docker-compose run --rm app chown -R www-data:www-data storage bootstrap/cache

# Gerar chave da aplicação Laravel
docker-compose run --rm app php artisan key:generate

# Gerar chave JWT para autenticação
docker-compose run --rm app php artisan jwt:secret --force
```

#### Passo 6: Iniciar aplicação

```bash
# Subir todos os containers
docker-compose up -d

# Aguardar banco de dados inicializar

# Executar migrations (criar tabelas)
docker-compose exec app php artisan migrate --force

# Popular banco com dados de teste
docker-compose exec app php artisan db:seed

# Aplicar permissões finais
docker-compose exec app chmod -R 775 storage bootstrap/cache
docker-compose exec app chown -R www-data:www-data storage bootstrap/cache
```

**Acesse:** http://localhost

## Credenciais de Teste

| Email             | Senha    | Perfil |
| ----------------- | -------- | ------ |
| admin@example.com | password | Admin  |
| user@example.com  | password | User   |

## Desenvolvimento

**Workflow Profissional:**

```bash
# Desenvolvimento (hot-reload)
cd frontend
npm run dev
# Acesse: http://localhost:5173

# Produção (build estático)
cd frontend
npm run build
# Acesse: http://localhost (porta 80)
```

**Portas:**

- **80:** Produção (Nginx servindo `dist/`)
- **5173:** Dev (Vite com hot-reload)

## Testes

```bash
docker-compose exec app php artisan test
```

## Tecnologias

**Backend:**

- Laravel 11
- MySQL 8.0
- JWT Authentication
- Docker

**Frontend:**

- Vue.js 3 (Composition API)
- Vite 5
- Pinia (State Management)
- Vue Router 4
- Tailwind CSS 3
- Lucide Icons
- Axios

## Estrutura

```
travel-orders/
├── backend/              # Laravel API
│   ├── app/
│   ├── database/
│   ├── routes/
│   └── tests/
├── frontend/             # Vue.js SPA
│   ├── src/
│   │   ├── components/
│   │   ├── views/
│   │   ├── stores/
│   │   └── router/
│   └── Dockerfile        # Build de produção
├── docker/
│   └── nginx/
├── docker-compose.yml
└── setup.sh
```

## Funcionalidades

### Usuário

- Login/Logout com JWT
- Criar pedidos de viagem
- Visualizar próprios pedidos
- Dashboard com estatísticas
- Sistema de notificações em tempo real
- Filtros por status, destino e datas

### Administrador

- Todas funcionalidades de usuário
- Visualizar todos os pedidos
- Aprovar/Rejeitar pedidos
- Gerenciar usuários
- Dashboard administrativo completo

## API REST

**Base URL:** `http://localhost:8000/api`

### Autenticação

```bash
# Registrar usuário
POST /register
Body: { name, email, password, password_confirmation }

# Login
POST /login
Body: { email, password }
Response: { access_token, token_type, expires_in, user }

# Logout
POST /logout
Headers: Authorization: Bearer {token}

# Dados do usuário autenticado
GET /me
Headers: Authorization: Bearer {token}
```

### Pedidos de Viagem

```bash
# Listar pedidos (usuário vê seus pedidos, admin vê todos)
GET /travel-orders?status=aprovado&destination=São Paulo

# Criar pedido
POST /travel-orders
Body: { destination, start_date, end_date, reason }

# Ver detalhes
GET /travel-orders/{id}

# Atualizar pedido (apenas solicitados)
PUT /travel-orders/{id}
Body: { destination, start_date, end_date, reason }

# Deletar pedido
DELETE /travel-orders/{id}

# Atualizar status (apenas admin)
PATCH /travel-orders/{id}/status
Body: { status: "aprovado" | "cancelado" }
```

### Notificações

```bash
# Listar notificações
GET /notifications

# Marcar como lida
PATCH /notifications/{id}/read

# Marcar todas como lidas
POST /notifications/read-all

# Limpar todas
POST /notifications/clear-all

# Deletar notificação
DELETE /notifications/{id}
```

## Frontend

### Componentes Principais

- **DashboardView**: Dashboard com estatísticas e listagem
- **CreateOrderModal**: Modal para criar pedidos
- **UpdateStatusModal**: Modal admin para aprovar/rejeitar
- **NotificationBell**: Sino de notificações com badge
- **UserDropdown**: Menu do usuário
- **GlobalConfirmModal**: Modal de confirmação reutilizável
- **ToastNotification**: Sistema de notificações toast

### State Management (Pinia)

- **authStore**: Autenticação, login, logout, perfil
- **travelOrderStore**: CRUD de pedidos, filtros, cache

### Rotas

```
/ → Login
/dashboard → Dashboard principal
/register → Cadastro (público)
```

## Comandos Úteis

```bash
# Ver logs
docker-compose logs -f app
docker-compose logs -f frontend

# Parar containers
docker-compose stop

# Reiniciar do zero
docker-compose down -v
./setup.sh

# Acessar container
docker-compose exec app bash
```

## Licença

Projeto desenvolvido como teste técnico para processo seletivo.
