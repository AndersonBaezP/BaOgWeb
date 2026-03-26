# BaOgsystems - Soluciones Digitales de Vanguardia

Bienvenido al repositorio de BaOgsystems, una plantilla de proyecto web moderna y lista para producción, diseñada para ofrecer soluciones digitales impactantes con una estética neón única.

## 🚀 Características Principales

- **Framework:** Next.js con App Router para una experiencia de usuario y desarrollo optimizada.
- **Lenguaje:** TypeScript para un código robusto y escalable.
- **Estilos:** Tailwind CSS configurado con un tema oscuro por defecto y una paleta de colores neón personalizada.
- **Animaciones:** Framer Motion para transiciones suaves y atractivas.
- **Componentes UI:** shadcn/ui (basado en Radix) enfocado en accesibilidad (WCAG AA).
- **SEO:** Metadata por página, Open Graph, Twitter Cards y JSON-LD para una visibilidad óptima en buscadores.
- **Rendimiento:** Imágenes optimizadas con Next/Image y carga diferida.
- **Contenido Dinámico:** Gestión de contenido con Supabase (Postgres + Auth + Storage) para servicios, precios, portafolio y leads.
- **Formularios:** Validaciones robustas con Zod y React Hook Form, con inserción directa en Supabase.
- **Integraciones:** Vercel Analytics y módulo de WhatsApp preconfigurado.
- **Estructura:** Código limpio, alias de rutas (`@/*`) y configuración de ESLint + Prettier.
- **Escalabilidad:** Diseñado con puntos de extensión para futuras integraciones (CMS, pagos, CRM).

## ✨ Paleta de Colores Neón

- **Fondo:** `#0A0A0F`
- **Cian (Primary):** `#00F0FF`
- **Magenta (Secondary):** `#FF00EA`
- **Verde (Accent):** `#39FF14`
- **Púrpura:** `#7A00FF`

## ⚙️ Tecnologías Utilizadas

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Zod](https://zod.dev/)
- [React Hook Form](https://react-hook-form.com/)
- [Supabase](https://supabase.com/)
- [Vercel Analytics](https://vercel.com/analytics)
- [Lucide React](https://lucide.dev/) (para iconos)
- [React Icons](https://react-icons.github.io/react-icons/) (para WhatsApp)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

## 🚀 Empezando

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local.

### 1. Clonar el Repositorio

```bash
git clone https://github.com/your-username/baogsystems.git
cd baogsystems
```

### 2. Instalación de Dependencias

```bash
npm install
# o
yarn install
# o
pnpm install
```

### 3. Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto y añade las siguientes variables:

También puedes copiar la plantilla incluida:

```bash
cp .env.example .env.local
```

```env
# Supabase (obligatorio)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Número de teléfono para el enlace de WhatsApp (con código de país, sin +)
NEXT_PUBLIC_WHATSAPP_PHONE=34123456789
```

Asegúrate de reemplazar los valores de ejemplo con tus propias claves y números de teléfono.

Si necesitas crear tablas, RLS, policies y bucket de imágenes para admin, sigue `SUPABASE_SETUP.md`.

### 4. Ejecutar el Servidor de Desarrollo

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

### 5. Añadir Componentes shadcn/ui

Para añadir nuevos componentes de shadcn/ui, utiliza el siguiente comando:

```bash
npx shadcn@latest add <nombre-del-componente>
```

## 📜 Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

- `npm run dev`: Ejecuta la aplicación en modo desarrollo.
- `npm run build`: Compila la aplicación para producción.
- `npm run start`: Inicia el servidor de producción.
- `npm run lint`: Ejecuta ESLint para identificar problemas de código.
- `npm run format`: Formatea el código con Prettier.
- `npm run typecheck`: Ejecuta TypeScript para verificar tipos.

## 🧭 Documentación Técnica

- Guía de mantenimiento por archivos y líneas clave: [docs/GUIA_TECNICA.md](docs/GUIA_TECNICA.md)
- Anotado línea por línea (sin tocar código fuente): [docs/ANOTADO_LINEA_POR_LINEA.md](docs/ANOTADO_LINEA_POR_LINEA.md)

## 📦 Estructura de Carpetas

```
.
├── public/                 # Archivos estáticos (imágenes, sitemap, robots.txt)
│   └── images/             # Imágenes públicas
├── content/                # Contenido estático auxiliar
│   └── data/               # Datos para FAQ (JSON)
├── src/
│   ├── app/                # Rutas y páginas de Next.js (App Router)
│   │   ├── admin/          # Panel admin CSR
│   │   ├── contacto/       # Página de contacto
│   │   ├── faq/            # Página de preguntas frecuentes
│   │   ├── precios/        # Página de precios
│   │   ├── portafolio/     # Página de portafolio
│   │   ├── servicios/      # Página de servicios
│   │   ├── globals.css     # Estilos globales
│   │   └── layout.tsx      # Layout principal de la aplicación
│   ├── components/
│   │   ├── layout/         # Componentes de layout (Navbar, Footer)
│   │   ├── sections/       # Secciones de la página (Hero)
│   │   ├── shared/         # Componentes reutilizables (Button, Card, etc.)
│   │   └── ui/             # Componentes de shadcn/ui
│   └── lib/                # Utilidades y funciones de ayuda
│       └── supabaseClient.ts # Cliente Supabase
├── .env.local              # Variables de entorno (no versionado)
├── .gitignore              # Archivos y carpetas a ignorar por Git
├── .prettierrc.json        # Configuración de Prettier
├── eslint.config.mjs       # Configuración de ESLint
├── next.config.ts          # Configuración de Next.js
├── package.json            # Dependencias y scripts
├── postcss.config.mjs      # Configuración de PostCSS
├── README.md               # Este archivo
├── tailwind.config.ts      # Configuración de Tailwind CSS
└── tsconfig.json           # Configuración de TypeScript
```

## 🌐 Despliegue en Vercel

Este proyecto está optimizado para su despliegue en [Vercel](https://vercel.com/). Simplemente conecta tu repositorio Git (GitHub, GitLab, Bitbucket) a Vercel, y este detectará automáticamente que es un proyecto Next.js y configurará todo para el despliegue.

Asegúrate de configurar tus variables de entorno de Supabase en la configuración del proyecto en Vercel.

## 🤝 Contribución

Las contribuciones son bienvenidas. Si encuentras un error o tienes una sugerencia, por favor abre un 'issue' o envía un 'pull request'.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.
