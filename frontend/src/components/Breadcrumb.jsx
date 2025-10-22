import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

function Breadcrumb({ items }) {
  return (
    <nav aria-label="Fil d'Ariane" className="breadcrumb">
      <ol>
        <li><Link to="/">Accueil</Link></li>
        {items.map((item) => (
          <li key={item.href} aria-current={item.current ? 'page' : undefined}>
            {item.current ? (
              <span>{item.label}</span>
            ) : (
              <Link to={item.href}>{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      current: PropTypes.bool
    })
  )
};

Breadcrumb.defaultProps = {
  items: []
};

export default Breadcrumb;
