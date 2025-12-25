import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type AddReceiptButtonProps = {
  imageUri: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
  isUploading?: boolean;
};

export function AddReceiptButton({
  imageUri,
  onPickImage,
  onRemoveImage,
  isUploading = false,
}: AddReceiptButtonProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  if (imageUri) {
    return (
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.image} contentFit="cover" />
        {isUploading && (
          <View style={styles.uploadingOverlay}>
            <ActivityIndicator size="large" color="#FFFFFF" />
          </View>
        )}
        {!isUploading && (
          <Pressable
            onPress={onRemoveImage}
            style={[styles.removeButton, { backgroundColor: colors.danger }]}
          >
            <MaterialIcons name="close" size={20} color="#FFFFFF" />
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <Pressable
      onPress={onPickImage}
      style={({ pressed }) => [
        styles.container,
        {
          borderColor: colors.cardBorder,
          backgroundColor: pressed ? colors.primary + '05' : 'transparent',
        },
      ]}
    >
      <MaterialIcons
        name="add-a-photo"
        size={32}
        color={colors.textSecondary}
      />
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        Añadir Recibo
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  imageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  uploadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});
