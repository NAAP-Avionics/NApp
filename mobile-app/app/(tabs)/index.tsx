import { View, Text } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f2f7fb' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#0B4F8A' }}>NApp Student Home</Text>
      <Text style={{ marginTop: 10 }}>Announcements, schedule, grades, and quick services appear here.</Text>
    </View>
  );
}
