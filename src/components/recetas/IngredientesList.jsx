import React from 'react';
import { 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Typography 
} from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';

const IngredientesList = ({ ingredientes }) => {
  if (!ingredientes || ingredientes.length === 0) {
    return <Typography>No hay ingredientes listados.</Typography>;
  }

  return (
    <List dense>
      {ingredientes.map((ing, index) => (
        <ListItem key={index}>
          <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
            <CheckCircleOutline fontSize="small" />
          </ListItemIcon>
          <ListItemText 
            primary={ing.nombre}
            secondary={`${ing.cantidad} ${ing.unidad || ''}`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default IngredientesList;