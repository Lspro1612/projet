import PropTypes from 'prop-types';
import ArtisanCard from './ArtisanCard.jsx';

function ArtisanGrid({ artisans, emptyMessage }) {
  if (!artisans.length) {
    return <p className="artisan-grid__empty">{emptyMessage}</p>;
  }

  return (
    <section className="artisan-grid" aria-live="polite">
      <ul className="artisan-grid__list">
        {artisans.map((artisan) => (
          <li key={artisan.id}>
            <ArtisanCard artisan={artisan} />
          </li>
        ))}
      </ul>
    </section>
  );
}

ArtisanGrid.propTypes = {
  artisans: PropTypes.arrayOf(PropTypes.object).isRequired,
  emptyMessage: PropTypes.string
};

ArtisanGrid.defaultProps = {
  emptyMessage: 'Aucun artisan correspondant à votre recherche pour le moment.'
};

export default ArtisanGrid;
