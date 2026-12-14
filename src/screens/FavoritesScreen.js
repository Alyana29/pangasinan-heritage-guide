import SiteList from '../components/SiteList';
import sites from '../data/sites.json';
import { useFavorites } from '../FavoritesContext';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useFavorites();
  return (
    <SiteList sites={sites.filter((s) => favorites.includes(s.slug))} navigation={navigation}
      emptyMessage="No favorites yet. Open a site and tap Add to Favorites." />
  );
}
