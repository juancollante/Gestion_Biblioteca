import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  MenuItem,
} from '@mui/material';
import { Book, BookStatus } from '../../types/bookTypes';

interface BookFormProps {
  initialData?: Partial<Book>;
  onSubmit: (data: Partial<Book>) => void;
  onCancel: () => void;
}

const BookForm: React.FC<BookFormProps> = ({ initialData = {}, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Book>>({
    title: '',
    author: '',
    genre: undefined,
    publishedYear: undefined,
    status: 'Disponible',
    ...initialData,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {initialData?.id ? 'Editar Libro' : 'Nuevo Libro'}
      </Typography>
      <Stack spacing={2}>
        <TextField
          label="Título"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          fullWidth
          required
        />
        <TextField
          label="Autor"
          name="author"
          value={formData.author}
          onChange={handleInputChange}
          fullWidth
          required
        />
        <TextField
          label="Género"
          name="genre"
          value={formData.genre}
          onChange={handleInputChange}
          fullWidth
          required
        />
        <TextField
          label="Año de Publicación"
          name="publishedYear"
          type="number"
          value={formData.publishedYear}
          onChange={handleInputChange}
          fullWidth
          required
        />
        <TextField
          select
          label="Estado"
          name="status"
          value={formData.status}
          onChange={handleInputChange}
          fullWidth
          required
        >
          {(['Disponible', 'Prestado', 'Reservado'] as BookStatus[]).map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button onClick={onCancel} color="secondary" sx={{ mr: 2 }}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" color="primary">
          {initialData?.id ? 'Guardar Cambios' : 'Crear'}
        </Button>
      </Box>
    </Box>
  );
};

export default BookForm;