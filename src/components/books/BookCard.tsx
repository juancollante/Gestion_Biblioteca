import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Chip } from '@mui/material';
import { Book } from '../../types/bookTypes';
import { Link } from 'react-router-dom';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <Card className="book-card">
      <CardMedia
        component="img"
        height="140"
        image={book.imageUrl || '/default-book.jpg'}
        alt={book.title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {book.author}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {book.publishedYear}
        </Typography>
        <Chip
          label={book.status}
          color={book.status === 'Disponible' ? 'success' : 'error'}
          size="small"
          sx={{ mt: 1 }}
        />
      </CardContent>
      <div className="card-actions">
        <Button
          size="small"
          component={Link}
          to={`/books/${book.id}`}
          variant="contained"
          color="primary"
        >
          Ver Detalles
        </Button>
      </div>
    </Card>
  );
};

export default BookCard;