import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ArtisanGrid from '../components/ArtisanGrid.jsx';
import Loader from '../components/Loader.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { fetchArtisans, fetchCategories } from '../services/api.js';

function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCategory() {
      try {
        setLoading(true);
        const [categoriesResponse, artisansResponse] = await Promise.all([
          fetchCategories(),
          fetchArtisans({ category: slug })
        ]);
        const foundCategory = categoriesResponse.find((item) => item.slug === slug);
        if (!foundCategory) {
          setError('Cette catégorie n\'existe pas.');
          setCategory(null);
          setArtisans([]);
          return;
        }
        setCategory(foundCategory);
        setArtisans(artisansResponse.data);
        setError('');
      } catch (err) {
        setError('Impossible de charger cette catégorie.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadCategory();
  }, [slug]);

  const breadcrumbItems = [
    { label: 'Catégories', href: '/categories/batiment' },
    category
      ? { label: category.name, href: `/categories/${category.slug}`, current: true }
      : { label: 'Chargement…', href: '#', current: true }
  ];

  return (
    <div className="category">
      <SeoHead
        title={category?.name}
        description={category?.description || 'Découvrez les artisans de la région Auvergne-Rhône-Alpes.'}
      />
      <Breadcrumb items={breadcrumbItems} />
      <header className="category__header">
        <p className="category__eyebrow">Univers</p>
        <h1>{category ? category.name : 'Chargement…'}</h1>
        <p>{category ? category.description : 'Veuillez patienter le temps de charger les informations.'}</p>
      </header>
      {loading ? <Loader /> : <ArtisanGrid artisans={artisans} emptyMessage={error || undefined} />}
      {error && <p role="alert" className="category__error">{error}</p>}
    </div>
  );
}

export default CategoryPage;
