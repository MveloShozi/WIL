import { useEffect, useState } from 'react';
import { Alert, Button, CheckBox, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { COURSES, getCourseById } from '../data/courses';
import { colors } from '../styles/styles';

// discount logic
function discountPercent(count) {
  if (count >= 3) return 10;
  if (count === 2) return 5;
  return 0;
}

export default function FeeCalculatorScreen({ route, navigation }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // if route adds a course (from CourseDetail)
  useEffect(() => {
    const addId = route.params?.addCourseId;
    if (addId && !selectedIds.includes(addId)) {
      setSelectedIds(prev => [...prev, addId]);
    }
  }, [route.params]);

  const toggle = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const subtotal = selectedIds.reduce((s, id) => s + (getCourseById(id)?.fee || 0), 0);
  const discountPct = discountPercent(selectedIds.length);
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const afterDiscount = subtotal - discountAmount;
  const vat = Math.round(afterDiscount * 0.15); // 15% VAT
  const total = afterDiscount + vat;

  function validateAndRequestQuote() {
    // error handling - check if types valid
    if (!name.trim()) { Alert.alert('Validation', 'Please enter your name'); return; }
    if (!phone.trim() && !email.trim()) { Alert.alert('Validation', 'Please enter a phone number or email'); return; }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) { Alert.alert('Validation', 'Please enter a valid email'); return; }

    // For demo, we'll show an alert with the quote details
    Alert.alert('Quote Requested', `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCourses: ${selectedIds.join(', ')}\nTotal (incl VAT): R${total}\n\nA consultant will contact you.`);
    // In a real app you would send this to server or email service
  }

  return (
    <View style={{ padding: 12 }}>
      <Text style={{ fontWeight: '700', fontSize: 18, color: colors.brandBlue }}>Select courses</Text>

      <FlatList
        data={COURSES}
        keyExtractor={i => i.id}
        renderItem={({item}) => (
          <View style={styles.courseRow}>
            <View style={{flex:1}}>
              <Text style={{fontWeight:'700'}}>{item.title}</Text>
              <Text>R{item.fee} • {item.duration}</Text>
            </View>
            <CheckBox
              value={selectedIds.includes(item.id)}
              onValueChange={() => toggle(item.id)}
              // CheckBox on Android requires different import, but Expo supports react-native CheckBox on platforms
            />
          </View>
        )}
      />

      <View style={{ marginTop: 12 }}>
        <Text style={{fontWeight:'600'}}>Subtotal: R{subtotal}</Text>
        <Text>Discount: {discountPct}% (-R{discountAmount})</Text>
        <Text>After discount: R{afterDiscount}</Text>
        <Text>VAT (15%): R{vat}</Text>
        <Text style={{fontWeight:'700', marginTop:6}}>Total (quote): R{total}</Text>
      </View>

      <View style={{ marginTop:12 }}>
        <Text style={{fontWeight:'700'}}>Your details</Text>
        <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName} />
        <TextInput placeholder="Phone number" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad"/>
        <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address"/>
        <Button title="Request Quote" onPress={validateAndRequestQuote} color={colors.brandGreen} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  courseRow: { flexDirection:'row', alignItems:'center', paddingVertical:8, borderBottomWidth:1, borderBottomColor:'#f0f0f0' },
  input: { borderWidth:1, borderColor:'#ddd', padding:8, marginVertical:6, borderRadius:6 }
});
