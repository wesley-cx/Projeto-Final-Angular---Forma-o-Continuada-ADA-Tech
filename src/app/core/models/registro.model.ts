export type TipoRegistro = 'Entrada' | 'Saida' | 'Investimento';

export interface Registro {
  id: string;
  descricao: string;
  tipo: TipoRegistro;
  categoria: string;
  data: string; // Formato ISO 'YYYY-MM-DD'
  valor: number;
}
