import { auth } from '@/lib/auth'
import { NextRequest } from 'next/server'

/**
 * Middleware de autenticación para API Routes
 * Verifica que el usuario esté logueado y retorna su información
 */
export async function withAuth(request: NextRequest) {
  try {
    // Obtener la sesión del usuario actual
    const session = await auth()
    
    // Si no hay sesión, el usuario no está autenticado
    if (!session || !session.user) {
      return {
        error: 'No autorizado. Debes estar logueado para acceder a este recurso.',
        status: 401,
        user: null
      }
    }

    // Si no tiene ID de usuario, algo está mal con la sesión
    if (!session.user.id) {
      return {
        error: 'Sesión inválida. El usuario no tiene ID asignado.',
        status: 401,
        user: null
      }
    }

    // Todo está bien, retornamos la información del usuario
    return {
      error: null,
      status: 200,
      user: {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        timezone: session.user.timezone || 'America/Bogota'
      }
    }
  } catch (error) {
    // Si hay algún error en el proceso de autenticación
    console.error('Error en middleware de autenticación:', error)
    return {
      error: 'Error interno del servidor durante la autenticación.',
      status: 500,
      user: null
    }
  }
}

/**
 * Función helper para crear respuestas de error de autenticación
 */
export function createAuthErrorResponse(message: string, status: number) {
  return new Response(
    JSON.stringify({
      error: message,
      timestamp: new Date().toISOString()
    }),
    {
      status,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  )
}