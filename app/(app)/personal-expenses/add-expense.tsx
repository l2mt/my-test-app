import { AddReceiptButton } from '@/components/expenses/add-receipt-button';
import { AmountDisplay } from '@/components/expenses/amount-display';
import { CategorySelector } from '@/components/expenses/category-selector';
import { DatePickerButton } from '@/components/expenses/date-picker-button';
import { NoteInput } from '@/components/expenses/note-input';
import { AppColors, type AppTheme } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCategories, useCreateExpense } from '@/hooks/use-expenses';
import { useReceiptPicker } from '@/hooks/use-receipt';
import { ExpensesService } from '@/services/expenses-service';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AddExpenseScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];
  const router = useRouter();

  // Form state
  const [amount, setAmount] = useState(0);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [date, setDate] = useState(new Date());
  const [note, setNote] = useState('');

  // Hooks
  const { data: categories = [], isLoading: loadingCategories } = useCategories();
  const { mutate: createExpense, isPending } = useCreateExpense();
  const { imageUri, showOptions, clearImage, isLoading: uploadingImage } =
    useReceiptPicker();

  const handleSave = async () => {
    // Validation
    if (amount <= 0) {
      Alert.alert('Error', 'El monto debe ser mayor a 0');
      return;
    }

    if (!categoryId) {
      Alert.alert('Error', 'Selecciona una categoría');
      return;
    }

    try {
      let receiptUrl: string | null = null;

      // Upload receipt if exists
      if (imageUri) {
        // Create expense first to get ID
        const tempExpense = await new Promise<{
          id: string;
          receipt_url: string | null;
        }>((resolve, reject) => {
          createExpense(
            {
              category_id: categoryId,
              amount,
              description: note || null,
              expense_date: date.toISOString().split('T')[0],
              receipt_url: null,
            },
            {
              onSuccess: (data) => resolve(data),
              onError: (error) => reject(error),
            }
          );
        });

        // Upload receipt
        receiptUrl = await ExpensesService.uploadReceipt(
          tempExpense.id,
          imageUri
        );

        // Update expense with receipt URL
        await ExpensesService.updateExpense(tempExpense.id, { receipt_url: receiptUrl });
        
        router.back();
      } else {
        // No receipt, just create expense
        createExpense(
          {
            category_id: categoryId,
            amount,
            description: note || null,
            expense_date: date.toISOString().split('T')[0],
            receipt_url: null,
          },
          {
            onSuccess: () => router.back(),
          }
        );
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el gasto');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: colors.surface + 'E6',
            borderBottomColor: colors.cardBorder,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && { opacity: 0.5 },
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
          disabled={isPending}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && { opacity: 0.5 },
          ]}
        >
          <Text
            style={[
              styles.saveButton,
              {
                color: isPending ? colors.textSecondary : colors.primary,
              },
            ]}
          >
            Guardar
          </Text>
        </Pressable>
      </View>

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
              isUploading={uploadingImage}
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomContainer,
          {
            backgroundColor: colors.background,
          },
        ]}
      >
        <Pressable
          onPress={handleSave}
          disabled={isPending}
          style={({ pressed }) => [
            styles.ctaButton,
            {
              backgroundColor: isPending
                ? colors.textSecondary
                : colors.primary,
            },
            pressed && !isPending && { opacity: 0.9 },
          ]}
        >
          {isPending ? (
            <Text style={styles.ctaText}>Guardando...</Text>
          ) : (
            <>
              <Text style={styles.ctaText}>Registrar Gasto</Text>
              <MaterialIcons name="arrow-forward" size={22} color="#FFFFFF" />
            </>
          )}
        </Pressable>
      </View>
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
  headerButton: {
    width: 48,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  saveButton: {
    fontSize: 16,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  detailsSection: {
    paddingHorizontal: 16,
    paddingTop: 24,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
