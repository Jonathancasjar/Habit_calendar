# 📋 Fase 1: Configuración Inicial - Guía Completa Paso a Paso

> **Objetivo**: Crear un proyecto Next.js con TypeScript, estructurado y listo para desarrollo profesional

## 🛠️ Stack Tecnológico Utilizado

- **Next.js 15.5.3** - Framework de React para aplicaciones web full-stack
- **React 19.1.0** - Biblioteca para interfaces de usuario con las últimas características
- **TypeScript 5** - JavaScript con tipado estático para prevenir errores
- **Tailwind CSS 4** - Framework de CSS utility-first para desarrollo rápido
- **Turbopack** - Bundler ultra-rápido de Vercel (sucesor de Webpack)

---

## 🎯 ¿Por qué esta configuración?

### **Next.js 15 vs Alternativas**

#### **Next.js vs Create React App:**
- ✅ **SSR/SSG built-in**: Mejor SEO y performance
- ✅ **API Routes**: Backend y frontend en el mismo proyecto
- ✅ **App Router**: Routing más potente y flexible
- ✅ **Optimizaciones automáticas**: Imágenes, fonts, bundling
- ✅ **Deploy simplificado**: Vercel integration perfecta

#### **App Router vs Pages Router:**
- ✅ **Server Components**: Menos JavaScript enviado al cliente
- ✅ **Layouts anidados**: Mejor organización de UI
- ✅ **Loading states**: UI de carga más granular
- ✅ **Error handling**: Manejo de errores más robusto
- ✅ **Paralel routes**: Múltiples páginas simultáneas

### **TypeScript vs JavaScript**

#### **Beneficios del tipado estático:**
- 🐛 **Detección temprana de errores**: Bugs encontrados al escribir, no al ejecutar
- 🧠 **Mejor IntelliSense**: Autocompletado inteligente en tu editor
- 📚 **Documentación automática**: Los tipos sirven como documentación
- 🔧 **Refactoring seguro**: Cambios grandes sin miedo a romper código
- 👥 **Mejor colaboración**: Interfaces claras entre desarrolladores

### **Tailwind CSS vs CSS tradicional**

#### **Ventajas del utility-first:**
- ⚡ **Desarrollo más rápido**: No piensas nombres de clases
- 🎨 **Diseño consistente**: Sistema de colores y espaciado definido
- 📦 **Bundle más pequeño**: Solo CSS usado está incluido
- 📱 **Responsive por defecto**: Prefijos móvil-first (sm:, md:, lg:)
- 🎯 **Menos contexto switching**: HTML y estilos en el mismo lugar

---

## 📝 Pasos Detallados con Explicaciones Profundas

### Paso 1.1: Creación del Proyecto Next.js

**Comando ejecutado:**
```bash
npx create-next-app@latest habit-calendar --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

**🔍 ¿Qué es npx y por qué lo usamos?**

`npx` es una herramienta que viene con npm que permite ejecutar paquetes sin instalarlos globalmente. Es perfecto para herramientas de inicialización como `create-next-app`.

**Beneficios de npx:**
- ✅ **Siempre la versión más reciente**: No tienes versiones obsoletas instaladas globalmente
- ✅ **Menos polución global**: Tu sistema se mantiene limpio
- ✅ **Ejecuta y elimina**: Descarga, ejecuta, y limpia automáticamente

**¿Qué hace cada opción en detalle?**

| Opción | Explicación Detallada | Sin esta opción |
|--------|----------------------|-----------------|
| `@latest` | Instala la versión más reciente de Next.js (15.5.3) | Podría instalar versión anterior |
| `--typescript` | Configura TypeScript automáticamente con tsconfig.json, tipos de Next.js, y extensiones .tsx | Tendrías que configurar manualmente |
| `--tailwind` | Incluye Tailwind CSS con PostCSS, configuración base, y directivas CSS | CSS vanilla o configuración manual |
| `--eslint` | Configura ESLint con reglas específicas de Next.js y React | Sin linting automático |
| `--app` | Usa App Router (nuevo sistema de routing de Next.js 13+) | Pages Router (sistema anterior) |
| `--src-dir` | Organiza código fuente en carpeta `src/` (mejor práctica) | Todo en raíz del proyecto |
| `--import-alias "@/*"` | Permite imports absolutos como `@/components/Button` | Imports relativos como `../../../components/Button` |

**🎯 ¿Por qué usamos App Router?**

**App Router (Nuevo - Next.js 13+):**
```
src/app/
├── layout.tsx          // Layout compartido
├── page.tsx           // Página principal
├── dashboard/
│   ├── layout.tsx     // Layout específico del dashboard
│   └── page.tsx       // Página del dashboard
└── habits/
    ├── [id]/
    │   └── page.tsx   // Página dinámica /habits/123
    └── page.tsx       // Lista de hábitos
```

**Pages Router (Anterior):**
```
src/pages/
├── _app.tsx           // App wrapper
├── index.tsx          // Página principal
├── dashboard.tsx      // Página del dashboard
└── habits/
    ├── [id].tsx       // Página dinámica
    └── index.tsx      // Lista de hábitos
```

**Ventajas del App Router:**
- 🏗️ **Layouts anidados**: Diferentes layouts para diferentes secciones
- ⚡ **Server Components**: Renderizado del lado del servidor por defecto
- 🎨 **Loading UI**: Estados de carga más granulares
- 🚨 **Error boundaries**: Manejo de errores más específico
- 🔄 **Streaming**: Contenido que se carga progresivamente

**🎉 Lo que se creó automáticamente:**

Durante la ejecución del comando, observamos:
```
Would you like to use Turbopack? (recommended) › Yes
```

**¿Qué es Turbopack y por qué lo elegimos?**
- 🚀 **700x más rápido** que Webpack en bundling
- ⚡ **Hot reload instantáneo**: Cambios se reflejan inmediatamente
- 🧠 **Optimizaciones inteligentes**: Análisis incremental del código
- 🔮 **Futuro de Next.js**: Será el bundler por defecto

**Proceso interno de create-next-app:**

1. **Descarga de plantilla** (334 paquetes instalados)
2. **Configuración automática** de todas las herramientas
3. **Inicialización de Git** con .gitignore optimizado
4. **Verificación de dependencias** sin vulnerabilidades

**Resultado final:**
- ✅ **Proyecto creado** en carpeta `habit-calendar`
- ✅ **334 dependencias instaladas** correctamente
- ✅ **Git inicializado** con .gitignore configurado
- ✅ **TypeScript configurado** con tsconfig.json
- ✅ **Tailwind configurado** con tailwind.config.ts
- ✅ **ESLint configurado** con reglas de Next.js

### Paso 1.2: Exploración y Comprensión de la Estructura Base

**Comandos de exploración ejecutados:**
```bash
cd habit-calendar
ls -la                    # Ver archivos en raíz del proyecto
find src/ -type f        # Ver archivos en directorio src/
```

**🔍 Explicación de comandos:**
- `ls -la`: Lista **todos** los archivos (incluidos ocultos con `-a`) en formato largo (`-l`)
- `find src/ -type f`: Busca recursivamente solo archivos (`-type f`) dentro de `src/`

**📁 Estructura generada con explicaciones detalladas:**

```
habit-calendar/
├── .git/                    # Control de versiones Git
│   ├── hooks/              # Scripts que se ejecutan en eventos Git
│   ├── info/               # Configuración local de Git
│   ├── logs/               # Historial de referencias
│   ├── objects/            # Base de datos de objetos Git
│   └── refs/               # Referencias (branches, tags)
├── .gitignore              # Archivos/carpetas que Git debe ignorar
├── eslint.config.mjs       # Configuración ESLint (formato ES modules)
├── next.config.ts          # Configuración de Next.js (TypeScript)
├── next-env.d.ts          # Tipos TypeScript específicos de Next.js
├── node_modules/           # Dependencias instaladas (334 paquetes)
├── package.json           # Manifiesto del proyecto
├── package-lock.json      # Lock exacto de versiones de dependencias
├── postcss.config.mjs     # Configuración PostCSS para Tailwind
├── public/                # Archivos estáticos servidos desde raíz
├── README.md              # Documentación inicial del proyecto
├── src/                   # Código fuente de la aplicación
│   └── app/              # Directorio del App Router
│       ├── favicon.ico    # Ícono de la aplicación (16x16, 32x32)
│       ├── globals.css    # Estilos CSS globales + Tailwind
│       ├── layout.tsx     # Layout raíz (estructura HTML común)
│       └── page.tsx       # Página de inicio (/) 
├── tsconfig.json          # Configuración del compilador TypeScript
└── tailwind.config.ts     # Configuración de Tailwind CSS
```

**📋 Explicación profunda de archivos clave:**

#### **1. .gitignore**
```bash
# Ignora dependencias (no se suben a Git)
node_modules/
# Ignora builds de producción
.next/
# Ignora variables de entorno sensibles
.env.local
.env.production.local
```

**¿Por qué es importante?**
- **Tamaño**: node_modules/ puede tener miles de archivos
- **Seguridad**: Variables de entorno pueden contener secrets
- **Regenerabilidad**: Builds se pueden recrear con `npm run build`

#### **2. package.json (El corazón del proyecto)**
```json
{
  "name": "habit-calendar",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",      // Servidor desarrollo
    "build": "next build --turbopack",  // Build producción
    "start": "next start",              // Servidor producción
    "lint": "eslint"                    // Linting de código
  },
  "dependencies": {
    "next": "15.5.3",           // Framework principal
    "react": "19.1.0",          // UI library
    "react-dom": "19.1.0"       // React DOM renderer
  },
  "devDependencies": {
    "typescript": "^5",         // Compilador TypeScript
    "@types/node": "^20",       // Tipos para Node.js
    "@types/react": "^19",      // Tipos para React
    "@types/react-dom": "^19",  // Tipos para React DOM
    "tailwindcss": "^4",        // CSS framework
    "eslint": "^9",             // Code linting
    "eslint-config-next": "15.5.3"  // Reglas específicas Next.js
  }
}
```

**🔍 Diferencia entre dependencies y devDependencies:**
- **dependencies**: Necesarias en producción (runtime)
- **devDependencies**: Solo para desarrollo (build time)

#### **3. tsconfig.json (Configuración TypeScript)**
```json
{
  "compilerOptions": {
    "target": "ES2017",                    // Versión JavaScript objetivo
    "lib": ["dom", "dom.iterable", "es6"], // Librerías disponibles
    "allowJs": true,                       // Permite archivos .js
    "skipLibCheck": true,                  // Omite verificación de .d.ts
    "strict": true,                        // Modo estricto
    "noEmit": true,                        // No genera archivos JS
    "esModuleInterop": true,              // Compatibilidad ES modules
    "module": "esnext",                   // Sistema de módulos
    "moduleResolution": "bundler",        // Resolución de módulos
    "resolveJsonModule": true,            // Importar archivos JSON
    "isolatedModules": true,              // Cada archivo es un módulo
    "jsx": "preserve",                    // Mantiene JSX para Next.js
    "incremental": true,                  // Compilación incremental
    "plugins": [
      {
        "name": "next"                    // Plugin específico Next.js
      }
    ],
    "baseUrl": ".",                       // Base para paths relativos
    "paths": {
      "@/*": ["./src/*"]                  // Alias de import
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

**🎯 Configuraciones clave explicadas:**
- **"strict": true**: Activa todas las verificaciones estrictas
- **"@/*": ["./src/*"]**: Permite `import Button from '@/components/Button'`
- **"jsx": "preserve"**: Next.js maneja la transformación JSX
- **"incremental": true**: Compilaciones más rápidas

#### **4. tailwind.config.ts (Configuración Tailwind)**
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;
```

**🔍 Secciones importantes:**
- **content**: Dónde buscar clases CSS para incluir en el bundle
- **theme.extend**: Colores/espaciado personalizado sin sobrescribir defaults
- **plugins**: Extensiones adicionales de Tailwind

#### **5. src/app/layout.tsx (Layout raíz)**
```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create-next-app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
```

**🏗️ ¿Qué hace este archivo?**
- **Metadata**: SEO tags para todas las páginas
- **HTML structure**: Esqueleto HTML común
- **Global styles**: Importa estilos que aplican a toda la app
- **Children prop**: Contenido específico de cada página

#### **6. src/app/page.tsx (Página de inicio)**
```typescript
export default function Home() {
  return (
    <div>
      <h1>Welcome to Next.js!</h1>
    </div>
  );
}
```

**🎯 Conceptos clave:**
- **Server Component**: Se renderiza en el servidor por defecto
- **Export default**: Función que define la página
- **Automatic routing**: Este archivo maneja la ruta "/"

#### **7. src/app/globals.css (Estilos globales)**
```css
@tailwind base;      /* Reset CSS + elementos base */
@tailwind components; /* Componentes de Tailwind */
@tailwind utilities;  /* Clases utility (p-4, text-center, etc.) */

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

**🎨 Explicación:**
- **@tailwind directives**: Inyecta estilos de Tailwind
- **CSS variables**: Colores que cambian con tema oscuro/claro
- **prefers-color-scheme**: Detecta preferencia de tema del usuario

### Paso 1.3: Análisis Profundo del package.json

**🔍 Scripts disponibles explicados:**

| Script | Comando Completo | Propósito Detallado |
|--------|------------------|---------------------|
| `dev` | `next dev --turbopack` | **Servidor de desarrollo** con hot reload y Turbopack. Puerto por defecto: 3000 |
| `build` | `next build --turbopack` | **Build de producción** optimizado. Genera carpeta `.next/` con archivos estáticos |
| `start` | `next start` | **Servidor de producción**. Sirve el build generado por `npm run build` |
| `lint` | `eslint` | **Linting de código**. Revisa errores de estilo y mejores prácticas |

**🎯 Cuándo usar cada script:**

#### **`npm run dev` (Desarrollo diario):**
```bash
npm run dev
# ✅ Servidor con hot reload
# ✅ Turbopack para bundling ultra-rápido
# ✅ TypeScript compilation en tiempo real
# ✅ Error overlay en el navegador
# ✅ Disponible en http://localhost:3000
```

#### **`npm run build` (Antes de deploy):**
```bash
npm run build
# ✅ Optimiza código para producción
# ✅ Tree shaking (elimina código no usado)
# ✅ Minificación de JavaScript y CSS
# ✅ Generación de static exports
# ✅ Análisis de bundle size
```

#### **`npm run start` (Servidor producción):**
```bash
npm run build && npm run start
# ✅ Sirve build optimizado
# ✅ Mejor performance que modo dev
# ✅ Ideal para testing de producción local
```

#### **`npm run lint` (Control de calidad):**
```bash
npm run lint
# ✅ Detecta errores de sintaxis
# ✅ Verifica mejores prácticas de React
# ✅ Reglas específicas de Next.js
# ✅ Formateo consistente
```

**📦 Dependencias profundamente explicadas:**

#### **Dependencies (Runtime - Necesarias en producción):**

| Paquete | Versión | Propósito Específico |
|---------|---------|---------------------|
| `next` | 15.5.3 | Framework React full-stack con SSR, routing, API routes |
| `react` | 19.1.0 | Core library para componentes reactivos |
| `react-dom` | 19.1.0 | Renderer para DOM del navegador |

#### **DevDependencies (Build time - Solo desarrollo):**

| Paquete | Versión | Propósito Específico |
|---------|---------|---------------------|
| `typescript` | ^5 | Compilador para tipado estático |
| `@types/node` | ^20 | Tipos TypeScript para Node.js APIs |
| `@types/react` | ^19 | Tipos TypeScript para React |
| `@types/react-dom` | ^19 | Tipos TypeScript para React DOM |
| `@tailwindcss/postcss` | ^4 | Procesador PostCSS para Tailwind |
| `tailwindcss` | ^4 | Framework CSS utility-first |
| `eslint` | ^9 | Linter JavaScript/TypeScript |
| `eslint-config-next` | 15.5.3 | Reglas ESLint específicas Next.js |
| `@eslint/eslintrc` | ^3 | Configuración legacy para ESLint |

**🔢 ¿Qué significan los símbolos de versión?**

```json
"next": "15.5.3"        // Versión exacta - no actualizar
"typescript": "^5"      // Compatible con 5.x.x - permite updates menores
"@types/node": "^20"    // Compatible con 20.x.x - permite updates menores
```

- **Sin prefijo**: Versión exacta (riesgo-cero, recomendado para frameworks)
- **^**: Compatible versions (permite bug fixes y features menores)
- **~**: Solo bug fixes (más conservador)

### Paso 1.4: Diseño de Arquitectura de Carpetas Escalable

**Comando ejecutado:**
```bash
cd habit-calendar/src
mkdir -p components/ui components/calendar components/dashboard components/notifications lib hooks types utils
```

**🏗️ ¿Por qué creamos esta estructura específica?**

Esta organización sigue patrones de **arquitectura por características** y **separación de responsabilidades** que facilitan el mantenimiento a medida que el proyecto crece.

**📁 Estructura detallada con explicaciones:**

```
src/
├── app/                    # 🎯 App Router (Next.js 13+ routing)
│   ├── layout.tsx         # Layout global de la aplicación
│   ├── page.tsx           # Página de inicio (/)
│   ├── globals.css        # Estilos globales
│   ├── loading.tsx        # UI de carga global
│   ├── error.tsx          # Página de error global
│   ├── not-found.tsx      # Página 404
│   ├── dashboard/         # Ruta /dashboard
│   │   ├── page.tsx       # Dashboard principal
│   │   └── layout.tsx     # Layout específico dashboard
│   ├── habits/            # Ruta /habits
│   │   ├── page.tsx       # Lista de hábitos
│   │   ├── [id]/          # Ruta dinámica /habits/123
│   │   │   ├── page.tsx   # Detalle de hábito
│   │   │   └── edit/      # /habits/123/edit
│   │   │       └── page.tsx
│   │   └── new/           # /habits/new
│   │       └── page.tsx   # Crear nuevo hábito
│   └── api/               # API Routes (backend endpoints)
│       ├── habits/        # /api/habits
│       ├── users/         # /api/users
│       └── auth/          # /api/auth
├── components/             # 🧩 Componentes React reutilizables
│   ├── ui/                # 🎨 Componentes base del design system
│   │   ├── Button.tsx     # Button reutilizable
│   │   ├── Input.tsx      # Input con validaciones
│   │   ├── Modal.tsx      # Modal component
│   │   ├── Card.tsx       # Card container
│   │   ├── Badge.tsx      # Badge/Tag component
│   │   └── index.ts       # Barrel exports
│   ├── calendar/          # 📅 Componentes específicos del calendario
│   │   ├── Calendar.tsx   # Componente principal del calendario
│   │   ├── CalendarDay.tsx # Día individual
│   │   ├── HabitCell.tsx  # Celda de hábito en calendario
│   │   ├── WeekView.tsx   # Vista semanal
│   │   └── MonthView.tsx  # Vista mensual
│   ├── dashboard/         # 📊 Componentes del dashboard
│   │   ├── StatsCard.tsx  # Tarjetas de estadísticas
│   │   ├── ProgressChart.tsx # Gráficos de progreso
│   │   ├── RecentActivity.tsx # Actividad reciente
│   │   └── QuickActions.tsx # Acciones rápidas
│   ├── notifications/     # 🔔 Sistema de notificaciones
│   │   ├── NotificationCenter.tsx # Centro de notificaciones
│   │   ├── Toast.tsx      # Notificaciones temporales
│   │   ├── PushNotification.tsx # Push notifications
│   │   └── EmailSettings.tsx # Configuración email
│   ├── forms/             # 📝 Formularios específicos
│   │   ├── HabitForm.tsx  # Formulario crear/editar hábito
│   │   ├── UserSettings.tsx # Configuración usuario
│   │   └── LoginForm.tsx  # Formulario login
│   └── layout/            # 🏢 Componentes de layout
│       ├── Header.tsx     # Header/Navbar
│       ├── Sidebar.tsx    # Sidebar navegación
│       ├── Footer.tsx     # Footer
│       └── Navigation.tsx # Navegación principal
├── hooks/                 # 🎣 Custom hooks de React
│   ├── useHabits.tsx     # Hook para gestionar hábitos
│   ├── useAuth.tsx       # Hook para autenticación
│   ├── useLocalStorage.tsx # Hook para localStorage
│   ├── useDebounce.tsx   # Hook para debouncing
│   └── useNotifications.tsx # Hook para notificaciones
├── lib/                   # 🔧 Configuraciones y clientes externos
│   ├── prisma.ts         # Cliente Prisma DB
│   ├── auth.ts           # Configuración NextAuth
│   ├── validation.ts     # Esquemas Zod validation
│   ├── email.ts          # Cliente email (nodemailer)
│   └── constants.ts      # Constantes de la aplicación
├── types/                 # 📝 Definiciones de TypeScript
│   ├── index.ts          # Tipos principales (User, Habit, etc.)
│   ├── api.ts            # Tipos para API responses
│   ├── auth.ts           # Tipos para autenticación
│   └── database.ts       # Tipos para base de datos
└── utils/                 # 🛠️ Funciones de utilidad puras
    ├── dates.ts          # Utilidades para fechas
    ├── colors.ts         # Utilidades para colores
    ├── formatting.ts     # Formateo de texto/números
    ├── validation.ts     # Helpers de validación
    └── api.ts            # Helpers para llamadas API
```

**🎯 Principios de organización aplicados:**

#### **1. Separación por Features (Feature-based):**
- **calendar/**: Todo lo relacionado con calendarios junto
- **dashboard/**: Componentes específicos del dashboard
- **notifications/**: Sistema completo de notificaciones

#### **2. Separación por Responsabilidad:**
- **components/**: Solo UI components
- **hooks/**: Solo lógica reutilizable
- **utils/**: Solo funciones puras
- **types/**: Solo definiciones de tipos

#### **3. Escalabilidad:**
- **Barrel exports** en ui/index.ts para imports limpios
- **Estructura predecible** - sabes dónde encontrar cada cosa
- **Fácil refactoring** - mover features completas

#### **4. Convenciones de nombres:**
- **PascalCase** para componentes React: `HabitForm.tsx`
- **camelCase** para hooks: `useHabits.tsx`
- **camelCase** para utils: `formatDate.ts`
- **camelCase** para types: `index.ts` con exports nombrados

**🚀 Beneficios de esta arquitectura:**

- ✅ **Encuentra archivos rápidamente**: Estructura predecible
- ✅ **Reutilización de código**: Componentes ui/ usado en toda la app
- ✅ **Mantenimiento simple**: Cambios localizados por feature
- ✅ **Onboarding rápido**: Desarrolladores nuevos entienden estructura
- ✅ **Testing organizado**: Tests junto a componentes
- ✅ **Import statements limpios**: Uso de barrel exports

**📋 Convención de barrel exports (ui/index.ts):**
```typescript
// src/components/ui/index.ts
export { default as Button } from './Button'
export { default as Input } from './Input'
export { default as Modal } from './Modal'
export { default as Card } from './Card'

// Permite imports limpios:
import { Button, Input, Modal } from '@/components/ui'
// En lugar de:
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
```

### Paso 1.5: Configuración de Variables de Entorno

**Archivo creado:** `.env.example`

```bash
# Base de datos
DATABASE_URL="postgresql://username:password@localhost:5432/habit_calendar"

# Autenticación (para NextAuth.js)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Email (para notificaciones)
EMAIL_SERVER_USER="your-email@example.com"
EMAIL_SERVER_PASSWORD="your-app-password"
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL_FROM="your-email@example.com"

# Push Notifications (para el futuro)
VAPID_PUBLIC_KEY=""
VAPID_PRIVATE_KEY=""

# Development
NODE_ENV="development"
```

### Paso 1.6: Prueba del Servidor de Desarrollo

**Comando ejecutado:**
```bash
npm run dev
```

**Resultado esperado:**
```
▲ Next.js 15.5.3 (Turbopack)
- Local:        http://localhost:3000
- Network:      http://172.x.x.x:3000

✓ Starting...
```

### Paso 1.7: Instalación de Dependencias Adicionales

**Comando ejecutado:**
```bash
npm install lucide-react date-fns clsx tailwind-merge
```

**¿Para qué sirve cada una?**

| Librería | Propósito |
|----------|-----------|
| `lucide-react` | Iconos modernos y consistentes |
| `date-fns` | Manipulación y formato de fechas |
| `clsx` | Condicionales para clases CSS |
| `tailwind-merge` | Combinar clases Tailwind sin conflictos |

### Paso 1.8: Creación de Utilidades

**Archivo creado:** `src/lib/utils.ts`

```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function getToday(): string {
  return new Date().toISOString().split('T')[0]
}
```

**Funciones útiles:**
- `cn()`: Combina clases CSS inteligentemente
- `formatDate()`: Formatea fechas en español
- `getToday()`: Fecha actual en formato ISO

### Paso 1.9: Definición de Tipos TypeScript

**Archivo creado:** `src/types/index.ts`

```typescript
// Estructura de un hábito
export interface Habit {
  id: string
  name: string
  description?: string
  color: string
  icon: string
  frequency: 'daily' | 'weekly' | 'monthly'
  target: number
  category: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}

// Registro de completitud
export interface HabitRecord {
  id: string
  habitId: string
  date: string // formato YYYY-MM-DD
  completed: boolean
  value?: number
  notes?: string
  createdAt: Date
}

// Usuario y configuraciones
export interface User {
  id: string
  email: string
  name: string
  timezone: string
  preferences: UserPreferences
}

export interface UserPreferences {
  notificationsEnabled: boolean
  emailNotifications: boolean
  reminderTimes: string[]
  weekStartsOn: 0 | 1 // domingo=0, lunes=1
}

// Estadísticas de hábitos
export interface HabitStats {
  habitId: string
  currentStreak: number
  longestStreak: number
  completionRate: number
  totalCompletions: number
}
```

---

## 🔥 Explicaciones Valiosas Profundas

### 🚀 ¿Por qué cada decisión técnica tomada?

#### **1. Next.js 15 con App Router - La elección estratégica**

**¿Por qué Next.js sobre otras alternativas?**

Durante la configuración, elegimos Next.js sobre Create React App, Vite, o Remix. **Te explico el razonamiento:**

- **Server-Side Rendering (SSR)**: Nuestro calendario de hábitos se beneficia enormemente de SSR porque:
  - Los datos del calendario se pre-renderizan en el servidor
  - Mejor SEO para páginas de estadísticas compartibles
  - Primera carga más rápida (Critical para retention de usuarios)

- **API Routes integradas**: Podemos crear nuestro backend (API para hábitos, auth, notificaciones) en el mismo proyecto:
  ```typescript
  // src/app/api/habits/route.ts
  export async function GET() {
    const habits = await prisma.habit.findMany()
    return Response.json(habits)
  }
  ```

- **App Router vs Pages Router**: El App Router nos da:
  - **Layouts anidados**: Dashboard layout diferente al calendario
  - **Loading states**: Cada sección puede tener su propio loading
  - **Error boundaries**: Manejo granular de errores por ruta
  - **Server Components**: Menos JavaScript enviado al cliente

#### **2. TypeScript - Más que solo tipos**

**Durante la configuración establecimos el modo strict:**
```json
"strict": true  // En tsconfig.json
```

**¿Por qué es crucial para nuestro proyecto de hábitos?**

- **Interfaces complejas**: Nuestros modelos (Habit, HabitRecord, User) tienen relaciones complejas
- **Fechas críticas**: Los errores en fechas del calendario son fatales para UX
- **Estados de UI**: Loading states, error states deben estar tipados correctamente

```typescript
// ✅ TypeScript previene errores como este:
const habit = await fetchHabit("123")
habit.compltionRate // ❌ Error: Property 'compltionRate' does not exist
habit.completionRate // ✅ Correcto
```

#### **3. Tailwind CSS 4 - Utility-first pensado**

**¿Por qué Tailwind en lugar de styled-components o CSS modules?**

Para un **calendario de hábitos**, necesitamos:
- **Responsive design**: Calendario móvil vs desktop muy diferentes
- **Estados dinámicos**: Días completados, parciales, fallidos necesitan diferentes estilos
- **Consistencia visual**: Colores de hábitos, espaciado, tipografía

```tsx
// ✅ Tailwind permite esto elegantemente:
<div className={cn(
  'p-2 rounded-lg transition-colors',
  habit.completed ? 'bg-green-100 border-green-500' : 'bg-gray-50',
  isToday && 'ring-2 ring-blue-400',
  isSelected && 'bg-blue-50'
)}>
  {day}
</div>
```

#### **4. Arquitectura de carpetas - Escalabilidad desde día 1**

**¿Por qué creamos esa estructura específica?**

La estructura que diseñamos:
```
components/
├── ui/           # Design system base
├── calendar/     # Feature-specific components
├── dashboard/    # Feature-specific components
└── notifications/ # Feature-specific components
```

**Resuelve problemas reales:**
- **Feature-based organization**: Todo lo del calendario está junto
- **Reutilización**: Componentes UI usados en toda la app
- **Onboarding**: Desarrolladores nuevos encuentran archivos intuitivamente

#### **5. Dependencias estratégicamente seleccionadas**

**lucide-react vs react-icons:**
- **Bundle size**: Lucide es tree-shakable (solo iconos usados se incluyen)
- **Consistencia**: Todos los iconos tienen el mismo estilo visual
- **Performance**: Iconos como SVG components, no fonts

**date-fns vs moment.js:**
- **Bundle impact**: date-fns ~13KB vs moment.js ~290KB
- **Tree shaking**: Solo funciones usadas se incluyen
- **Inmutabilidad**: date-fns no muta objetos (menos bugs)

**clsx + tailwind-merge:**
```typescript
// Problema que resuelve:
cn('px-4 py-2', someCondition && 'px-6 py-4')
// Sin tailwind-merge: "px-4 py-2 px-6 py-4" (ambos aplican)
// Con tailwind-merge: "px-6 py-4" (último gana)
```

### 🧠 Patrones de desarrollo que implementamos

#### **1. Utility-first CSS con funciones helper**

La función `cn()` que creamos no es solo conveniencia:
```typescript
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Patron que usaremos en TODOS los componentes:
<Button className={cn(
  'base-button-styles',
  variant === 'primary' && 'primary-styles',
  size === 'large' && 'large-styles',
  disabled && 'disabled-styles',
  className // Props override
)}>
```

**¿Por qué este patrón es superior?**
- **Predecible**: Siempre se aplican estilos base primero
- **Extensible**: Props pueden sobrescribir estilos
- **Mantenible**: Cambios en una clase afectan todos los usos

#### **2. Type-first development**

Los tipos que creamos definen la arquitectura:
```typescript
interface Habit {
  frequency: 'daily' | 'weekly' | 'monthly'  // Union type restrictivo
  target: number                             // Flexible para diferentes tipos
}
```

**Esto significa:**
- **Database schema** se deriva de estos tipos
- **API contracts** usan estos tipos
- **UI components** reciben estos tipos como props
- **Validación** se basa en estos tipos

#### **3. Configuración de desarrollo optimizada**

**Turbopack activado:**
- **700x más rápido** que Webpack en incremental builds
- **Hot module replacement** casi instantáneo
- **Compilación TypeScript** en paralelo

**ESLint configurado:**
- Detecta errores antes de commit
- Reglas específicas Next.js y React
- Formateo consistente en equipo

### 🎛️ Configuraciones críticas explicadas

#### **tsconfig.json - Configuración profunda**

```json
{
  "compilerOptions": {
    "strict": true,                    // Todas las verificaciones estrictas
    "baseUrl": ".",                   // Imports relativos desde raíz
    "paths": { "@/*": ["./src/*"] },  // Alias de imports
    "incremental": true,              // Compilación incremental
    "jsx": "preserve"                 // Next.js procesa JSX
  }
}
```

**Cada configuración tiene propósito:**
- **strict: true**: Detecta nulls, undefined, any implícitos
- **@/* alias**: `import Button from '@/components/ui/Button'` (limpio)
- **incremental**: Compilaciones subsequentes más rápidas
- **jsx: preserve**: Next.js optimiza JSX mejor que TypeScript

#### **tailwind.config.ts - Configuración inteligente**

```typescript
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",  // Dónde buscar clases usadas
  ],
  theme: {
    extend: {                          // Extiende, no sobrescribe defaults
      colors: {
        background: "var(--background)",  // CSS variables para theming
      },
    },
  },
}
```

**Decisiones clave:**
- **content**: Solo incluye CSS para clases realmente usadas
- **extend**: Mantiene todos los defaults de Tailwind
- **CSS variables**: Permite dark/light mode dinámico

### 🔄 Workflow de desarrollo establecido

#### **Scripts optimizados:**
```json
{
  "dev": "next dev --turbopack",      // Desarrollo ultrarrápido
  "build": "next build --turbopack",  // Build optimizado
  "start": "next start",              // Servidor producción
  "lint": "eslint"                    // Quality control
}
```

#### **Comandos diarios que usarás:**
```bash
# Inicio del día
npm run dev                    # ➜ http://localhost:3000

# Antes de commit
npm run lint                   # Verificar calidad código
npm run build                  # Verificar que compila para producción

# Deploy testing
npm run build && npm run start # Testing en modo producción local
```

#### **Flujo de trabajo recomendado:**
1. **Crear componente** en `src/components/[feature]/`
2. **Definir tipos** en `src/types/`
3. **Usar utilidades** de `src/lib/utils.ts`
4. **Testear con** `npm run dev`
5. **Lint antes commit** con `npm run lint`

---

## 🎯 Recomendaciones para Principiantes

### 📚 Conceptos Clave a Entender

1. **App Router vs Pages Router**
   - App Router es más moderno y potente
   - Permite mejor organización del código
   - Server Components por defecto

2. **TypeScript en React**
   - Define interfaces antes de usar datos
   - Usa tipos explícitos para props
   - TypeScript te avisa de errores antes de ejecutar

3. **Tailwind CSS**
   - Clases de utilidad en lugar de CSS custom
   - Responsive design con prefijos (sm:, md:, lg:)
   - Usa `cn()` para combinar clases condicionalmente

### 📖 Glosario de Palabras Importantes

> **Términos técnicos esenciales que debes conocer y recordar**

#### 🏗️ **Arquitectura y Estructura**

**App Router** - Sistema de enrutamiento moderno de Next.js que usa la carpeta `app/` para definir páginas y layouts.

**Component** - Pieza de código React reutilizable que renderiza UI. Ejemplo: `<Button />`, `<Calendar />`

**Hook** - Función especial de React que permite usar estado y otras características. Ejemplo: `useState()`, `useEffect()`

**Interface** - Definición de TypeScript que describe la forma de un objeto o datos.

**Props** - Propiedades que se pasan a un componente React para customizar su comportamiento.

**State** - Datos que pueden cambiar en un componente y causan re-renderizado cuando cambian.

#### 🔧 **Herramientas y Tecnologías**

**Bundler** - Herramienta que combina y optimiza archivos JavaScript. Turbopack es el bundler que usamos.

**ESLint** - Herramienta que encuentra y corrige errores en tu código JavaScript/TypeScript automáticamente.

**Hot Reload** - Característica que actualiza tu navegador automáticamente cuando cambias código.

**ORM (Object-Relational Mapping)** - Herramienta que permite trabajar con bases de datos usando objetos en lugar de SQL. Prisma es nuestro ORM.

**Package Manager** - Herramienta para instalar y manejar dependencias. Usamos `npm`.

**TypeScript** - JavaScript con tipos estáticos que ayuda a prevenir errores.

#### 📁 **Archivos y Convenciones**

**package.json** - Archivo que define dependencias, scripts y metadatos del proyecto.

**tsconfig.json** - Configuración de TypeScript para el proyecto.

**tailwind.config.ts** - Configuración personalizada de Tailwind CSS.

**.env** - Archivo de variables de entorno (configuraciones secretas o específicas del ambiente).

**layout.tsx** - Componente que define la estructura común de páginas (header, footer, etc.).

**page.tsx** - Archivo que define una página específica en App Router.

#### 🎨 **CSS y Estilos**

**Utility Classes** - Clases de CSS que hacen una sola cosa. Ejemplo: `p-4` (padding), `text-center` (centrar texto).

**Responsive Design** - Diseño que se adapta a diferentes tamaños de pantalla usando prefijos como `sm:`, `md:`, `lg:`.

**CSS-in-JS** - Escribir estilos CSS dentro de JavaScript/TypeScript.

**Conditional Classes** - Aplicar clases CSS basado en condiciones usando `cn()` o `clsx()`.

#### 🔄 **Desarrollo y Flujo de Trabajo**

**Development Server** - Servidor local que ejecuta tu app mientras desarrollas (`npm run dev`).

**Build** - Proceso de crear versión optimizada para producción (`npm run build`).

**Deployment** - Subir tu aplicación a un servidor para que otros la usen.

**Version Control** - Sistema para rastrear cambios en código (Git).

**Dependency** - Librería o paquete externo que tu proyecto necesita para funcionar.

#### 🗄️ **Base de Datos y Backend**

**API Route** - Endpoint del backend que maneja peticiones HTTP en Next.js.

**Database Migration** - Script que modifica estructura de base de datos de forma controlada.

**Schema** - Definición de estructura de datos en base de datos.

**Seeding** - Proceso de llenar base de datos con datos iniciales para desarrollo.

#### 🔐 **Autenticación y Seguridad**

**Authentication** - Verificar quién es el usuario (login).

**Authorization** - Verificar qué puede hacer el usuario (permisos).

**JWT (JSON Web Token)** - Token seguro para mantener sesión de usuario.

**Environment Variables** - Configuraciones sensibles que no se suben al código.

#### 📊 **Datos y Estado**

**CRUD** - Create, Read, Update, Delete - operaciones básicas de datos.

**API** - Interfaz para comunicar frontend con backend.

**JSON** - Formato de datos estándar para intercambio de información.

**Async/Await** - Manera moderna de manejar operaciones asíncronas en JavaScript.

---

### 💡 Tips para Nuevos Desarrolladores

#### 🔧 Comandos Útiles Diarios
```bash
# Iniciar desarrollo
npm run dev

# Ver estructura de archivos
ls -la
find . -name "*.tsx" -type f

# Ver dependencias instaladas
npm list --depth=0

# Verificar errores de TypeScript
npm run type-check

# Verificar código con ESLint
npm run lint
```

#### 🗂️ Organización de Archivos
- **Mantén componentes pequeños**: Un componente = Una responsabilidad
- **Usa nombres descriptivos**: `UserProfileCard.tsx` mejor que `Card.tsx`
- **Agrupa por funcionalidad**: calendarios juntos, dashboard junto
- **Prefija archivos privados**: `_utils.ts` para archivos internos

#### 📝 Buenas Prácticas TypeScript
```typescript
// ✅ Bueno: Interface específica
interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

// ❌ Malo: Tipos genéricos
function Button(props: any) {
  // ...
}

// ✅ Bueno: Funciones con tipos específicos
const formatDate = (date: Date): string => {
  return date.toISOString()
}
```

#### 🎨 CSS con Tailwind
```tsx
// ✅ Bueno: Clases organizadas
className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md"

// ✅ Mejor: Usando utilidad cn()
className={cn(
  "flex items-center justify-between p-4 rounded-lg",
  "bg-white shadow-md",
  isActive && "bg-blue-50 border-blue-200"
)}
```

### ⚠️ Errores Comunes y Cómo Evitarlos

1. **Olvidar el tipado**
   ```typescript
   // ❌ Malo
   const [data, setData] = useState()
   
   // ✅ Bueno
   const [data, setData] = useState<Habit[]>([])
   ```

2. **Importaciones incorrectas**
   ```typescript
   // ❌ Malo
   import utils from '../../../lib/utils'
   
   // ✅ Bueno
   import { cn, formatDate } from '@/lib/utils'
   ```

3. **No usar el servidor de desarrollo**
   - Siempre usa `npm run dev` para desarrollo
   - Hot reload te ahorra tiempo
   - Los errores se ven en tiempo real

### 🔍 Herramientas de Debugging

1. **Console del navegador (F12)**
   ```typescript
   console.log('Estado actual:', habitData)
   console.table(habits) // Mejor para arrays
   ```

2. **React DevTools**
   - Extensión del navegador
   - Ve props y state de componentes
   - Perfil de rendimiento

3. **TypeScript Compiler**
   ```bash
   # Ver errores sin ejecutar
   npx tsc --noEmit
   ```

### 📖 Recursos Recomendados

- [Next.js Documentation](https://nextjs.org/docs)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✅ Checklist de Verificación

- [ ] Proyecto Next.js creado exitosamente
- [ ] Servidor de desarrollo funcionando en `localhost:3000`
- [ ] Estructura de carpetas organizada
- [ ] Variables de entorno documentadas
- [ ] Dependencias adicionales instaladas
- [ ] Utilidades básicas creadas
- [ ] Tipos TypeScript definidos
- [ ] Git inicializado y funcionando

---

## 🚀 Próximos Pasos

Una vez completada esta fase, estarás listo para:

1. **Fase 2**: Configurar PostgreSQL y Prisma ORM
2. **Fase 3**: Implementar autenticación de usuarios
3. **Fase 4**: Crear API Routes y modelos de datos

**¡Has creado una base sólida para tu aplicación de calendario de hábitos!** 🎉