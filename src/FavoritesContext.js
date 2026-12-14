import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'favorites';
const FavoritesContext = createContext(null);

/** Keeps the favorite site slugs and saves them on the phone. */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((value) => value && setFavorites(JSON.parse(value)))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  // Save only after loading, so the stored list is not overwritten with an empty one.
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(favorites)).catch(() => {});
  }, [favorites, loaded]);

  const toggleFavorite = (slug) =>
    setFavorites((list) => (list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]));

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
