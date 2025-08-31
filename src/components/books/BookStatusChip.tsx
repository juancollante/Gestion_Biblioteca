// src/components/books/BookStatusChip.tsx
import { Chip } from '@mui/material';
import { BookStatus } from '../../types/bookTypes';

interface BookStatusChipProps {
  status: BookStatus;
}

const BookStatusChip: React.FC<BookStatusChipProps> = ({ status }) => {
  const getColor = () => {
    switch (status) {
      case 'Disponible': return 'success';
      case 'Prestado': return 'error';
      case 'Reservado': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Chip 
      label={status} 
      color={getColor()} 
      variant="outlined"
      size="medium"
    />
  );
};

export default BookStatusChip;