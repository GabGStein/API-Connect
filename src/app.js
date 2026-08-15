import express from "express";
import usuarioRoutes from "./routes/usuarioRoutes.js";

const app = express();

// Middleware obrigatório para conversão de corpo em formato JSON
app.use(express.json());

// Rota base para verificação de status
app.get("/", (req, res) => {
  return res.status(200).json({
    status: "sucesso",
    mensagem: "API Connect iniciada e pronta para receber requisições.",
  });
});

// Associação das rotas da entidade de usuários
app.use("/api/usuarios", usuarioRoutes);

export default app;
