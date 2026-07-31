import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSavedRecipes } from '../context/SavedRecipesContext';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { savedRecipes } = useSavedRecipes();

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <div>
          <Link to="/" style={styles.logo}>Party Menu</Link>
          {isAuthenticated && user && (
            <p style={styles.welcome}>Welcome, {user.name}</p>
          )}
        </div>
        
        {isAuthenticated && (
          <div style={styles.actions}>
            <Link to="/saved-recipes" className="btn btn-outline" style={styles.savedLink}>
              Saved Recipes
              {savedRecipes.length > 0 && (
                <span style={styles.badge}>{savedRecipes.length}</span>
              )}
            </Link>
            <button onClick={logout} className="btn btn-outline">Logout</button>
          </div>
        )}
      </div>
    </header>
  );
};

const styles = {
  header: {
    padding: '1.5rem 0',
    borderBottom: '1px solid var(--border-color)',
    marginBottom: '2rem',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'white',
    display: 'block',
    marginBottom: '0.25rem',
  },
  welcome: {
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  savedLink: {
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: '12px',
    padding: '0.1rem 0.4rem',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  }
};

export default Header;
