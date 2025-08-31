import api from './api';
import { Loan } from '../types/loanTypes';

const loanService = {
  getLoans: async (): Promise<Loan[]> => {
    const response = await api.get('/loans');
    return response.data;
  },

  getLoanById: async (id: string): Promise<Loan> => {
    const response = await api.get(`/loans/${id}`);
    return response.data;
  },

  createLoan: async (loanData: { bookId: string; dueDate: string }): Promise<Loan> => {
    const response = await api.post('/loans', loanData);
    return response.data;
  },

  returnLoan: async (loanId: string): Promise<Loan> => {
    const response = await api.put(`/loans/${loanId}/return`);
    return response.data;
  },

  getActiveLoans: async (): Promise<Loan[]> => {
    const response = await api.get('/loans/active');
    return response.data;
  },

  getLoansByUser: async (userId: string): Promise<Loan[]> => {
    const response = await api.get(`/loans/user/${userId}`);
    return response.data;
  },
};

export default loanService;