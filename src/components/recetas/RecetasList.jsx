import React from 'react';
import { useRecetas } from '../../contexts/RecetasContext';
import RecetaCard from './RecetaCard';
import { Grid, CircularProgress, Typography, Box } from '@mui/material';

const RecetasList = () => {
  const { recetas, isLoading } = useRecetas();

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!recetas || recetas.length === 0) {
    return <Typography>No se encontraron recetas.</Typography>;
  }

  return (
    // Esto (el 'container') está bien
    <Grid container spacing={4}>
      {recetas.map((receta) => (
        
        // --- ¡AQUÍ ESTÁ EL CAMBIO! ---
        // Simplemente quitamos la propiedad "item".
        // La v2 de Grid entiende 'xs', 'sm', 'md' directamente.
        
        <Grid key={receta.id} xs={12} sm={6} md={4}>
          <RecetaCard receta={receta} />
        </Grid>
        
      ))}
    </Grid>
  );
};

export default RecetasList;