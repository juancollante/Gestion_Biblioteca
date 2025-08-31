export type BookStatus = 'Disponible' | 'Prestado' | 'Reservado';

export type Genre =
  | 'Ficción'
  | 'No Ficción'
  | 'Ciencia Ficción'
  | 'Fantasía'
  | 'Historia'
  | 'Biografía'
  | 'Misterio'
  | 'Romance';

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: Genre; // Cambiado a un tipo específico
  publishedYear: number;
  isbn: string; // Ahora obligatorio
  description?: string;
  publisher: string; // Ahora obligatorio
  status: BookStatus;
  imageUrl?: string;
  availableCopies: number; // Nuevo campo
  createdAt?: string; // Fecha de creación
  updatedAt?: string; // Fecha de última actualización
}