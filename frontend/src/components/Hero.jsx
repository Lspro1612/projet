function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="hero__eyebrow">Plateforme officielle de la Région Auvergne-Rhône-Alpes</p>
        <h1 id="hero-title">Trouve ton artisan de confiance près de chez toi</h1>
        <p className="hero__subtitle">
          Accédez à un annuaire qualifié de professionnels labellisés et contactez-les en quelques clics.
        </p>
        <ul className="hero__highlights">
          <li>+300 artisans vérifiés</li>
          <li>Réponse garantie sous 48h</li>
          <li>Respect des normes écologiques</li>
        </ul>
      </div>
      <div className="hero__visual" role="presentation" aria-hidden="true">
        <div className="hero__bubble hero__bubble--blue" />
        <div className="hero__bubble hero__bubble--green" />
        <div className="hero__bubble hero__bubble--orange" />
      </div>
    </section>
  );
}

export default Hero;
