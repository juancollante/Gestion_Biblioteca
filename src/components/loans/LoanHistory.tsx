import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from '@mui/material';
import { Loan } from '../../types/loanTypes';
import dayjs from 'dayjs';

interface LoanHistoryProps {
  loans: Loan[];
}

const LoanHistory: React.FC<LoanHistoryProps> = ({ loans }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Historial de Préstamos
      </Typography>
      <Paper elevation={3} sx={{ p: 3 }}>
        {loans.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Título del Libro</TableCell>
                  <TableCell>Autor</TableCell>
                  <TableCell>Fecha de Préstamo</TableCell>
                  <TableCell>Fecha de Devolución</TableCell>
                  <TableCell>Estado</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loans.map((loan) => (
                  <TableRow key={loan.id}>
                    <TableCell>
                      <Typography fontWeight="500">{loan.book.title}</Typography>
                    </TableCell>
                    <TableCell>{loan.book.author}</TableCell>
                    <TableCell>{dayjs(loan.loanDate).format('DD/MM/YYYY')}</TableCell>
                    <TableCell>
                      {loan.returnDate
                        ? dayjs(loan.returnDate).format('DD/MM/YYYY')
                        : 'No devuelto'}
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
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No hay préstamos en tu historial.
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default LoanHistory;