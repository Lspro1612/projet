export function notFoundHandler(_req, res, _next) {
  res.status(404).json({ message: 'Ressource introuvable' });
}

export function errorHandler(error, _req, res, _next) {
  console.error(error);
  res.status(500).json({ message: 'Une erreur interne est survenue' });
}
