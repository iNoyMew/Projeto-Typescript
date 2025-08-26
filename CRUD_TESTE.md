 `http://localhost:3000/api/auth/login`


```json
{
  "email": "admin@loja.com",
  "senha": "admin123"
}
```


```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "usuario": {
      "id": 1,
      "email": "admin@loja.com",
      "nome": "Administrador",
      "role": "admin",
      "ativo": true,
      "dataCriacao": "2024-01-01T00:00:00.000Z"
    }
  },
  "message": "Login realizado com sucesso"
}
```



## 2. CRUD de Produtos

### Headers obrigatórios para todas as requisições:
```
Authorization: Bearer {seu_token_aqui}
```

---

### 2.1 Listar Produtos (GET)
**URL:** `http://localhost:3000/api/produtos`




### 2.2 Buscar Produto por ID (GET)
**URL:** `http://localhost:3000/api/produtos/{id}`

**Exemplos:**
- `http://localhost:3000/api/produtos/1`
- `http://localhost:3000/api/produtos/2`
- `http://localhost:3000/api/produtos/3`


### 2.3 Criar Produto (POST) - Apenas Admin
**URL:** `http://localhost:3000/api/produtos`

**Body (JSON):**
```json
{
  "nome": "Produto Teste",
  "descricao": "Descrição do produto de teste",
  "preco": 99.99,
  "categoria": "Eletrônicos",
  "estoque": 100
}
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Produto criado"
}
```

### 2.4 Atualizar Produto (PUT) - Apenas Admin
**URL:** `http://localhost:3000/api/produtos/{id}`

**Exemplo:** `http://localhost:3000/api/produtos/1`

**Body (JSON):**
```json
{
  "nome": "Produto Atualizado",
  "preco": 149.99,
  "estoque": 75
}
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Produto atualizado"
}
```


### 2.5 Deletar Produto (DELETE) - Apenas Admin
**URL:** `http://localhost:3000/api/produtos/{id}`

**Exemplo:** `http://localhost:3000/api/produtos/1`

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Produto deletado"
}
```


