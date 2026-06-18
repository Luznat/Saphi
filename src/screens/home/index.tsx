import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

import { styles } from './style';

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.logo}>Saphi</Text>
        <Text style={styles.tagline}>Comunidade e relacionamentos seguros</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.description}>
          Um espaço acolhedor para conectar, compartilhar e construir vínculos com
          respeito e segurança.
        </Text>
      </View>
    </View>
  );
}
