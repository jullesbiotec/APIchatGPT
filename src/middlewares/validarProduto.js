// Importa Joi
const Joi = require("joi");

// Schema de validação
const schemaProduto = Joi.object({

  nome: Joi.string()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.empty": "Nome é obrigatório",
      "string.min": "Nome deve ter no mínimo 3 caracteres",
      "any.required": "Nome é obrigatório"
    }),

  preco: Joi.number()
    .positive()
    .required()
    .messages({
      "number.base": "Preço deve ser um número",
      "number.positive": "Preço deve ser maior que zero",
      "any.required": "Preço é obrigatório"
    }),

  categoria: Joi.string()
    .min(3)
    .required()
    .messages({
      "string.empty": "Categoria é obrigatória",
      "any.required": "Categoria é obrigatória"
    }),

  estoque: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .messages({
      "number.base": "Estoque deve ser um número",
      "number.integer": "Estoque deve ser inteiro"
    }),

  descricao: Joi.string()
    .allow("")
    .optional()
});

// Middleware de validação
const validarProduto = (req, res, next) => {

  const { error } = schemaProduto.validate(
    req.body,
    { abortEarly: false }
  );

  if (error) {

    const erros = error.details.map(
      detalhe => detalhe.message
    );

    return res.status(400).json({
      erros
    });
  }

  next();
};

// Exporta middleware
module.exports = validarProduto;
