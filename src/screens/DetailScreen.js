import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import sites from '../data/sites.json';
import { images } from '../data/images';
import { useFavorites } from '../FavoritesContext';
import { colors } from '../theme';

export default function DetailScreen({ route }) {
  const site = sites.find((s) => s.slug === route.params.slug);
  const { favorites, toggleFavorite } = useFavorites();
  const saved = favorites.includes(site.slug);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={images[site.slug]} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.category}>{site.category}</Text>
        <Text style={styles.name}>{site.name}</Text>
        <Text style={styles.text}>{site.description}</Text>
        <Text style={styles.label}>Location</Text>
        <Text style={styles.text}>{site.location}, Pangasinan</Text>
        <Text style={styles.label}>Contact</Text>
        <Text style={styles.text}>{site.contact}</Text>
        <Pressable style={styles.button} onPress={() => toggleFavorite(site.slug)} accessibilityRole="button">
          <Text style={styles.buttonText}>{saved ? 'Remove from Favorites' : 'Add to Favorites'}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 48 },
  image: { width: '100%', height: 'auto', aspectRatio: 4 / 3 },
  body: { padding: 16 },
  category: { color: colors.accent, fontWeight: '700' },
  name: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: 8 },
  label: { fontWeight: '700', color: colors.text, marginTop: 8 },
  text: { fontSize: 16, lineHeight: 24, color: colors.text },
  button: { marginTop: 24, backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
