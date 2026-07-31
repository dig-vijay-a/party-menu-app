import React from 'react';
import { useNavigate } from 'react-router-dom';

const FoodCard = ({ item, isSavedView, onRemove }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/menu/${item.id}`);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (onRemove) {
      onRemove(item.id);
    }
  };

  return (
    <div style={styles.card} onClick={handleClick}>
      <div style={styles.imageContainer}>
        <img src={item.image} alt={item.name} style={styles.image} />
        <div style={styles.dietBadgeContainer}>
          {item.isVeg ? (
            <span style={{ ...styles.badge, backgroundColor: '#2e7d32', color: 'white' }}>
              VEG
            </span>
          ) : (
            <span style={{ ...styles.badge, backgroundColor: '#c62828', color: 'white' }}>
              NON VEG
            </span>
          )}
        </div>
      </div>
      <div style={styles.content}>
        <div style={styles.header}>
          <span style={styles.category}>{item.category.toUpperCase()}</span>
        </div>
        <h3 style={styles.title}>{item.name}</h3>
        <p style={styles.description}>{item.description}</p>
        <p style={styles.servings}>{item.servings}</p>
        
        {isSavedView && (
          <button 
            style={styles.removeBtn}
            onClick={handleRemove}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Remove
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#16161a',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s',
    border: '1px solid #27272a',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  imageContainer: {
    position: 'relative',
    height: '220px',
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  dietBadgeContainer: {
    position: 'absolute',
    top: '12px',
    right: '12px',
  },
  badge: {
    padding: '0.2rem 0.6rem',
    borderRadius: '4px',
    fontSize: '0.7rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  content: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  header: {
    marginBottom: '0.5rem',
  },
  category: {
    color: '#f97316',
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: '1.125rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    color: 'white',
  },
  description: {
    fontSize: '0.875rem',
    color: '#94a3b8',
    marginBottom: '1rem',
    flex: 1,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    lineHeight: '1.4',
  },
  servings: {
    fontSize: '0.75rem',
    color: '#94a3b8',
    marginBottom: '1rem',
  },
  removeBtn: {
    width: '100%',
    marginTop: 'auto',
    padding: '0.6rem',
    border: '1px solid #7f1d1d',
    color: '#ef4444',
    backgroundColor: 'transparent',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  }
};

export default FoodCard;
