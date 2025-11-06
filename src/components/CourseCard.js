import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../styles/styles';

export default function CourseCard({ course, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(course)}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.fee}>R{course.fee}</Text>
      <Text numberOfLines={2} style={styles.purpose}>{course.purpose}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderColor: '#e6e6e6',
    borderWidth: 1,
    padding: 12,
    marginVertical: 8,
    borderRadius: 8
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.brandBlue },
  fee: { color: colors.brandGreen, marginTop: 6, fontWeight:'600' },
  purpose: { marginTop: 6, color:'#333' }
});
