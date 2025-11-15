import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions, 
  Typography, 
  Button, 
  Stack, 
  Chip 
} from '@mui/material';
import { AccessTime, People } from '@mui/icons-material';

const RecetaCard = ({ receta }) => {
  const navigate = useNavigate();

  const handleVerReceta = () => {
    navigate(`/recetas/${receta.id}`);
  };

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'transform 0.2s',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: 6
      }
    }}>
      
      <CardMedia
        component="img"
        height="200"
        image={receta.imagen}
        alt={receta.titulo}
        sx={{ objectFit: 'cover' }}
      />
      
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          {receta.titulo}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {receta.descripcion}
        </Typography>
        
        <Stack direction="column" spacing={1}>
          <Chip 
            icon={<AccessTime />} 
            label={receta.tiempoPreparacion} 
            size="small" 
            variant="outlined"
          />
          <Chip 
            label={`Dificultad: ${receta.dificultad}`}
            size="small"
            color={
              receta.dificultad === 'Fácil' ? 'success' :
              receta.dificultad === 'Media' ? 'warning' : 'error'
            }
          />
          <Chip 
            icon={<People />} 
            label={`${receta.porciones} porciones`}
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>
      
      <CardActions sx={{ p: 2 }}>
        <Button 
          size="small" 
          variant="contained"
          fullWidth
          onClick={handleVerReceta}
        >
          Ver Receta
        </Button>
      </CardActions>
    </Card>
  );
}

export default RecetaCard;