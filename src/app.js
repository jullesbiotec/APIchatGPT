const express = require("express");
const cors = require("cors");

const produtoRoutes = require(
  "./routes/produtoRoutes"
);

const errorHandler = require(
  "./middlewares/errorHandler"
);

const app = express();

app.use(express.json());
app.use(cors());

// Rota principal
app.get("/", (req, res) => {
  res.json({
    mensagem:
      "API de Produtos funcionando 🚀"
  });
});

// Rotas da API
app.use("/api", produtoRoutes);

// Middleware de erro
app.use(errorHandler);

module.exports = app;
