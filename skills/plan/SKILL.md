---
name: plan
description: Generate, update, and persist clear multi-step task plans. Use when the user asks for a plan/roadmap (e.g. "haz un plan", "plan", "roadmap", "pasos") or asks to create/read/update/delete plan files under $CODEX_HOME/plans.
---

# Plan

## Overview
Crear un plan corto, verificable y mantenible usando `update_plan`, y mantenerlo actualizado mientras ejecutas el trabajo. Opcionalmente, persistir planes como archivos Markdown.

## Workflow

### 1) Aclarar el alcance
- Hacer hasta 3 preguntas si el alcance está ambiguo, hay riesgo alto, o faltan restricciones clave (tiempo, presupuesto, plataforma, fechas).
- Si el usuario pidió "haz un plan", no empezar a implementar hasta que confirme el plan (salvo que pida explícitamente avanzar).

### 2) Redactar el plan (usar `update_plan`)
- Usar 3-6 pasos, cada paso de 5-7 palabras.
- Escribir pasos como acciones con un resultado tangible ("Eliminar rutas no usadas", "Limpiar imports y navegación", "Correr lint y smoke test").
- Incluir al menos 1 paso de verificación (lint/tests/build/smoke run).
- Marcar exactamente 1 paso como `in_progress` y el resto como `pending`.

### 3) Mantener el plan durante la ejecución
- Antes de iniciar un nuevo paso, marcar el paso anterior como `completed`.
- Mantener exactamente 1 paso `in_progress` a la vez.
- Si cambia el alcance, actualizar el plan primero y explicar brevemente el cambio.

### 4) Persistir el plan (solo si lo piden)
- Ubicación preferida: `$CODEX_HOME/plans/` (fallback: `~/.codex/plans/`).
- Nombre de archivo recomendado: `YYYY-MM-DD-titulo-corto.md` (kebab-case).
- Incluir: contexto/restricciones, pasos, criterios de aceptación y preguntas abiertas.

## Checklist de calidad
- Cada paso es específico, ordenado y verificable.
- Evitar pasos de relleno ("hacer cosas") y micro-pasos ("abrir el editor").
- Para cambios de código: incluir al menos una validación (lint/tests/build/run).
- Para cambios de datos/backend: incluir migraciones y políticas de acceso (RLS) cuando aplique.

## Ejemplos
Ver `references/example-plans.md`.
