# Agente académico, app para el celular

Hecha con React Native y Expo. Usa la misma base de Supabase, los mismos usuarios y las mismas reglas del agente que la web.

## Abrirla en tu celular

1. Instala **Expo Go** en el celular.
2. Conecta el celular y la computadora al mismo wifi.
3. En Git Bash:

```bash
cd /d/proyects/tesis/movil
bun install
bun run start
```

4. Escanea el código QR: en Android con Expo Go, en iPhone con la cámara.

Las claves están en `.env.local`. Si no existe, copia `.env.example` y pon los mismos valores de `web/.env.local`: solo cambia el inicio del nombre (`EXPO_PUBLIC_` en vez de `VITE_`). Aquí nunca va la clave secreta de Supabase ni la de la IA: todo lo que está en una app se puede leer.

## Cómo está armada

Es la misma arquitectura de la web:

```
Page -> Manager -> Api, Service y LocalStorage
Page -> Template -> Components
```

- `movil/src` solo tiene lo que se ve: Page, Template y Components. También lo que cambia en un teléfono, como la cámara.
- Manager, Service, Api, LocalStorage y las reglas del agente se toman de `web/src`. No están copiados: si corriges una regla allá, también cambia aquí.
- `@/algo` se busca primero en `movil/src` y después en `web/src`. Lo decide `metro.config.js`.
- `src/app` tiene las rutas, con las mismas direcciones de la web.

Por eso `movil` y `web` deben estar siempre una al lado de la otra.

## Qué se hace solo en la web

Accesos, colegio, recursos, crear sesiones y tareas, notas directas y rúbricas, responder dudas, seguimiento y enviar avisos. En el celular el docente puede revisar entregas y poner la nota de una tarea.

## Revisar

```bash
bun run comprobar
bun run compilar
```
