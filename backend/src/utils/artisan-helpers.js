export function filterArtisans({ artisans, categories, search, category }) {
  const normalizedSearch = search?.trim().toLowerCase();
  const normalizedCategory = category?.trim().toLowerCase();

  return artisans
    .filter((artisan) => {
      if (normalizedCategory && artisan.category !== normalizedCategory) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      return (
        artisan.name.toLowerCase().includes(normalizedSearch) ||
        artisan.speciality.toLowerCase().includes(normalizedSearch) ||
        artisan.city.toLowerCase().includes(normalizedSearch) ||
        artisan.services.some((service) => service.toLowerCase().includes(normalizedSearch))
      );
    })
    .map((artisan) => formatArtisanSummary(artisan, categories));
}

export function formatArtisanSummary(artisan, categories) {
  const category = categories.find((item) => item.slug === artisan.category);
  return {
    id: artisan.id,
    name: artisan.name,
    speciality: artisan.speciality,
    city: artisan.city,
    department: artisan.department,
    email: artisan.email,
    services: artisan.services,
    description: artisan.description,
    category: category
      ? {
          slug: category.slug,
          name: category.name
        }
      : null
  };
}

export function formatArtisan(artisan, categories) {
  const summary = formatArtisanSummary(artisan, categories);
  return {
    ...summary,
    phone: artisan.phone,
    website: artisan.website,
    commitments: artisan.commitments,
    gallery: artisan.gallery
  };
}
