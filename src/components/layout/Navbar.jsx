import React from 'react';

// 1. Importamos los componentes de Material-UI que necesitamos
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

// 2. Importamos 'Link' de React Router para la navegación
// Lo renombramos a 'RouterLink' para evitar conflictos
import { Link as RouterLink } from 'react-router-dom';

const Navbar = () => {
  return (
    // 'AppBar' es el contenedor principal de la barra
    <AppBar position="static">
      {/* 'Toolbar' ayuda a alinear los elementos horizontalmente */}
      <Toolbar>
        {/* Usamos un Box para agrupar el ícono y el título */}
        <Box
          component={RouterLink} // Hacemos que todo este Box sea un Link
          to="/" // Que navega a la página de inicio
          sx={{
            display: 'flex',
            alignItems: 'center',
            color: 'inherit', // Hereda el color (blanco)
            textDecoration: 'none' // Quita el subrayado del link
          }}
        >
          {/* 3. Agregamos un ícono de MUI */}
          <RestaurantMenuIcon sx={{ mr: 1 }} />

          {/* 4. Título de la App */}
          <Typography variant="h6" component="h1">
            App de Recetas
          </Typography>
        </Box>
        
        {/* Aquí podrías agregar más enlaces en el futuro */}
        
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;