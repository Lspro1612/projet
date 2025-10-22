import { useEffect, useMemo, useState } from 'react';
import Hero from '../components/Hero.jsx';
import StatsGrid from '../components/StatsGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import ArtisanGrid from '../components/ArtisanGrid.jsx';
import Loader from '../components/Loader.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { fetchArtisans, fetchCategories } from '../services/api.js';

const illustrations = {
  batiment: <span className="emoji" role="img" aria-label="Grue de chantier">🏗️</span>,
  services: <span className="emoji" role="img" aria-label="Main serrant une clé">🛠️</span>,
  fabrication: <span className="emoji" role="img" aria-label="Usine">🏭</span>
};

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function loadHomeData() {
      try {
        setLoading(true);
        const [categoriesResponse, artisansResponse] = await Promise.all([
          fetchCategories(),
          fetchArtisans({ limit: 6 })
        ]);
        setCategories(categoriesResponse);
        setArtisans(artisansResponse.data);
      } catch (err) {
        setError('Impossible de charger les informations. Merci de réessayer plus tard.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  useEffect(() => {
    async function search() {
      if (!searchTerm) {
        try {
          setLoading(true);
          const response = await fetchArtisans({ limit: 6 });
          setArtisans(response.data);
          setError('');
        } catch (err) {
          setError('Impossible de charger les artisans.');
          console.error(err);
        } finally {
          setLoading(false);
        }
        return;
      }
      try {
        setLoading(true);
        const response = await fetchArtisans({ search: searchTerm });
        setArtisans(response.data);
        setError('');
      } catch (err) {
        setError('Aucun artisan ne correspond à votre recherche.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    search();
  }, [searchTerm]);

  const highlightedCategories = useMemo(
    () => categories.filter((category) => ['batiment', 'services', 'fabrication'].includes(category.slug)),
    [categories]
  );

  return (
    <>
      <SeoHead description="Trouvez un artisan qualifié en Auvergne-Rhône-Alpes pour vos travaux, services et projets de fabrication." />
      <Hero />
      <div className="home">
        <section className="home__search">
          <SearchBar onSearch={setSearchTerm} />
        </section>

        <StatsGrid />

        <section className="home__categories" aria-labelledby="home-categories-title">
          <div className="home__section-header">
            <h2 id="home-categories-title">Des artisans pour tous vos projets</h2>
            <p>Découvrez une sélection de professionnels locaux classés par univers.</p>
          </div>
          <div className="home__category-grid">
            {highlightedCategories.map((category) => (
              <CategoryCard
                key={category.slug}
                slug={category.slug}
                title={category.name}
                description={category.description}
                illustration={illustrations[category.slug]}
              />
            ))}
          </div>
        </section>

        <section className="home__artisans" aria-labelledby="home-artisans-title">
          <div className="home__section-header">
            <h2 id="home-artisans-title">Artisans à la une</h2>
            <p>Une sélection mise à jour chaque semaine pour vous inspirer.</p>
          </div>
          {loading ? <Loader /> : <ArtisanGrid artisans={artisans} emptyMessage={error || undefined} />}
          {error && <p role="alert" className="home__error">{error}</p>}
        </section>
      </div>
    </>
  );
}

export default HomePage;
