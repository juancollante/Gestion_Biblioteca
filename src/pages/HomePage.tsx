// src/pages/HomePage.tsx
import React from 'react';
import { 
  Box, 
  Button, 
  Container, 
  Grid, 
  Typography, 
  useTheme,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Chip
} from '@mui/material';
import { 
  Book, 
  Event, 
  People, 
  LibraryBooks,
  Search,
  ArrowForward
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const theme = useTheme();

  const features = [
    {
      icon: <Book fontSize="large" color="primary" />,
      title: "Amplio Catálogo",
      description: "Explora miles de libros en diferentes categorías y géneros"
    },
    {
      icon: <Event fontSize="large" color="primary" />,
      title: "Préstamos Fáciles",
      description: "Reserva y gestiona tus préstamos en línea"
    },
    {
      icon: <People fontSize="large" color="primary" />,
      title: "Comunidad",
      description: "Accede a eventos y clubes de lectura"
    },
    {
      icon: <LibraryBooks fontSize="large" color="primary" />,
      title: "Recursos Digitales",
      description: "Libros electrónicos y audiolibros disponibles"
    }
  ];

  const popularBooks = [
    {
      id: 1,
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      cover: "/book1.jpg",
      status: "Disponible"
    },
    {
      id: 2,
      title: "1984",
      author: "George Orwell",
      cover: "/book2.jpg",
      status: "Disponible"
    },
    {
      id: 3,
      title: "El Principito",
      author: "Antoine de Saint-Exupéry",
      cover: "/book3.jpg",
      status: "Prestado"
    }
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Hero Banner */}
      <Box 
        sx={{
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom
            sx={{ fontWeight: 700 }}
          >
            Bienvenido a la Biblioteca Municipal
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ mb: 4 }}>
            Descubre un mundo de conocimiento y aventuras literarias
          </Typography>
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2}
            justifyContent="center"
          >
            <Button 
              variant="contained" 
              color="secondary" 
              size="large"
              component={Link}
              to="/catalog"
              endIcon={<Search />}
            >
              Buscar Libros
            </Button>
            <Button 
              variant="outlined" 
              color="inherit"
              size="large"
              component={Link}
              to="/login"
              endIcon={<ArrowForward />}
            >
              Acceso Usuarios
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          gutterBottom 
          sx={{ 
            textAlign: 'center',
            fontWeight: 600,
            mb: 5
          }}
        >
          Nuestros Servicios
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 3,
                  border: `1px solid ${theme.palette.primary.light}`
                }}
              >
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {feature.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Popular Books Section */}
      <Box sx={{ backgroundColor: theme.palette.background.paper, py: 6 }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h4" 
            component="h2" 
            gutterBottom 
            sx={{ 
              fontWeight: 600,
              mb: 5
            }}
          >
            Libros Populares
          </Typography>
          <Grid container spacing={4}>
            {popularBooks.map((book) => (
              <Grid item xs={12} sm={4} key={book.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s',
                    '&:hover': {
                      transform: 'translateY(-5px)'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={book.cover}
                    alt={book.title}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h3">
                      {book.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {book.author}
                    </Typography>
                    <Chip 
                      label={book.status} 
                      color={book.status === 'Disponible' ? 'success' : 'error'} 
                      size="small"
                    />
                  </CardContent>
                  <Box sx={{ p: 2 }}>
                    <Button
                      size="small"
                      color="primary"
                      component={Link}
                      to={`/books/${book.id}`}
                      fullWidth
                    >
                      Ver Detalles
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="outlined" 
              color="primary"
              size="large"
              component={Link}
              to="/catalog"
              endIcon={<ArrowForward />}
            >
              Ver Catálogo Completo
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Call to Action */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
          ¿Aún no tienes una cuenta?
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Regístrate ahora para acceder a todos nuestros servicios y disfrutar de préstamos ilimitados
        </Typography>
        <Button 
          variant="contained" 
          color="primary"
          size="large"
          component={Link}
          to="/register"
        >
          Registrarse
        </Button>
      </Container>
    </Box>
  );
};

export default HomePage;