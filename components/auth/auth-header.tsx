import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { AuthColors } from '@/constants/auth-theme';

const HEADER_HEIGHT = 256;

type AuthHeaderProps = {
  gradientEndColor?: string;
};

export function AuthHeader({ gradientEndColor }: AuthHeaderProps) {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/car-dashboard.jpg')}
        style={styles.backgroundImage}
        contentFit="cover"
      />
      <LinearGradient
        colors={[AuthColors.gradientStart, gradientEndColor ?? AuthColors.gradientEnd]}
        style={styles.gradient}
      />
      <View style={styles.iconWrapper}>
        <View style={styles.iconContainer}>
          <MaterialIcons name="directions-car" size={36} color="#FFFFFF" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: HEADER_HEIGHT,
    width: '100%',
    position: 'relative',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: HEADER_HEIGHT * 0.7,
  },
  iconWrapper: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  iconContainer: {
    width: 64,
    height: 64,
    backgroundColor: AuthColors.primary,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '3deg' }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
