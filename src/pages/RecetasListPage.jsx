import React from 'react';
import RecetasList from '../components/recetas/RecetasList';
import { Typography } from '@mui/material';

const RecetasListPage = () => {
  return (
    // Usamos un Fragment <></> para no agregar un <div> innecesario
    <>
      <Typography 
        variant="h3" 
        component="h1" 
        gutterBottom
        align="center"
        sx={{ fontWeight: 'bold', mb: 4 }}
      >
        Nuestras Recetas
      </Typography>
      
      {/* ¡Esta es la línea clave que te falta! */}
      <RecetasList />
    </>
  );
};

export default RecetasListPage;