import PropTypes from 'prop-types';

function ContactCard({ artisan }) {
  return (
    <aside className="contact-card" aria-labelledby="contact-card-title">
      <h2 id="contact-card-title">Contacter {artisan.name}</h2>
      <p>Vous pouvez utiliser le formulaire ci-dessous pour envoyer un message directement à l&apos;artisan.</p>
      <form className="contact-card__form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="contact-name">Votre nom</label>
        <input id="contact-name" name="name" type="text" placeholder="Jean Dupont" required />

        <label htmlFor="contact-email">Votre e-mail</label>
        <input id="contact-email" name="email" type="email" placeholder="vous@email.fr" required />

        <label htmlFor="contact-message">Votre message</label>
        <textarea id="contact-message" name="message" rows="5" placeholder="Décrivez votre besoin" required />

        <button type="submit" className="button">Envoyer ma demande</button>
      </form>
      <div className="contact-card__links">
        <p>Autres moyens de contact :</p>
        <ul>
          <li><a href={`mailto:${artisan.email}`}>Email : {artisan.email}</a></li>
          <li><a href={artisan.website} target="_blank" rel="noreferrer">Site web</a></li>
          <li><a href={`tel:${artisan.phone}`}>Téléphone : {artisan.phone}</a></li>
        </ul>
      </div>
    </aside>
  );
}

ContactCard.propTypes = {
  artisan: PropTypes.shape({
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    website: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired
  }).isRequired
};

export default ContactCard;
