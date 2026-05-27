// Importa aplicação
const app = require("./src/app");

// Porta do servidor
const PORT = 3000;

// Inicializa servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
