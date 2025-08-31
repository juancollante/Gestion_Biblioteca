import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Box } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/library-logo.png';

const Navbar: React.FC = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: 'var(--primary-color)' }}>
      <Toolbar>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
            <img src={logo} alt="Library Logo" style={{ height: 40, marginRight: 10 }} />
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Biblioteca Municipal
            </Typography>
          </Link>
        </Box>

        {/* Navegación */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} to="/catalog">
            Catálogo
          </Button>
          <Button color="inherit" component={Link} to="/loans">
            Préstamos
          </Button>
          <Button color="inherit" component={Link} to="/profile">
            Mi Perfil
          </Button>
          <Button color="inherit" component={Link} to="/login">
            Iniciar Sesión
          </Button>
        </Box>

        {/* Menú móvil */}
        <IconButton edge="end" color="inherit" sx={{ display: { xs: 'block', md: 'none' } }}>
          <MenuIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;