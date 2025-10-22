import artisansData from '../data/artisans.json' assert { type: 'json' };
import categoriesData from '../data/categories.json' assert { type: 'json' };
import { filterArtisans, formatArtisan } from '../utils/artisan-helpers.js';

export function listArtisans(req, res) {
  const { search, category, limit } = req.query;

  const filtered = filterArtisans({
    artisans: artisansData,
    categories: categoriesData,
    search,
    category
  });

  const limitedResults = limit ? filtered.slice(0, Number(limit)) : filtered;

  res.json({
    data: limitedResults,
    pagination: {
      total: filtered.length,
      count: limitedResults.length
    }
  });
}

export function getArtisan(req, res, next) {
  const artisanId = Number(req.params.id);

  if (Number.isNaN(artisanId)) {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }

  const artisan = artisansData.find((item) => item.id === artisanId);

  if (!artisan) {
    return res.status(404).json({ message: 'Artisan non trouvé' });
  }

  try {
    const formatted = formatArtisan(artisan, categoriesData);
    return res.json(formatted);
  } catch (error) {
    return next(error);
  }
}
