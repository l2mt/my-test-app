import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert } from 'react-native';

export function useReceiptPicker() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    try {
      setIsLoading(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        const selectedUri = result.assets?.[0]?.uri;
        if (selectedUri) {
          setImageUri(selectedUri);
        } else {
          Alert.alert('Error', 'No se pudo seleccionar la imagen');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    } finally {
      setIsLoading(false);
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permiso denegado',
          'Se necesita acceso a la cámara para tomar fotos'
        );
        return;
      }

      setIsLoading(true);
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        const selectedUri = result.assets?.[0]?.uri;
        if (selectedUri) {
          setImageUri(selectedUri);
        } else {
          Alert.alert('Error', 'No se pudo tomar la foto');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo tomar la foto');
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => setImageUri(null);

  const showOptions = () => {
    Alert.alert('Seleccionar recibo', 'Elige una opción', [
      {
        text: 'Tomar foto',
        onPress: takePhoto,
      },
      {
        text: 'Elegir de galería',
        onPress: pickImage,
      },
      {
        text: 'Cancelar',
        style: 'cancel',
      },
    ]);
  };

  return {
    imageUri,
    pickImage,
    takePhoto,
    clearImage,
    showOptions,
    isLoading,
  };
}
