import { AppColors, type AppTheme } from '@/constants/app-colors';
import { CategoryColors } from '@/constants/category-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useExpense, useReceiptUrl } from '@/hooks/use-expenses';
import { parseLocalDateString } from '@/utils/date';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExpenseDetailScreen() {
  const colorScheme = useColorScheme();
  const theme: AppTheme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];
  const router = useRouter();
  const { expenseId } = useLocalSearchParams<{ expenseId?: string | string[] }>();

  const resolvedExpenseId = Array.isArray(expenseId) ? expenseId[0] : expenseId;
  const { data: expense, isLoading, isError } = useExpense(resolvedExpenseId);
  const receiptRef = expense?.receipt_url ?? null;
  const {
    data: receiptUrl,
    isLoading: isLoadingReceipt,
    isError: isReceiptError,
  } = useReceiptUrl(receiptRef);

  const categoryColorKey = expense?.category?.color_key;
  const categoryColor =
    categoryColorKey && categoryColorKey in CategoryColors
      ? CategoryColors[categoryColorKey as keyof typeof CategoryColors]
      : null;
  const iconBgColor = categoryColor ? categoryColor.bg[theme] : colors.cardBackground;
  const iconColor = categoryColor ? categoryColor.icon : colors.textSecondary;
  const categoryName = expense?.category?.name ?? 'Sin categoría';
  const description = expense?.description || 'Sin descripción';

  const dateLabel = expense
    ? parseLocalDateString(expense.expense_date).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const showError = !resolvedExpenseId || isError || (!isLoading && !expense);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.header, { borderBottomColor: colors.cardBorder, backgroundColor: colors.surface }]}> 
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && { backgroundColor: colors.cardBorder },
          ]}
        >
          <MaterialIcons name="arrow-back" size={22} color={colors.textSecondary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Detalle del gasto</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : showError ? (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No se pudo cargar el gasto</Text>
          </View>
        ) : (
          <>
            <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}> 
              <View style={[styles.iconBadge, { backgroundColor: iconBgColor }]}> 
                <MaterialIcons
                  name={(expense?.category?.icon_name as any) || 'receipt'}
                  size={24}
                  color={iconColor}
                />
              </View>
              <Text style={[styles.amount, { color: colors.textPrimary }]}>${expense?.amount.toFixed(2)}</Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>{description}</Text>
              <View style={styles.metaRow}>
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>{categoryName}</Text>
                <View style={[styles.metaDot, { backgroundColor: colors.textSecondary }]} />
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>{dateLabel}</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Detalles</Text>
              <View style={[styles.detailCard, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}> 
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Categoría</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{categoryName}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Fecha</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{dateLabel}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Monto</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>${expense?.amount.toFixed(2)}</Text>
                </View>
                {expense?.description ? (
                  <View style={styles.detailRow}>
                    <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Nota</Text>
                    <Text style={[styles.detailValue, { color: colors.textPrimary }]}>{expense.description}</Text>
                  </View>
                ) : null}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Recibo</Text>
              <View style={[styles.receiptCard, { backgroundColor: colors.surface, borderColor: colors.cardBorder }]}> 
                {expense?.receipt_url ? (
                  isLoadingReceipt ? (
                    <ActivityIndicator size="large" color={colors.primary} />
                  ) : receiptUrl ? (
                    <Image source={{ uri: receiptUrl }} style={styles.receiptImage} contentFit="cover" />
                  ) : (
                    <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No se pudo cargar el recibo</Text>
                  )
                ) : (
                  <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No hay recibo adjunto</Text>
                )}
                {isReceiptError && !isLoadingReceipt && !receiptUrl ? (
                  <Text style={[styles.helperText, { color: colors.textSecondary }]}>Intenta nuevamente más tarde</Text>
                ) : null}
              </View>
            </View>
          </>
        )}
      </ScrollView>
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
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  headerSpacer: {
    width: 40,
    height: 40,
  },
  scrollContent: {
    padding: 16,
    gap: 20,
    paddingBottom: 32,
  },
  loadingContainer: {
    paddingVertical: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    paddingVertical: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  helperText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
  },
  summaryCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  description: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '500',
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  detailCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
    textAlign: 'right',
  },
  receiptCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  receiptImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
  },
});
