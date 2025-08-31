import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../../store/store';
import { fetchBooks, createBook, updateBook, deleteBook } from '../../store/slices/bookSlice';
import { Genre, BookStatus } from '../../types/bookTypes'; // Importación de los tipos Genre y BookStatus

const BookManagementPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { books, loading, error } = useAppSelector((state) => state.books);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingBook, setEditingBook] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    publishedYear: '',
    status: 'Disponible',
  });

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleOpenDialog = (book: any | null = null) => {
    setEditingBook(book);
    setFormData(
      book || {
        title: '',
        author: '',
        genre: '',
        publishedYear: '',
        status: 'Disponible',
      }
    );
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingBook(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'genre' ? (value as Genre) : value, // Convertir a `Genre` si es `genre`
    }));
  };

  const handleSubmit = async () => {
    const bookData = {
      ...formData,
      genre: formData.genre as Genre, // Convertir a `Genre`
      status: formData.status as BookStatus, // Convertir a `BookStatus`
      publishedYear: Number(formData.publishedYear), // Convertir a número
    };

    if (editingBook) {
      await dispatch(updateBook({ ...editingBook, ...bookData }));
    } else {
      await dispatch(createBook(bookData));
    }
    dispatch(fetchBooks());
    handleCloseDialog();
  };

  const handleDelete = async (bookId: string) => {
    await dispatch(deleteBook(bookId));
    dispatch(fetchBooks());
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Gestión de Libros
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Nuevo Libro
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper elevation={3} sx={{ p: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Título</TableCell>
                  <TableCell>Autor</TableCell>
                  <TableCell>Género</TableCell>
                  <TableCell>Año</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {books.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell>{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>{book.genre}</TableCell>
                    <TableCell>{book.publishedYear}</TableCell>
                    <TableCell>{book.status}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<Edit />}
                          onClick={() => handleOpenDialog(book)}
                        >
                          Editar
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          color="error"
                          startIcon={<Delete />}
                          onClick={() => handleDelete(book.id)}
                        >
                          Eliminar
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{editingBook ? 'Editar Libro' : 'Nuevo Libro'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="Título"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              fullWidth
            />
            <TextField
              label="Autor"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              fullWidth
            />
            <TextField
              label="Género"
              name="genre"
              value={formData.genre}
              onChange={handleInputChange}
              fullWidth
            />
            <TextField
              label="Año de Publicación"
              name="publishedYear"
              value={formData.publishedYear}
              onChange={handleInputChange}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingBook ? 'Guardar Cambios' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default BookManagementPage;