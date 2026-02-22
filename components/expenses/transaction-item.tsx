import { AppColors } from '@/constants/app-colors';
import { CategoryColors } from '@/constants/category-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Expense } from '@/services/expenses-service';
import { parseLocalDateString } from '@/utils/date';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TransactionItemProps = {
  expense: Expense;
  onPress?: () => void;
};

export function TransactionItem({ expense, onPress }: TransactionItemProps) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'light' ? 'light' : 'dark';
  const colors = AppColors[theme];

  const categoryColorKey = expense.category?.color_key;
  const fallbackColor = {
    icon: colors.textSecondary,
    bg: {
      light: colors.cardBackground,
      dark: colors.cardBackground,
    },
  };
  const categoryColor =
    categoryColorKey && categoryColorKey in CategoryColors
      ? CategoryColors[categoryColorKey as keyof typeof CategoryColors]
      : fallbackColor;

  const iconColor = categoryColor.icon;
  const iconBgColor = categoryColor.bg[theme];

  // Format date
  const expenseDate = parseLocalDateString(expense.expense_date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let dateLabel = '';
  if (expenseDate.toDateString() === today.toDateString()) {
    dateLabel = 'Hoy';
  } else if (expenseDate.toDateString() === yesterday.toDateString()) {
    dateLabel = 'Ayer';
  } else {
    dateLabel = expenseDate.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
    });
  }

  const subtitle = expense.category
    ? `${expense.category.name} • ${dateLabel}`
    : dateLabel;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.cardBorder,
        },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
          <MaterialIcons
            name={(expense.category?.icon_name as any) ||'receipt'}
            size={20}
            color={iconColor}
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {expense.description || 'Sin descripción'}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        </View>

        <Text style={[styles.amount, { color: colors.textPrimary }]}>
          -${expense.amount.toFixed(2)}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
  },
});
