export type UserRole = 'user' | 'librarian' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole; // Rol del usuario
  phone?: string; // Teléfono del usuario (opcional)
  address?: string; // Dirección del usuario (opcional)
  registrationDate: string; // Fecha de registro del usuario
}