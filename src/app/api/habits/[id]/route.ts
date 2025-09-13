import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withApiHandler, createSuccessResponse, createErrorResponse, parseAndValidateBody, validateParams } from '@/lib/api-helpers'
import { UpdateHabitSchema, IdParamSchema } from '@/lib/validations'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

/**
 * GET /api/habits/[id]
 * Obtiene un hábito específico del usuario autenticado
 */
export const GET = withApiHandler(async ({ user, params }) => {
  // Validar que el ID esté presente
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id } = paramValidation.data

  // Buscar el hábito específico
  const habit = await prisma.habit.findFirst({
    where: {
      id,
      userId: user.id // Solo hábitos del usuario autenticado
    },
    include: {
      _count: {
        select: {
          habitRecords: {
            where: {
              completed: true
            }
          }
        }
      },
      // Incluir algunos registros recientes para contexto
      habitRecords: {
        take: 7,
        orderBy: {
          date: 'desc'
        }
      }
    }
  })

  // Si no existe o no pertenece al usuario
  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para verlo',
      null,
      404
    )
  }

  return createSuccessResponse(
    habit,
    'Hábito encontrado exitosamente',
    200
  )
})

/**
 * PUT /api/habits/[id]
 * Actualiza un hábito específico del usuario autenticado
 */
export const PUT = withApiHandler(async ({ user, params, request }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id } = paramValidation.data

  // Validar datos del body
  const bodyValidation = await parseAndValidateBody(request, UpdateHabitSchema)
  if (!bodyValidation.success) {
    return bodyValidation.response
  }

  const updateData = bodyValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const existingHabit = await prisma.habit.findFirst({
    where: {
      id,
      userId: user.id
    }
  })

  if (!existingHabit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para modificarlo',
      null,
      404
    )
  }

  // Actualizar el hábito
  const updatedHabit = await prisma.habit.update({
    where: {
      id
    },
    data: {
      ...updateData,
      updatedAt: new Date()
    },
    include: {
      _count: {
        select: {
          habitRecords: {
            where: {
              completed: true
            }
          }
        }
      }
    }
  })

  return createSuccessResponse(
    updatedHabit,
    'Hábito actualizado exitosamente',
    200
  )
})

/**
 * DELETE /api/habits/[id]
 * Elimina (desactiva) un hábito específico del usuario autenticado
 * Nota: No eliminamos físicamente, solo marcamos como inactivo
 */
export const DELETE = withApiHandler(async ({ user, params }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id } = paramValidation.data

  // Verificar que el hábito existe y pertenece al usuario
  const existingHabit = await prisma.habit.findFirst({
    where: {
      id,
      userId: user.id
    }
  })

  if (!existingHabit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para eliminarlo',
      null,
      404
    )
  }

  // Marcar como inactivo en lugar de eliminar físicamente
  // Esto preserva los datos históricos del usuario
  const deletedHabit = await prisma.habit.update({
    where: {
      id
    },
    data: {
      isActive: false,
      updatedAt: new Date()
    }
  })

  return createSuccessResponse(
    { id: deletedHabit.id, isActive: deletedHabit.isActive },
    'Hábito eliminado exitosamente',
    200
  )
})