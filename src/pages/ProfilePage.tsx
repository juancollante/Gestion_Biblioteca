// src/pages/ProfilePage.tsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Avatar,
  Divider,
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  useTheme,
  Grid // <-- AGREGA ESTA LÍNEA
} from '@mui/material';
import {
  Person,
  Book,
  History,
  Settings,
  Edit,
  Email,
  Phone,
  LocationOn,
  CalendarToday,
  CheckCircle,
  Warning
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { updateUserProfile } from '../store/slices/authSlice';
import { fetchUserLoans } from '../store/slices/loanSlice';
import dayjs from 'dayjs';

const ProfilePage = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const { user, loading, error } = useAppSelector((state) => state.auth);
  const { loans } = useAppSelector((state) => state.loans);
  const [activeTab, setActiveTab] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (user) {
      dispatch(fetchUserLoans(user.id));
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [dispatch, user]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = () => {
    dispatch(updateUserProfile(formData)).then(() => {
      setSuccessMessage('Perfil actualizado con éxito');
      setTimeout(() => setSuccessMessage(''), 5000);
      setEditMode(false);
    });
  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const activeLoans = loans.filter(loan => loan.status === 'Activo');
  const pastLoans = loans.filter(loan => loan.status !== 'Activo');

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Encabezado */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          <Person sx={{ verticalAlign: 'middle', mr: 2 }} />
          Mi Perfil
        </Typography>
        <Button
          variant="contained"
          startIcon={<Edit />}
          onClick={handleEditClick}
          disabled={editMode}
        >
          Editar Perfil
        </Button>
      </Box>

      {/* Mensajes de estado */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }} icon={<CheckCircle />}>
          {successMessage}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Contenido principal */}
      <Grid container spacing={4}>
        {/* Columna izquierda - Información del usuario */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                fontSize: 48,
                bgcolor: theme.palette.primary.main,
                mb: 3,
                mx: 'auto'
              }}
            >
              {user.name.charAt(0).toUpperCase()}
            </Avatar>

            {editMode ? (
              <>
                <TextField
                  fullWidth
                  label="Nombre"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                  type="email"
                />
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Dirección"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  multiline
                  rows={3}
                  sx={{ mb: 3 }}
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button
                    variant="outlined"
                    onClick={handleCancelEdit}
                    color="secondary"
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Guardar Cambios'}
                  </Button>
                </Box>
              </>
            ) : (
              <>
                <Typography variant="h5" gutterBottom>
                  {user.name}
                </Typography>
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  {user.role === 'librarian' ? 'Bibliotecario' : 'Usuario'}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ textAlign: 'left' }}>
                  <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                    <Email sx={{ mr: 1, color: 'action.active' }} /> {user.email}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                    <Phone sx={{ mr: 1, color: 'action.active' }} /> 
                    {user.phone || 'No especificado'}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ mr: 1, color: 'action.active' }} /> 
                    {user.address || 'No especificada'}
                  </Typography>
                  <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}>
                    <CalendarToday sx={{ mr: 1, color: 'action.active' }} /> 
                    Miembro desde: {dayjs(user.registrationDate).format('DD/MM/YYYY')}
                  </Typography>
                </Box>

                {user.role === 'librarian' && (
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{ mt: 3 }}
                    component={Link}
                    to="/admin/books"
                  >
                    Panel de Bibliotecario
                  </Button>
                )}
              </>
            )}
          </Paper>
        </Grid>

        {/* Columna derecha - Contenido dinámico */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3}>
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              <Tab label="Préstamos Activos" icon={<Book />} />
              <Tab label="Historial" icon={<History />} />
              <Tab label="Configuración" icon={<Settings />} />
            </Tabs>

            <Box sx={{ p: 3 }}>
              {activeTab === 0 && (
                <>
                  <Typography variant="h6" gutterBottom>
                    Préstamos Activos ({activeLoans.length})
                  </Typography>
                  {activeLoans.length > 0 ? (
                    <List>
                      {activeLoans.map((loan) => (
                        <ListItem 
                          key={loan.id} 
                          divider
                          secondaryAction={
                            <Chip
                              label={`Vence: ${dayjs(loan.dueDate).format('DD/MM/YYYY')}`}
                              color={dayjs(loan.dueDate).isBefore(dayjs()) ? 'error' : 'warning'}
                            />
                          }
                        >
                          <ListItemAvatar>
                            <Book sx={{ fontSize: 40, color: 'action.active' }} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={loan.book.title}
                            secondary={`Autor: ${loan.book.author} | Fecha préstamo: ${dayjs(loan.loanDate).format('DD/MM/YYYY')}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        No tienes préstamos activos actualmente
                      </Typography>
                      <Button
                        component={Link}
                        to="/catalog"
                        variant="text"
                        sx={{ mt: 2 }}
                      >
                        Explorar catálogo
                      </Button>
                    </Box>
                  )}
                </>
              )}

              {activeTab === 1 && (
                <>
                  <Typography variant="h6" gutterBottom>
                    Historial de Préstamos ({pastLoans.length})
                  </Typography>
                  {pastLoans.length > 0 ? (
                    <List>
                      {pastLoans.map((loan) => (
                        <ListItem 
                          key={loan.id} 
                          divider
                          secondaryAction={
                            <Chip
                              label={loan.status === 'Completado' ? 'Devuelto' : 'Retrasado'}
                              color={loan.status === 'Completado' ? 'success' : 'error'}
                              size="small"
                            />
                          }
                        >
                          <ListItemAvatar>
                            <History sx={{ fontSize: 40, color: 'action.active' }} />
                          </ListItemAvatar>
                          <ListItemText
                            primary={loan.book.title}
                            secondary={`Autor: ${loan.book.author} | ${dayjs(loan.loanDate).format('DD/MM/YYYY')} - ${loan.returnDate ? dayjs(loan.returnDate).format('DD/MM/YYYY') : 'No devuelto'}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        No hay préstamos en tu historial
                      </Typography>
                    </Box>
                  )}
                </>
              )}

              {activeTab === 2 && (
                <>
                  <Typography variant="h6" gutterBottom>
                    Configuración de la cuenta
                  </Typography>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body1" gutterBottom>
                      Notificaciones por correo electrónico
                    </Typography>
                    <Button variant="outlined" sx={{ mr: 2 }}>
                      Activar
                    </Button>
                    <Button variant="outlined" color="secondary">
                      Desactivar
                    </Button>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Box>
                    <Typography variant="body1" gutterBottom>
                      Cambiar contraseña
                    </Typography>
                    <Button variant="outlined" sx={{ mr: 2 }} onClick={handleOpenDialog}>
                      Solicitar cambio
                    </Button>
                  </Box>
                  <Divider sx={{ my: 2 }} />
                  <Box>
                    <Typography variant="body1" gutterBottom color="error">
                      Zona peligrosa
                    </Typography>
                    <Button variant="outlined" color="error">
                      Eliminar cuenta
                    </Button>
                  </Box>
                </>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Diálogo para cambiar contraseña */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Cambiar contraseña</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>
            Se enviará un enlace a tu correo electrónico para cambiar tu contraseña.
          </Typography>
          <TextField
            fullWidth
            label="Correo electrónico"
            value={user.email}
            disabled
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button 
            onClick={handleCloseDialog} 
            variant="contained"
            color="primary"
          >
            Enviar enlace
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProfilePage;