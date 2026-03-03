import { View, Text } from 'react-native';

export default function TicketsScreen() {
  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#f2f7fb' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', color: '#0B4F8A' }}>Ticketing / Concern System</Text>
      <Text style={{ marginTop: 10 }}>Submit concerns by category and track status updates in real-time.</Text>
    </View>
  );
}
