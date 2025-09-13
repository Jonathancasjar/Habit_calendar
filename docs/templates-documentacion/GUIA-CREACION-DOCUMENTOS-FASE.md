# 📚 Guía Maestra para Crear Documentación de Fases de Desarrollo

> **Propósito**: Template y metodología para documentar fases de desarrollo de software con máximo valor educativo y de replicación  
> **Basado en**: Experiencia exitosa de la Fase 3 - Sistema de Autenticación  
> **Target**: Desarrolladores junior a senior que necesitan replicar implementaciones complejas

---

## 🎯 **Filosofía de la Documentación**

### **Principios Fundamentales**
1. **"Copia y pega = éxito"**: Cada paso debe ser ejecutable literalmente
2. **"El por qué importa más que el qué"**: Explicar decisiones técnicas profundamente
3. **"Los errores son educativos"**: Documentar problemas reales y sus soluciones
4. **"El contexto es rey"**: Proporcionar el trasfondo necesario para entender

### **Audiencia Objetivo**
- **Junior developers**: Necesitan explicaciones detalladas del "por qué"
- **Mid-level developers**: Buscan best practices y patrones
- **Senior developers**: Quieren decisiones arquitectónicas justificadas
- **Future you**: Documentación como referencia futura del equipo

---

## 🔢 **Símbolos de Versión en package.json**

### **Explicación de Prefijos de Versión**
```json
"next": "15.5.3"        // Versión exacta - no actualizar automáticamente
"typescript": "^5"      // Compatible con 5.x.x - permite updates menores
"@types/node": "^20"    // Compatible con 20.x.x - permite updates menores  
"eslint": "~9.1.0"     // Solo bug fixes - más conservador
```

**Criterios de decisión:**
- **Sin prefijo (exacta)**: Frameworks críticos donde la compatibilidad es esencial
- **^ (caret)**: Dependencias estables donde queremos bug fixes y features menores
- **~ (tilde)**: Solo patches de seguridad, máximo conservador

**Ejemplo práctico:**
- Next.js sin prefijo porque cambios menores pueden romper build
- TypeScript con ^ porque nuevas versiones mejoran type checking
- Testing libraries con ~ porque estabilidad es crítica

---

## 📖 **Glosario de Términos Técnicos Esenciales**

### **🏗️ Arquitectura y Estructura**

**App Router** - Sistema de enrutamiento moderno de Next.js que usa la carpeta `app/` para definir páginas y layouts.

**Component** - Pieza de código React reutilizable que renderiza UI. Ejemplo: `<Button />`, `<Calendar />`

**Hook** - Función especial de React que permite usar estado y otras características. Ejemplo: `useState()`, `useEffect()`

**Interface** - Definición de TypeScript que describe la forma de un objeto o datos.

**Props** - Propiedades que se pasan a un componente React para customizar su comportamiento.

**State** - Datos que pueden cambiar en un componente y causan re-renderizado cuando cambian.

### **🔧 Herramientas y Tecnologías**

**Bundler** - Herramienta que combina y optimiza archivos JavaScript. Turbopack es el bundler que usamos.

**ESLint** - Herramienta que encuentra y corrige errores en tu código JavaScript/TypeScript automáticamente.

**Hot Reload** - Característica que actualiza tu navegador automáticamente cuando cambias código.

**ORM (Object-Relational Mapping)** - Herramienta que permite trabajar con bases de datos usando objetos en lugar de SQL.

**Package Manager** - Herramienta para instalar y manejar dependencias. Usamos `npm`.

**TypeScript** - JavaScript con tipos estáticos que ayuda a prevenir errores.

### **🐳 Docker y Contenedores**

**Container** - Ambiente aislado que incluye aplicación y todas sus dependencias.

**Image** - Plantilla read-only para crear containers.

**Volume** - Almacenamiento persistente que sobrevive a reinicios de containers.

**docker-compose** - Herramienta para definir y ejecutar aplicaciones multi-container.

**Health Check** - Verificación automática de que un servicio está funcionando correctamente.

### **🗄️ Base de Datos y ORM** 

**Migration** - Script versionado que modifica estructura de base de datos de forma controlada.

**Schema** - Definición de la estructura de datos (tablas, columnas, relaciones).

**Foreign Key** - Campo que referencia la primary key de otra tabla para establecer relaciones.

**Index** - Estructura de datos que mejora velocidad de consultas.

**Cascade Delete** - Cuando se borra un registro padre, automáticamente se borran los hijos.

---

## ⚠️ **Errores Comunes y Cómo Evitarlos**

### **TypeScript**
```typescript
// ❌ Malo: Sin tipado
const [data, setData] = useState()

// ✅ Bueno: Con tipos específicos  
const [data, setData] = useState<Habit[]>([])
```

### **Importaciones**
```typescript
// ❌ Malo: Paths relativos largos
import utils from '../../../lib/utils'

// ✅ Bueno: Usar alias @/
import { cn, formatDate } from '@/lib/utils'
```

### **Docker/Base de Datos**
```bash
# ❌ Error común: Docker no ejecutándose
# Solución: Verificar Docker Desktop activo
docker ps

# ❌ Error común: Puerto ocupado
# Solución: Cambiar puerto en docker-compose.yml
ports:
  - "5433:5432"  # Usar puerto diferente
```

### **Variables de Entorno**
```bash
# ❌ Malo: Sin password
DATABASE_URL="postgresql://postgres:@localhost:5432/mydb"

# ✅ Correcto: Con credenciales seguras
DATABASE_URL="postgresql://postgres:secretpass@localhost:5432/mydb"
```

---

## 🔍 **Herramientas de Debugging**

### **1. Console del Navegador (F12)**
```typescript
console.log('Estado actual:', habitData)
console.table(habits) // Mejor para arrays
console.group('API Calls')
  console.log('Request:', requestData)
  console.log('Response:', responseData)
console.groupEnd()
```

### **2. React DevTools**
- Extensión del navegador para Chrome/Firefox
- Ve props y state de componentes en tiempo real
- Profiler para identificar componentes lentos
- Time travel debugging

### **3. TypeScript Compiler**
```bash
# Ver errores sin ejecutar
npx tsc --noEmit

# Verificar tipos específicos
npx tsc --noEmit --skipLibCheck
```

### **4. Database Debugging**
```bash
# Ver logs de PostgreSQL
docker-compose logs postgres --tail 20

# Conectar directamente a la base
docker-compose exec postgres psql -U postgres -d mydb

# Ver queries de Prisma
# Agregar en .env: DATABASE_LOG_LEVEL="query"
```

---

## 💡 **Comandos Diarios Organizados**

### **🚀 Inicio de Desarrollo**
```bash
# 1. Iniciar servicios
npm run docker:up          # PostgreSQL + servicios
npm run dev                 # Servidor Next.js

# 2. Verificar estado
docker-compose ps           # Containers activos
npx prisma studio           # Explorador de DB
```

### **🛠️ Durante Desarrollo** 
```bash
# Cambios en schema.prisma
npm run db:migrate          # Crear migración
npm run db:generate         # Regenerar cliente

# Verificar código
npm run lint                # Linting
npm run type-check          # Verificar tipos
npm run build               # Test de producción
```

### **🐛 Troubleshooting**
```bash
# Database issues
npm run db:reset            # Reset completo (¡CUIDADO!)
docker-compose restart postgres

# Client issues  
rm -rf node_modules/.cache  # Limpiar cache
npm run db:generate         # Regenerar cliente

# Port conflicts
lsof -i :3000              # Ver qué usa el puerto
kill -9 <PID>              # Matar proceso
```

### **🌙 Final del Día**
```bash
# Parar servicios
npm run docker:down         # Para containers

# Limpiar (opcional)
docker system prune -f      # Limpia images sin usar
```

---

## 📋 **Estructura Obligatoria del Documento**

### **1. Header Section (Primeras 50 líneas)**
```markdown
# 🚀 Fase X: [Nombre Descriptivo] - Guía de Replicación

> **Estado**: [✅ COMPLETADA | 🔄 EN PROGRESO | ⏳ PENDIENTE]  
> **Fecha**: [DD Mes YYYY]  
> **Duración estimada**: [X-Y horas]  
> **Duración real**: [~X.Y horas]  
> **Dependencias**: [Fase X, Fase Y]  
> **Habilita**: [Fase Z, Funcionalidad W]

---

## 📋 **Resumen Ejecutivo**

[2-3 párrafos que expliquen]:
- ¿Qué se implementó exactamente?
- ¿Por qué esta fase es importante?
- ¿Qué valor entrega al proyecto?
- **Resultado**: [Una línea que resuma el outcome]

---
```

### **2. Guía Paso a Paso (Corazón del documento)**
```markdown
## 🛠️ **Guía Paso a Paso para Replicar**

### **PASO 1: [Nombre del Paso]**

**¿Por qué este paso?**
- [Explicación técnica de 2-3 líneas]
- [Contexto de por qué es necesario]

**Comando/Acción:**
```bash
[comando exacto]
```

**Output esperado:**
```
[output real del comando]
```

**¿Qué significa este output?**
- [Explicación línea por línea si es complejo]

**Archivo: `ruta/del/archivo.ext`**
```typescript
[código completo del archivo]
```

**Decisiones técnicas explicadas:**
1. **[Decisión 1]**: [Justificación detallada]
2. **[Decisión 2]**: [Alternativas consideradas y por qué no]

---
```

### **3. Sección de Errores y Troubleshooting**
```markdown
### **ERRORES COMUNES Y SOLUCIONES**

**Error 1**: `Mensaje de error exacto`
```bash
[Stack trace completo si es relevante]
```
**Causa raíz**: [Explicación técnica]
**Solución step-by-step**:
1. [Paso específico]
2. [Comando exacto]
3. [Verificación del fix]

**¿Por qué ocurre este error?**
[Explicación educativa de la causa subyacente]

**Cómo prevenir en el futuro:**
- [Best practice relacionada]
- [Validación proactiva]
```

### **4. Arquitectura y Decisiones Técnicas**
```markdown
## 🏗️ **Arquitectura Implementada**

### **Stack Técnico**
```
[Diagrama ASCII o textual del stack]
Component A (versión X.Y)
    ↓
Component B (configuración Z)
    ↓
Database/Service C
```

### **Flujo de Datos/Proceso**
```
1. Usuario → [acción específica]
2. Sistema procesa → [qué componente]
3. Resultado → [qué pasa después]
```

### **Decisiones Arquitectónicas**

**Decisión**: ¿Por qué elegir X sobre Y?
- **Pros de X**: [Lista específica]
- **Cons de Y**: [Lista específica] 
- **Context**: [Situación que influyó la decisión]
- **Future implications**: [Cómo afecta decisiones futuras]
```

### **5. Testing y Validación**
```markdown
### **FLOWS DE TESTING OBLIGATORIOS**

**Test 1: [Nombre del escenario]**
1. **Acción**: [Qué hacer exactamente]
2. **Esperado**: [Resultado específico esperado]
3. **Comando**: `[comando de verificación]`
4. **✅ Resultado**: [Lo que realmente pasó]

**Test 2: Caso de error**
1. **Simular**: [Cómo provocar el error]
2. **Verificar**: [Que el manejo de error funcione]
3. **✅ Resultado**: [Confirmación del comportamiento correcto]
```

### **6. Integración con Fases**
```markdown
## 🔗 **Integración con Otras Fases**

### **Dependencias (Qué necesita esta fase)**
- **Fase X**: [Específicamente qué output de esa fase se usa]
- **Configuración Y**: [Qué debe estar configurado antes]

### **Habilita (Qué puede hacer ahora que esto existe)**
- **Fase Z**: [Cómo esta fase prepara la siguiente]
- **Funcionalidad W**: [Nuevas capacidades desbloqueadas]

### **Puntos de Integración**
```typescript
// Ejemplo concreto de cómo otras fases usan esto
import { funcionalidadDeEstaFase } from './fase-actual'

// En Fase futura:
const resultado = funcionalidadDeEstaFase(parametros)
```
```

---

## ✍️ **Principios de Escritura Técnica**

### **1. Voz y Tono**
- **Voz activa**: "Configuramos NextAuth" vs "NextAuth es configurado"
- **Presente**: "Ejecutamos el comando" vs "Ejecutaremos el comando"
- **Directo**: Sin palabrería innecesaria
- **Educativo**: Explicar el "por qué" tanto como el "cómo"

### **2. Nivel de Detalle por Sección**

**Comandos**: Siempre exactos, copiables
```bash
# ✅ Bueno
cd habit-calendar && npm install next-auth@beta

# ❌ Malo  
Instala NextAuth en tu proyecto
```

**Código**: Completo y contextualizado
```typescript
// ✅ Bueno - Archivo completo con imports
import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
// ... resto del archivo

// ❌ Malo - Snippet sin contexto
const config = { ... }
```

**Explicaciones**: Profundas pero concisas
```markdown
# ✅ Bueno
**¿Por qué PrismaAdapter?**
- **Type Safety**: Mantiene consistencia de tipos entre NextAuth y nuestros modelos Prisma
- **Auto-sync**: Crea automáticamente tablas de sesión si no existen
- **Multi-tenancy**: Maneja múltiples usuarios sin conflictos de sesión

# ❌ Malo
Usamos PrismaAdapter porque es mejor.
```

### **3. Estructura Visual**

**Jerarquía clara**:
```markdown
## Sección principal
### Subsección
#### Detalle específico
**Punto importante en negrita**
`código inline`
```

**Bloques de código con contexto**:
```markdown
**Archivo: `src/specific/path.ts`**
```typescript
// Código aquí
```

**Output esperado:**
```
Resultado del comando
```
```

**Callouts para información crítica**:
```markdown
> ⚠️ **IMPORTANTE**: Información crítica que puede romper la implementación
> 💡 **TIP**: Optimización o best practice útil
> 🐛 **ERROR COMÚN**: Problema frecuente a evitar
```

---

## 🎯 **Checklist de Calidad del Documento**

### **Antes de Publicar**

**✅ Contenido Técnico**
- [ ] Todos los comandos son copiables y ejecutables
- [ ] Todos los archivos tienen rutas absolutas correctas
- [ ] Los outputs son reales (no inventados)
- [ ] Al menos 3 errores comunes documentados con soluciones
- [ ] Decisiones técnicas justificadas con pros/cons

**✅ Estructura y Navegación**
- [ ] Header con metadata completa
- [ ] Índice implícito (títulos claros)
- [ ] Pasos numerados secuencialmente
- [ ] Links internos funcionan (si los hay)

**✅ Replicabilidad**
- [ ] Un desarrollador puede seguir paso a paso sin contexto previo
- [ ] Prerequisitos claramente establecidos
- [ ] Validación/testing de cada paso mayor
- [ ] Troubleshooting covers casos reales

**✅ Valor Educativo**
- [ ] Explica "por qué" no solo "cómo"
- [ ] Contexto arquitectónico proporcionado
- [ ] Patrones y best practices resaltados
- [ ] Conexiones con otras fases explicadas

---

## 📊 **Métricas de Éxito del Documento**

### **Indicadores Cualitativos**
- **Completeness**: ¿Puede alguien replicar al 100% sin preguntas?
- **Educational value**: ¿Alguien aprende patterns reutilizables?
- **Maintainability**: ¿Es fácil actualizar cuando cambie el código?

### **Indicadores Cuantitativos**
- **Longitud apropiada**: 800-2000 líneas para fases complejas
- **Code-to-text ratio**: ~40% código, ~60% explicación
- **Error coverage**: Mínimo 3 errores comunes documentados
- **Testing steps**: Al menos 1 test por funcionalidad mayor

---

## 🚀 **Template de Inicio Rápido**

### **Copia este template para nuevas fases:**

```markdown
# 🚀 Fase X: [NOMBRE] - Guía de Replicación

> **Estado**: 🔄 EN PROGRESO  
> **Fecha**: [Fecha actual]  
> **Duración estimada**: X-Y horas  
> **Dependencias**: Fase Z completada  

---

## 📋 **Resumen Ejecutivo**

[QUÉ se implementa y POR QUÉ es importante]

**Resultado**: [Outcome específico en una línea]

---

## 🛠️ **Guía Paso a Paso para Replicar**

### **PASO 1: [Primer paso lógico]**

**¿Por qué este paso?**
- [Razón técnica]

**Comando:**
```bash
[comando exacto]
```

**Output esperado:**
```
[resultado real]
```

**Archivo: `ruta/archivo.ext`**
```typescript
[código completo]
```

**Decisiones técnicas:**
1. **[Decisión]**: [Justificación]

---

### **ERRORES COMUNES Y SOLUCIONES**

**Error 1**: `mensaje exacto`
**Solución**: [pasos específicos]

---

## 🔗 **Integración con Otras Fases**

### **Requiere**: [Lista de dependencias]
### **Habilita**: [Qué se puede hacer después]

---

*Documentado el [fecha] - Habit Calendar Development Team*
```

---

## 💎 **Best Practices Basadas en Experiencia**

### **1. Patrones que SIEMPRE funcionan**

**Start with the why**:
```markdown
# ❌ Malo
## Instalar NextAuth.js
npm install next-auth@beta

# ✅ Bueno  
## ¿Por qué NextAuth.js v5 beta?
- **Compatibilidad**: Soporte completo para Next.js 15 y React 19
- **TypeScript**: Mejor integración nativa con TypeScript

```bash
npm install next-auth@beta @auth/prisma-adapter
```
```

**Show, don't just tell**:
```markdown
# ❌ Malo
Configure las variables de entorno correctamente.

# ✅ Bueno
**Archivo: `.env`**
```bash
# NextAuth.js Configuration  
AUTH_SECRET="your-super-secret-key-change-this-in-production-32-chars-min"
AUTH_URL="http://localhost:3000"
```

**¿Por qué AUTH_SECRET vs NEXTAUTH_SECRET?**
- NextAuth v5 cambió la convención de nomenclatura
- Debe tener mínimo 32 caracteres para seguridad criptográfica
```

### **2. Errores documentados = valor exponencial**

**Patrón de documentación de errores**:
```markdown
**Error X**: `mensaje de error exacto como aparece en terminal`
```bash
[stack trace si es relevante]
```

**Causa raíz**: [Explicación técnica del por qué ocurre]

**Solución**:
1. [Paso específico con comando]
2. [Verificación del fix]

**¿Cómo prevenir?**: [Best practice para evitarlo]

**Cuándo ocurre típicamente**: [Contexto común del error]
```

### **3. Código siempre en contexto**

```markdown
# ❌ Malo - Snippet aislado
const config = {
  providers: [Google, GitHub]
}

# ✅ Bueno - Archivo completo
**Archivo: `src/lib/auth.ts`**
```typescript
import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import { prisma } from "@/lib/prisma"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],
  // ... resto de configuración
})
```

**¿Por qué esta estructura?**
- `PrismaAdapter`: [explicación]
- `handlers`: [explicación]
```

### **4. Testing como documentación viva**

```markdown
**Test 1: Middleware de protección**
1. **Acción**: Ir a `http://localhost:3001/dashboard` sin login
2. **Esperado**: Redirect a `/auth/signin?callbackUrl=%2Fdashboard`
3. **Verificar**: URL cambió correctamente
4. **✅ Resultado**: ✅ Funciona - middleware intercepta y redirige

**¿Por qué este test es importante?**
El middleware es la primera línea de defensa. Si falla, toda la seguridad se compromete.
```

---

## 🔄 **Proceso de Creación del Documento**

### **Fase 1: Durante el Desarrollo (20% del tiempo)**
1. **Capturar outputs reales** mientras desarrollas
2. **Screenshot errores** cuando ocurran
3. **Anotar decisiones** técnicas en el momento
4. **Guardar comandos** exactos que funcionaron

### **Fase 2: Primera Documentación (40% del tiempo)**
1. **Crear estructura** básica con template
2. **Llenar pasos** uno por uno
3. **Incluir todo el código** completo
4. **Documentar errores** encontrados

### **Fase 3: Refinamiento (30% del tiempo)**
1. **Testing de replicación** - seguir tu propio doc
2. **Agregar explicaciones** de "por qué"
3. **Mejorar estructura** visual
4. **Validar outputs** son correctos

### **Fase 4: Finalización (10% del tiempo)**
1. **Checklist de calidad**
2. **Review técnico** por otro desarrollador
3. **Ajustes finales**
4. **Publicación**

---

## 📚 **Recursos y Referencias**

### **Herramientas Útiles**
- **Captura de terminal**: `script` command en Unix, `Start-Transcript` en PowerShell
- **Screenshots**: Usar herramientas consistentes para capturas
- **Markdown editors**: Typora, Mark Text, o VS Code con preview
- **Diagramas ASCII**: asciiflow.com para diagramas simples

### **Fuentes de Inspiración**
- **Documentación técnica excelente**:
  - Next.js docs (estructura clara)
  - Prisma docs (ejemplos completos)  
  - Stripe docs (error handling)
  - Tailwind docs (búsqueda y organización)

### **Anti-patterns a Evitar**
- Documentación que asume conocimiento previo
- Pasos que no se pueden copiar/pegar
- Código sin contexto de archivo
- Errores sin soluciones
- Explicaciones sin justificación técnica

---

## 🎉 **Conclusión**

### **El Valor de la Documentación Excepcional**

**Para el equipo**:
- Reduce tiempo de onboarding de nuevos desarrolladores
- Facilita maintenance y debugging futuro
- Preserve conocimiento institutional
- Mejora consistency en implementaciones

**Para la industria**:
- Contribuye a mejor práctica compartida
- Reduce barrier de entry para desarrolladores junior
- Establece standards de calidad técnica

### **ROI de Tiempo Invertido**

**Inversión**: ~30% tiempo adicional en documentación  
**Retorno**: 
- 70% reducción en tiempo de replicación por otros
- 90% reducción en preguntas de clarificación
- 100% mejora en confidence de implementaciones futuras

---

## 🎯 **Patrones de Desarrollo y Mejores Prácticas**

### **🏗️ Arquitectura y Naming Conventions**

**Modelos y Entidades:**
```prisma
// ✅ Bueno: PascalCase para modelos
model User { }
model HabitRecord { }
model UserPreferences { }

// ✅ Mapeo a snake_case en DB
@@map("users")
@@map("habit_records") 
@@map("user_preferences")
```

**Componentes React:**
```typescript
// ✅ Estructura recomendada
components/
├── ui/                    # Design system base
│   ├── Button.tsx        # PascalCase para componentes
│   └── index.ts          # Barrel exports
├── calendar/             # Feature-specific
└── dashboard/            # Feature-specific
```

### **🔐 Seguridad y Validación**

**Variables de Entorno:**
```bash
# ✅ Estructura segura
DATABASE_URL="postgresql://user:pass@host:port/db?schema=public"
NEXTAUTH_SECRET="secure-random-string-change-in-production"

# ❌ Evitar
DATABASE_URL="postgresql://user:@host:port/db"  # Sin password
```

**Queries Seguras:**
```typescript
// ✅ Prisma previene SQL injection automáticamente
const user = await prisma.user.findFirst({
  where: { email: userInput }  // Seguro, escapado automáticamente
})

// ❌ Solo usar SQL raw cuando sea absolutamente necesario
const users = await prisma.$queryRaw`SELECT * FROM users WHERE email = ${userInput}`
```

### **⚡ Optimización de Performance**

**Índices Estratégicos:**
```prisma
// Consultas frecuentes optimizadas
@@index([userId, date])        // Para búsquedas por usuario y fecha
@@unique([habitId, date])      // Unicidad de registro por día
email  String  @unique         // Login único
```

**Tipos de Datos Optimizados:**
```prisma
date      String    // YYYY-MM-DD (más eficiente que DateTime para fechas)
value     Float?    // Precisión decimal para mediciones
color     String    // Hex color (#FFFFFF)
```

### **🔄 Gestión de Estados y Relaciones**

**Cascading Operations:**
```prisma
// Integridad referencial
user  User  @relation(fields: [userId], references: [id], onDelete: Cascade)
```

**Comportamientos:**
- **CASCADE**: Borra dependientes automáticamente
- **SET NULL**: Establece null en dependientes  
- **RESTRICT**: Impide borrar si hay dependientes

### **🛠️ Workflow de Desarrollo Diario**

**Comandos Esenciales por Categoría:**
```bash
# 🚀 Inicio diario
npm run docker:up && npm run dev

# 🔄 Cambios en esquema
npm run db:migrate && npm run db:generate

# 🧪 Verificación de calidad
npm run lint && npm run build

# 🌙 Final del día
npm run docker:down
```

---

**La documentación excepcional no es un costo - es una inversión en velocidad futura.**

---

*Guía creada basada en experiencia exitosa de Fase 3 - Sistema de Autenticación  
Habit Calendar Development Team - [Fecha actual]*