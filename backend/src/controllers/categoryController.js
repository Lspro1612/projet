import categoriesData from '../data/categories.json' assert { type: 'json' };

export function listCategories(_req, res) {
  res.json(categoriesData);
}
