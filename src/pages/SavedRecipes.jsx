import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FoodCard from '../components/FoodCard';
import { useSavedRecipes } from '../context/SavedRecipesContext';

const SavedRecipes = () => {
  const { savedRecipes, removeRecipe } = useSavedRecipes();

  return (
    <div>
      <Header />
      
      <main className="container">
        <div style={styles.topNav}>
          <h1 style={styles.title}>Saved Recipes</h1>
          <Link to="/" className="btn btn-outline" style={styles.backBtn}>
            Back to Menu
          </Link>
        </div>
        
        <p style={styles.subtitle}>{savedRecipes.length} recipes saved</p>

        {savedRecipes.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyText}>No saved recipes yet.</p>
            <Link to="/" style={styles.browseLink}>Browse the menu</Link>
          </div>
        ) : (
          <div style={styles.grid}>
            {savedRecipes.map(item => (
              <FoodCard 
                key={item.id} 
                item={item} 
                isSavedView={true} 
                onRemove={removeRecipe} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  topNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'white',
  },
  backBtn: {
    fontSize: '0.875rem',
  },
  subtitle: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    marginBottom: '3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
    paddingBottom: '3rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '6rem 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    alignItems: 'center',
  },
  emptyText: {
    color: 'var(--text-muted)',
  },
  browseLink: {
    color: 'var(--primary)',
    fontWeight: '500',
  }
};

export default SavedRecipes;
