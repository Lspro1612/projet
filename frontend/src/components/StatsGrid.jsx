const stats = [
  { value: '12', label: 'Départements couverts' },
  { value: '318', label: 'Artisans partenaires' },
  { value: '24h', label: 'Temps moyen de réponse' },
  { value: '98%', label: 'Clients satisfaits' }
];

function StatsGrid() {
  return (
    <section className="stats" aria-label="Chiffres clés de la plateforme">
      <ul className="stats__grid">
        {stats.map((stat) => (
          <li key={stat.label}>
            <p className="stats__value">{stat.value}</p>
            <p className="stats__label">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StatsGrid;
