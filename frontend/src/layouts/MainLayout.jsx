import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import logo from '../assets/logo.svg';

const navItems = [
  { to: '/', label: 'Accueil' },
  { to: '/categories/batiment', label: 'Bâtiment' },
  { to: '/categories/services', label: 'Services' },
  { to: '/categories/fabrication', label: 'Fabrication' },
  { to: '/accessibilite', label: 'Accessibilité' }
];

function MainLayout({ children }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`app-shell${isScrolled ? ' app-shell--scrolled' : ''}`}>
      <Helmet>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700&display=swap"
        />
      </Helmet>
      <header className="app-header" role="banner">
        <div className="app-header__content">
          <NavLink to="/" className="app-header__brand" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Trouve ton artisan" className="app-header__logo" />
            <div>
              <p className="app-header__title">Trouve ton artisan !</p>
              <p className="app-header__subtitle">Avec la région Auvergne-Rhône-Alpes</p>
            </div>
          </NavLink>
          <button
            className="app-header__menu-toggle"
            type="button"
            aria-label="Ouvrir ou fermer la navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`app-header__nav${menuOpen ? ' app-header__nav--open' : ''}`} aria-label="Navigation principale">
            <ul>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `app-header__link${isActive ? ' app-header__link--active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="contenu" className="app-main" role="main">
        {children}
      </main>
      <footer className="app-footer" role="contentinfo">
        <div className="app-footer__content">
          <div>
            <p className="app-footer__title">Trouve ton artisan</p>
            <p>Projet pédagogique - Région Auvergne-Rhône-Alpes</p>
            <p>Centre Européen de Formation - 101 cours Charlemagne, 69002 Lyon</p>
          </div>
          <div>
            <p className="app-footer__title">Liens utiles</p>
            <ul>
              <li><a href="/mentions-legales" aria-label="Mentions légales">Mentions légales</a></li>
              <li><a href="/politique-confidentialite">Politique de confidentialité</a></li>
              <li><a href="/accessibilite">Déclaration d&apos;accessibilité</a></li>
            </ul>
          </div>
          <div>
            <p className="app-footer__title">Contact</p>
            <p>Une question ? <a href="mailto:contact@trouvetonartisan.fr">contact@trouvetonartisan.fr</a></p>
            <p>Suivez-nous sur <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></p>
          </div>
        </div>
        <p className="app-footer__bottom">&copy; {new Date().getFullYear()} Région Auvergne-Rhône-Alpes - Tous droits réservés.</p>
      </footer>
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node.isRequired
};

export default MainLayout;
