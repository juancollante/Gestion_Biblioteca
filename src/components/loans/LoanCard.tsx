import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import { Loan } from '../../types/loanTypes';
import dayjs from 'dayjs';

interface LoanCardProps {
  loan: Loan;
  onReturn?: (loanId: string) => void;
}

const LoanCard: React.FC<LoanCardProps> = ({ loan, onReturn }) => {
  const daysRemaining = dayjs(loan.dueDate).diff(dayjs(), 'day');
  const isOverdue = daysRemaining < 0;

  return (
    <Card elevation={3} sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {loan.book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Autor: {loan.book.author}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Fecha de préstamo: {dayjs(loan.loanDate).format('DD/MM/YYYY')}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Fecha de devolución: {dayjs(loan.dueDate).format('DD/MM/YYYY')}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Chip
            label={
              isOverdue
                ? `Vencido hace ${Math.abs(daysRemaining)} días`
                : `${daysRemaining} días restantes`
            }
            color={isOverdue ? 'error' : daysRemaining <= 3 ? 'warning' : 'success'}
            variant="outlined"
          />
        </Box>
        {onReturn && (
          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              color={isOverdue ? 'error' : 'primary'}
              onClick={() => onReturn(loan.id)}
            >
              Devolver
            </Button>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default LoanCard;