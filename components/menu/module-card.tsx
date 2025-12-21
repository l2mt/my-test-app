import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { AppColors, type AppTheme } from '@/constants/app-colors';

type ModuleCardProps = {
  theme: AppTheme;
  title: string;
  description: string;
  iconName: React.ComponentProps<typeof MaterialIcons>['name'];
  accentColor: string;
  accentBackgroundColor: string;
  onPress: () => void;
  style?: ViewStyle;
};

export function ModuleCard({
  theme,
  title,
  description,
  iconName,
  accentColor,
  accentBackgroundColor,
  onPress,
  style,
}: ModuleCardProps) {
  const colors = AppColors[theme];
  const backgroundIconOpacity = theme === 'dark' ? 0.08 : 0.06;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed, style]}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder },
        ]}
      >
        <View style={styles.content}>
          <View style={[styles.iconContainer, { backgroundColor: accentBackgroundColor }]}>
            <MaterialIcons name={iconName} size={24} color={accentColor} />
          </View>

          <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
          <Text
            style={[styles.description, { color: colors.textSecondary }]}
            numberOfLines={2}
          >
            {description}
          </Text>

          <View style={styles.ctaRow}>
            <Text style={[styles.ctaText, { color: accentColor }]}>Entrar</Text>
            <MaterialIcons name="arrow-forward" size={18} color={accentColor} />
          </View>
        </View>

        <View pointerEvents="none" style={styles.backgroundIcon}>
          <MaterialIcons
            name={iconName}
            size={140}
            color={colors.textPrimary}
            style={{ opacity: backgroundIconOpacity }}
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  pressed: {
    transform: [{ scale: 0.985 }],
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
    overflow: 'hidden',
  },
  content: {
    gap: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  ctaRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '700',
  },
  backgroundIcon: {
    position: 'absolute',
    top: -16,
    right: -16,
  },
});
