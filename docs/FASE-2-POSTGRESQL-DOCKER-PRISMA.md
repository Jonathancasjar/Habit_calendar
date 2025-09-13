# 🐳 Fase 2: PostgreSQL con Docker + Prisma ORM - Guía Completa

> **Objetivo**: Configurar base de datos PostgreSQL con Docker y Prisma ORM para manejar datos de forma profesional

## 🛠️ Stack Tecnológico Utilizado

- **Docker 28.3.2** - Containerización para PostgreSQL
- **PostgreSQL 15 Alpine** - Base de datos relacional optimizada
- **Prisma 6.16.1** - ORM moderno con TypeScript
- **Docker Compose** - Orquestación de contenedores
- **pgAdmin 4** - Interfaz web para administrar PostgreSQL

---

## 🎯 ¿Por qué esta configuración?

### **Docker vs Instalación Local**
- ✅ **Aislamiento**: No afecta tu sistema operativo
- ✅ **Reproducibilidad**: Mismo entorno en cualquier máquina
- ✅ **Versionado**: Control exacto de versión PostgreSQL
- ✅ **Limpieza**: Fácil de eliminar sin rastros
- ✅ **Equipo**: Todos los desarrolladores usan la misma configuración

### **Prisma vs SQL Raw**
- ✅ **Type Safety**: Errores detectados en tiempo de compilación
- ✅ **Autocompletado**: IntelliSense completo en queries
- ✅ **Migraciones**: Control de cambios de esquema versionado
- ✅ **Relaciones**: Manejo automático de foreign keys
- ✅ **Performance**: Queries optimizadas automáticamente

---

## 📝 Pasos Detallados con Explicaciones

### Paso 2.1: Verificación de Docker

**Comandos ejecutados:**
```bash
docker --version
docker ps
```

**¿Qué verificamos?**
- **Docker instalado**: Confirmar versión disponible
- **Docker daemon activo**: Servicio ejecutándose correctamente
- **Contenedores existentes**: Ver si hay conflictos de puertos

**Resultado esperado:**
```
Docker version 28.3.2, build 578ccf6
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
```

**💡 Troubleshooting común:**
- Si Docker no está instalado → Descargar desde docker.com
- Si daemon no está activo → Iniciar Docker Desktop
- Error de permisos → Agregar usuario al grupo docker (Linux)

### Paso 2.2: Creación de docker-compose.yml

**Archivo creado:** `docker-compose.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: habit_calendar
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres123
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init-scripts:/docker-entrypoint-initdb.d
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d habit_calendar"]
      interval: 10s
      timeout: 5s
      retries: 5

  # Opcional: pgAdmin para administrar la base de datos visualmente
  pgadmin:
    image: dpage/pgadmin4:latest
    restart: unless-stopped
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@example.com
      PGADMIN_DEFAULT_PASSWORD: admin123
    ports:
      - "5050:80"
    depends_on:
      - postgres

volumes:
  postgres_data:
```

**🔍 Explicación detallada de cada sección:**

#### **Servicio PostgreSQL:**

| Configuración | Explicación |
|---------------|-------------|
| `image: postgres:15-alpine` | Versión ligera de PostgreSQL 15 (30% más pequeña que normal) |
| `restart: unless-stopped` | Se reinicia automáticamente excepto si lo detienes manualmente |
| `POSTGRES_DB` | Nombre de la base de datos que se crea automáticamente |
| `POSTGRES_USER/PASSWORD` | Credenciales del superusuario |
| `ports: "5432:5432"` | Puerto interno:externo - acceso desde tu máquina |
| `postgres_data` | Volume para persistir datos (no se pierden al reiniciar) |
| `init-scripts` | Carpeta para scripts SQL que se ejecutan al iniciar |
| `healthcheck` | Verifica que PostgreSQL esté listo antes de continuar |

#### **Healthcheck explicado:**
```yaml
healthcheck:
  test: ["CMD-SHELL", "pg_isready -U postgres -d habit_calendar"]
  interval: 10s      # Verifica cada 10 segundos
  timeout: 5s        # Falla si no responde en 5 segundos
  retries: 5         # Intenta 5 veces antes de marcar como unhealthy
```

#### **Servicio pgAdmin (Opcional):**
- **Puerto 5050**: Interfaz web para administrar PostgreSQL
- **depends_on**: No inicia hasta que PostgreSQL esté listo
- **Credenciales**: admin@example.com / admin123

#### **Volumes explicados:**
```yaml
volumes:
  postgres_data:  # Volume nombrado administrado por Docker
```
- **Persistencia**: Datos sobreviven a reinicios del contenedor
- **Ubicación**: Docker maneja dónde se almacenan físicamente
- **Backup**: Fácil de respaldar con `docker volume`

### Paso 2.3: Iniciar PostgreSQL con Docker

**Comando ejecutado:**
```bash
docker-compose up -d postgres
```

**¿Qué significa cada parte?**
- `docker-compose`: Herramienta de orquestación
- `up`: Inicia los servicios definidos
- `-d`: Modo detached (en background)
- `postgres`: Solo inicia el servicio postgres (no pgAdmin)

**Proceso que ocurre internamente:**

1. **Descarga de imagen** (~106MB)
   ```
   postgres Pulling 
   45222bf54768 Pulling fs layer
   # ... capas de la imagen Docker
   postgres Pulled
   ```

2. **Creación de recursos**
   ```
   Network habit-calendar_default  Creating
   Volume "habit-calendar_postgres_data"  Creating
   Container habit-calendar-postgres-1  Creating
   ```

3. **Inicio del contenedor**
   ```
   Container habit-calendar-postgres-1  Started
   ```

**🏗️ Infraestructura creada:**
- **Red privada**: `habit-calendar_default` para comunicación entre servicios
- **Volume persistente**: `habit-calendar_postgres_data` para datos
- **Contenedor**: `habit-calendar-postgres-1` con PostgreSQL ejecutándose

### Paso 2.4: Verificación del estado

**Comandos de verificación:**
```bash
docker-compose ps                           # Estado de contenedores
docker-compose logs postgres --tail 10     # Últimas 10 líneas del log
```

**Estados del contenedor:**

| Estado | Significado |
|--------|-------------|
| `Up X seconds` | Contenedor ejecutándose correctamente |
| `health: starting` | Esperando que pase el healthcheck |
| `healthy` | Healthcheck pasando, base de datos lista |
| `unhealthy` | Healthcheck fallando, revisar logs |

**Logs importantes a buscar:**
```
PostgreSQL init process complete; ready for start up.
database system is ready to accept connections
listening on IPv4 address "0.0.0.0", port 5432
```

### Paso 2.5: Instalación de Prisma ORM

**Comando ejecutado:**
```bash
npm install prisma @prisma/client
```

**¿Qué instalamos exactamente?**

| Paquete | Propósito | Cuándo se usa |
|---------|-----------|---------------|
| `prisma` | CLI para migraciones, generación, introspección | Desarrollo |
| `@prisma/client` | Cliente para hacer queries desde código | Runtime |

**Integración en package.json:**
```json
{
  "dependencies": {
    "@prisma/client": "^6.16.1",  // Cliente runtime
    "prisma": "^6.16.1"           // Herramientas CLI
  }
}
```

### Paso 2.6: Inicialización de Prisma

**Comando ejecutado:**
```bash
npx prisma init
```

**¿Qué se creó automáticamente?**

```
prisma/
└── schema.prisma          # Archivo principal de configuración

.env                       # Variables de entorno (si no existía)
```

**Contenido inicial del schema.prisma:**
```prisma
// Generador del cliente TypeScript
generator client {
  provider = "prisma-client-js"
  output   = "../src/generated/prisma"
}

// Configuración de conexión a base de datos
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

**🔧 Configuración del generador:**
- `provider`: Tipo de cliente a generar (JavaScript/TypeScript)
- `output`: Dónde generar el cliente (personalizado a src/generated)

### Paso 2.7: Configuración de Variables de Entorno

**Problema detectado:**
Prisma creó un `.env` con configuración para su servidor cloud, pero nosotros queremos usar nuestro Docker local.

**Configuración original (incorrecta):**
```bash
DATABASE_URL="prisma+postgres://localhost:51213/?api_key=..."
```

**Configuración corregida:**
```bash
# Base de datos PostgreSQL (Docker)
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/habit_calendar?schema=public"

# Next.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production"

# Development
NODE_ENV="development"
```

**🔍 Anatomía del DATABASE_URL:**

```
postgresql://postgres:postgres123@localhost:5432/habit_calendar?schema=public
│─────────│ │──────│ │─────────│ │───────│ │───│ │───────────│ │──────────│
│         │ │      │ │         │ │       │ │   │ │           │ │          │
│         │ │      │ │         │ │       │ │   │ │           │ └─ Schema
│         │ │      │ │         │ │       │ │   │ │           └─ Database name
│         │ │      │ │         │ │       │ │   │ └─ Port
│         │ │      │ │         │ │       │ └─ Host
│         │ │      │ │         │ └─ Password
│         │ │      │ └─ User
│         │ └─ Protocol
└─ Driver
```

**⚠️ Seguridad importante:**
- **Nunca subas .env a Git** (ya está en .gitignore)
- **Usa .env.example** para documentar variables necesarias
- **Cambia passwords** en producción

### Paso 2.8: Diseño del Esquema de Base de Datos

**Archivo modificado:** `prisma/schema.prisma`

**🏗️ Arquitectura de datos diseñada:**

```prisma
// Modelo de Usuario
model User {
  id                String            @id @default(cuid())
  email             String            @unique
  name              String?
  image             String?
  timezone          String            @default("America/Bogota")
  createdAt         DateTime          @default(now())
  updatedAt         DateTime          @updatedAt
  
  // Relaciones
  habits            Habit[]
  habitRecords      HabitRecord[]
  preferences       UserPreferences?
  
  @@map("users")
}

// Configuraciones del usuario
model UserPreferences {
  id                    String   @id @default(cuid())
  userId                String   @unique
  notificationsEnabled  Boolean  @default(true)
  emailNotifications    Boolean  @default(true)
  reminderTimes         String[] // Array de horarios "HH:mm"
  weekStartsOn          Int      @default(1) // 0=domingo, 1=lunes
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt
  
  // Relaciones
  user                  User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("user_preferences")
}

// Modelo de Hábito
model Habit {
  id          String            @id @default(cuid())
  name        String
  description String?
  color       String            @default("#3B82F6") // Color hex
  icon        String            @default("circle")  // Nombre del icono
  frequency   HabitFrequency    @default(DAILY)
  target      Int               @default(1) // Objetivo diario/semanal
  category    String            @default("General")
  isActive    Boolean           @default(true)
  userId      String
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt
  
  // Relaciones
  user        User              @relation(fields: [userId], references: [id], onDelete: Cascade)
  records     HabitRecord[]
  
  @@map("habits")
}

// Registro de completitud de hábitos
model HabitRecord {
  id        String   @id @default(cuid())
  habitId   String
  userId    String
  date      String   // Formato YYYY-MM-DD
  completed Boolean  @default(false)
  value     Float?   // Para hábitos cuantitativos (ej: vasos de agua)
  notes     String?
  createdAt DateTime @default(now())
  
  // Relaciones
  habit     Habit    @relation(fields: [habitId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Índices para optimizar consultas
  @@unique([habitId, date])
  @@index([userId, date])
  @@map("habit_records")
}

// Enum para frecuencia de hábitos
enum HabitFrequency {
  DAILY
  WEEKLY
  MONTHLY
}
```

**📊 Explicación detallada de cada modelo:**

#### **1. Model User (Usuarios)**

| Campo | Tipo | Propósito |
|-------|------|-----------|
| `id` | `cuid()` | Identificador único collision-resistant |
| `email` | `String @unique` | Login único, no puede repetirse |
| `name` | `String?` | Nombre opcional (? = nullable) |
| `image` | `String?` | Avatar del usuario |
| `timezone` | `String` | Para notificaciones en horario correcto |
| `createdAt/updatedAt` | `DateTime` | Auditoría automática |

**Relaciones del User:**
- **`habits: Habit[]`** - Un usuario tiene muchos hábitos
- **`habitRecords: HabitRecord[]`** - Un usuario tiene muchos registros
- **`preferences: UserPreferences?`** - Un usuario tiene una configuración (opcional)

#### **2. Model UserPreferences (Configuraciones)**

| Campo | Tipo | Propósito |
|-------|------|-----------|
| `notificationsEnabled` | `Boolean` | Activar/desactivar notificaciones |
| `emailNotifications` | `Boolean` | Enviar emails de recordatorio |
| `reminderTimes` | `String[]` | Array de horarios: ["08:00", "20:00"] |
| `weekStartsOn` | `Int` | 0=Domingo, 1=Lunes (personalización cultural) |

**🔗 Relación con User:**
```prisma
user  User  @relation(fields: [userId], references: [id], onDelete: Cascade)
```
- **`fields: [userId]`** - Campo local que hace referencia
- **`references: [id]`** - Campo remoto al que apunta
- **`onDelete: Cascade`** - Si se borra user, se borra preferences

#### **3. Model Habit (Hábitos)**

| Campo | Tipo | Propósito | Ejemplo |
|-------|------|-----------|---------|
| `name` | `String` | Nombre descriptivo | "Ejercicio matutino" |
| `description` | `String?` | Detalles adicionales | "30 min de cardio" |
| `color` | `String` | Color hex para UI | "#3B82F6" |
| `icon` | `String` | Nombre del ícono | "dumbbell" |
| `frequency` | `HabitFrequency` | Qué tan seguido | DAILY |
| `target` | `Int` | Cuántas veces | 1 (diario), 3 (semanal) |
| `category` | `String` | Agrupación | "Salud", "Productividad" |
| `isActive` | `Boolean` | Si está activo | true/false |

#### **4. Model HabitRecord (Registros)**

| Campo | Tipo | Propósito | Ejemplo |
|-------|------|-----------|---------|
| `date` | `String` | Fecha en formato ISO | "2024-03-15" |
| `completed` | `Boolean` | Si se completó | true/false |
| `value` | `Float?` | Valor cuantitativo | 8.5 (vasos agua) |
| `notes` | `String?` | Notas adicionales | "Me sentí genial" |

**🚀 Optimizaciones implementadas:**
```prisma
@@unique([habitId, date])          // Un solo registro por hábito por día
@@index([userId, date])            // Consultas rápidas por usuario y fecha
```

#### **5. Enum HabitFrequency**
```prisma
enum HabitFrequency {
  DAILY      // Todos los días
  WEEKLY     // X veces por semana
  MONTHLY    // X veces por mes
}
```

### Paso 2.9: Aplicar la Primera Migración

**Comando ejecutado:**
```bash
npx prisma migrate dev --name init
```

**🔍 ¿Qué es una migración?**
Una migración es un script SQL versionado que modifica la estructura de la base de datos de forma controlada y reproducible.

**Proceso de migración explicado:**

1. **Análisis del esquema**
   - Prisma compara schema.prisma con la base de datos actual
   - Detecta diferencias y genera SQL necesario

2. **Creación del archivo de migración**
   ```
   prisma/migrations/
   └─ 20250911224732_init/
      └─ migration.sql
   ```

3. **Aplicación a la base de datos**
   - Ejecuta el SQL generado contra PostgreSQL
   - Actualiza tabla `_prisma_migrations` con el historial

4. **Generación del cliente**
   - Crea código TypeScript basado en el esquema actualizado
   - Ubicación: `src/generated/prisma/`

**Resultado exitoso:**
```
Applying migration `20250911224732_init`
The following migration(s) have been created and applied...
Your database is now in sync with your schema.
✔ Generated Prisma Client (v6.16.1) in 149ms
```

### Paso 2.10: Análisis del SQL Generado

**Archivo creado:** `prisma/migrations/20250911224732_init/migration.sql`

**🏗️ Estructura SQL creada:**

#### **1. Creación de Enum:**
```sql
CREATE TYPE "public"."HabitFrequency" AS ENUM ('DAILY', 'WEEKLY', 'MONTHLY');
```

#### **2. Tabla Users:**
```sql
CREATE TABLE "public"."users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "image" TEXT,
    "timezone" TEXT NOT NULL DEFAULT 'America/Bogota',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);
```

#### **3. Tabla UserPreferences:**
```sql
CREATE TABLE "public"."user_preferences" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "notificationsEnabled" BOOLEAN NOT NULL DEFAULT true,
    "emailNotifications" BOOLEAN NOT NULL DEFAULT true,
    "reminderTimes" TEXT[],                    -- Array PostgreSQL
    "weekStartsOn" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "user_preferences_pkey" PRIMARY KEY ("id")
);
```

#### **4. Tabla Habits:**
```sql
CREATE TABLE "public"."habits" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "color" TEXT NOT NULL DEFAULT '#3B82F6',
    "icon" TEXT NOT NULL DEFAULT 'circle',
    "frequency" "public"."HabitFrequency" NOT NULL DEFAULT 'DAILY',
    "target" INTEGER NOT NULL DEFAULT 1,
    "category" TEXT NOT NULL DEFAULT 'General',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "habits_pkey" PRIMARY KEY ("id")
);
```

#### **5. Tabla HabitRecords:**
```sql
CREATE TABLE "public"."habit_records" (
    "id" TEXT NOT NULL,
    "habitId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "value" DOUBLE PRECISION,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "habit_records_pkey" PRIMARY KEY ("id")
);
```

#### **6. Índices para Performance:**
```sql
-- Índices únicos
CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");
CREATE UNIQUE INDEX "user_preferences_userId_key" ON "public"."user_preferences"("userId");
CREATE UNIQUE INDEX "habit_records_habitId_date_key" ON "public"."habit_records"("habitId", "date");

-- Índices de consulta
CREATE INDEX "habit_records_userId_date_idx" ON "public"."habit_records"("userId", "date");
```

#### **7. Foreign Keys (Relaciones):**
```sql
-- UserPreferences -> User
ALTER TABLE "public"."user_preferences" 
ADD CONSTRAINT "user_preferences_userId_fkey" 
FOREIGN KEY ("userId") REFERENCES "public"."users"("id") 
ON DELETE CASCADE ON UPDATE CASCADE;

-- Habits -> User
ALTER TABLE "public"."habits" 
ADD CONSTRAINT "habits_userId_fkey" 
FOREIGN KEY ("userId") REFERENCES "public"."users"("id") 
ON DELETE CASCADE ON UPDATE CASCADE;

-- HabitRecords -> Habit
ALTER TABLE "public"."habit_records" 
ADD CONSTRAINT "habit_records_habitId_fkey" 
FOREIGN KEY ("habitId") REFERENCES "public"."habits"("id") 
ON DELETE CASCADE ON UPDATE CASCADE;

-- HabitRecords -> User
ALTER TABLE "public"."habit_records" 
ADD CONSTRAINT "habit_records_userId_fkey" 
FOREIGN KEY ("userId") REFERENCES "public"."users"("id") 
ON DELETE CASCADE ON UPDATE CASCADE;
```

**🔐 Integridad referencial implementada:**
- **CASCADE DELETE**: Si borras un user, se borran sus habits y records
- **UNIQUE constraints**: Email único, un record por habit por día
- **NOT NULL constraints**: Campos obligatorios protegidos

### Paso 2.11: Configuración del Cliente Prisma

**Archivo creado:** `src/lib/prisma.ts`

```typescript
import { PrismaClient } from '@/generated/prisma'

// Prevent multiple instances of Prisma Client in development
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

**🔍 Explicación del patrón Singleton:**

#### **Problema que resuelve:**
En desarrollo con Hot Reload, Next.js recarga módulos constantemente, lo que crearía múltiples instancias de PrismaClient y agotaría las conexiones a PostgreSQL.

#### **Solución implementada:**
1. **Global variable**: Guarda la instancia en `globalThis`
2. **Lazy initialization**: Solo crea si no existe
3. **Environment-aware**: Logging diferente según entorno

#### **Configuración de logging:**

| Entorno | Logs habilitados | Propósito |
|---------|------------------|-----------|
| Development | `query`, `error`, `warn` | Debug completo |
| Production | `error` | Solo errores críticos |

**Ejemplos de logs en desarrollo:**
```
prisma:query SELECT "id", "name", "email" FROM "users" WHERE "id" = $1
prisma:info Started query in 2ms
```

### Paso 2.12: Verificación de Conexión

**Comandos de verificación:**
```bash
npx prisma db push --accept-data-loss
docker-compose exec postgres psql -U postgres -d habit_calendar -c "\dt"
```

**🔍 Explicación de cada comando:**

#### **`prisma db push`:**
- **Propósito**: Sincronizar esquema con base de datos sin crear migración
- **`--accept-data-loss`**: Acepta cambios que podrían eliminar datos
- **Cuándo usar**: Desarrollo temprano, prototipado rápido

#### **`docker-compose exec postgres psql`:**
- **`exec postgres`**: Ejecuta comando dentro del contenedor postgres
- **`psql -U postgres -d habit_calendar`**: Cliente PostgreSQL
- **`\dt`**: Comando SQL para listar tablas

**Resultado exitoso:**
```
List of relations
 Schema |        Name        | Type  |  Owner   
--------+--------------------+-------+----------
 public | _prisma_migrations | table | postgres
 public | habit_records      | table | postgres
 public | habits             | table | postgres
 public | user_preferences   | table | postgres
 public | users              | table | postgres
(5 rows)
```

### Paso 2.13: Scripts Útiles en package.json

**Scripts agregados:**
```json
{
  "scripts": {
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:reset": "prisma migrate reset",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down"
  }
}
```

**📚 Explicación de cada script:**

| Script | Propósito | Cuándo usar |
|--------|-----------|-------------|
| `db:generate` | Regenera cliente Prisma | Después de cambiar schema.prisma |
| `db:push` | Sincroniza sin migración | Prototipado rápido |
| `db:migrate` | Crea migración nueva | Cambios que irán a producción |
| `db:reset` | Borra todo y recrea | Empezar desde cero |
| `db:seed` | Llena DB con datos de prueba | Desarrollo con datos reales |
| `db:studio` | Interfaz visual | Explorar/editar datos |
| `docker:up` | Inicia contenedores | Comenzar desarrollo |
| `docker:down` | Para contenedores | Terminar desarrollo |

### Paso 2.14: Prisma Studio

**Comando ejecutado:**
```bash
npm run db:studio
```

**🎨 ¿Qué es Prisma Studio?**
Interfaz web que permite visualizar y editar datos de la base de datos sin escribir SQL.

**Características principales:**
- **URL**: http://localhost:5555
- **Tablas visuales**: Ver estructura y datos
- **Edición inline**: Modificar registros directamente
- **Relaciones**: Navegar entre tablas relacionadas
- **Filtros**: Buscar y ordenar datos
- **Export/Import**: Respaldo y restauración

**Casos de uso:**
- ✅ **Debug**: Verificar datos insertados
- ✅ **Testing**: Crear registros de prueba
- ✅ **Admin**: Modificar datos sin SQL
- ✅ **Exploration**: Entender estructura de datos

---

## 🎯 Patrones y Mejores Prácticas Implementadas

### **1. Naming Conventions**

#### **Modelos en Prisma (PascalCase):**
```prisma
model User { }
model HabitRecord { }
model UserPreferences { }
```

#### **Tablas en PostgreSQL (snake_case):**
```prisma
@@map("users")
@@map("habit_records") 
@@map("user_preferences")
```

#### **Campos (camelCase en Prisma, snake_case en DB):**
```prisma
createdAt  DateTime  @map("created_at")
updatedAt  DateTime  @map("updated_at")
```

### **2. Identificadores Únicos**

**CUID vs UUID vs AutoIncrement:**

| Tipo | Pros | Contras | Uso |
|------|------|---------|-----|
| `cuid()` | Ordenable, corto, collision-resistant | No estándar | ✅ Recomendado |
| `uuid()` | Estándar, muy seguro | Largo, no ordenable | Alternativa |
| `autoincrement()` | Simple, eficiente | Predecible, no distribuible | ❌ No recomendado |

### **3. Gestión de Relaciones**

#### **One-to-One (User ↔ UserPreferences):**
```prisma
model User {
  preferences  UserPreferences?
}

model UserPreferences {
  userId  String  @unique
  user    User    @relation(fields: [userId], references: [id])
}
```

#### **One-to-Many (User → Habits):**
```prisma
model User {
  habits  Habit[]
}

model Habit {
  userId  String
  user    User    @relation(fields: [userId], references: [id])
}
```

### **4. Optimización de Performance**

#### **Índices estratégicos:**
```prisma
// Búsquedas por usuario y fecha (muy común)
@@index([userId, date])

// Unicidad de registro por hábito por día
@@unique([habitId, date])

// Login único
email  String  @unique
```

#### **Tipos de datos optimizados:**
```prisma
date      String   // YYYY-MM-DD (más eficiente que DateTime para fechas)
value     Float?   // Precisión decimal para mediciones
color     String   // Hex color (#FFFFFF)
```

### **5. Integridad Referencial**

#### **Cascade Operations:**
```prisma
user  User  @relation(fields: [userId], references: [id], onDelete: Cascade)
```

**Comportamientos:**
- **CASCADE**: Borra dependientes
- **SET NULL**: Establece null en dependientes
- **RESTRICT**: Impide borrar si hay dependientes

---

## 💡 Consejos para Principiantes

### **🔧 Comandos Diarios Esenciales**

#### **Gestión de Docker:**
```bash
# Iniciar desarrollo
npm run docker:up

# Verificar estado
docker-compose ps

# Ver logs
docker-compose logs postgres

# Parar todo
npm run docker:down

# Limpiar completamente (¡CUIDADO!)
docker-compose down -v  # Borra volumes también
```

#### **Gestión de Prisma:**
```bash
# Después de cambiar schema.prisma
npm run db:generate

# Crear nueva migración
npm run db:migrate

# Ver/editar datos
npm run db:studio

# Reset completo (desarrollo)
npm run db:reset
```

### **📊 Workflow de Desarrollo con Base de Datos**

#### **1. Modificar Esquema:**
```prisma
// Agregar campo a model existente
model Habit {
  priority  Int  @default(1)  // ← Nuevo campo
}
```

#### **2. Generar Migración:**
```bash
npm run db:migrate
# Te pregunta: Enter a name for the new migration: › add_priority_to_habits
```

#### **3. Verificar en Prisma Studio:**
```bash
npm run db:studio
# http://localhost:5555 → Ver nueva columna
```

#### **4. Usar en código:**
```typescript
import { prisma } from '@/lib/prisma'

// TypeScript sabe sobre el nuevo campo automáticamente
const habit = await prisma.habit.create({
  data: {
    name: "Ejercicio",
    priority: 5  // ← Autocompletado disponible
  }
})
```

### **🐛 Troubleshooting Común**

#### **Error: "Can't reach database server"**
```bash
# Verificar que Docker esté ejecutándose
docker ps

# Verificar que PostgreSQL esté escuchando
docker-compose logs postgres | grep "ready to accept"

# Verificar variables de entorno
cat .env | grep DATABASE_URL
```

#### **Error: "Migration failed"**
```bash
# Ver detalles del error
npx prisma migrate status

# Reset y intentar nuevamente (¡solo desarrollo!)
npm run db:reset
npm run db:migrate
```

#### **Error: "Client not generated"**
```bash
# Regenerar cliente
npm run db:generate

# Verificar que existe
ls src/generated/prisma/
```

### **🔐 Seguridad y Mejores Prácticas**

#### **Variables de Entorno:**
```bash
# ✅ Correcto
DATABASE_URL="postgresql://postgres:secretpass@localhost:5432/mydb"

# ❌ Incorrecto
DATABASE_URL=postgresql://postgres:@localhost:5432/mydb  # Sin password
```

#### **Validación de Datos:**
```prisma
// ✅ Validaciones en schema
model User {
  email     String    @unique    // Unicidad garantizada
  name      String?              // Opcional explícito
  createdAt DateTime  @default(now())  // Valor por defecto
}
```

#### **Queries Seguras:**
```typescript
// ✅ Prisma previene SQL injection automáticamente
const user = await prisma.user.findFirst({
  where: { email: userInput }  // Seguro, Prisma escapa automáticamente
})

// ❌ SQL raw solo cuando sea absolutamente necesario
const users = await prisma.$queryRaw`SELECT * FROM users WHERE email = ${userInput}`
```

---

## 📖 Glosario de Términos Nuevos

### **🐳 Docker y Contenedores**

**Container** - Ambiente aislado que incluye aplicación y todas sus dependencias.

**Image** - Plantilla read-only para crear containers.

**Volume** - Almacenamiento persistente que sobrevive a reinicios de containers.

**docker-compose** - Herramienta para definir y ejecutar aplicaciones multi-container.

**Health Check** - Verificación automática de que un servicio está funcionando correctamente.

### **🗄️ Base de Datos y ORM**

**ORM (Object-Relational Mapping)** - Tecnología que permite trabajar con bases de datos usando objetos en lugar de SQL.

**Migration** - Script versionado que modifica estructura de base de datos de forma controlada.

**Schema** - Definición de la estructura de datos (tablas, columnas, relaciones).

**Foreign Key** - Campo que referencia la primary key de otra tabla para establecer relaciones.

**Index** - Estructura de datos que mejora velocidad de consultas.

**Cascade Delete** - Cuando se borra un registro padre, automáticamente se borran los hijos.

### **🎯 Prisma Específico**

**Prisma Client** - Código TypeScript generado automáticamente para hacer queries type-safe.

**Prisma Studio** - Interfaz web para visualizar y editar datos de base de datos.

**Generator** - Configuración que define qué tipo de cliente generar (JS, TS, etc.).

**Datasource** - Configuración de conexión a base de datos.

**Model** - Definición de una entidad de datos en schema.prisma.

**@@map** - Directiva que mapea nombres de Prisma a nombres reales de tabla/columna.

**cuid()** - Collision-resistant Unique Identifier, alternativa segura a UUID.

---

## 🚀 Próximos Pasos y Preparación

### **✅ Lo que logramos en esta fase:**

1. **PostgreSQL containerizado** - Base de datos profesional ejecutándose
2. **Prisma ORM configurado** - Herramientas type-safe para queries
3. **Esquema completo diseñado** - 4 tablas optimizadas con relaciones
4. **Migraciones funcionando** - Control de versiones de DB
5. **Cliente generado** - Código TypeScript listo para usar
6. **Scripts automatizados** - Comandos para todas las tareas comunes

### **🔄 Comandos para recordar:**

```bash
# Iniciar día de desarrollo
npm run docker:up
npm run dev

# Después de cambios en schema
npm run db:migrate
npm run db:generate

# Explorar datos
npm run db:studio

# Terminar día
npm run docker:down
```

### **📁 Estructura final de archivos:**

```
habit-calendar/
├── docker-compose.yml                    # Configuración PostgreSQL
├── .env                                  # Variables de entorno
├── .env.example                         # Documentación de variables
├── prisma/
│   ├── schema.prisma                    # Definición de modelos
│   └── migrations/
│       ├── migration_lock.toml          # Lock de base de datos
│       └── 20250911224732_init/
│           └── migration.sql            # Primera migración
├── src/
│   ├── lib/
│   │   └── prisma.ts                    # Cliente configurado
│   └── generated/
│       └── prisma/                      # Cliente autogenerado
│           ├── index.js
│           ├── index.d.ts
│           └── ...
└── package.json                         # Scripts agregados
```

### **🎯 Preparación para Fase 3:**

En la próxima fase implementaremos **autenticación de usuarios** usando:
- NextAuth.js
- Proveedores OAuth (Google, GitHub)
- JWT tokens
- Middleware de protección
- Sessions management

Los modelos User y UserPreferences que creamos están perfectamente preparados para integrar con sistemas de autenticación.

**¡Has construido una base de datos robusta y profesional! 🎉**