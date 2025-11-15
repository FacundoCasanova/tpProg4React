import { createContext, useContext, useEffect, useState } from "react";

const RecetasContext = createContext(null);

export const RecetasProvider = ({ children }) => {
  const [recetas, setRecetas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/recetas.json')
      .then(response => response.json())
      .then(data => {
        setRecetas(data);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error al cargar recetas:', error);
        setIsLoading(false);
      });
  }, []);

  // --- FUNCIÓN CRÍTICA (Paso 1) ---
  // Asegúrate de que esta función exista y use parseInt
  const getRecetaById = (id) => {
    return recetas.find(receta => receta.id === parseInt(id));
  };

  // --- EL ERROR MÁS PROBABLE ESTÁ AQUÍ (Paso 2) ---
  // El objeto 'value' DEBE incluir la función getRecetaById
  const value = {
    recetas,
    isLoading,
    getRecetaById // <-- ¡Si esta línea falta, todo se rompe!
  };

  return (
    <RecetasContext.Provider value={value}>
      {children}
    </RecetasContext.Provider>
  );
};

export const useRecetas = () => {
  const context = useContext(RecetasContext);
  if (!context) {
    throw new Error('useRecetas debe ser usado dentro de un RecetasProvider');
  }
  return context;
};