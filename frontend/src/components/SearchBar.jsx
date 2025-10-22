import PropTypes from 'prop-types';
import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(term.trim());
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search" className="search-bar__label">
        Recherchez un artisan par nom, spécialité ou ville
      </label>
      <div className="search-bar__controls">
        <input
          id="search"
          className="search-bar__input"
          type="search"
          name="search"
          placeholder="Ex : Menuisier à Lyon"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
        />
        <button type="submit" className="search-bar__button">Rechercher</button>
      </div>
    </form>
  );
}

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired
};

export default SearchBar;
