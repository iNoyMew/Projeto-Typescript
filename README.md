# Backend TypeScript - API REST

Uma API REST completa construída com TypeScript, Express.js e arquitetura MVC.

## Estrutura da Aplicação

```
src/
├── main.ts          # Ponto de entrada principal
├── app.ts           # Configuração do Express e middleware
├── controllers/     # Lógica de negócio
├── routes/          # Definição das rotas
├── middleware/      # Autenticação, validação e logs
├── database/        # Banco de dados em memória
├── types/           # Definições de tipos TypeScript
└── validators/      # Schemas de validação
```

## Como Executar

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm run build
npm start
```

## Endpoints Disponíveis

### Autenticação
- `POST /api/auth/login` - Login de usuário

### Produtos
- `GET /api/produtos` - Listar produtos
- `GET /api/produtos/:id` - Buscar produto por ID
- `POST /api/produtos` - Criar produto (admin)
- `PUT /api/produtos/:id` - Atualizar produto (admin)
- `DELETE /api/produtos/:id` - Deletar produto (admin)

### Health Check
- `GET /health` - Status da API

## Usuário Padrão

- **Email:** admin@loja.com
- **Senha:** admin123

## Fluxo da Aplicação

1. **main.ts** - Inicializa o servidor e conecta ao banco
2. **app.ts** - Configura o Express e carrega as rotas
3. **routes/** - Define os endpoints da API
4. **controllers/** - Executa a lógica de negócio
5. **middleware/** - Valida e autentica as requisições
6. **database/** - Gerencia os dados em memória

## Sistema de Logs

A aplicação possui um sistema de logs completo que registra:

### **Logs de Requisição**
- Todas as requisições HTTP com método, URL e IP
- Tempo de resposta de cada requisição
- Status code das respostas

### **Logs de Autenticação**
- Tentativas de login (sucesso e falha)
- Geração de tokens JWT
- Acessos não autorizados
- Verificação de permissões

### **Logs de Validação**
- Validações de entrada de dados
- Campos obrigatórios faltando
- Formato de dados inválidos

### **Logs de Operações CRUD**
- Criação, leitura, atualização e exclusão de produtos
- Buscas e filtros aplicados
- Erros durante operações

### **Logs de Sistema**
- Inicialização e encerramento do servidor
- Erros não tratados
- Sinais de sistema (SIGTERM, SIGINT)

### **Níveis de Log**
- **INFO**: Operações normais e bem-sucedidas
- **WARN**: Avisos e validações falhadas
- **ERROR**: Erros e exceções
- **DEBUG**: Informações detalhadas para desenvolvimento

## Tecnologias

- **TypeScript** - Linguagem principal
- **Express.js** - Framework web
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **Joi** - Validação de dados
- **Helmet** - Segurança
- **CORS** - Cross-origin requests
- **Rate Limiting** - Proteção contra spam

## Notas

- Banco de dados em memória (reinicia a cada execução)
- Todas as rotas de produtos requerem autenticação
- Rotas de criação/edição/exclusão requerem permissão de admin
- Validação automática de entrada em todas as rotas
- Sistema de logs completo para monitoramento e debug
