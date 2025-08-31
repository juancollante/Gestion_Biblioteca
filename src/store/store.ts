import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import authReducer from './slices/authSlice';
import bookReducer from './slices/bookSlice';
import loanReducer from './slices/loanSlice';
import reportReducer from './slices/reportSlice';
import userReducer from './slices/userSlice';

// Configuración del store
export const store = configureStore({
  reducer: {
    auth: authReducer,
    books: bookReducer,
    loans: loanReducer,
    reports: reportReducer, // Agregar el reducer de reportes
    users: userReducer, // Agregar el reducer de usuarios
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Deshabilitar si usas datos no serializables como fechas
    }),
  devTools: process.env.NODE_ENV !== 'production', // Habilitar Redux DevTools solo en desarrollo
});

// Tipos para el estado y el dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Hooks personalizados para usar en componentes
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

