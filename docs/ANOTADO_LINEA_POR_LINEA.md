# Anotado línea por línea (sin romper código)

Este documento explica cada línea de código **sin modificar los archivos fuente**.

## Archivo: `src/app/contacto/page.tsx`

- **L1**: `"use client";` → Indica que este componente se renderiza del lado del cliente (navegador).
- **L2**: Línea en blanco para separar encabezado de imports.
- **L3**: Importa `Section`, contenedor visual reutilizable para secciones de página.
- **L4**: Importa `Container`, limita ancho y centra contenido.
- **L5**: Importa `GlowDivider`, separador visual entre secciones.
- **L6**: Importa `ContactForm`, formulario que envía datos a Supabase.
- **L7**: Importa `AnimatedHeading`, título/subtítulo con animación.
- **L8**: Importa `motion` desde Framer Motion para animaciones.
- **L9**: Importa `Link` para navegación segura con Next.js.
- **L10**: Importa el componente `Button` del sistema UI.
- **L11**: Importa ícono de WhatsApp.
- **L12**: Línea en blanco.
- **L13**: Declara el componente principal `ContactoPage`.
- **L14**: Lee el número de WhatsApp desde variable de entorno pública.
- **L15**: Construye el texto del mensaje a enviar por WhatsApp con codificación URL.
- **L16**: Continúa el string del mensaje.
- **L17**: Cierra `encodeURIComponent`.
- **L18**: Construye el link final `wa.me` con teléfono + mensaje.
- **L19**: Línea en blanco.
- **L20**: Empieza el `return` del JSX.
- **L21**: Fragmento React para devolver múltiples elementos.
- **L22**: Inicia sección principal con padding vertical responsive.
- **L23**: Inicia contenedor centrado.
- **L24**: Renderiza encabezado animado.
- **L25**: Título visible de la página.
- **L26**: Subtítulo descriptivo.
- **L27**: Cierra `AnimatedHeading`.
- **L28**: Inicia grid de 2 columnas en escritorio y 1 en móvil.
- **L29**: Columna izquierda animada (formulario).
- **L30**: Estado inicial de animación (oculto/desplazado izquierda).
- **L31**: Estado final de animación (visible/posición normal).
- **L32**: Duración y retraso de la animación.
- **L33**: Cierra props de `motion.div`.
- **L34**: Inserta el formulario de contacto.
- **L35**: Cierra bloque izquierdo.
- **L36**: Columna derecha animada (CTA WhatsApp).
- **L37**: Clases de estilo del panel de WhatsApp.
- **L38**: Estado inicial animado desde la derecha.
- **L39**: Estado final animado.
- **L40**: Duración y retraso del bloque derecho.
- **L41**: Cierra props del bloque derecho.
- **L42**: Título del bloque WhatsApp.
- **L43**: Texto auxiliar.
- **L44**: Continúa texto auxiliar.
- **L45**: Cierra párrafo.
- **L46**: Botón grande con estilo verde WhatsApp.
- **L47**: Link externo que abre el chat a partir de `whatsappLink`.
- **L48**: Ícono + texto del botón.
- **L49**: Cierra `Link`.
- **L50**: Cierra `Button`.
- **L51**: Cierra bloque derecho.
- **L52**: Cierra grid.
- **L53**: Cierra `Container`.
- **L54**: Cierra `Section`.
- **L55**: Agrega separador visual inferior.
- **L56**: Cierra fragmento React.
- **L57**: Cierra `return`.
- **L58**: Cierra componente.

---

## Cómo continuar (todo el proyecto)

Si mantienes esta modalidad, el siguiente lote recomendado es:

1. `src/lib/supabaseClient.ts`
2. `src/lib/adminAuth.ts`
3. `src/components/admin/AdminShell.tsx`
4. `src/app/admin/page.tsx`
5. `src/components/shared/ContactForm.tsx`

Luego seguimos con el resto de páginas y componentes.
