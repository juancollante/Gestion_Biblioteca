import React from 'react';
import { Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton, Badge } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import logo from '../../assets/images/logo.png';
import './Header.css';

const Header: React.FC = () => {
  return (
    <AppBar position="static" className="header">
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu">
          <MenuIcon />
        </IconButton>
        <Link to="/" className="logo-link">
          <img src={logo} alt="Library Logo" className="logo" />
          <Typography variant="h6" className="title">
            Biblioteca Municipal
          </Typography>
        </Link>
        <div className="nav-links">
          <Button color="inherit" component={Link} to="/catalog">
            Catálogo
          </Button>
          <Button color="inherit" component={Link} to="/loans">
            Préstamos
          </Button>
          <Button color="inherit" component={Link} to="/profile">
            Perfil
          </Button>
        </div>
        <IconButton color="inherit">
          <Badge badgeContent={4} color="secondary">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <Button color="inherit">Login</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;