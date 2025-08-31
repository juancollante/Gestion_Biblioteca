import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchBooks } from '../store/slices/bookSlice';
import BookCard from '../components/books/BookCard';
import BookSearch from '../components/books/BookSearch';
import { Container, Grid, Typography } from '@mui/material';

const CatalogPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { books, loading, error } = useAppSelector((state) => state.books);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  const handleSearch = (query: string) => {
    setSearchTerm(query);
  };

  const filteredBooks = books.filter(
    (book: any) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" component="h1" gutterBottom>
        Catálogo de Libros
      </Typography>
      <BookSearch onSearch={handleSearch} />
      <Grid container spacing={3}>
        {filteredBooks.map((book: any) => (
          <Grid item key={book.id} xs={12} sm={6} md={4}>
            <BookCard book={book} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default CatalogPage;