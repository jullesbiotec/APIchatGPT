// Importa UUID
const { v4: uuidv4 } = require("uuid");

// Importa banco fake
const produtos = require("../database/produtos");

// ==========================
// CRIAR PRODUTO
// ==========================
const criarProduto = (req, res) => {

  const {
    nome,
    preco,
    categoria,
    estoque,
    descricao
  } = req.body;

  const novoProduto = {
    id: uuidv4(),
    nome,
    preco,
    categoria,
    estoque,
    descricao
  };

  produtos.push(novoProduto);

  return res.status(201).json({
    mensagem: "Produto criado com sucesso!",
    produto: novoProduto
  });
};

// ==========================
// LISTAR PRODUTOS
// ==========================
const listarProdutos = (req, res) => {
  return res.status(200).json(produtos);
};

// ==========================
// BUSCAR PRODUTO POR ID
// ==========================
const buscarProduto = (req, res) => {

  const { id } = req.params;

  const produto = produtos.find(
    produto => produto.id === id
  );

  if (!produto) {
    return res.status(404).json({
      erro: "Produto não encontrado"
    });
  }

  return res.status(200).json(produto);
};

// ==========================
// EDITAR PRODUTO
// ==========================
const editarProduto = (req, res) => {

  const { id } = req.params;

  const produto = produtos.find(
    produto => produto.id === id
  );

  if (!produto) {
    return res.status(404).json({
      erro: "Produto não encontrado"
    });
  }

  const {
    nome,
    preco,
    categoria,
    estoque,
    descricao
  } = req.body;

  produto.nome = nome;
  produto.preco = preco;
  produto.categoria = categoria;
  produto.estoque = estoque;
  produto.descricao = descricao;

  return res.status(200).json({
    mensagem: "Produto atualizado com sucesso!",
    produto
  });
};

// ==========================
// DELETAR PRODUTO
// ==========================
const deletarProduto = (req, res) => {

  const { id } = req.params;

  const index = produtos.findIndex(
    produto => produto.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      erro: "Produto não encontrado"
    });
  }

  produtos.splice(index, 1);

  return res.status(200).json({
    mensagem: "Produto removido com sucesso!"
  });
};

// Exporta funções
module.exports = {
  criarProduto,
  listarProdutos,
  buscarProduto,
  editarProduto,
  deletarProduto
};
