import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import { getMenuItemById } from '../utils/menuUtils';
import { useSavedRecipes } from '../context/SavedRecipesContext';
import { Leaf, Drumstick, ArrowLeft, Check } from 'lucide-react';

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const { isRecipeSaved, saveRecipe, removeRecipe } = useSavedRecipes();

  useEffect(() => {
    const fetchedItem = getMenuItemById(id);
    if (fetchedItem) {
      setItem(fetchedItem);
    } else {
      navigate('/404');
    }
  }, [id, navigate]);

  if (!item) return null;

  const saved = isRecipeSaved(item.id);

  const handleSaveToggle = () => {
    if (saved) {
      removeRecipe(item.id);
    } else {
      saveRecipe(item);
    }
  };

  return (
    <div>
      <Header />
      
      <main className="container" style={styles.main}>
        <div style={styles.topNav}>
          <button onClick={() => navigate(-1)} className="btn btn-outline" style={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Menu
          </button>
          
          <div style={styles.actions}>
            <Link to="/saved-recipes" className="btn btn-outline">Saved Recipes</Link>
            <button 
              className={`btn ${saved ? 'btn-outline' : 'btn-primary'}`} 
              onClick={handleSaveToggle}
              style={saved ? { borderColor: 'var(--veg-color)', color: 'var(--veg-color)' } : {}}
            >
              {saved ? <><Check size={16} style={{marginRight: 4}}/> Saved</> : 'Save Recipe'}
            </button>
          </div>
        </div>

        <div style={styles.heroSection}>
          <div style={styles.imageContainer}>
            <img src={item.image} alt={item.name} style={styles.image} />
          </div>
          
          <div style={styles.infoContainer}>
            <div style={styles.badges}>
              <span className="badge badge-category">{item.category}</span>
              {item.isVeg ? (
                <span className="badge badge-veg"><Leaf size={12} /> Veg</span>
              ) : (
                <span className="badge badge-nonveg"><Drumstick size={12} /> Non-Veg</span>
              )}
            </div>
            
            <h1 style={styles.title}>{item.name}</h1>
            <p style={styles.servings}>{item.servings}</p>
            <p style={styles.description}>{item.fullDescription}</p>
          </div>
        </div>

        <div style={styles.ingredientsSection}>
          <h2 style={styles.sectionTitle}>Ingredients</h2>
          <ul style={styles.ingredientsList}>
            {item.ingredients.map((ing, idx) => (
              <li key={idx} style={styles.ingredientItem}>
                <span style={styles.ingredientName}>{ing.name}</span>
                <span style={styles.ingredientQty}>{ing.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
};

const styles = {
  main: {
    paddingBottom: '4rem',
    maxWidth: '900px',
  },
  topNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  backBtn: {
    display: 'flex',
    gap: '0.5rem',
  },
  actions: {
    display: 'flex',
    gap: '1rem',
  },
  heroSection: {
    display: 'flex',
    gap: '2rem',
    marginBottom: '3rem',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  imageContainer: {
    flex: '1 1 400px',
    borderRadius: '16px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
    objectFit: 'cover',
  },
  infoContainer: {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  badges: {
    display: 'flex',
    gap: '0.75rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: 'white',
    lineHeight: '1.2',
  },
  servings: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
  },
  description: {
    color: 'var(--text-muted)',
    lineHeight: '1.6',
    fontSize: '1rem',
  },
  ingredientsSection: {
    backgroundColor: 'var(--bg-card)',
    padding: '2rem',
    borderRadius: '16px',
    border: '1px solid var(--border-color)',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: 'white',
    marginBottom: '1.5rem',
  },
  ingredientsList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  ingredientItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '1rem',
    backgroundColor: 'var(--bg-dark)',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  ingredientName: {
    fontWeight: '500',
    color: 'white',
  },
  ingredientQty: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
  }
};

export default FoodDetail;
