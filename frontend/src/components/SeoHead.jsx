import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet-async';

function SeoHead({ title, description }) {
  const pageTitle = title ? `${title} · Trouve ton artisan` : 'Trouve ton artisan';
  return (
    <Helmet>
      <title>{pageTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={pageTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
    </Helmet>
  );
}

SeoHead.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string
};

SeoHead.defaultProps = {
  title: '',
  description: ''
};

export default SeoHead;
