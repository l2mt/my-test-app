# Supabase: configuración y recreación

Este documento define el flujo para usar migrations y poder recrear un proyecto Supabase hosteado si se borra.

## Requisitos
- Supabase CLI instalado y autenticado (`supabase login`)
- Variables en `.env` (no commitear)

## Flujo recomendado (local + remoto)

### 1) Inicializar o reusar la configuración del repo
El repo ya incluye `supabase/config.toml`, `supabase/migrations/` y `supabase/seed.sql`.

### 2) Desarrollo local
```bash
supabase start
supabase db reset
```

### 3) Vincular con un proyecto hosteado
```bash
supabase link --project-ref <project_ref>
```

### 4) Aplicar migrations al remoto
```bash
supabase db push
```

### 5) (Opcional) Seed de datos
```bash
supabase db seed
```

## Recreación completa (si borras el proyecto hosteado)
1. Crear un nuevo proyecto en el dashboard de Supabase.
2. Obtener el nuevo `project_ref` y claves API.
3. Actualizar `.env` con las nuevas credenciales.
4. Ejecutar:
   ```bash
   supabase link --project-ref <nuevo_project_ref>
   supabase db push
   supabase db seed
   ```

## Notas importantes
- Las migrations son la fuente de verdad del esquema.
- Evita cambios manuales en el SQL Editor si quieres mantener el esquema reproducible.
- Si necesitas cambios, crea una nueva migration y vuelve a ejecutar `supabase db push`.

