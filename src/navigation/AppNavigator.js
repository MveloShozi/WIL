import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ContactScreen from '../../screens/ContactScreen';
import CourseDetailScreen from '../../screens/CourseDetailScreen';
import CourseListScreen from '../../screens/CourseListScreen';
import FeeCalculatorScreen from '../../screens/FeeCalculatorScreen';
import HomeScreen from '../../screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{headerTitleAlign:'center'}}>
        <Stack.Screen name="Home" component={HomeScreen} options={{title:'Empowering the Nation'}}/>
        <Stack.Screen name="CourseList" component={CourseListScreen} options={({route})=>({ title: route.params?.title ?? 'Courses' })}/>
        <Stack.Screen name="CourseDetail" component={CourseDetailScreen} options={{title:'Course Detail'}}/>
        <Stack.Screen name="Fees" component={FeeCalculatorScreen} options={{title:'Fee Calculator'}}/>
        <Stack.Screen name="Contact" component={ContactScreen} options={{title:'Contact'}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
