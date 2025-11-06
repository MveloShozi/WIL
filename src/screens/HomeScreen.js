import { Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/styles';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../../assets/logo.png')} style={styles.logo}/>
      <Text style={styles.title}>Empowering Skills. Empowering Lives.</Text>
      <Text style={styles.intro}>
        Empowering the Nation provides practical skills training for domestic workers and gardeners in Johannesburg.
      </Text>

      <View style={styles.buttonRow}>
        <View style={styles.btn}>
          <Button title="Six-Month Courses" color={colors.brandBlue} onPress={() => navigation.navigate('CourseList', { filter: 'six-month', title:'Six-Month Courses' })} />
        </View>

        <View style={styles.btn}>
          <Button title="Six-Week Courses" color={colors.brandBlue} onPress={() => navigation.navigate('CourseList', { filter: 'six-week', title:'Six-Week Courses' })} />
        </View>

        <View style={styles.btn}>
          <Button title="Calculate Fees" color={colors.brandGreen} onPress={() => navigation.navigate('Fees')} />
        </View>

        <View style={styles.btn}>
          <Button title="Contact" onPress={() => navigation.navigate('Contact')} />
        </View>
      </View>

      <View style={styles.summary}>
        <Text style={styles.h2}>Six-month Courses</Text>
        <Text>First Aid • Sewing • Landscaping • Life Skills</Text>

        <Text style={[styles.h2, {marginTop:12}]}>Six-week Courses</Text>
        <Text>Child Minding • Cooking • Garden Maintenance</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#F8FAFC' },
  logo: { width: 96, height: 96, marginTop: 12, marginBottom: 12, resizeMode:'contain' },
  title: { fontSize: 22, fontWeight: '700', color: colors.brandBlue, textAlign:'center' },
  intro: { textAlign:'center', marginTop:8, color:'#333', marginBottom:16 },
  buttonRow: { width:'100%' },
  btn: { marginVertical:8 },
  summary: { width:'100%', marginTop:16 }
});
