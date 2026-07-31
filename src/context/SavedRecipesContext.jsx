import React, { createContext, useContext, useState, useEffect } from 'react';

const SavedRecipesContext = createContext(null);

export const SavedRecipesProvider = ({ children }) => {
  const [savedRecipes, setSavedRecipes] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('party_menu_saved_recipes');
    if (stored) {
      try {
        setSavedRecipes(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse saved recipes from localStorage');
      }
    }
  }, []);

  const saveRecipe = (recipe) => {
    setSavedRecipes((prev) => {
      // Prevent duplicates
      if (prev.find((r) => r.id === recipe.id)) return prev;
      const updated = [...prev, recipe];
      localStorage.setItem('party_menu_saved_recipes', JSON.stringify(updated));
      return updated;
    });
  };

  const removeRecipe = (id) => {
    setSavedRecipes((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      localStorage.setItem('party_menu_saved_recipes', JSON.stringify(updated));
      return updated;
    });
  };

  const isRecipeSaved = (id) => {
    return savedRecipes.some((r) => r.id === parseInt(id, 10));
  };

  return (
    <SavedRecipesContext.Provider value={{ savedRecipes, saveRecipe, removeRecipe, isRecipeSaved }}>
      {children}
    </SavedRecipesContext.Provider>
  );
};

export const useSavedRecipes = () => {
  return useContext(SavedRecipesContext);
};
