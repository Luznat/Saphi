import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, Text, View } from 'react-native';

import { palette } from '../../theme/colors';
import { styles } from './style';

export function LoginScreen() {
  function handleLogin() {
    // TODO: navigate to login flow
  }

  function handleRegister() {
    // TODO: navigate to register flow
  }

  return (
    <LinearGradient
      colors={[palette.lilac, palette.coral]}
      style={styles.background}
    >
      <StatusBar style="dark" />

      <Image
        source={require('../../../assets/login/Group 6 (1).png')}
        style={styles.footerDecoration}
        resizeMode="contain"
      />

      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Saphi</Text>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Entrar</Text>
          </Pressable>

          <Pressable style={styles.registerButton} onPress={handleRegister}>
            <Text style={styles.registerText}>Cadastrar</Text>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}
