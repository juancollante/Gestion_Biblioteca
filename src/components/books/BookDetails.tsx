import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Divider,
  Button,
  Stack,
} from '@mui/material';
import {
  Category,
  CalendarToday,
  LibraryBooks,
  Person,
  Bookmark,
} from '@mui/icons-material';
import { Book } from '../../types/bookTypes';
import BookStatusChip from './BookStatusChip';

interface BookDetailsProps {
  book: Book;
  onLoan?: () => void;
  onReserve?: () => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, onLoan, onReserve }) => {
  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Grid container spacing={4}>
        {/* Portada del libro */}
        <Grid item xs={12} md={4}>
          <Box
            component="img"
            src={book.imageUrl || '/default-book.jpg'}
            alt={book.title}
            sx={{
              maxWidth: '100%',
              height: 'auto',
              maxHeight: 400,
              borderRadius: 1,
            }}
          />
          <Box sx={{ mt: 2 }}>
            <BookStatusChip status={book.status} />
          </Box>
        </Grid>

        {/* Información del libro */}
        <Grid item xs={12} md={8}>
          <Typography variant="h3" component="h1" gutterBottom>
            {book.title}
          </Typography>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            {book.author}
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            <Chip icon={<Category />} label={book.genre} variant="outlined" />
            <Chip icon={<CalendarToday />} label={book.publishedYear} variant="outlined" />
            <Chip icon={<LibraryBooks />} label={book.publisher || 'N/A'} variant="outlined" />
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" gutterBottom>
            Descripción
          </Typography>
          <Typography paragraph>
            {book.description || 'No hay descripción disponible para este libro.'}
          </Typography>

          {book.isbn && (
            <Typography variant="body2" color="text.secondary">
              <strong>ISBN:</strong> {book.isbn}
            </Typography>
          )}

          {/* Acciones */}
          <Box sx={{ mt: 4 }}>
            {book.status === 'Disponible' && onLoan && (
              <Button
                variant="contained"
                size="large"
                onClick={onLoan}
                sx={{ mr: 2 }}
              >
                Solicitar Préstamo
              </Button>
            )}
            {book.status !== 'Disponible' && onReserve && (
              <Button
                variant="outlined"
                color="secondary"
                size="large"
                onClick={onReserve}
                startIcon={<Bookmark />}
              >
                Reservar
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default BookDetails;