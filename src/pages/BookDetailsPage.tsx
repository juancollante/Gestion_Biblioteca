// src/pages/BookDetailPage.tsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Box, 
  Button, 
  Container, 
  Typography, 
  Grid, 
  Paper, 
  Chip,
  Divider,
  Stack,
  CircularProgress,
  Alert,
  Breadcrumbs,
  Link as MuiLink
} from '@mui/material';
import { 
  Book as BookIcon,
  CalendarToday,
  Person,
  Category,
  LibraryBooks,
  ArrowBack,
  Bookmark,
  CheckCircle,
  Warning
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchBookById } from '../store/slices/bookSlice';
import BookStatusChip from '../components/books/BookStatusChip';

const BookDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selectedBook: book, loading, error } = useAppSelector((state) => state.books);
  const [reserved, setReserved] = useState(false);
  const [loanSuccess, setLoanSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchBookById(id));
    }
  }, [id, dispatch]);

  const handleReserve = () => {
    // Lógica para reservar el libro
    setReserved(true);
    setTimeout(() => setReserved(false), 5000);
  };

  const handleLoan = () => {
    // Lógica para préstamo del libro
    setLoanSuccess(true);
    setTimeout(() => setLoanSuccess(false), 5000);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Button 
          component={Link} 
          to="/catalog" 
          startIcon={<ArrowBack />}
          sx={{ mt: 2 }}
        >
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  if (!book) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="warning">Libro no encontrado</Alert>
        <Button 
          component={Link} 
          to="/catalog" 
          startIcon={<ArrowBack />}
          sx={{ mt: 2 }}
        >
          Volver al catálogo
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
        <MuiLink component={Link} to="/" color="inherit">
          Inicio
        </MuiLink>
        <MuiLink component={Link} to="/catalog" color="inherit">
          Catálogo
        </MuiLink>
        <Typography color="text.primary">{book.title}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Portada del libro */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
            <Box
              component="img"
              src={book.imageUrl || '/default-book.jpg'}
              alt={book.title}
              sx={{ 
                maxWidth: '100%', 
                height: 'auto',
                maxHeight: 400,
                borderRadius: 1
              }}
            />
            <Box sx={{ mt: 2 }}>
              <BookStatusChip status={book.status} />
            </Box>
          </Paper>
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
            <Chip 
              icon={<Category />} 
              label={book.genre} 
              variant="outlined" 
            />
            <Chip 
              icon={<CalendarToday />} 
              label={book.publishedYear} 
              variant="outlined" 
            />
            <Chip 
              icon={<LibraryBooks />} 
              label={book.publisher} 
              variant="outlined" 
            />
          </Stack>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>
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
            {loanSuccess && (
              <Alert 
                severity="success" 
                icon={<CheckCircle />}
                sx={{ mb: 2 }}
              >
                Préstamo solicitado con éxito. Recibirás una confirmación por correo.
              </Alert>
            )}

            {reserved && (
              <Alert 
                severity="info" 
                icon={<Bookmark />}
                sx={{ mb: 2 }}
              >
                Libro reservado. Te notificaremos cuando esté disponible.
              </Alert>
            )}

            {book.status === 'Disponible' ? (
              <Button
                variant="contained"
                size="large"
                onClick={handleLoan}
                sx={{ mr: 2 }}
              >
                Solicitar Préstamo
              </Button>
            ) : (
              <Button
                variant="outlined"
                color="secondary"
                size="large"
                onClick={handleReserve}
                sx={{ mr: 2 }}
                startIcon={<Bookmark />}
              >
                Reservar
              </Button>
            )}

            <Button
              component={Link}
              to="/catalog"
              variant="text"
              size="large"
              startIcon={<ArrowBack />}
            >
              Volver al catálogo
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Información adicional */}
      <Paper elevation={0} sx={{ p: 3, mt: 4, backgroundColor: 'background.paper' }}>
        <Typography variant="h5" gutterBottom>
          Detalles adicionales
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="body1">
              <strong><Person sx={{ verticalAlign: 'middle', mr: 1 }} /> Autor:</strong> {book.author}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              <strong><Category sx={{ verticalAlign: 'middle', mr: 1 }} /> Género:</strong> {book.genre}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="body1">
              <strong><LibraryBooks sx={{ verticalAlign: 'middle', mr: 1 }} /> Editorial:</strong> {book.publisher}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1 }}>
              <strong><CalendarToday sx={{ verticalAlign: 'middle', mr: 1 }} /> Año:</strong> {book.publishedYear}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default BookDetailPage;