// src/components/common/Footer.tsx
import React from 'react';
import { Box, Container, Grid, Link, Typography, useTheme } from '@mui/material';
import { Facebook, Twitter, Instagram, Email, Phone } from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        py: 4,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Columna 1: Información de contacto */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Email sx={{ mr: 1 }} />
              <Link href="mailto:contacto@biblioteca.com" color="inherit" underline="hover">
                contacto@biblioteca.com
              </Link>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Phone sx={{ mr: 1 }} />
              <Link href="tel:+1234567890" color="inherit" underline="hover">
                +1 (234) 567-890
              </Link>
            </Box>
          </Grid>

          {/* Columna 2: Horario */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Horario
            </Typography>
            <Typography>Lunes a Viernes: 9am - 8pm</Typography>
            <Typography>Sábados: 10am - 6pm</Typography>
            <Typography>Domingos: Cerrado</Typography>
          </Grid>

          {/* Columna 3: Enlaces rápidos */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Enlaces
            </Typography>
            <Link href="/catalog" color="inherit" underline="hover" display="block">
              Catálogo
            </Link>
            <Link href="/loans" color="inherit" underline="hover" display="block">
              Préstamos
            </Link>
            <Link href="/profile" color="inherit" underline="hover" display="block">
              Mi Perfil
            </Link>
            <Link href="/login" color="inherit" underline="hover" display="block">
              Acceso Bibliotecarios
            </Link>
          </Grid>

          {/* Columna 4: Redes sociales */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Síguenos
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Link href="https://facebook.com" color="inherit">
                <Facebook fontSize="large" />
              </Link>
              <Link href="https://twitter.com" color="inherit">
                <Twitter fontSize="large" />
              </Link>
              <Link href="https://instagram.com" color="inherit">
                <Instagram fontSize="large" />
              </Link>
            </Box>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Box
          sx={{
            borderTop: `1px solid ${theme.palette.primary.light}`,
            pt: 3,
            mt: 3,
            textAlign: 'center',
          }}
        >
          <Typography variant="body2">
            © {currentYear} Biblioteca Municipal. Todos los derechos reservados.
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Desarrollado por el equipo de Tecnología SENA
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;