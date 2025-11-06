import { FlatList, View } from 'react-native';
import CourseCard from '../components/CourseCard';
import { COURSES } from '../data/courses';

export default function CourseListScreen({ navigation, route }) {
  const filter = route.params?.filter || 'six-month';
  const filtered = COURSES.filter(c => c.duration === filter);
  return (
    <View style={{ padding: 12 }}>
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({item}) => (
          <CourseCard course={item} onPress={(course) => navigation.navigate('CourseDetail', { courseId: course.id })}/>
        )}
      />
    </View>
  );
}
