import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  MenuItem,
  Alert,
} from '@mui/material';
import dayjs from 'dayjs';
import { Book } from '../../types/bookTypes';

interface LoanFormProps {
  availableBooks: Book[];
  onSubmit: (loanData: { bookId: string; dueDate: string }) => void;
  onCancel: () => void;
}

const LoanForm: React.FC<LoanFormProps> = ({ availableBooks, onSubmit, onCancel }) => {
  const [selectedBook, setSelectedBook] = useState('');
  const [loanDuration, setLoanDuration] = useState(14); // Duración predeterminada: 14 días

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedBook) {
      const dueDate = dayjs().add(loanDuration, 'day').format('YYYY-MM-DD');
      onSubmit({ bookId: selectedBook, dueDate });
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Solicitar Préstamo
      </Typography>
      <Stack spacing={3} sx={{ mt: 2 }}>
        <TextField
          select
          label="Seleccionar Libro"
          value={selectedBook}
          onChange={(e) => setSelectedBook(e.target.value)}
          fullWidth
          required
        >
          {availableBooks.map((book) => (
            <MenuItem key={book.id} value={book.id}>
              {book.title} - {book.author} ({book.publishedYear})
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Duración del Préstamo"
          value={loanDuration}
          onChange={(e) => setLoanDuration(Number(e.target.value))}
          fullWidth
          required
        >
          <MenuItem value={7}>1 semana</MenuItem>
          <MenuItem value={14}>2 semanas</MenuItem>
          <MenuItem value={21}>3 semanas</MenuItem>
          <MenuItem value={30}>1 mes</MenuItem>
        </TextField>

        <Alert severity="info">
          Fecha estimada de devolución: {dayjs().add(loanDuration, 'day').format('DD/MM/YYYY')}
        </Alert>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button onClick={onCancel} color="secondary" sx={{ mr: 2 }}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" color="primary" disabled={!selectedBook}>
          Confirmar Préstamo
        </Button>
      </Box>
    </Box>
  );
};

export default LoanForm;