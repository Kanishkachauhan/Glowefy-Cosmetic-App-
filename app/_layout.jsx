
import { Stack, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';



export default function StackLayout() {
  

  return (
   
<Stack>
    <Stack.Screen name="(home)" options={{ headerShown: false }} />
</Stack>

  );
}
