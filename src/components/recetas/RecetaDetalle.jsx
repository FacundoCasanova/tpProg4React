import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecetas } from '../../contexts/RecetasContext';

// --- Componentes de Material-UI ---
import { 
  Container, 
  Typography, 
  CircularProgress, 
  Box, 
  Paper, 
  Chip, 
  Stack,
  Divider,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';

// --- Iconos ---
import { 
  AccessTime, 
  People, 
  Restaurant,
  ArrowBack,
  CheckCircleOutline // (Este ya no es necesario aquí, pero lo dejamos por si acaso)
} from '@mui/icons-material';

// --- ¡NUEVA IMPORTACIÓN! ---
import IngredientesList from './IngredientesList'; 

const RecetaDetalle = () => {
  // 1. OBTENER DATOS
  const { id } = useParams();
  const { getRecetaById, isLoading } = useRecetas();
  const navigate = useNavigate();
  
  // 2. BUSCAR LA RECETA
  const receta = getRecetaById(id);

  // 3. MANEJAR ESTADO DE CARGA
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  // 4. MANEJAR RECETA NO ENCONTRADA
  if (!receta) {
    return (
      <Container sx={{ textAlign: 'center', my: 5 }}>
        <Typography variant="h4" gutterBottom>
          Ups... Receta no encontrada
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/')}
        >
          Volver al Listado
        </Button>
      </Container>
    );
  }

  // 5. RENDERIZAR LA RECETA
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* --- BOTÓN VOLVER --- */}
      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => navigate('/recetas')}
        sx={{ mb: 2 }}
      >
        Volver al Listado
      </Button>
      
      {/* --- CONTENEDOR PRINCIPAL DE PAPEL --- */}
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        
        {/* --- IMAGEN DESTACADA --- */}
        <Box
          component="img"
          src={receta.imagen}
          alt={receta.titulo}
          sx={{
            width: '100%',
            height: { xs: 250, md: 400 },
            objectFit: 'cover'
          }}
        />
        
        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {/* --- TÍTULO Y DESCRIPCIÓN --- */}
          <Typography variant="h3" component="h1" gutterBottom>
            {receta.titulo}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {receta.descripcion}
          </Typography>

          {/* --- INFO GENERAL (CHIPS) --- */}
          <Stack 
            direction="row" 
            spacing={1} 
            sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}
          >
            <Chip icon={<AccessTime />} label={receta.tiempoPreparacion} variant="outlined" />
            <Chip 
              icon={<Restaurant />}
              label={receta.dificultad} 
              color={
                receta.dificultad === 'Fácil' ? 'success' :
                receta.dificultad === 'Media' ? 'warning' : 'error'
              } 
            />
            <Chip icon={<People />} label={`${receta.porciones} porciones`} variant="outlined" />
          </Stack>
          
          <Divider sx={{ my: 3 }} />

          {/* --- ¡CAMBIO AQUÍ! --- */}
          {/* --- INGREDIENTES (Usando el nuevo componente) --- */}
          <Typography variant="h5" component="h2" gutterBottom>
            Ingredientes
          </Typography>
          <IngredientesList ingredientes={receta.ingredientes} />
          {/* --- FIN DEL CAMBIO --- */}

          <Divider sx={{ my: 3 }} />

          {/* --- PASOS DE PREPARACIÓN --- */}
          <Typography variant="h5" component="h2" gutterBottom>
            Preparación
          </Typography>
          <List>
            {receta.pasos.map((paso, index) => (
              <ListItem key={index} sx={{ alignItems: 'flex-start' }}>
                <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}>
                  <Typography variant="h6" component="span" color="primary">
                    {index + 1}.
                  </Typography>
                </ListItemIcon>
                <ListItemText primary={paso} />
              </ListItem>
            ))}
          </List>
          
        </Box>
      </Paper>
    </Container>
  );
};

export default RecetaDetalle;