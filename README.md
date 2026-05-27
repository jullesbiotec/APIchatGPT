# 🚀 API de Gerenciamento de Produtos

Projeto desenvolvido em **Node.js + Express** para gerenciamento de produtos, com operações CRUD completas, validação de dados e testes via Insomnia.

---

## 📌 Funcionalidades

✅ Criar produtos  
✅ Listar produtos  
✅ Buscar produto por ID  
✅ Atualizar produto  
✅ Excluir produto  
✅ Validação de dados com Joi  
✅ Tratamento global de erros

---

## 🛠 Tecnologias Utilizadas

- Node.js
- Express
- Joi
- UUID
- Nodemon
- CORS
- Insomnia

---

## 📁 Estrutura do Projeto

```txt
src/
├── controllers/
├── routes/
├── middlewares/
├── database/
└── app.js
```

## 🚀 Como Executar

### 1. Clonar repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Rodar projeto

```bash
npm run dev
```

Servidor:

```txt
http://localhost:3000
```

---

## 📌 Endpoints

### Criar produto

```http
POST /api/produtos
```

### Listar produtos

```http
GET /api/produtos
```

### Buscar produto

```http
GET /api/produtos/:id
```

### Atualizar produto

```http
PUT /api/produtos/:id
```

### Deletar produto

```http
DELETE /api/produtos/:id
```

---

## 👩‍💻 Autor

**Mayanne Julles Soares Ferraz**

Projeto desenvolvido para estudos em **Node.js e APIs REST**.
