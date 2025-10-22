import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ContactCard from '../components/ContactCard.jsx';
import Loader from '../components/Loader.jsx';
import SeoHead from '../components/SeoHead.jsx';
import { fetchArtisan } from '../services/api.js';

function ArtisanPage() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadArtisan() {
      try {
        setLoading(true);
        const response = await fetchArtisan(id);
        setArtisan(response);
        setError('');
      } catch (err) {
        setError('Cet artisan est introuvable.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadArtisan();
  }, [id]);

  const breadcrumbItems = artisan
    ? [
        { label: artisan.category.name, href: `/categories/${artisan.category.slug}` },
        { label: artisan.name, href: `/artisans/${artisan.id}`, current: true }
      ]
    : [{ label: 'Chargement…', href: '#', current: true }];

  if (loading) {
    return (
      <div className="artisan">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="artisan artisan--error">
        <SeoHead title="Artisan introuvable" />
        <p role="alert">{error}</p>
        <Link className="button" to="/">Retour à l&apos;accueil</Link>
      </div>
    );
  }

  return (
    <div className="artisan">
      <SeoHead title={artisan.name} description={artisan.description} />
      <Breadcrumb items={breadcrumbItems} />
      <header className="artisan__header">
        <p className="artisan__eyebrow">Fiche artisan</p>
        <h1>{artisan.name}</h1>
        <p className="artisan__meta">
          {artisan.speciality} • {artisan.city} ({artisan.department})
        </p>
        <ul className="artisan__tags">
          {artisan.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </header>
      <div className="artisan__layout">
        <section className="artisan__content">
          <h2>À propos</h2>
          <p>{artisan.description}</p>
          <h2>Engagements qualité</h2>
          <ul className="artisan__commitments">
            {artisan.commitments.map((commitment) => (
              <li key={commitment}>{commitment}</li>
            ))}
          </ul>
          <h2>Réalisations</h2>
          <div className="artisan__gallery">
            {artisan.gallery.map((image) => (
              <figure key={image.alt}>
                <img src={image.url} alt={image.alt} loading="lazy" />
                <figcaption>{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <ContactCard artisan={artisan} />
      </div>
    </div>
  );
}

export default ArtisanPage;
