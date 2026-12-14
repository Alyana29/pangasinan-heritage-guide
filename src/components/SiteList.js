import { FlatList, StyleSheet, Text } from 'react-native';
import SiteCard from './SiteCard';
import { colors } from '../theme';

/** Shared list used by the Home, Search and Favorites screens. */
export default function SiteList({ sites, navigation, emptyMessage }) {
  return (
    <FlatList
      data={sites}
      keyExtractor={(site) => site.slug}
      style={styles.list}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
      renderItem={({ item }) => (
        <SiteCard site={item} onPress={() => navigation.navigate('Detail', { slug: item.slug })} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 12 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 40 },
});
