# Ejemplos de planes

## Limpieza de pantallas/rutas del template (Expo Router)

1. Inventariar rutas y dependencias
2. Confirmar qué conservar vs eliminar
3. Eliminar rutas y limpiar referencias
4. Correr lint y smoke test

**Criterios de aceptación**
- La app arranca sin errores.
- No hay imports/rutas rotas.
- `npm run lint` pasa.

## Feature nueva con backend (Supabase)

1. Definir alcance y modelo de datos
2. Crear migración (tablas + RLS)
3. Implementar queries/mutations en hooks
4. Construir UI y estados de carga
5. Probar flujo end-to-end y lint

**Criterios de aceptación**
- Migración reproducible en repo.
- RLS evita lecturas/escrituras ajenas.
- Caché se invalida correctamente tras mutaciones.
