jest.mock('react-native-reanimated', () => {
  const Reanimated = {
    createAnimatedComponent: (Component: unknown) => Component,
    useSharedValue: (value: number) => ({ value }),
    useAnimatedStyle: (fn: () => Record<string, unknown>) => fn(),
    withSpring: (value: number) => value,
  };

  return {
    __esModule: true,
    default: Reanimated,
    ...Reanimated,
  };
});

import { fireEvent, renderRouter } from 'expo-router/testing-library';
import { Slot } from 'expo-router';
import LoginScreen from '@/app/(auth)/login';
import RegisterScreen from '@/app/(auth)/register';

jest.mock('@/context/auth-context', () => ({
  useAuth: () => ({
    signIn: jest.fn(),
  }),
}));

const RootLayout = () => <Slot />;
const AuthLayout = () => <Slot />;

describe('Auth navigation links', () => {
  it('navigates from login to register', () => {
    const { getByText, getPathname } = renderRouter(
      {
        _layout: RootLayout,
        '(auth)/_layout': AuthLayout,
        '(auth)/login': LoginScreen,
        '(auth)/register': RegisterScreen,
      },
      { initialUrl: '/(auth)/login' }
    );

    fireEvent.press(getByText('Regístrate'));

    expect(getPathname()).toBe('/register');
  });
});
