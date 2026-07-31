import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import FoodCard from '../components/FoodCard';
import { filterMenuItems } from '../utils/menuUtils';

const Menu = () => {
  const [category, setCategory] = useState('All');
  const [diet, setDiet] = useState('All');
  const [searchName, setSearchName] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);

  const applyFilters = () => {
    const results = filterMenuItems({ category, diet, name: searchName });
    setFilteredItems(results);
  };

  useEffect(() => {
    // Apply filters whenever category or diet changes
    applyFilters();
  }, [category, diet]); // searchName is applied on button click or form submit, handled below

  const handleSearch = () => {
    applyFilters();
  };

  return (
    <div>
      <Header />
      
      <main className="container">
        <FilterBar 
          category={category}
          setCategory={setCategory}
          diet={diet}
          setDiet={setDiet}
          searchName={searchName}
          setSearchName={setSearchName}
          onSearch={handleSearch}
        />

        <div style={styles.resultsHeader}>
          <p style={styles.itemCount}>{filteredItems.length} items found</p>
        </div>

        {filteredItems.length === 0 ? (
          <div style={styles.emptyState}>
            <p>No dishes found. Try different filters.</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {filteredItems.map(item => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  resultsHeader: {
    marginBottom: '1rem',
  },
  itemCount: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
    paddingBottom: '3rem',
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 0',
    color: 'var(--text-muted)',
  }
};

export default Menu;
