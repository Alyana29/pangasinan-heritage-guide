import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import SiteList from '../components/SiteList';
import sites from '../data/sites.json';
import { colors } from '../theme';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const results = sites.filter(
    (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
  );

  return (
    <View style={styles.screen}>
      <TextInput style={styles.input} value={query} onChangeText={setQuery}
        placeholder="Search by name or category" placeholderTextColor={colors.muted}
        accessibilityLabel="Search by name or category" />
      <SiteList sites={results} navigation={navigation} emptyMessage="No matching sites." />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  input: { margin: 12, marginBottom: 0, padding: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.surface, color: colors.text },
});
