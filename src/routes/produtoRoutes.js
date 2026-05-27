// Importa Express
const express = require("express");

const router = express.Router();

// Importa controller
const produtoController = require(
  "../controllers/produtoController"
);

// Importa middleware
const validarProduto = require(
  "../middlewares/validarProduto"
);

// ======================
// ROTAS
// ======================

// Criar produto
router.post(
  "/produtos",
  validarProduto,
  produtoController.criarProduto
);

// Listar produtos
router.get(
  "/produtos",
  produtoController.listarProdutos
);

// Buscar por ID
router.get(
  "/produtos/:id",
  produtoController.buscarProduto
);

// Atualizar produto
router.put(
  "/produtos/:id",
  validarProduto,
  produtoController.editarProduto
);

// Excluir produto
router.delete(
  "/produtos/:id",
  produtoController.deletarProduto
);

module.exports = router;
