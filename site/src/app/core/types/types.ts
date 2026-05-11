export interface Cliente {
  id?: number; // o ? faz o banco gerar sozinho o id
  nome: string;
  email: string;
  telefone: string;
}