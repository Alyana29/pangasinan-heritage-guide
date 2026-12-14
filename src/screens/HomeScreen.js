import SiteList from '../components/SiteList';
import sites from '../data/sites.json';

export default function HomeScreen({ navigation }) {
  return <SiteList sites={sites} navigation={navigation} emptyMessage="No sites available." />;
}
