import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { withApiHandler, createSuccessResponse, createErrorResponse, validateParams } from '@/lib/api-helpers'
import { IdParamSchema } from '@/lib/validations'
import { calculateHabitStreaks, calculateHabitCompletion } from '@/lib/stats-calculator'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

/**
 * GET /api/habits/[id]/stats
 * Obtiene estadísticas detalladas de un hábito específico
 */
export const GET = withApiHandler(async ({ user, params }) => {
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
    },
    select: {
      id: true,
      name: true,
      category: true,
      frequency: true,
      target: true,
      createdAt: true,
      isActive: true
    }
  })

  if (!habit) {
    return createErrorResponse(
      'Hábito no encontrado o no tienes permisos para ver sus estadísticas',
      null,
      404
    )
  }

  try {
    // Calcular estadísticas en paralelo para mejor performance
    const [streakStats, completionStats] = await Promise.all([
      calculateHabitStreaks(habitId, user.id),
      calculateHabitCompletion(habitId, user.id)
    ])

    // Obtener algunos registros recientes para contexto adicional
    const recentRecords = await prisma.habitRecord.findMany({
      where: {
        habitId,
        userId: user.id
      },
      orderBy: {
        date: 'desc'
      },
      take: 10,
      select: {
        date: true,
        completed: true,
        value: true,
        notes: true
      }
    })

    // Calcular días desde la creación del hábito
    const today = new Date()
    const daysSinceCreation = Math.floor(
      (today.getTime() - habit.createdAt.getTime()) / (1000 * 60 * 60 * 24)
    )

    // Combinar toda la información
    const fullStats = {
      habit: {
        id: habit.id,
        name: habit.name,
        category: habit.category,
        frequency: habit.frequency,
        target: habit.target,
        isActive: habit.isActive,
        createdAt: habit.createdAt,
        daysSinceCreation
      },
      streaks: {
        current: streakStats.currentStreak,
        longest: streakStats.longestStreak,
        lastCompletedDate: streakStats.lastCompletedDate
      },
      completion: {
        overall: {
          totalDays: completionStats.totalDays,
          completedDays: completionStats.completedDays,
          rate: completionStats.completionRate
        },
        thisWeek: completionStats.thisWeek,
        thisMonth: completionStats.thisMonth
      },
      recentActivity: recentRecords
    }

    return createSuccessResponse(
      fullStats,
      'Estadísticas del hábito calculadas exitosamente',
      200
    )

  } catch (error: any) {
    console.error('Error calculando estadísticas del hábito:', error)
    return createErrorResponse(
      'Error al calcular las estadísticas del hábito',
      process.env.NODE_ENV === 'development' ? error.message : undefined,
      500
    )
  }
})