import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function ArtisanCard({ artisan }) {
  return (
    <article className="artisan-card">
      <div className="artisan-card__header">
        <h3>{artisan.name}</h3>
        <span className="artisan-card__badge">{artisan.speciality}</span>
      </div>
      <p className="artisan-card__location">{artisan.city} • {artisan.department}</p>
      <p className="artisan-card__description">{artisan.description}</p>
      <ul className="artisan-card__tags">
        {artisan.services.map((service) => (
          <li key={service}>{service}</li>
        ))}
      </ul>
      <div className="artisan-card__cta">
        <Link to={`/artisans/${artisan.id}`} className="button button--ghost">Voir la fiche</Link>
        <a className="button" href={`mailto:${artisan.email}`}>Contacter</a>
      </div>
    </article>
  );
}

ArtisanCard.propTypes = {
  artisan: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    speciality: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    department: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    services: PropTypes.arrayOf(PropTypes.string).isRequired,
    email: PropTypes.string.isRequired
  }).isRequired
};

export default ArtisanCard;
