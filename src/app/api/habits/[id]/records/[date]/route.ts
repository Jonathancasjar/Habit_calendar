import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withApiHandler, createSuccessResponse, createErrorResponse, parseAndValidateBody, validateParams } from '@/lib/api-helpers'
import { CreateHabitRecordSchema } from '@/lib/validations'
import { z } from 'zod'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

// Esquema para validar parámetros de esta ruta específica
const HabitRecordParamsSchema = z.object({
  id: z.string().min(1, 'ID del hábito es requerido'),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato YYYY-MM-DD')
})

/**
 * GET /api/habits/[id]/records/[date]
 * Obtiene el registro específico de un hábito en una fecha determinada
 */
export const GET = withApiHandler(async ({ user, params }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, HabitRecordParamsSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: habitId, date } = paramValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const habit = await prisma.habit.findFirst({
    where: {
      id: habitId,
      userId: user.id
    }
  })

  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para ver sus registros',
      null,
      404
    )
  }

  // Buscar el registro específico
  const record = await prisma.habitRecord.findUnique({
    where: {
      habitId_date: {
        habitId,
        date
      }
    }
  })

  // Si no existe el registro, retornamos un registro "vacío" con valores por defecto
  if (!record) {
    return createSuccessResponse(
      {
        habitId,
        date,
        completed: false,
        value: null,
        notes: null,
        exists: false // Indicador de que es un registro virtual
      },
      'No hay registro para esta fecha, se retornan valores por defecto',
      200
    )
  }

  return createSuccessResponse(
    {
      ...record,
      exists: true // Indicador de que es un registro real
    },
    'Registro encontrado exitosamente',
    200
  )
})

/**
 * PUT /api/habits/[id]/records/[date]
 * Actualiza un registro específico de un hábito en una fecha determinada
 */
export const PUT = withApiHandler(async ({ user, params, request }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, HabitRecordParamsSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: habitId, date } = paramValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const habit = await prisma.habit.findFirst({
    where: {
      id: habitId,
      userId: user.id,
      isActive: true
    }
  })

  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado, inactivo o no tienes permisos para modificar registros',
      null,
      404
    )
  }

  // Validar datos del body (sin el campo date porque ya viene en la URL)
  const bodyValidation = await parseAndValidateBody(
    request, 
    CreateHabitRecordSchema.omit({ date: true })
  )
  if (!bodyValidation.success) {
    return bodyValidation.response
  }

  const updateData = bodyValidation.data

  // Verificar que la fecha no sea futura
  const today = new Date().toISOString().split('T')[0]
  if (date > today) {
    return createErrorResponse(
      'No puedes modificar registros para fechas futuras',
      { maxDate: today },
      400
    )
  }

  // Usar upsert para crear o actualizar
  const record = await prisma.habitRecord.upsert({
    where: {
      habitId_date: {
        habitId,
        date
      }
    },
    update: {
      ...updateData,
      updatedAt: new Date()
    },
    create: {
      habitId,
      userId: user.id,
      date,
      ...updateData
    }
  })

  const action = record.createdAt === record.updatedAt ? 'creado' : 'actualizado'

  return createSuccessResponse(
    record,
    `Registro ${action} exitosamente`,
    200
  )
})

/**
 * DELETE /api/habits/[id]/records/[date]
 * Elimina un registro específico de un hábito en una fecha determinada
 */
export const DELETE = withApiHandler(async ({ user, params }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, HabitRecordParamsSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: habitId, date } = paramValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const habit = await prisma.habit.findFirst({
    where: {
      id: habitId,
      userId: user.id
    }
  })

  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para eliminar registros',
      null,
      404
    )
  }

  // Verificar que el registro existe
  const existingRecord = await prisma.habitRecord.findUnique({
    where: {
      habitId_date: {
        habitId,
        date
      }
    }
  })

  if (!existingRecord) {
    return createErrorResponse(
      'No existe un registro para esta fecha',
      { habitId, date },
      404
    )
  }

  // Eliminar el registro físicamente
  await prisma.habitRecord.delete({
    where: {
      habitId_date: {
        habitId,
        date
      }
    }
  })

  return createSuccessResponse(
    { habitId, date, deleted: true },
    'Registro eliminado exitosamente',
    200
  )
})