import { Routes, Route } from 'react-router-dom';

// 1. Importamos la barra de navegación
import Navbar from './components/layout/Navbar';

// 2. Importamos las dos páginas principales
import RecetasListPage from './pages/RecetasListPage';
import RecetaDetallePage from './pages/RecetaDetallePage';

// 3. Importamos los componentes de MUI
// (Aquí unimos Container y Typography)
import { Container, Typography } from '@mui/material';

function App() {
  return (
    // El Fragment <>...</> nos permite retornar múltiples elementos
    <>
      {/* La Navbar siempre estará visible, fuera del <Routes> */}
      <Navbar />

      {/* Usamos un <Container> de MUI para dar márgenes y centrar el contenido */}
      <Container component="main" sx={{ py: 4 }}>
        {/* Aquí es donde React Router cambiará el contenido según la URL */}
        <Routes>
          {/* Rutas para el listado (la raíz / y /recetas) */}
          <Route path="/" element={<RecetasListPage />} />
          <Route path="/recetas" element={<RecetasListPage />} />

          {/* Ruta dinámica para el detalle */}
          {/* El :id le dice a React Router que 'id' será un parámetro variable */}
          <Route path="/recetas/:id" element={<RecetaDetallePage />} />

          {/* Opcional pero recomendado: Ruta "catch-all" para 404 */}
          <Route 
            path="*" 
            element={
              <Typography variant="h4" align="center" sx={{ mt: 5 }}>
                404 - Página No Encontrada
              </Typography>
            } 
          />
        </Routes>
      </Container>
    </>
  );
}

// ¡Listo! Ya no hay importaciones aquí abajo.

export default App;