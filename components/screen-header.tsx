import { AppColors, type AppTheme } from '@/constants/app-colors';
import { useAuth } from '@/context/auth-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  showAvatar?: boolean;
  avatarUrl?: string;
  showOnlineIndicator?: boolean;
  rightAction?: {
    iconName: React.ComponentProps<typeof MaterialIcons>['name'];
    onPress: () => void;
    badge?: boolean;
  };
  sticky?: boolean;
  style?: ViewStyle;
};

export function ScreenHeader({
  title,
  subtitle,
  showAvatar = false,
  avatarUrl,
  showOnlineIndicator = false,
  rightAction,
  style,
}: ScreenHeaderProps) {
  const { user } = useAuth();
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];

  const defaultAvatarUrl = user?.user_metadata?.avatar_url || avatarUrl;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderBottomColor: colors.cardBorder },
        style,
      ]}
    >
      <View style={styles.content}>
        {showAvatar && (
          <View style={styles.avatarContainer}>
            {defaultAvatarUrl ? (
              <Image
                source={{ uri: defaultAvatarUrl }}
                style={styles.avatar}
                contentFit="cover"
              />
            ) : (
              <View
                style={[styles.avatarPlaceholder, { backgroundColor: colors.primary }]}
              >
                <MaterialIcons name="person" size={24} color="#FFFFFF" />
              </View>
            )}
            {showOnlineIndicator && (
              <View
                style={[
                  styles.onlineIndicator,
                  { backgroundColor: colors.success, borderColor: colors.surface },
                ]}
              />
            )}
          </View>
        )}

        <View style={styles.textContainer}>
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
          <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        </View>

        {rightAction && (
          <Pressable
            onPress={rightAction.onPress}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && { backgroundColor: colors.cardBorder },
            ]}
          >
            <MaterialIcons
              name={rightAction.iconName}
              size={24}
              color={colors.textSecondary}
            />
            {rightAction.badge && (
              <View style={[styles.badge, { backgroundColor: colors.danger }]} />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
