import React from 'react';

const categories = ['All', 'Starter', 'Main', 'Sides', 'Desert'];
const diets = ['All', 'Veg', 'Non-Veg'];

const FilterBar = ({ category, setCategory, diet, setDiet, searchName, setSearchName, onSearch }) => {

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div style={styles.container}>
      <div style={styles.filterSection}>
        <span style={styles.label}>CATEGORY</span>
        <div style={styles.chips}>
          {categories.map(cat => (
            <button
              key={cat}
              style={{
                ...styles.chip,
                ...(category === cat ? styles.chipActive : {})
              }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.filterSection}>
        <span style={styles.label}>DIET</span>
        <div style={styles.chips}>
          {diets.map(d => (
            <button
              key={d}
              style={{
                ...styles.chip,
                ...(diet === d ? styles.chipActive : {})
              }}
              onClick={() => setDiet(d)}
            >
              {d === 'Veg' ? '🌿 ' : d === 'Non-Veg' ? '🍗 ' : ''}{d}
            </button>
          ))}
        </div>
      </div>

      <form style={styles.searchForm} onSubmit={handleSearchSubmit}>
        <input
          type="text"
          className="input-field"
          style={styles.searchInput}
          placeholder="Search by name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <button type="submit" className="btn btn-primary" style={styles.searchBtn}>Search</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: 'var(--bg-card)',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
    marginBottom: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  filterSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
  },
  chips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  chip: {
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    border: '1px solid var(--border-color)',
    backgroundColor: 'transparent',
    color: 'var(--text-main)',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  chipActive: {
    backgroundColor: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: 'white',
  },
  searchForm: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  searchInput: {
    flex: 1,
  },
  searchBtn: {
    padding: '0 1.5rem',
  }
};

export default FilterBar;
