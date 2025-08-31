// src/assets/styles/theme.ts
import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Paleta de colores institucional
const baseTheme = createTheme({
  palette: {
    primary: {
      main: '#2A5CAA', // Azul institucional
      light: '#5D8AD2',
      dark: '#003383',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4A4A4A', // Gris neutro
      light: '#777777',
      dark: '#1E1E1E',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#28A745', // Verde para acciones positivas
      light: '#64DD5B',
      dark: '#007518',
    },
    background: {
      default: '#FFFFFF', // Fondo blanco
      paper: '#F5F5F5',
    },
    text: {
      primary: '#212121',
      secondary: '#4A4A4A',
      disabled: '#9E9E9E',
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
    },
    h2: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.25rem',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
});

// Habilita tamaños de fuente responsivos
const theme = responsiveFontSizes(baseTheme);

export default theme;