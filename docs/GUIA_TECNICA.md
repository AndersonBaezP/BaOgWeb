# Guía técnica del proyecto (mapa + líneas clave)

Esta guía te ayuda a ubicar rápido **qué hace cada parte** y **dónde cambiarla** sin romper la app.

## 1) Regla de oro para no romper nada

### Puedes cambiar con seguridad

- Textos visibles (títulos, botones, descripciones).
- Estilos y clases de Tailwind.
- Contenido estático/fallback.
- README y documentación.

### Cambiar con cuidado (requiere revisar referencias)

- Nombres de funciones/props/componentes.
- Rutas (`/admin/...`, `/contacto`, etc.).
- Variables de entorno (`NEXT_PUBLIC_*`).

### No cambiar sin migración planificada

- Nombres de tablas/columnas de Supabase (`services`, `plans`, `portfolio`, `leads`, `user_roles`, `created_at`, `is_active`, etc.).

---

## 2) Mapa principal del código

### Núcleo de configuración

- `src/lib/supabaseClient.ts`: crea el cliente Supabase y valida si está configurado.
- `src/lib/adminAuth.ts`: valida si el usuario autenticado tiene rol admin.
- `src/lib/db.types.ts`: tipos base de datos usados por pantallas y formularios.

### Layout y shell

- `src/app/layout.tsx`: layout global, Navbar/Footer, metadata y JSON-LD.
- `src/components/layout/Navbar.tsx`: navegación principal pública.
- `src/components/layout/Footer.tsx`: pie de página y enlace WhatsApp.

### Páginas públicas

- `src/app/page.tsx`: inicio.
- `src/app/servicios/page.tsx`: catálogo de servicios.
- `src/app/precios/page.tsx`: planes.
- `src/app/portafolio/page.tsx`: portafolio.
- `src/app/contacto/page.tsx`: contacto + botón WhatsApp.
- `src/app/faq/page.tsx`: FAQ.

### Admin

- `src/app/admin/layout.tsx`: protección de acceso admin.
- `src/components/admin/AdminShell.tsx`: menú lateral, cabecera y logout.
- `src/app/admin/page.tsx`: resumen con conteos.
- `src/app/admin/services/page.tsx`: CRUD servicios.
- `src/app/admin/plans/page.tsx`: CRUD planes.
- `src/app/admin/portfolio/page.tsx`: CRUD portafolio + upload.
- `src/app/admin/leads/page.tsx`: gestión de leads/prospectos.

---

## 3) Líneas clave (dónde tocar cada cosa)

## Supabase y autenticación

- Cliente Supabase: [src/lib/supabaseClient.ts](../src/lib/supabaseClient.ts#L3)
- Bandera de configuración: [src/lib/supabaseClient.ts](../src/lib/supabaseClient.ts#L8)
- Export del cliente: [src/lib/supabaseClient.ts](../src/lib/supabaseClient.ts#L23)
- Validación de admin: [src/lib/adminAuth.ts](../src/lib/adminAuth.ts#L3)
- Lectura de usuario actual: [src/lib/adminAuth.ts](../src/lib/adminAuth.ts#L7)
- Consulta a `user_roles`: [src/lib/adminAuth.ts](../src/lib/adminAuth.ts#L14)

## WhatsApp

- Cálculo del link WhatsApp en contacto: [src/app/contacto/page.tsx](../src/app/contacto/page.tsx#L18)
- Formulario de contacto renderizado: [src/app/contacto/page.tsx](../src/app/contacto/page.tsx#L34)
- WhatsApp en metadata estructurada (JSON-LD): [src/app/layout.tsx](../src/app/layout.tsx#L64)

## Formulario de contacto

- Esquema de validación (`zod`): [src/components/shared/ContactForm.tsx](../src/components/shared/ContactForm.tsx#L13)
- Submit del formulario: [src/components/shared/ContactForm.tsx](../src/components/shared/ContactForm.tsx#L33)
- Insert en tabla `leads`: [src/components/shared/ContactForm.tsx](../src/components/shared/ContactForm.tsx#L37)

## Admin

- Menú admin (labels visibles): [src/components/admin/AdminShell.tsx](../src/components/admin/AdminShell.tsx#L8)
- Componente shell admin: [src/components/admin/AdminShell.tsx](../src/components/admin/AdminShell.tsx#L16)
- Logout admin: [src/components/admin/AdminShell.tsx](../src/components/admin/AdminShell.tsx#L20)
- Dashboard admin (inicio): [src/app/admin/page.tsx](../src/app/admin/page.tsx#L16)
- Tarjetas con métricas: [src/app/admin/page.tsx](../src/app/admin/page.tsx#L55)

## Variables de entorno y setup

- Ejemplo de `NEXT_PUBLIC_SUPABASE_URL`: [README.md](../README.md#L78)
- Ejemplo de `NEXT_PUBLIC_WHATSAPP_PHONE`: [README.md](../README.md#L82)

---

## 4) Recetas rápidas para cambios futuros

### Cambiar el número de WhatsApp

1. Cambia `NEXT_PUBLIC_WHATSAPP_PHONE` en `.env.local`.
2. Reinicia `npm run dev`.
3. Verifica contacto y footer.

### Cambiar textos de UI sin tocar lógica

1. Edita páginas en `src/app/...` y componentes en `src/components/...`.
2. No renombres campos de Supabase ni rutas del admin.

### Agregar una nueva sección pública

1. Crea la ruta en `src/app/nueva-seccion/page.tsx`.
2. Agrega el enlace en `src/components/layout/Navbar.tsx`.
3. Si aplica, añade SEO en metadata.

---

## 5) Checklist antes de subir cambios

1. `npm run lint`
2. `npm run build`
3. Probar navegación pública + admin login + formulario de contacto.
4. Confirmar que WhatsApp abre con el número esperado.
