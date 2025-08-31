// src/pages/ReturnPage.tsx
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
  Chip,
  Divider,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack
} from '@mui/material';
import {
  Book as BookIcon,
  CheckCircle,
  ArrowBack,
  Search,
  Undo
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchActiveLoans, returnLoan } from '../store/slices/loanSlice';
import dayjs from 'dayjs';

const ReturnPage = () => {
  const dispatch = useAppDispatch();
  const { loans, loading, error } = useAppSelector((state) => state.loans);
  const [selectedLoan, setSelectedLoan] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchActiveLoans());
  }, [dispatch]);

  const handleOpenDialog = (loanId: string) => {
    setSelectedLoan(loanId);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedLoan(null);
  };

  const handleReturn = () => {
    if (selectedLoan) {
      dispatch(returnLoan(selectedLoan)).then(() => {
        setSuccessMessage('Libro devuelto con éxito');
        setTimeout(() => setSuccessMessage(''), 5000);
        dispatch(fetchActiveLoans());
        handleCloseDialog();
      });
    }
  };

  const filteredLoans = loans.filter(
    (loan) =>
      loan.status === 'Activo' &&
      (
        loan.book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loan.book.author.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Encabezado */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          <Undo sx={{ verticalAlign: 'middle', mr: 2 }} />
          Devolución de Libros
        </Typography>
        <Button
          component={Link}
          to="/loans"
          variant="outlined"
          startIcon={<ArrowBack />}
        >
          Volver a Préstamos
        </Button>
      </Box>

      {/* Mensajes de estado */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }} icon={<CheckCircle />}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Buscador */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          variant="outlined"
          label="Buscar libro por título o autor"
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
          }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Paper>

      {/* Lista de préstamos activos */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Préstamos Activos
        </Typography>
        <Divider sx={{ mb: 3 }} />

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : filteredLoans.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Libro</TableCell>
                  <TableCell>Fecha Préstamo</TableCell>
                  <TableCell>Fecha Devolución</TableCell>
                  <TableCell>Estado</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredLoans.map((loan) => {
                  const daysRemaining = dayjs(loan.dueDate).diff(dayjs(), 'day');
                  const isOverdue = daysRemaining < 0;

                  return (
                    <TableRow key={loan.id} hover>
                      <TableCell>
                        <Typography fontWeight="500">{loan.book.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {loan.book.author}
                        </Typography>
                        <Typography variant="body2">
                          ISBN: {loan.book.isbn || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {dayjs(loan.loanDate).format('DD/MM/YYYY')}
                      </TableCell>
                      <TableCell>
                        {dayjs(loan.dueDate).format('DD/MM/YYYY')}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={isOverdue ? 
                            `Vencido hace ${Math.abs(daysRemaining)} días` : 
                            `${daysRemaining} días restantes`}
                          color={isOverdue ? 'error' : daysRemaining <= 3 ? 'warning' : 'success'}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          color={isOverdue ? 'error' : 'primary'}
                          size="small"
                          onClick={() => handleOpenDialog(loan.id)}
                          startIcon={<Undo />}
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
              {searchTerm ? 
                'No se encontraron préstamos que coincidan con la búsqueda' : 
                'No tienes préstamos activos para devolver'}
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Diálogo de confirmación */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirmar Devolución</DialogTitle>
        <DialogContent>
          {selectedLoan && (
            <>
              <Typography sx={{ mb: 2 }}>
                ¿Estás seguro que deseas registrar la devolución de este libro?
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                <Typography>
                  <strong>Libro:</strong> {
                    loans.find(l => l.id === selectedLoan)?.book.title
                  }
                </Typography>
                <Typography>
                  <strong>Fecha de préstamo:</strong> {
                    dayjs(loans.find(l => l.id === selectedLoan)?.loanDate)
                      .format('DD/MM/YYYY')
                  }
                </Typography>
                <Typography>
                  <strong>Fecha de devolución:</strong> {
                    dayjs().format('DD/MM/YYYY')
                  }
                </Typography>
              </Stack>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button 
            onClick={handleReturn} 
            variant="contained" 
            color="primary"
            autoFocus
          >
            Confirmar Devolución
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ReturnPage;