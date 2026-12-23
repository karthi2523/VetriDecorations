import { useSyncExternalStore } from 'react';

const key = 'vetri_decor_favorites';
let favorites: string[] = [];
try {
  const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
  if (Array.isArray(saved)) favorites = saved.filter(id => typeof id === 'string');
} catch { /* Storage can be unavailable in private browsing. */ }

const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useFavorites() {
  const saved = useSyncExternalStore(subscribe, () => favorites);
  function toggleFavorite(id: string) {
    favorites = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
    try { localStorage.setItem(key, JSON.stringify(favorites)); } catch { /* Keep in-memory favourites. */ }
    listeners.forEach(listener => listener());
  }
  return { favorites: saved, toggleFavorite, isFavorite: (id: string) => saved.includes(id) };
}
