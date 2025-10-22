import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function CategoryCard({ slug, title, description, illustration }) {
  return (
    <article className="category-card">
      <div className="category-card__illustration" aria-hidden="true">
        {illustration}
      </div>
      <div className="category-card__content">
        <h3>{title}</h3>
        <p>{description}</p>
        <Link className="category-card__link" to={`/categories/${slug}`}>
          Explorer
        </Link>
      </div>
    </article>
  );
}

CategoryCard.propTypes = {
  slug: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  illustration: PropTypes.node
};

CategoryCard.defaultProps = {
  illustration: null
};

export default CategoryCard;
