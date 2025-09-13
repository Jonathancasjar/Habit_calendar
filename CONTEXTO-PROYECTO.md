# 🚀 Contexto Maestro: Calendario de Hábitos Inteligente

> **Archivo de referencia para nuevas conversaciones con Claude Code**
> 
> **Instrucciones de uso**: Copia y pega este contexto al inicio de cada nueva conversación para obtener el máximo rendimiento y evitar explicaciones repetitivas.

---

## 📋 **Información del Proyecto**

### **Nombre**: Habit Calendar (Calendario de Hábitos Inteligente)
### **Objetivo**: Sistema completo de tracking de hábitos con analytics, notificaciones inteligentes y predicciones basadas en ML

### **Stack Tecnológico Principal**:
- **Frontend**: Next.js 15.5.3 + React 19.1.0 + TypeScript 5
- **Styling**: Tailwind CSS 4 + clsx + tailwind-merge
- **Database**: PostgreSQL 15 (Docker) + Prisma ORM 6.16.1
- **Bundler**: Turbopack
- **Icons**: Lucide React
- **Dates**: date-fns
- **Auth**: NextAuth.js (por implementar)
- **Containerization**: Docker + Docker Compose

---

## 🏗️ **Estado Actual del Proyecto**

### ✅ **Completado**:

#### **Fase 1: Configuración Inicial**
- ✅ Next.js 15 con App Router configurado
- ✅ TypeScript en modo strict
- ✅ Tailwind CSS 4 con configuración personalizada
- ✅ Estructura de carpetas escalable por features
- ✅ Variables de entorno configuradas
- ✅ Dependencias básicas instaladas
- ✅ Utilidades fundamentales creadas (`cn()`, `formatDate()`, etc.)
- ✅ Tipos TypeScript base definidos

#### **Fase 2: Base de Datos y ORM**
- ✅ PostgreSQL containerizado con Docker
- ✅ Prisma ORM configurado y funcional
- ✅ Esquema de base de datos diseñado (4 tablas principales)
- ✅ Primera migración aplicada exitosamente
- ✅ Cliente Prisma configurado con patrón singleton
- ✅ Scripts de gestión de BD en package.json

### 🔄 **En Progreso**:
- **Fase 3**: Sistema de autenticación (por iniciar)

### 📅 **Pendiente**:
- Fases 4-11 según roadmap definido

---

## 📁 **Estructura de Archivos Actual**

```
habit-calendar/
├── .env                                    # Variables de entorno
├── .env.example                           # Template de variables
├── docker-compose.yml                     # PostgreSQL container
├── package.json                          # Scripts y dependencias
├── prisma/
│   ├── schema.prisma                      # Modelos de BD
│   └── migrations/                        # Historial de migraciones
├── src/
│   ├── app/                              # App Router (Next.js 15)
│   │   ├── globals.css                   # Estilos globales + Tailwind
│   │   ├── layout.tsx                    # Layout raíz
│   │   └── page.tsx                      # Página de inicio
│   ├── components/                       # Componentes React
│   │   ├── ui/                           # Design system base
│   │   ├── calendar/                     # Componentes del calendario
│   │   ├── dashboard/                    # Componentes del dashboard
│   │   └── notifications/                # Sistema de notificaciones
│   ├── hooks/                            # Custom hooks de React
│   ├── lib/
│   │   ├── prisma.ts                     # Cliente Prisma configurado
│   │   └── utils.ts                      # Utilidades (cn, formatDate)
│   ├── types/
│   │   └── index.ts                      # Tipos TypeScript principales
│   └── utils/                            # Funciones de utilidad puras
├── CONTEXTO-PROYECTO.md                  # Este archivo
├── FASE-1-CONFIGURACION-INICIAL.md       # Documentación Fase 1
├── FASE-2-POSTGRESQL-DOCKER-PRISMA.md    # Documentación Fase 2
└── [futuras fases...]
```

---

## 🗄️ **Esquema de Base de Datos**

### **Tablas Principales**:

#### **1. users**
```sql
- id: TEXT (PK, cuid)
- email: TEXT UNIQUE
- name: TEXT
- image: TEXT
- timezone: TEXT DEFAULT 'America/Bogota'
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
```

#### **2. user_preferences**
```sql
- id: TEXT (PK, cuid)
- userId: TEXT UNIQUE (FK → users.id)
- notificationsEnabled: BOOLEAN DEFAULT true
- emailNotifications: BOOLEAN DEFAULT true
- reminderTimes: TEXT[] (array de horarios)
- weekStartsOn: INTEGER DEFAULT 1 (0=domingo, 1=lunes)
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
```

#### **3. habits**
```sql
- id: TEXT (PK, cuid)
- name: TEXT NOT NULL
- description: TEXT
- color: TEXT DEFAULT '#3B82F6'
- icon: TEXT DEFAULT 'circle'
- frequency: HabitFrequency DEFAULT 'DAILY'
- target: INTEGER DEFAULT 1
- category: TEXT DEFAULT 'General'
- isActive: BOOLEAN DEFAULT true
- userId: TEXT (FK → users.id)
- createdAt: TIMESTAMP
- updatedAt: TIMESTAMP
```

#### **4. habit_records**
```sql
- id: TEXT (PK, cuid)
- habitId: TEXT (FK → habits.id)
- userId: TEXT (FK → users.id)
- date: TEXT (formato YYYY-MM-DD)
- completed: BOOLEAN DEFAULT false
- value: DOUBLE PRECISION (para hábitos cuantitativos)
- notes: TEXT
- createdAt: TIMESTAMP
UNIQUE(habitId, date)
INDEX(userId, date)
```

#### **5. HabitFrequency (ENUM)**
```sql
'DAILY' | 'WEEKLY' | 'MONTHLY'
```

---

## 🔧 **Configuraciones Clave**

### **package.json Scripts**:
```json
{
  "dev": "next dev --turbopack",
  "build": "next build --turbopack", 
  "start": "next start",
  "lint": "eslint",
  "db:generate": "prisma generate",
  "db:push": "prisma db push",
  "db:migrate": "prisma migrate dev",
  "db:reset": "prisma migrate reset",
  "db:studio": "prisma studio",
  "docker:up": "docker-compose up -d",
  "docker:down": "docker-compose down"
}
```

### **Variables de Entorno (.env)**:
```bash
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/habit_calendar?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"
NODE_ENV="development"
```

### **Dependencias Principales**:
```json
{
  "dependencies": {
    "@prisma/client": "^6.16.1",
    "clsx": "^2.1.1",
    "date-fns": "^4.1.0", 
    "lucide-react": "^0.544.0",
    "next": "15.5.3",
    "prisma": "^6.16.1",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "tailwind-merge": "^3.3.1"
  }
}
```

---

## 📝 **Tipos TypeScript Definidos**

### **Interfaces Principales**:

```typescript
// Usuario del sistema
export interface User {
  id: string
  email: string
  name: string
  timezone: string
  preferences: UserPreferences
}

// Configuraciones del usuario  
export interface UserPreferences {
  notificationsEnabled: boolean
  emailNotifications: boolean
  reminderTimes: string[] // ["08:00", "20:00"]
  weekStartsOn: 0 | 1 // 0=domingo, 1=lunes
}

// Hábito principal
export interface Habit {
  id: string
  name: string
  description?: string
  color: string // hex color
  icon: string // nombre del ícono lucide
  frequency: 'daily' | 'weekly' | 'monthly'
  target: number // objetivo por período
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
  value?: number // para hábitos cuantitativos
  notes?: string
  createdAt: Date
}

// Estadísticas calculadas
export interface HabitStats {
  habitId: string
  currentStreak: number
  longestStreak: number
  completionRate: number
  totalCompletions: number
}
```

---

## 🎯 **Roadmap Completo del Proyecto**

> **Visión**: Calendario de hábitos inteligente con analytics avanzados, notificaciones personalizadas y predicciones basadas en ML

### ✅ **Fase 1: Configuración Inicial** *(COMPLETADA)*
**Objetivo**: Establecer fundaciones técnicas sólidas

**Entregables**:
- [x] Next.js 15 + TypeScript + Tailwind CSS configurado
- [x] Estructura de carpetas escalable por features
- [x] Variables de entorno y configuraciones base
- [x] Dependencias básicas (lucide-react, date-fns, clsx, tailwind-merge)
- [x] Tipos TypeScript base definidos
- [x] Utilidades fundamentales (`cn()`, `formatDate()`, `getToday()`)

**Por qué es importante**: Sin una configuración sólida, cada fase posterior sería más lenta y propensa a errores.

---

### ✅ **Fase 2: Base de Datos y ORM** *(COMPLETADA)*
**Objetivo**: Sistema de persistencia robusto y escalable

**Entregables**:
- [x] PostgreSQL 15 containerizado con Docker
- [x] Prisma ORM 6.16.1 configurado
- [x] Esquema de datos completo (Users, Habits, HabitRecords, UserPreferences)
- [x] Primera migración aplicada
- [x] Cliente Prisma con patrón singleton
- [x] Scripts de gestión de BD automatizados

**Cómo se conecta con futuras fases**:
- **Fase 3**: Modelos User listos para autenticación
- **Fase 4**: APIs usarán estos modelos con type-safety
- **Fase 5**: Calendario consultará HabitRecords para mostrar progreso
- **Fase 6**: UserPreferences controlarán notificaciones
- **Fase 7**: Analytics calculará estadísticas desde HabitRecords

---

### 🔄 **Fase 3: Sistema de Autenticación y Usuarios** *(SIGUIENTE)*
**Objetivo**: Seguridad y gestión de usuarios multitenancy

**Entregables planeados**:
- [ ] NextAuth.js integrado con modelos Prisma existentes
- [ ] Proveedores OAuth (Google, GitHub) configurados
- [ ] JWT tokens y session management
- [ ] Middleware de protección de rutas
- [ ] Páginas de login/registro/perfil
- [ ] Gestión de UserPreferences en UI

**Por qué ahora**: Necesario antes de APIs para saber qué usuario hace qué acción.

**Cómo prepara futuras fases**:
- **Fase 4**: APIs sabrán qué usuario está autenticado
- **Fase 5**: Calendario mostrará hábitos del usuario logueado
- **Fase 6**: Notificaciones se envían al usuario correcto
- **Fase 7**: Analytics por usuario individual

---

### 📡 **Fase 4: API Routes y Backend Logic** *(PLANEADA)*
**Objetivo**: Backend robusto con validación y manejo de errores

**Entregables planeados**:
- [ ] API Routes para hábitos CRUD (`/api/habits/*`)
- [ ] API Routes para registros de hábitos (`/api/habits/[id]/records/*`)
- [ ] API Routes para estadísticas (`/api/users/[id]/stats`)
- [ ] Validación con Zod en todos los endpoints
- [ ] Middleware de autenticación para APIs
- [ ] Manejo centralizado de errores
- [ ] Rate limiting para prevenir abuso

**Dependencias**:
- **Requiere Fase 3**: Autenticación para proteger endpoints
- **Usa Fase 2**: Modelos Prisma para operaciones de BD

**Cómo habilita futuras fases**:
- **Fase 5**: Frontend consumirá estas APIs para CRUD
- **Fase 6**: APIs de configuración de notificaciones
- **Fase 7**: Endpoints de analytics y estadísticas
- **Fase 8**: APIs para dashboard data fetching

---

### 📅 **Fase 5: Interfaz de Calendario Básica** *(PLANEADA)*
**Objetivo**: MVP funcional del calendario de hábitos

**Entregables planeados**:
- [ ] Componente Calendar principal responsivo
- [ ] Vista mensual y semanal intercambiables
- [ ] Navegación fluida entre fechas (anterior/siguiente mes)
- [ ] Formularios para crear/editar/eliminar hábitos
- [ ] Sistema visual de marcado de completitud (click to toggle)
- [ ] Estados visuales distintos (completado/pendiente/fallido/futuro)
- [ ] Colores personalizables por hábito
- [ ] Iconos seleccionables (lucide-react)

**Dependencias**:
- **Requiere Fase 3**: Usuario logueado para ver sus hábitos
- **Requiere Fase 4**: APIs para CRUD operations
- **Usa Fase 2**: Modelos de datos definidos

**Por qué es el MVP**: Primera versión funcional que usuarios pueden usar diariamente.

**Cómo prepara futuras fases**:
- **Fase 6**: Calendario mostrará indicadores de notificaciones
- **Fase 7**: Datos del calendario alimentan analytics
- **Fase 8**: Dashboard referenciará métricas del calendario

---

### 🔔 **Fase 6: Sistema de Notificaciones Inteligentes** *(PLANEADA)*
**Objetivo**: Asistente proactivo que mejora adherencia

**Entregables planeados**:
- [ ] Push notifications del navegador (Service Workers)
- [ ] Notificaciones por email con templates personalizables
- [ ] Cron jobs para recordatorios automáticos
- [ ] Centro de notificaciones in-app
- [ ] Configuración granular por usuario (horarios, tipos, frecuencia)
- [ ] Notificaciones contextuales basadas en patrones
- [ ] Smart timing basado en historical success rates

**Dependencias**:
- **Requiere Fase 3**: UserPreferences para configuración
- **Requiere Fase 4**: APIs para gestionar notificaciones
- **Requiere Fase 5**: Datos de completitud para triggers inteligentes

**Valor agregado**: Transforma calendario pasivo en asistente activo.

**Cómo conecta con futuras fases**:
- **Fase 7**: Analytics incluirán effectiveness de notificaciones
- **Fase 9**: ML optimizará timing y contenido de notificaciones

---

### 📊 **Fase 7: Motor de Analytics y Correlaciones** *(PLANEADA)*
**Objetivo**: Insights inteligentes sobre patrones de hábitos

**Entregables planeados**:
- [ ] Algoritmos de cálculo de streaks (racha actual/histórica)
- [ ] Detección automática de correlaciones entre hábitos
- [ ] Análisis de patrones temporales (mejores días/horarios)
- [ ] Cálculo de completion rates y trends
- [ ] Jobs en background para procesamiento pesado
- [ ] Cache de métricas calculadas (Redis opcional)
- [ ] APIs de estadísticas optimizadas

**Dependencias**:
- **Requiere Fase 4**: APIs y datos históricos consistentes
- **Requiere Fase 5**: Datos de uso del calendario
- **Potencia Fase 6**: Notificaciones basadas en insights

**Valor agregado**: Convierte datos en conocimiento accionable.

**Cómo alimenta futuras fases**:
- **Fase 8**: Dashboard visualiza estos analytics
- **Fase 9**: ML usa correlaciones para predicciones
- **Fase 10**: Reportes incluyen insights automáticos

---

### 📈 **Fase 8: Dashboard de Métricas y Visualizaciones** *(PLANEADA)*
**Objetivo**: UI rica para explorar progress y patterns

**Entregables planeados**:
- [ ] Gráficos interactivos (Recharts o Chart.js)
- [ ] Heatmaps de consistencia estilo GitHub
- [ ] Cards de estadísticas clave (streaks, completion rates)
- [ ] Comparativas temporales (este mes vs anterior)
- [ ] Filtros por categoría, fecha, hábito específico
- [ ] Métricas en tiempo real con optimistic updates
- [ ] Export de visualizaciones como imágenes

**Dependencias**:
- **Requiere Fase 7**: Analytics engine para data processing
- **Usa Fase 4**: APIs para real-time data fetching
- **Requiere Fase 3**: Datos por usuario para personalización

**Valor agregado**: Convierte analytics en experiencia visual compelling.

**Cómo prepara futuras fases**:
- **Fase 9**: Dashboard mostrará predicciones y sugerencias
- **Fase 10**: Visualizaciones incluibles en reportes

---

### 🤖 **Fase 9: Sistema de Predicciones y Sugerencias** *(PLANEADA)*
**Objetivo**: IA que optimiza strategy de hábitos del usuario

**Entregables planeados**:
- [ ] ML básico con TensorFlow.js (client-side processing)
- [ ] Predicciones de success probability para días futuros
- [ ] Sugerencias de optimal timing basado en historical data
- [ ] Recomendaciones de nuevos hábitos complementarios
- [ ] Alertas predictivas (riesgo de romper streak)
- [ ] Personalización automática basada en behavior patterns

**Dependencias**:
- **Requiere Fase 7**: Analytics robustos y correlaciones detectadas
- **Requiere Fase 8**: UI para mostrar predicciones
- **Potencia Fase 6**: Notificaciones más inteligentes

**Valor agregado**: Asistente personal que aprende y se adapta.

**Por qué TensorFlow.js**: Client-side ML preserva privacy y reduce server costs.

---

### 📋 **Fase 10: Reportes Automatizados** *(PLANEADA)*
**Objetivo**: Insights periódicos sin esfuerzo manual

**Entregables planeados**:
- [ ] Generación automática de PDFs con jsPDF
- [ ] Reportes semanales/mensuales personalizables
- [ ] Email automation con templates dinámicos
- [ ] Exportación flexible (CSV, JSON, PDF)
- [ ] Scheduling configurable de reportes
- [ ] Templates compartibles entre usuarios
- [ ] Integration con external tools (Google Drive, Dropbox)

**Dependencias**:
- **Requiere Fase 7**: Analytics para contenido de reportes
- **Requiere Fase 8**: Visualizaciones incluibles
- **Usa Fase 6**: Sistema de email para delivery

**Valor agregado**: Reflexión automática y sharing de progress.

---

### 🚀 **Fase 11: Optimizaciones y Production Readiness** *(PLANEADA)*
**Objetivo**: App lista para usuarios reales y escala

**Entregables planeados**:
- [ ] Performance optimization (bundle analysis, lazy loading)
- [ ] SEO completo con meta tags dinámicos
- [ ] Testing comprehensive (Jest unit, Cypress E2E)
- [ ] Accesibilidad (WCAG compliance, screen readers)
- [ ] PWA capabilities (offline support, installable)
- [ ] CI/CD pipeline (GitHub Actions + Vercel)
- [ ] Monitoring y error tracking (Sentry)
- [ ] Documentation completa para contributors

**Por qué al final**: Optimizaciones prematuras ralentizan development.

**Valor agregado**: Transición de prototipo a producto professional.

---

## 🔗 **Conexiones Entre Fases**

### **Flujo de Datos**:
```
Fase 1 → Fase 2 → Fase 3 → Fase 4 → Fase 5
   ↓                                    ↑
Fase 11 ← Fase 10 ← Fase 9 ← Fase 8 ← Fase 7 ← Fase 6
```

### **Dependencias Críticas**:
- **Fases 1-4**: Fundación técnica (sin estas, nada funciona)
- **Fase 5**: MVP (primera versión usable)
- **Fases 6-7**: Enhanced UX (valor agregado significativo)
- **Fases 8-9**: Advanced features (diferenciación competitiva)
- **Fases 10-11**: Production polish (preparación para usuarios reales)

### **Milestones de Usuario**:
- **Post-Fase 5**: "Puedo trackear mis hábitos diariamente"
- **Post-Fase 6**: "La app me ayuda a ser consistente"
- **Post-Fase 7**: "Entiendo mis patrones y mejoro strategy"
- **Post-Fase 8**: "Visualizo mi progreso de manera compelling"
- **Post-Fase 9**: "La app anticipa mis necesidades"
- **Post-Fase 10**: "Recibo insights periódicos automáticamente"
- **Post-Fase 11**: "App robusta que uso confiablemente todos los días"

---

## 📊 **Estimaciones de Desarrollo**

### **🟢 MVP Track (Fases 1-5): ~6-8 semanas**
- Calendario funcional con autenticación
- Suitable para personal use o beta testing

### **🟡 Enhanced Track (Fases 6-7): +4-5 semanas**  
- Notificaciones inteligentes + analytics
- Suitable para early adopters

### **🟠 Advanced Track (Fases 8-9): +4-5 semanas**
- Dashboard rico + ML predictions  
- Suitable para product launch

### **🔴 Production Track (Fases 10-11): +3-4 semanas**
- Reportes + optimizaciones
- Suitable para scale y monetization

**Total estimado: ~17-22 semanas de desarrollo**

---

## 🚀 **Comandos de Desarrollo Diarios**

### **Iniciar desarrollo**:
```bash
# Terminal 1: Base de datos
npm run docker:up

# Terminal 2: App Next.js  
npm run dev

# Terminal 3: Gestión de BD (opcional)
npm run db:studio
```

### **Gestión de base de datos**:
```bash
npm run db:generate      # Regenerar cliente Prisma
npm run db:migrate       # Nueva migración
npm run db:push          # Sync sin migración (dev)
npm run db:reset         # Reset completo (¡cuidado!)
```

### **Control de calidad**:
```bash
npm run lint            # Verificar código
npm run build           # Test build producción
```

---

## 💎 **Patrones y Convenciones Establecidas**

### **1. Naming Conventions**:
- **Componentes React**: PascalCase (`HabitForm.tsx`)
- **Hooks**: camelCase con prefijo use (`useHabits.tsx`)
- **Tipos**: PascalCase (`Habit`, `UserPreferences`) 
- **Funciones utils**: camelCase (`formatDate`, `cn`)
- **Archivos**: kebab-case para documentación (`FASE-1-CONFIG.md`)

### **2. Imports Pattern**:
```typescript
// ✅ Imports absolutos con alias @/
import { Button, Input } from '@/components/ui'
import { formatDate } from '@/lib/utils'
import { Habit } from '@/types'

// ❌ Evitar imports relativos profundos
import Button from '../../../components/ui/Button'
```

### **3. CSS Pattern con cn()**:
```typescript
import { cn } from '@/lib/utils'

// Patrón estándar para todos los componentes
<div className={cn(
  'base-styles',
  condition && 'conditional-styles',
  props.className // Permite override
)}>
```

### **4. Type-first Development**:
- Definir interfaces antes de implementar
- Usar union types sobre enums
- Campos opcionales explícitos (`name?: string`)
- Relaciones tipadas entre modelos

---

## 🎨 **Filosofía de Desarrollo**

### **Principios clave que seguimos**:
1. **Type Safety First**: TypeScript strict mode siempre
2. **Performance-conscious**: Turbopack, tree shaking, optimizaciones por defecto
3. **Developer Experience**: Hot reload, error boundaries, debugging tools
4. **Scalable Architecture**: Feature-based organization, separation of concerns
5. **Production Ready**: Configuraciones que funcionan en desarrollo Y producción

### **Decisiones técnicas documentadas**:
- **App Router** sobre Pages Router (layouts anidados, server components)
- **Prisma** sobre SQL raw (type safety, migraciones automáticas)
- **Docker** sobre instalación local (reproducibilidad, aislamiento)
- **Tailwind** sobre CSS-in-JS (utility-first, bundle size optimizado)

---

## 📞 **Instrucciones para Claude Code**

### **Al usar este contexto**:
1. **Asume que todo lo listado como "Completado" está funcionando**
2. **Respeta las convenciones y patrones establecidos**
3. **Continúa el mismo nivel de explicación detallada**
4. **Documenta decisiones técnicas como en fases anteriores**
5. **Mantén consistencia con arquitectura existente**

### **Información adicional disponible**:
- `FASE-1-CONFIGURACION-INICIAL.md`: Documentación completa Fase 1
- `FASE-2-POSTGRESQL-DOCKER-PRISMA.md`: Documentación completa Fase 2
- Código fuente completo en directorio `src/`

---

**🔥 Con este contexto, deberías poder continuar cualquier fase sin necesidad de explicaciones repetitivas, manteniendo la misma calidad y profundidad de trabajo conjunto.**