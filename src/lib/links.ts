// Build base-aware paths so links work under the GitHub Pages /infopoint/ base.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const link = (path: string) => `${base}/${path.replace(/^\//, '')}`;

export const nav = [
  { label: 'Home', href: link('') },
  { label: 'Restaurants', href: link('restaurants.html') },
  { label: 'Activities', href: link('activities.html') },
  { label: 'Wine', href: link('wine-tasting.html') },
];
