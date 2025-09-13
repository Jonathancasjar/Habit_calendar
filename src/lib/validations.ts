import { z } from 'zod'

/**
 * Esquemas de validación para las APIs usando Zod
 * Estos esquemas definen exactamente qué datos esperamos recibir
 */

// Frecuencias válidas para un hábito (debe coincidir con Prisma enum)
const HabitFrequencyEnum = z.enum(['DAILY', 'WEEKLY', 'MONTHLY'])

/**
 * Validación para crear un nuevo hábito
 */
export const CreateHabitSchema = z.object({
  name: z.string()
    .min(1, 'El nombre del hábito es requerido')
    .max(100, 'El nombre no puede tener más de 100 caracteres'),
  
  description: z.string()
    .max(500, 'La descripción no puede tener más de 500 caracteres')
    .optional(),
  
  color: z.string()
    .regex(/^#[0-9A-F]{6}$/i, 'El color debe ser un código hexadecimal válido (ej: #3B82F6)')
    .default('#3B82F6'),
  
  icon: z.string()
    .min(1, 'El ícono es requerido')
    .default('circle'),
  
  frequency: HabitFrequencyEnum.default('DAILY'),
  
  target: z.number()
    .int('El objetivo debe ser un número entero')
    .min(1, 'El objetivo debe ser mayor a 0')
    .max(100, 'El objetivo no puede ser mayor a 100')
    .default(1),
  
  category: z.string()
    .min(1, 'La categoría es requerida')
    .max(50, 'La categoría no puede tener más de 50 caracteres')
    .default('General')
})

/**
 * Validación para actualizar un hábito existente
 * Todos los campos son opcionales porque puede que solo quieras cambiar uno
 */
export const UpdateHabitSchema = CreateHabitSchema.partial().extend({
  isActive: z.boolean().optional()
})

/**
 * Validación para crear/actualizar un registro de hábito
 */
export const CreateHabitRecordSchema = z.object({
  date: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato YYYY-MM-DD'),
  
  completed: z.boolean().default(false),
  
  value: z.number()
    .min(0, 'El valor no puede ser negativo')
    .optional(),
  
  notes: z.string()
    .max(1000, 'Las notas no pueden tener más de 1000 caracteres')
    .optional()
})

/**
 * Validación para filtros de fechas en consultas
 */
export const DateRangeSchema = z.object({
  startDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'startDate debe tener formato YYYY-MM-DD')
    .optional(),
  
  endDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'endDate debe tener formato YYYY-MM-DD')
    .optional()
})

/**
 * Validación para actualizar preferencias de usuario
 */
export const UpdateUserPreferencesSchema = z.object({
  notificationsEnabled: z.boolean().optional(),
  emailNotifications: z.boolean().optional(),
  reminderTimes: z.array(
    z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido (use HH:MM)')
  ).optional(),
  weekStartsOn: z.number().int().min(0).max(1).optional() // 0=domingo, 1=lunes
})

/**
 * Esquema para IDs de rutas dinámicas
 */
export const IdParamSchema = z.object({
  id: z.string().min(1, 'ID es requerido')
})

/**
 * Función helper para validar datos y manejar errores
 */
export function validateRequest<T>(schema: z.ZodSchema<T>, data: unknown) {
  try {
    return {
      success: true as const,
      data: schema.parse(data),
      error: null
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false as const,
        data: null,
        error: {
          message: 'Datos de entrada inválidos',
          details: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        }
      }
    }
    
    return {
      success: false as const,
      data: null,
      error: {
        message: 'Error de validación inesperado',
        details: []
      }
    }
  }
}

// Tipos TypeScript inferidos de los esquemas para usar en el código
export type CreateHabitInput = z.infer<typeof CreateHabitSchema>
export type UpdateHabitInput = z.infer<typeof UpdateHabitSchema>
export type CreateHabitRecordInput = z.infer<typeof CreateHabitRecordSchema>
export type DateRangeInput = z.infer<typeof DateRangeSchema>
export type UpdateUserPreferencesInput = z.infer<typeof UpdateUserPreferencesSchema>