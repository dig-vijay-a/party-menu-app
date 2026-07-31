import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NotFound = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>404</h1>
        <p style={styles.subtitle}>Page Not Found</p>
        
        {isAuthenticated ? (
          <Link to="/" className="btn btn-primary" style={styles.link}>
            Back to Menu
          </Link>
        ) : (
          <Link to="/signin" className="btn btn-primary" style={styles.link}>
            Back to Sign In
          </Link>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
  },
  content: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  title: {
    fontSize: '6rem',
    fontWeight: '700',
    color: 'var(--primary)',
    lineHeight: '1',
  },
  subtitle: {
    fontSize: '1.5rem',
    color: 'var(--text-muted)',
    marginBottom: '1rem',
  },
  link: {
    padding: '0.75rem 1.5rem',
  }
};

export default NotFound;
