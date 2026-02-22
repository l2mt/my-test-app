import { AppColors } from '@/constants/app-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, Text, View } from 'react-native';

type WeeklyBarChartProps = {
  data: number[];
  highlightedIndex: number;
  labels?: string[];
};

export function WeeklyBarChart({
  data,
  highlightedIndex,
  labels,
}: WeeklyBarChartProps) {
  const colorScheme = useColorScheme();
  const colors = AppColors[colorScheme === 'light' ? 'light' : 'dark'];

  const maxValue = Math.max(...data, 1);
  const resolvedLabels =
    labels && labels.length === data.length
      ? labels
      : data.map((_, index) => `Sem ${index + 1}`);

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {data.map((value, index) => {
          const heightPercentage = (value / maxValue) * 100;
          const isHighlighted = highlightedIndex >= 0 && index === highlightedIndex;

          return (
            <View key={index} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${heightPercentage}%`,
                    backgroundColor: isHighlighted
                      ? colors.primary
                      : colorScheme === 'dark'
                      ? 'rgba(255,255,255,0.1)'
                      : 'rgba(0,0,0,0.05)',
                  },
                  isHighlighted && styles.highlightedBar,
                ]}
              />
              {isHighlighted && value > 0 && (
                <View style={[styles.tooltip, { backgroundColor: colors.textPrimary }]}>
                  <Text style={styles.tooltipText}>${value.toFixed(0)}</Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.labels}>
        {resolvedLabels.map((label, index) => (
          <Text key={index} style={[styles.label, { color: colors.textSecondary }]}>
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 96,
    gap: 8,
  },
  barWrapper: {
    flex: 1,
    position: 'relative',
    alignItems: 'center',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    minHeight: 2,
  },
  highlightedBar: {
    shadowColor: '#137fec',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 4,
  },
  tooltip: {
    position: 'absolute',
    top: -32,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tooltipText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
