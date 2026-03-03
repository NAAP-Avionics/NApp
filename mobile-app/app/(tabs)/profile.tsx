import { View, Text } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f2f7fb' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#0B4F8A' }}>Profile & Digital ID</Text>
      <Text style={{ marginTop: 10 }}>Role, notifications, and settings including dark mode toggle.</Text>
    </View>
  );
}
