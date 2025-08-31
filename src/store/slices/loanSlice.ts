import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Loan } from '../../types/loanTypes';
import loanService from '../../services/loanService';

interface LoanState {
  loans: Loan[];
  activeLoans: Loan[];
  completedLoans: Loan[];
  loading: boolean;
  error: string | null;
}

const initialState: LoanState = {
  loans: [],
  activeLoans: [],
  completedLoans: [],
  loading: false,
  error: null,
};

// Thunks para operaciones asíncronas
export const fetchLoans = createAsyncThunk('loans/fetchLoans', async (_, { rejectWithValue }) => {
  try {
    return await loanService.getLoans();
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchActiveLoans = createAsyncThunk('loans/fetchActiveLoans', async (_, { rejectWithValue }) => {
  try {
    return await loanService.getActiveLoans();
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const createLoan = createAsyncThunk(
  'loans/createLoan',
  async (loanData: { bookId: string; dueDate: string }, { rejectWithValue }) => {
    try {
      return await loanService.createLoan(loanData);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const returnLoan = createAsyncThunk('loans/returnLoan', async (loanId: string, { rejectWithValue }) => {
  try {
    // El servicio debe devolver el préstamo actualizado (devuelto)
    return await loanService.returnLoan(loanId);
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const fetchUserLoans = createAsyncThunk(
  'loans/fetchUserLoans',
  async (userId: string, { rejectWithValue }) => {
    try {
      // El servicio ya retorna Loan[]
      return await loanService.getLoansByUser(userId);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const loanSlice = createSlice({
  name: 'loans',
  initialState,
  reducers: {
    resetState: (state) => {
      state.loans = [];
      state.activeLoans = [];
      state.completedLoans = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch loans
      .addCase(fetchLoans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLoans.fulfilled, (state, action) => {
        state.loading = false;
        state.loans = action.payload;
        state.activeLoans = action.payload.filter((loan) => loan.status === 'Activo');
        state.completedLoans = action.payload.filter((loan) => loan.status !== 'Activo');
      })
      .addCase(fetchLoans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch active loans
      .addCase(fetchActiveLoans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveLoans.fulfilled, (state, action) => {
        state.loading = false;
        state.activeLoans = action.payload;
      })
      .addCase(fetchActiveLoans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create loan
      .addCase(createLoan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createLoan.fulfilled, (state, action) => {
        state.loading = false;
        state.loans.push(action.payload);
        if (action.payload.status === 'Activo') {
          state.activeLoans.push(action.payload);
        }
      })
      .addCase(createLoan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Return loan
      .addCase(returnLoan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(returnLoan.fulfilled, (state, action) => {
        state.loading = false;
        // El payload debe ser el préstamo actualizado (devuelto)
        state.loans = state.loans.map((loan) =>
          loan.id === action.payload.id ? action.payload : loan
        );
        state.activeLoans = state.activeLoans.filter((loan) => loan.id !== action.payload.id);
        state.completedLoans.push(action.payload);
      })
      .addCase(returnLoan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch user loans
      .addCase(fetchUserLoans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserLoans.fulfilled, (state, action) => {
        state.loading = false;
        state.loans = action.payload;
        state.activeLoans = action.payload.filter((loan) => loan.status === 'Activo');
        state.completedLoans = action.payload.filter((loan) => loan.status !== 'Activo');
      })
      .addCase(fetchUserLoans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetState } = loanSlice.actions;

export default loanSlice.reducer;