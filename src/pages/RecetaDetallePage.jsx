import React from 'react';

// 1. Importamos el componente de detalle (el que tiene toda la lógica)
import RecetaDetalle from '../components/recetas/RecetaDetalle';

const RecetaDetallePage = () => {
  return (
    // 2. Renderizamos ese componente
    // (Ya no debe decir "Página de Detalle")
    <RecetaDetalle />
  );
};

export default RecetaDetallePage;