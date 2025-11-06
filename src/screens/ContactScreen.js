import { Button, Linking, ScrollView, Text, View } from 'react-native';
import { colors } from '../styles/styles';

const VENUES = [
  { name: 'Johannesburg CBD Training Hall', address: '123 Market Street, Johannesburg', lat: -26.2041, lng: 28.0473 },
  { name: 'Soweto Skills Centre', address: '45 Vilakazi Street, Soweto', lat: -26.2671, lng: 27.8587 },
  { name: 'Sandton Community Hub', address: '8 Sandown Road, Sandton', lat: -26.1076, lng: 28.0567 }
];

export default function ContactScreen() {
  return (
    <ScrollView style={{ padding: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', color: colors.brandBlue }}>Contact Empowering the Nation</Text>
      <Text style={{ marginTop: 6 }}>Phone: +27 71 000 0000</Text>
      <Text>Email: info@empoweringthenation.co.za</Text>

      <Text style={{ marginTop: 12, fontWeight: '700' }}>Training Venues</Text>
      {VENUES.map((v, i) => (
        <View key={i} style={{ marginTop: 10, padding: 10, borderWidth:1, borderColor:'#eee', borderRadius:8 }}>
          <Text style={{ fontWeight: '700' }}>{v.name}</Text>
          <Text>{v.address}</Text>
          <Button title="Open in Maps" onPress={() => {
            const url = Platform.OS === 'ios' ? `maps:0,0?q=${v.address}` : `geo:0,0?q=${encodeURIComponent(v.address)}`;
            // Fallback to google maps web
            const gm = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.address)}`;
            Linking.openURL(gm);
          }}/>
        </View>
      ))}
    </ScrollView>
  );
}
