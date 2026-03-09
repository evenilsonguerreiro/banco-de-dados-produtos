require("dotenv").config();
const express = require("express");
const { neon } = require("@neondatabase/serverless");

const app = express();
const PORT = process.env.PORT || 3000;
const sql = neon(process.env.DATA_BASE_PRODUCTION);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ mensagem: "API DE PRODUTOS FUCIONANDO" });
});

app.get("/produtos", async (req, res) => {
  try {
    const produtos = await sql`SELECT * FROM produtos`;
    res.status(200).json(produtos);
  } catch (error) {
    res
      .status(500)
      .json({ mensagem: "Erro ao buscar os produtos", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`servidor rodando na porta ${PORT}`);
});
