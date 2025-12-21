# My Super App - Gestión de Vehículos

Aplicación móvil para gestionar el mantenimiento de tu vehículo, construida con React Native (Expo) y Supabase.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Cuenta en [Supabase](https://supabase.com/)
- (Opcional) [Expo Go](https://expo.dev/client) en tu dispositivo móvil

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd my-super-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y configura tus credenciales:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de Supabase:

```env
EXPO_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
```

## Configuración de Supabase

### 1. Crear un proyecto en Supabase

1. Ve a [https://supabase.com](https://supabase.com) y crea una cuenta o inicia sesión
2. Haz clic en **"New Project"**
3. Completa los datos:
   - **Name**: Nombre de tu proyecto (ej: `my-super-app`)
   - **Database Password**: Genera una contraseña segura (guárdala)
   - **Region**: Selecciona la región más cercana a tus usuarios
4. Haz clic en **"Create new project"** y espera a que se inicialice

### 2. Obtener las credenciales

1. En tu proyecto de Supabase, ve a **Settings** (ícono de engranaje) → **API**
2. Copia los siguientes valores:
   - **Project URL**: Este es tu `EXPO_PUBLIC_SUPABASE_URL`
   - **anon public**: Este es tu `EXPO_PUBLIC_SUPABASE_ANON_KEY`

### 3. Configurar autenticación por Email

1. Ve a **Authentication** → **Providers**
2. Asegúrate de que **Email** esté habilitado
3. Configura las opciones según tu preferencia:
   - **Enable Email Confirmations**: Activa/desactiva confirmación por email
   - **Enable Email Change**: Permitir cambio de email

### 4. Configurar plantillas de email (Opcional)

1. Ve a **Authentication** → **Email Templates**
2. Personaliza las plantillas en español:

#### Plantilla de Confirmación de Email

```
Asunto: Confirma tu cuenta en My Super App

Contenido:
<h2>Confirma tu correo electrónico</h2>
<p>Haz clic en el siguiente enlace para confirmar tu cuenta:</p>
<p><a href="{{ .ConfirmationURL }}">Confirmar Email</a></p>
```

#### Plantilla de Recuperación de Contraseña

```
Asunto: Recupera tu contraseña - My Super App

Contenido:
<h2>Recuperación de contraseña</h2>
<p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
<p><a href="{{ .ConfirmationURL }}">Restablecer Contraseña</a></p>
```

### 5. Configurar tabla de perfiles de usuario (Opcional)

Si deseas almacenar información adicional de los usuarios, ejecuta el siguiente SQL en el **SQL Editor** de Supabase:

```sql
-- Crear tabla de perfiles
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'premium')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Política: Los usuarios pueden ver su propio perfil
CREATE POLICY "Users can view own profile"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Política: Los usuarios pueden actualizar su propio perfil
CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

-- Política: Los admins pueden ver todos los perfiles
CREATE POLICY "Admins can view all profiles"
  ON public.profiles
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Función para crear perfil automáticamente al registrarse
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para ejecutar la función al crear usuario
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Función para actualizar el timestamp de updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar updated_at automáticamente
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
```

### 6. Configurar roles de usuario

Los roles disponibles son:
- `user`: Usuario estándar (por defecto)
- `admin`: Administrador con acceso completo
- `premium`: Usuario con funciones premium

#### Cambiar rol de un usuario (desde SQL Editor)

```sql
-- Cambiar un usuario a admin
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'admin@ejemplo.com';

-- Cambiar un usuario a premium
UPDATE public.profiles
SET role = 'premium'
WHERE email = 'usuario@ejemplo.com';
```

#### Crear un usuario admin inicial

1. Registra un usuario normalmente desde la app
2. Ve al **SQL Editor** en Supabase y ejecuta:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'tu-email@ejemplo.com';
```

## Ejecutar la aplicación

### Desarrollo

```bash
# Iniciar el servidor de desarrollo
npm start

# O con Expo CLI directamente
npx expo start
```

### Opciones de ejecución

Una vez iniciado el servidor, puedes:

- **Presionar `i`**: Abrir en simulador iOS (requiere macOS y Xcode)
- **Presionar `a`**: Abrir en emulador Android (requiere Android Studio)
- **Presionar `w`**: Abrir en navegador web
- **Escanear QR**: Usar la app Expo Go en tu dispositivo físico

### Ejecutar en plataformas específicas

```bash
# iOS (requiere macOS)
npm run ios

# Android
npm run android

# Web
npm run web
```

## Estructura del Proyecto

```
my-super-app/
├── app/                    # Rutas (Expo Router)
│   ├── (auth)/            # Pantallas de autenticación
│   │   ├── _layout.tsx
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/            # Pantallas principales (tabs)
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   ├── _layout.tsx        # Layout raíz
│   └── modal.tsx
├── components/            # Componentes reutilizables
│   ├── auth/             # Componentes de autenticación
│   │   ├── auth-button.tsx
│   │   ├── auth-header.tsx
│   │   └── auth-input.tsx
│   └── ui/               # Componentes de UI generales
├── constants/            # Constantes y temas
│   ├── auth-theme.ts
│   └── theme.ts
├── context/              # Contextos de React
│   └── auth-context.tsx
├── hooks/                # Hooks personalizados
├── lib/                  # Utilidades y configuraciones
│   └── supabase.ts
└── assets/               # Imágenes y recursos
```

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run ios` | Ejecuta en simulador iOS |
| `npm run android` | Ejecuta en emulador Android |
| `npm run web` | Ejecuta en navegador web |
| `npm run lint` | Ejecuta el linter |

## Solución de Problemas

### Error: "Missing Supabase URL or Anon Key"

Asegúrate de que el archivo `.env` existe y contiene las credenciales correctas.

### Error: "Network request failed"

1. Verifica tu conexión a internet
2. Confirma que las credenciales de Supabase son correctas
3. Revisa que el proyecto de Supabase esté activo

### La sesión no persiste al reiniciar la app

Esto puede ocurrir en desarrollo. En producción con un build nativo, la sesión se guardará correctamente en SecureStore.

### Error de autenticación "Email not confirmed"

1. Ve a **Authentication** → **Providers** en Supabase
2. Desactiva temporalmente "Enable Email Confirmations" para desarrollo
3. O confirma el email del usuario desde **Authentication** → **Users**

### Emulador de Android fuera de la pantalla (Windows)

Si la ventana del emulador aparece demasiado arriba o fuera de la pantalla, cierra el emulador y ejecuta:

```powershell
.\scripts\fix-emulator-window.ps1 -AvdName Pixel_7a_API_36 -Scale 0.75 -X 0 -Y 0
```

Esto fuerza la posición y escala en `emulator-user.ini` y lo deja en solo lectura para evitar que se reescriba.

## Recursos Adicionales

- [Documentación de Expo](https://docs.expo.dev/)
- [Documentación de Supabase](https://supabase.com/docs)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Supabase Auth con React Native](https://supabase.com/docs/guides/auth/quickstarts/react-native)

## Licencia

Este proyecto es privado y confidencial.
