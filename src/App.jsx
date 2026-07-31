import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import SignIn from './pages/SignIn';
import Menu from './pages/Menu';
import FoodDetail from './pages/FoodDetail';
import SavedRecipes from './pages/SavedRecipes';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Menu />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/menu/:id" 
        element={
          <ProtectedRoute>
            <FoodDetail />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/saved-recipes" 
        element={
          <ProtectedRoute>
            <SavedRecipes />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
