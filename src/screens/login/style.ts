import { StyleSheet } from 'react-native';

import { colors, palette } from '../../theme/colors';
import { fonts } from '../../theme/fonts';

export const footerDecorationLayout = {
  width: 520,
  height: 350,
  bottom: 0,
  left: 0,
  translateX: -40,
  translateY: 135,
};

export const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 32,
    paddingBottom: 64,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 52,
    fontFamily: fonts.logo,
    color: palette.lavender,
    letterSpacing: 6,
  },
  actions: {
    alignItems: 'center',
    gap: 16,
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  registerButton: {
    paddingVertical: 45,
  },
  registerText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  footerDecoration: {
    position: 'absolute',
    width: footerDecorationLayout.width,
    height: footerDecorationLayout.height,
    bottom: footerDecorationLayout.bottom,
    left: footerDecorationLayout.left,
    transform: [
      { translateX: footerDecorationLayout.translateX },
      { translateY: footerDecorationLayout.translateY },
    ],
  },
});
