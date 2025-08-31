import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Book } from '../../types/bookTypes';
import bookService from '../../services/bookService';

interface BookState {
  books: Book[];
  selectedBook: Book | null;
  loading: boolean;
  error: string | null;
}

const initialState: BookState = {
  books: [],
  selectedBook: null,
  loading: false,
  error: null,
};

// Thunks para operaciones asíncronas
export const fetchBooks = createAsyncThunk('books/fetchBooks', async (_, { rejectWithValue }) => {
  try {
    return await bookService.getBooks();
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchBookById = createAsyncThunk('books/fetchBookById', async (id: string, { rejectWithValue }) => {
  try {
    return await bookService.getBookById(id);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const createBook = createAsyncThunk('books/createBook', async (bookData: Partial<Book>, { rejectWithValue }) => {
  try {
    return await bookService.createBook(bookData);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const updateBook = createAsyncThunk('books/updateBook', async ({ id, bookData }: { id: string; bookData: Partial<Book> }, { rejectWithValue }) => {
  try {
    return await bookService.updateBook(id, bookData);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const deleteBook = createAsyncThunk('books/deleteBook', async (id: string, { rejectWithValue }) => {
  try {
    await bookService.deleteBook(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchAvailableBooks = createAsyncThunk('books/fetchAvailableBooks', async (_, { rejectWithValue }) => {
  try {
    // Suponiendo que tu API tiene un endpoint para libros disponibles
    const books = await bookService.getBooks();
    return books.filter((book) => book.status === 'Disponible');
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

// Slice
const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch books
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch book by ID
      .addCase(fetchBookById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBook = action.payload;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create book
      .addCase(createBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books.push(action.payload);
      })
      .addCase(createBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update book
      .addCase(updateBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.books.findIndex((book) => book.id === action.payload.id);
        if (index !== -1) {
          state.books[index] = action.payload;
        }
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete book
      .addCase(deleteBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false;
        state.books = state.books.filter((book) => book.id !== action.payload);
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch available books
      .addCase(fetchAvailableBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailableBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload;
      })
      .addCase(fetchAvailableBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default bookSlice.reducer;