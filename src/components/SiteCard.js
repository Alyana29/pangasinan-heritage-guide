import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { images } from '../data/images';
import { colors } from '../theme';

export default function SiteCard({ site, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress} accessibilityRole="button" accessibilityLabel={site.name}>
      <Image source={images[site.slug]} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.category}>{site.category}</Text>
        <Text style={styles.name}>{site.name}</Text>
        <Text style={styles.location}>{site.location}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 12, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', marginBottom: 12 },
  image: { width: '100%', height: 'auto', aspectRatio: 4 / 3 },
  body: { padding: 12 },
  category: { color: colors.accent, fontWeight: '700', fontSize: 12 },
  name: { fontSize: 18, fontWeight: '700', color: colors.text },
  location: { color: colors.muted },
});
