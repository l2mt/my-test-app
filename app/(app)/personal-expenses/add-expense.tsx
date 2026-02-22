import { AddReceiptButton } from '@/components/expenses/add-receipt-button';
import { AmountDisplay } from '@/components/expenses/amount-display';
import { CategorySelector } from '@/components/expenses/category-selector';
import { DatePickerButton } from '@/components/expenses/date-picker-button';
import { NoteInput } from '@/components/expenses/note-input';
import { AppColors, type AppTheme } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCategories, useCreateExpense, useUpdateExpense } from '@/hooks/use-expenses';
import { useReceiptPicker } from '@/hooks/use-receipt';
import { ExpensesService } from '@/services/expenses-service';
import { toLocalDateString } from '@/utils/date';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useQueryClient } from '@tanstack/react-query';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AddExpenseScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];
  const router = useRouter();
  const queryClient = useQueryClient();
  const headerPressBackground =
    colorScheme === 'light' ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.1)';
  const headerBorderColor = colorScheme === 'light' ? '#e5e7eb' : '#1f2937';
  const headerBlurIntensity = colorScheme === 'light' ? 24 : 32;
  const headerBackground = `${colors.background}CC`;
  const bottomFadeColors: [string, string] = [
    colors.background,
    `${colors.background}00`,
  ];

  // Form state
  const [amount, setAmount] = useState(0);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [date, setDate] = useState(new Date());
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Hooks
  const { data: categories = [], isLoading: loadingCategories } = useCategories();
  const { mutateAsync: createExpense, isPending } = useCreateExpense();
  const { mutateAsync: updateExpense } = useUpdateExpense();
  const { imageUri, showOptions, clearImage, isLoading: isPickingReceipt } =
    useReceiptPicker();

  const handleSave = async () => {
    if (isSaving || isPending) {
      return;
    }

    // Validation
    if (amount <= 0) {
      Alert.alert('Error', 'El monto debe ser mayor a 0');
      return;
    }

    if (!categoryId) {
      Alert.alert('Error', 'Selecciona una categoría');
      return;
    }

    setIsSaving(true);
    let createdExpenseId: string | null = null;
    let receiptPath: string | null = null;

    try {
      const createdExpense = await createExpense({
        category_id: categoryId,
        amount,
        description: note || null,
        expense_date: toLocalDateString(date),
        receipt_url: null,
      });
      createdExpenseId = createdExpense.id;

      if (imageUri) {
        receiptPath = await ExpensesService.uploadReceipt(
          createdExpense.id,
          imageUri
        );
        await updateExpense({
          id: createdExpense.id,
          updates: { receipt_url: receiptPath },
        });
      }

      router.back();
    } catch (error) {
      if (__DEV__) {
        console.warn('[expenses] save failed', error);
      }

      if (createdExpenseId) {
        try {
          if (receiptPath) {
            await ExpensesService.deleteReceipt(receiptPath);
          }
          await ExpensesService.deleteExpense(createdExpenseId);
          queryClient.invalidateQueries({ queryKey: ['expenses'] });
          queryClient.invalidateQueries({ queryKey: ['recent-expenses'] });
          queryClient.invalidateQueries({ queryKey: ['monthly-summary'] });
          queryClient.invalidateQueries({ queryKey: ['weekly-totals'] });
          queryClient.removeQueries({ queryKey: ['expense', createdExpenseId] });
        } catch (cleanupError) {
          if (__DEV__) {
            console.warn('[expenses] cleanup failed', cleanupError);
          }
        }
      }

      Alert.alert('Error', 'No se pudo guardar el gasto');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <BlurView
        intensity={headerBlurIntensity}
        tint={theme === 'light' ? 'light' : 'dark'}
        style={[
          styles.header,
          {
            backgroundColor: headerBackground,
            borderBottomColor: headerBorderColor,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && { backgroundColor: headerPressBackground },
          ]}
        >
          <MaterialIcons
            name="close"
            size={24}
            color={colors.textSecondary}
          />
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          NUEVO GASTO
        </Text>

        <Pressable
          onPress={handleSave}
          disabled={isSaving || isPending}
          style={({ pressed }) => [
            styles.textButton,
            pressed && { opacity: 0.6 },
          ]}
        >
          <Text
            style={[
              styles.saveButton,
              {
                color: isSaving || isPending ? colors.textSecondary : colors.primary,
              },
            ]}
          >
            Guardar
          </Text>
        </Pressable>
      </BlurView>

      {/* Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AmountDisplay value={amount} onChange={setAmount} />

        <CategorySelector
          categories={categories}
          selectedId={categoryId}
          onSelect={setCategoryId}
          isLoading={loadingCategories}
        />

        <View style={styles.detailsSection}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Detalles
          </Text>

          <View style={styles.detailsContent}>
            <DatePickerButton value={date} onChange={setDate} />
            <NoteInput value={note} onChange={setNote} />
            <AddReceiptButton
              imageUri={imageUri}
              onPickImage={showOptions}
              onRemoveImage={clearImage}
              isUploading={isPickingReceipt || (isSaving && !!imageUri)}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <LinearGradient
        colors={bottomFadeColors}
        start={{ x: 0, y: 1 }}
        end={{ x: 0, y: 0 }}
        style={styles.bottomContainer}
      >
        <Pressable
          onPress={handleSave}
          disabled={isSaving || isPending}
          style={({ pressed }) => [
            styles.ctaButton,
            {
              backgroundColor: isSaving || isPending
                ? colors.textSecondary
                : colors.primary,
            },
            pressed && !(isSaving || isPending) && { opacity: 0.9, transform: [{ scale: 0.98 }] },
          ]}
        >
          {isSaving || isPending ? (
            <Text style={styles.ctaText}>Guardando...</Text>
          ) : (
            <>
              <Text style={styles.ctaText}>Registrar Gasto</Text>
              <MaterialIcons name="arrow-forward" size={22} color="#FFFFFF" />
            </>
          )}
        </Pressable>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconButton: {
    width: 40,
    height: 40,
    marginLeft: -4,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: {
    minWidth: 56,
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  saveButton: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  detailsSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  detailsContent: {
    gap: 16,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingTop: 32,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: 16,
    shadowColor: '#137fec',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 9,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
