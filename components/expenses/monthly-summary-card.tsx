import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { WeeklyBarChart } from './weekly-bar-chart';

type MonthlySummaryCardProps = {
  monthName?: string;
  totalAmount?: number;
  percentChange?: number;
  weeklyData?: number[];
  currentWeekIndex?: number;
  weeklyLabels?: string[];
  isLoading?: boolean;
};

export function MonthlySummaryCard({
  monthName = new Date().toLocaleDateString('es-ES', { month: 'long' }),
  totalAmount = 0,
  percentChange = 0,
  weeklyData = [0, 0, 0, 0],
  currentWeekIndex = Math.floor((new Date().getDate() - 1) / 7),
  weeklyLabels,
  isLoading = false,
}: MonthlySummaryCardProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  const isDecrease = percentChange < 0;
  const changeColor = isDecrease ? colors.success : colors.danger;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.cardBorder,
        },
      ]}
    >
      {/* Decorative blur */}
      <View style={[styles.decorativeBlur, { backgroundColor: colors.primary, opacity: 0.1 }]} />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <>
          <View style={styles.header}>
            <View>
              <Text style={[styles.monthLabel, { color: colors.textSecondary }]}>
                Total {monthName.charAt(0).toUpperCase() + monthName.slice(1)}
              </Text>
              <Text style={[styles.totalAmount, { color: colors.textPrimary }]}>
                ${totalAmount.toFixed(2)}
              </Text>
            </View>

            {percentChange !== 0 && (
              <View style={[styles.changeBadge, { backgroundColor: changeColor + '20' }]}>
                <MaterialIcons
                  name={isDecrease ? 'trending-down' : 'trending-up'}
                  size={16}
                  color={changeColor}
                />
                <Text style={[styles.changeText, { color: changeColor }]}>
                  {Math.abs(percentChange)}% vs mes anterior
                </Text>
              </View>
            )}
          </View>

          <View style={styles.chartContainer}>
            <WeeklyBarChart
              data={weeklyData}
              highlightedIndex={currentWeekIndex}
              labels={weeklyLabels}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  decorativeBlur: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 128,
    height: 128,
    borderRadius: 64,
  },
  loadingContainer: {
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    zIndex: 1,
  },
  monthLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chartContainer: {
    marginTop: 8,
  },
});
