import { createTheme } from '@mui/material/styles';

// 🎨 Tema personalizado para Florería Eleganz
const theme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32', // Verde oscuro
      light: '#81C784', // Verde suave
      dark: '#1B5E20',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#81C784', // Verde suave
      light: '#C8E6C9',
      dark: '#66BB6A',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8F3E7', // Beige floral
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A1A', // Negro suave
      secondary: '#666666',
    },
    success: {
      main: '#2E7D32',
      light: '#81C784',
    },
  },
  typography: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: '3em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.8em',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none', // Sin mayúsculas automáticas
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '12px 24px',
          fontSize: '16px',
          boxShadow: '0 4px 12px rgba(46, 125, 50, 0.3)',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(46, 125, 50, 0.4)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          '&:hover': {
            transform: 'translateY(-8px) scale(1.02)',
            boxShadow: '0 12px 40px rgba(46, 125, 50, 0.25)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.02)',
            },
            '&.Mui-focused': {
              transform: 'scale(1.02)',
              boxShadow: '0 4px 15px rgba(129, 199, 132, 0.3)',
            },
          },
        },
      },
    },
  },
});

export default theme;

