import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withApiHandler, createSuccessResponse, parseAndValidateBody } from '@/lib/api-helpers'
import { CreateHabitSchema } from '@/lib/validations'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

/**
 * GET /api/habits
 * Obtiene todos los hábitos activos del usuario autenticado
 */
export const GET = withApiHandler(async ({ user }) => {
  // Buscar todos los hábitos del usuario, ordenados por fecha de creación
  const habits = await prisma.habit.findMany({
    where: {
      userId: user.id,
      isActive: true // Solo hábitos activos
    },
    orderBy: {
      createdAt: 'desc' // Los más recientes primero
    },
    // Incluir conteo de registros para saber cuántos días han completado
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
    habits,
    `Se encontraron ${habits.length} hábitos`,
    200
  )
})

/**
 * POST /api/habits
 * Crea un nuevo hábito para el usuario autenticado
 */
export const POST = withApiHandler(async ({ user, request }) => {
  // Validar los datos del body
  const bodyValidation = await parseAndValidateBody(request, CreateHabitSchema)
  if (!bodyValidation.success) {
    return bodyValidation.response
  }

  const habitData = bodyValidation.data

  // Crear el hábito en la base de datos
  const newHabit = await prisma.habit.create({
    data: {
      ...habitData,
      userId: user.id // Asociar el hábito al usuario autenticado
    },
    // Incluir el conteo inicial (será 0)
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
    newHabit,
    'Hábito creado exitosamente',
    201 // 201 = Created
  )
})