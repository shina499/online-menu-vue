const FAVORITE_KEY = 'favorites';

export function getFavorites() {
  return JSON.parse(localStorage.getItem(FAVORITE_KEY) || '[]');
}

export function addFavorite(id) {
  const favs = getFavorites();
  if (!favs.includes(id)) {
    favs.push(id);
    localStorage.setItem(FAVORITE_KEY, JSON.stringify(favs));
  }
}

export function removeFavorite(id) {
  let favs = getFavorites();
  favs = favs.filter(f => f !== id);
  localStorage.setItem(FAVORITE_KEY, JSON.stringify(favs));
}

export function isFavorite(id) {
  return getFavorites().includes(id);
}
