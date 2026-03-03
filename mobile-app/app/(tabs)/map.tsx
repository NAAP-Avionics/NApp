import { View, Text } from 'react-native';

export default function MapScreen() {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f2f7fb' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#0B4F8A' }}>Campus Map</Text>
      <Text style={{ marginTop: 10 }}>Interactive map with hangars, classrooms, labs, and admin buildings.</Text>
    </View>
  );
}
