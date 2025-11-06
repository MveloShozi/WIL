import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getCourseById } from '../data/courses';
import { colors } from '../styles/styles';

export default function CourseDetailScreen({ route, navigation }) {
  const id = route.params?.courseId;
  const course = getCourseById(id);

  if (!course) {
    return (
      <View style={{ padding:20 }}>
        <Text>Course not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={styles.title}>{course.title} — R{course.fee}</Text>
      <Text style={styles.heading}>Purpose</Text>
      <Text>{course.purpose}</Text>

      <Text style={[styles.heading,{marginTop:12}]}>Content</Text>
      {course.content.map((c,i) => <Text key={i}>• {c}</Text>)}

      <View style={{ marginTop: 18 }}>
        <Button title="Add to Fee Calculator" color={colors.brandGreen} onPress={() => {
          // pass selection to Fees screen (simple approach: navigate with course id)
          navigation.navigate('Fees', { addCourseId: course.id });
        }}/>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize:18, fontWeight:'700', color: colors.brandBlue },
  heading: { marginTop:10, fontWeight:'700' }
});
