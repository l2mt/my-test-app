import { fireEvent, render, waitFor } from '@testing-library/react-native';
import LoginScreen from '@/app/(auth)/login';

const mockSignIn = jest.fn();

jest.mock('@/context/auth-context', () => ({
  useAuth: () => ({
    signIn: mockSignIn,
  }),
}));

const mockRouter = {
  replace: jest.fn(),
  push: jest.fn(),
  back: jest.fn(),
};

jest.mock('expo-router', () => ({
  Link: ({ children }: { children: React.ReactNode }) => children,
  useRouter: () => mockRouter,
}));

describe('LoginScreen', () => {
  beforeEach(() => {
    mockSignIn.mockReset();
    mockSignIn.mockResolvedValue({ error: null });
  });

  it('shows validation errors for invalid values', () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);

    fireEvent.changeText(getByPlaceholderText('ejemplo@correo.com'), 'correo@');
    fireEvent.changeText(getByPlaceholderText('••••••••'), '123');
    fireEvent.press(getByText('Iniciar Sesión'));

    expect(getByText('Correo electrónico inválido')).toBeTruthy();
    expect(
      getByText('La contraseña debe tener al menos 6 caracteres')
    ).toBeTruthy();
  });

  it('shows error for invalid email', () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);

    fireEvent.changeText(getByPlaceholderText('ejemplo@correo.com'), 'correo@');
    fireEvent.changeText(getByPlaceholderText('••••••••'), '123456');
    fireEvent.press(getByText('Iniciar Sesión'));

    expect(getByText('Correo electrónico inválido')).toBeTruthy();
  });

  it('normalizes email before calling signIn', async () => {
    const { getByPlaceholderText, getByText } = render(<LoginScreen />);

    fireEvent.changeText(
      getByPlaceholderText('ejemplo@correo.com'),
      '  USER@Email.com '
    );
    fireEvent.changeText(getByPlaceholderText('••••••••'), '123456');
    fireEvent.press(getByText('Iniciar Sesión'));

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith('user@email.com', '123456');
    });
  });
});
