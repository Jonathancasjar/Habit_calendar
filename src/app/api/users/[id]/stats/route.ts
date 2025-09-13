import { NextRequest } from 'next/server'
import { withApiHandler, createSuccessResponse, createErrorResponse, validateParams } from '@/lib/api-helpers'
import { IdParamSchema } from '@/lib/validations'
import { calculateOverallUserStats } from '@/lib/stats-calculator'

// Configurar runtime para usar Node.js en lugar de Edge
export const runtime = 'nodejs'

/**
 * GET /api/users/[id]/stats
 * Obtiene estadísticas generales del usuario
 */
export const GET = withApiHandler(async ({ user, params }) => {
  // Validar parámetros de URL
  const paramValidation = validateParams(params, IdParamSchema)
  if (!paramValidation.success) {
    return paramValidation.response
  }

  const { id: requestedUserId } = paramValidation.data

  // Verificar que el usuario solo puede ver sus propias estadísticas
  if (requestedUserId !== user.id) {
    return createErrorResponse(
      'No tienes permisos para ver las estadísticas de otro usuario',
      null,
      403
    )
  }

  try {
    // Calcular todas las estadísticas del usuario
    const stats = await calculateOverallUserStats(user.id)

    return createSuccessResponse(
      stats,
      'Estadísticas calculadas exitosamente',
      200
    )

  } catch (error: any) {
    console.error('Error calculando estadísticas del usuario:', error)
    return createErrorResponse(
      'Error al calcular las estadísticas',
      process.env.NODE_ENV === 'development' ? error.message : undefined,
      500
    )
  }
})