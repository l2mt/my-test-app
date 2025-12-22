import { fireEvent, render } from '@testing-library/react-native';
import { AuthInput } from '@/components/auth/auth-input';

describe('AuthInput', () => {
  it('renders label and error text', () => {
    const { getByText } = render(
      <AuthInput
        label="Correo electrónico"
        placeholder="correo@ejemplo.com"
        error="El correo es requerido"
      />
    );

    expect(getByText('Correo electrónico')).toBeTruthy();
    expect(getByText('El correo es requerido')).toBeTruthy();
  });

  it('calls onChangeText when typing', () => {
    const handleChange = jest.fn();
    const { getByPlaceholderText } = render(
      <AuthInput
        label="Correo electrónico"
        placeholder="correo@ejemplo.com"
        icon="mail"
        onChangeText={handleChange}
      />
    );

    fireEvent.changeText(
      getByPlaceholderText('correo@ejemplo.com'),
      'usuario@correo.com'
    );

    expect(handleChange).toHaveBeenCalledWith('usuario@correo.com');
  });
});
