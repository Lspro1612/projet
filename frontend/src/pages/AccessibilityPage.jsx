import SeoHead from '../components/SeoHead.jsx';

function AccessibilityPage() {
  return (
    <div className="accessibility">
      <SeoHead title="Accessibilité" description="Déclaration d'accessibilité de la plateforme Trouve ton artisan." />
      <h1>Déclaration d&apos;accessibilité</h1>
      <p>
        La Région Auvergne-Rhône-Alpes s&apos;engage à rendre son site internet accessible conformément à l&apos;article 47 de la loi
        n° 2005-102 du 11 février 2005. Cette déclaration d&apos;accessibilité s&apos;applique au service « Trouve ton artisan ».
      </p>
      <section>
        <h2>État de conformité</h2>
        <p>
          Le site « Trouve ton artisan » est en conformité partielle avec le référentiel général d&apos;amélioration de l&apos;accessibilité
          (RGAA 4.1) en raison des non-conformités et dérogations énumérées ci-dessous.
        </p>
      </section>
      <section>
        <h2>Retour d&apos;information et contact</h2>
        <p>
          Si vous n&apos;arrivez pas à accéder à un contenu ou à un service, vous pouvez contacter l&apos;équipe projet pour être orienté
          vers une alternative accessible ou obtenir le contenu sous une autre forme.
        </p>
        <ul>
          <li>Écrire à <a href="mailto:accessibilite@trouvetonartisan.fr">accessibilite@trouvetonartisan.fr</a></li>
          <li>Appeler le 04 72 00 00 00</li>
        </ul>
      </section>
      <section>
        <h2>Voies de recours</h2>
        <p>
          Si vous constatez un défaut d&apos;accessibilité vous empêchant d&apos;accéder à un contenu ou une fonctionnalité du site, et que
          vous nous le signalez mais que vous ne parvenez pas à obtenir une réponse satisfaisante, vous avez la possibilité de
          vous adresser au Défenseur des droits.
        </p>
      </section>
    </div>
  );
}

export default AccessibilityPage;
