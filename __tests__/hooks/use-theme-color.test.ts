import { renderHook } from '@testing-library/react-native';
import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

jest.mock('@/hooks/use-color-scheme', () => ({
  useColorScheme: () => 'light',
}));

describe('useThemeColor', () => {
  it('returns the provided light override', () => {
    const { result } = renderHook(() =>
      useThemeColor({ light: '#ffffff' }, 'text')
    );

    expect(result.current).toBe('#ffffff');
  });

  it('falls back to theme color when no override', () => {
    const { result } = renderHook(() => useThemeColor({}, 'text'));

    expect(result.current).toBe(Colors.light.text);
  });
});
