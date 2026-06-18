import { useFonts, Outfit_200ExtraLight } from '@expo-google-fonts/outfit';
import { LoginScreen } from './src/screens/login';

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_200ExtraLight,
  });

  if (!fontsLoaded) {
    return null;
  }

  return <LoginScreen />;
}
