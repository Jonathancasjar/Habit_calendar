import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withApiHandler, createSuccessResponse, createErrorResponse, parseAndValidateBody, validateParams, validateSearchParams } from '@/lib/api-helpers'
import { CreateHabitRecordSchema, IdParamSchema, DateRangeSchema } from '@/lib/validations'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

/**
 * GET /api/habits/[id]/records
 * Obtiene todos los registros de un hábito específico
 * Query params opcionales: startDate, endDate para filtrar por rango de fechas
 */
export const GET = withApiHandler(async ({ user, params, request }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: habitId } = paramValidation.data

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

  // Validar query parameters para filtros de fecha
  const { searchParams } = new URL(request.url)
  const queryValidation = validateSearchParams(searchParams, DateRangeSchema)
  if (!queryValidation.success) {
    return queryValidation.response
  }

  const { startDate, endDate } = queryValidation.data

  // Construir filtros para la consulta
  const dateFilter: any = {}
  if (startDate) {
    dateFilter.gte = startDate
  }
  if (endDate) {
    dateFilter.lte = endDate
  }

  // Obtener los registros del hábito
  const records = await prisma.habitRecord.findMany({
    where: {
      habitId,
      userId: user.id,
      ...(Object.keys(dateFilter).length > 0 && { date: dateFilter })
    },
    orderBy: {
      date: 'desc' // Más recientes primero
    }
  })

  // Calcular algunas estadísticas básicas
  const totalRecords = records.length
  const completedRecords = records.filter(record => record.completed).length
  const completionRate = totalRecords > 0 ? (completedRecords / totalRecords) * 100 : 0

  return createSuccessResponse(
    {
      records,
      stats: {
        totalRecords,
        completedRecords,
        completionRate: Math.round(completionRate * 100) / 100 // Redondear a 2 decimales
      }
    },
    `Se encontraron ${totalRecords} registros`,
    200
  )
})

/**
 * POST /api/habits/[id]/records
 * Crea o actualiza un registro para un hábito en una fecha específica
 */
export const POST = withApiHandler(async ({ user, params, request }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: habitId } = paramValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const habit = await prisma.habit.findFirst({
    where: {
      id: habitId,
      userId: user.id,
      isActive: true // Solo permitir registros en hábitos activos
    }
  })

  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado, inactivo o no tienes permisos para crear registros',
      null,
      404
    )
  }

  // Validar datos del body
  const bodyValidation = await parseAndValidateBody(request, CreateHabitRecordSchema)
  if (!bodyValidation.success) {
    return bodyValidation.response
  }

  const recordData = bodyValidation.data

  // Verificar que la fecha no sea futura (opcional, puedes comentar esto si quieres permitir fechas futuras)
  const today = new Date().toISOString().split('T')[0]
  if (recordData.date > today) {
    return createErrorResponse(
      'No puedes crear registros para fechas futuras',
      { maxDate: today },
      400
    )
  }

  try {
    // Usar upsert para crear o actualizar el registro
    // Esto evita duplicados y permite modificar registros existentes
    const record = await prisma.habitRecord.upsert({
      where: {
        habitId_date: {
          habitId,
          date: recordData.date
        }
      },
      update: {
        completed: recordData.completed,
        value: recordData.value,
        notes: recordData.notes,
        updatedAt: new Date()
      },
      create: {
        habitId,
        userId: user.id,
        date: recordData.date,
        completed: recordData.completed,
        value: recordData.value,
        notes: recordData.notes
      }
    })

    const action = record.createdAt === record.updatedAt ? 'creado' : 'actualizado'
    
    return createSuccessResponse(
      record,
      `Registro ${action} exitosamente`,
      record.createdAt === record.updatedAt ? 201 : 200
    )

  } catch (error: any) {
    // Si hay error de unique constraint, es porque ya existe el registro
    if (error.code === 'P2002') {
      return createErrorResponse(
        'Ya existe un registro para este hábito en esta fecha',
        { habitId, date: recordData.date },
        409
      )
    }
    throw error // Re-lanzar otros errores para el handler general
  }
})