import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead.jsx';

function NotFoundPage() {
  return (
    <div className="not-found">
      <SeoHead title="Page introuvable" />
      <h1>Oups !</h1>
      <p>La page que vous cherchez n&apos;existe pas. Vous pouvez revenir à l&apos;accueil pour découvrir nos artisans.</p>
      <Link className="button" to="/">
        Revenir à l&apos;accueil
      </Link>
    </div>
  );
}

export default NotFoundPage;
