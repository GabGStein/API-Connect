// Coleção de usuários mantida em memória RAM
export const usuarios = [
  { id: 1, nome: "Ana Silva", email: "ana.silva@email.com" },
  { id: 2, nome: "Carlos Oliveira", email: "carlos.oliveira@email.com" },
];

// Contador de IDs autoincrementais baseado no maior ID existente
let contadorId =
  usuarios.length > 0 ? Math.max(...usuarios.map((u) => u.id)) + 1 : 1;

/**
 * Função responsável por gerar o próximo identificador único
 */
export const gerarProximoId = () => {
  return contadorId++;
};
