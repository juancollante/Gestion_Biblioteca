import { Book } from './bookTypes';

export type LoanStatus = 'Activo' | 'Completado' | 'Retrasado';

export interface Loan {
  id: string;
  book: Book; // Relación con el libro prestado
  userId: string; // ID del usuario que realizó el préstamo
  loanDate: string; // Fecha en la que se realizó el préstamo
  dueDate: string; // Fecha límite para la devolución
  returnDate?: string; // Fecha en la que se devolvió el libro (opcional)
  status: LoanStatus; // Estado del préstamo
}