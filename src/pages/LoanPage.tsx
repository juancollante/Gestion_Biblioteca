// src/pages/LoanPage.tsx
import React, { useEffect } from 'react';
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
  Chip,
  Divider,
  Stack,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem
} from '@mui/material';
import {
  Book as BookIcon,
  CalendarToday,
  CheckCircle,
  Warning,
  Add,
  ArrowBack,
  History
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchLoans, createLoan, returnLoan } from '../store/slices/loanSlice';
import dayjs from 'dayjs';

const LoanPage = () => {
  const dispatch = useAppDispatch();
  const { books } = useAppSelector((state: any) => state.books);
  const { loans, loading, error } = useAppSelector((state: any) => state.loans);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [selectedBook, setSelectedBook] = React.useState('');
  const [loanDuration, setLoanDuration] = React.useState(14);
  const [successMessage, setSuccessMessage] = React.useState('');

  useEffect(() => {
    dispatch(fetchLoans());
    // Si tienes un fetchBooks, puedes llamarlo aquí también
    // dispatch(fetchBooks());
  }, [dispatch]);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBook('');
  };

  const handleLoanSubmit = () => {
    if (selectedBook) {
      dispatch(createLoan({
        bookId: selectedBook,
        dueDate: dayjs().add(loanDuration, 'day').format('YYYY-MM-DD')
      })).then(() => {
        setSuccessMessage('Préstamo registrado con éxito');
        setTimeout(() => setSuccessMessage(''), 5000);
        dispatch(fetchLoans());
        handleCloseDialog();
      });
    }
  };

  const handleReturn = (loanId: string) => {
    dispatch(returnLoan(loanId)).then(() => {
      setSuccessMessage('Devolución registrada con éxito');
      setTimeout(() => setSuccessMessage(''), 5000);
      dispatch(fetchLoans());
    });
  };

  // Filtra los libros disponibles directamente aquí
  const availableBooks = books ? books.filter((book: any) => book.status === 'Disponible') : [];

  const activeLoans = loans.filter((loan: any) => loan.status === 'Activo');
  const pastLoans = loans.filter((loan: any) => loan.status !== 'Activo');

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Encabezado y botón de acción */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          <BookIcon sx={{ verticalAlign: 'middle', mr: 2 }} />
          Gestión de Préstamos
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenDialog}
        >
          Nuevo Préstamo
        </Button>
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Préstamos activos */}
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <Warning color="warning" sx={{ mr: 1 }} /> Préstamos Activos
        </Typography>
        <Divider sx={{ mb: 3 }} />

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : activeLoans.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Título del Libro</TableCell>
                  <TableCell>Fecha de Préstamo</TableCell>
                  <TableCell>Fecha de Devolución</TableCell>
                  <TableCell>Días Restantes</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {activeLoans.map((loan: any) => {
                  const daysRemaining = dayjs(loan.dueDate).diff(dayjs(), 'day');
                  return (
                    <TableRow key={loan.id}>
                      <TableCell>
                        <Typography fontWeight="500">{loan.book.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {loan.book.author}
                        </Typography>
                      </TableCell>
                      <TableCell>{dayjs(loan.loanDate).format('DD/MM/YYYY')}</TableCell>
                      <TableCell>{dayjs(loan.dueDate).format('DD/MM/YYYY')}</TableCell>
                      <TableCell>
                        <Chip
                          label={`${daysRemaining} días`}
                          color={daysRemaining <= 3 ? 'error' : daysRemaining <= 7 ? 'warning' : 'success'}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outlined"
                          color="secondary"
                          size="small"
                          onClick={() => handleReturn(loan.id)}
                        >
                          Devolver
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No tienes préstamos activos actualmente
            </Typography>
            <Button
              variant="text"
              startIcon={<Add />}
              onClick={handleOpenDialog}
              sx={{ mt: 2 }}
            >
              Solicitar un préstamo
            </Button>
          </Box>
        )}
      </Paper>

      {/* Historial de préstamos */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <History color="action" sx={{ mr: 1 }} /> Historial de Préstamos
        </Typography>
        <Divider sx={{ mb: 3 }} />

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : pastLoans.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Título del Libro</TableCell>
                  <TableCell>Fecha de Préstamo</TableCell>
                  <TableCell>Fecha de Devolución</TableCell>
                  <TableCell>Estado</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pastLoans.map((loan: any) => (
                  <TableRow key={loan.id}>
                    <TableCell>
                      <Typography fontWeight="500">{loan.book.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {loan.book.author}
                      </Typography>
                    </TableCell>
                    <TableCell>{dayjs(loan.loanDate).format('DD/MM/YYYY')}</TableCell>
                    <TableCell>
                      {loan.returnDate ? dayjs(loan.returnDate).format('DD/MM/YYYY') : '-'}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={loan.status === 'Completado' ? 'Devuelto' : 'Retrasado'}
                        color={loan.status === 'Completado' ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No hay préstamos anteriores registrados
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Botón de volver */}
      <Box sx={{ mt: 4 }}>
        <Button
          component={Link}
          to="/catalog"
          startIcon={<ArrowBack />}
          variant="text"
        >
          Volver al catálogo
        </Button>
      </Box>

      {/* Diálogo para nuevo préstamo */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle>Solicitar Nuevo Préstamo</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField
              select
              label="Seleccionar Libro"
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
              fullWidth
            >
              {availableBooks.map((book: any) => (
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
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button
            onClick={handleLoanSubmit}
            variant="contained"
            disabled={!selectedBook}
          >
            Confirmar Préstamo
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default LoanPage;