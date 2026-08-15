import { usuarios, gerarProximoId } from "../data/usuarios.js";

// GET /api/usuarios - Listar todos os usuários
export const listarUsuarios = (req, res) => {
  return res.status(200).json({
    success: true,
    data: usuarios,
  });
};

// GET /api/usuarios/:id - Buscar usuário específico por ID
export const buscarUsuarioPorId = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const usuario = usuarios.find((u) => u.id === id);

  if (!usuario) {
    return res.status(404).json({
      success: false,
      error: "Usuário não encontrado.",
    });
  }

  return res.status(200).json({
    success: true,
    data: usuario,
  });
};

// POST /api/usuarios - Criar novo usuário
export const criarUsuario = (req, res) => {
  const { nome, email } = req.body;

  // Validação do campo 'nome'
  if (!nome || typeof nome !== "string" || !nome.trim()) {
    return res.status(400).json({
      success: false,
      error: 'O campo "nome" é obrigatório e deve ser um texto válido.',
    });
  }

  // Validação do campo 'email'
  if (!email || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({
      success: false,
      error: 'O campo "email" é obrigatório e deve ser um texto válido.',
    });
  }

  // Validação do formato do e-mail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'O "email" fornecido possui um formato inválido.',
    });
  }

  // Validação de unicidade do e-mail
  const emailExistente = usuarios.some(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (emailExistente) {
    return res.status(400).json({
      success: false,
      error: "O e-mail informado já está cadastrado na plataforma.",
    });
  }

  const novoUsuario = {
    id: gerarProximoId(),
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
  };

  usuarios.push(novoUsuario);

  return res.status(201).json({
    success: true,
    data: novoUsuario,
  });
};

// PUT /api/usuarios/:id - Atualizar usuário existente
export const atualizarUsuario = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = usuarios.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: "Usuário não encontrado para atualização.",
    });
  }

  const { nome, email } = req.body;

  if (!nome || typeof nome !== "string" || !nome.trim()) {
    return res.status(400).json({
      success: false,
      error: 'O campo "nome" é obrigatório e deve ser um texto válido.',
    });
  }

  if (!email || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({
      success: false,
      error: 'O campo "email" é obrigatório e deve ser um texto válido.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'O "email" fornecido possui um formato inválido.',
    });
  }

  const emailEmUsoPorOutro = usuarios.some(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.id !== id,
  );

  if (emailEmUsoPorOutro) {
    return res.status(400).json({
      success: false,
      error: "O e-mail informado já está em uso por outro usuário.",
    });
  }

  usuarios[index] = {
    id,
    nome: nome.trim(),
    email: email.trim().toLowerCase(),
  };

  return res.status(200).json({
    success: true,
    data: usuarios[index],
  });
};

// DELETE /api/usuarios/:id - Remover usuário
export const deletarUsuario = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = usuarios.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: "Usuário não encontrado para exclusão.",
    });
  }

  usuarios.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "Usuário removido com sucesso.",
  });
};
