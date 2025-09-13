import { NextRequest, NextResponse } from 'next/server'
import { withAuth } from '@/lib/auth-middleware'
import { validateRequest } from '@/lib/validations'
import { z } from 'zod'

/**
 * Tipos estándar para respuestas de API
 */
export interface ApiSuccessResponse<T = any> {
  success: true
  data: T
  message?: string
  timestamp: string
}

export interface ApiErrorResponse {
  success: false
  error: string
  details?: any
  timestamp: string
}

/**
 * Función para crear respuestas exitosas consistentes
 */
export function createSuccessResponse<T>(
  data: T, 
  message?: string, 
  status: number = 200
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json({
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
  }, { status })
}

/**
 * Función para crear respuestas de error consistentes
 */
export function createErrorResponse(
  error: string,
  details?: any,
  status: number = 400
): NextResponse<ApiErrorResponse> {
  console.error(`API Error (${status}):`, error, details)
  
  return NextResponse.json({
    success: false,
    error,
    details,
    timestamp: new Date().toISOString()
  }, { status })
}

/**
 * Handler para errores de Prisma
 */
export function handlePrismaError(error: any): NextResponse<ApiErrorResponse> {
  console.error('Prisma Error:', error)
  
  // Error de duplicación (unique constraint)
  if (error.code === 'P2002') {
    const field = error.meta?.target?.[0] || 'campo'
    return createErrorResponse(
      `Ya existe un registro con ese ${field}`,
      { code: 'DUPLICATE_ENTRY', field },
      409
    )
  }
  
  // Registro no encontrado
  if (error.code === 'P2025') {
    return createErrorResponse(
      'Registro no encontrado',
      { code: 'NOT_FOUND' },
      404
    )
  }
  
  // Violación de foreign key
  if (error.code === 'P2003') {
    return createErrorResponse(
      'Referencia inválida a otro registro',
      { code: 'FOREIGN_KEY_VIOLATION' },
      400
    )
  }
  
  // Error genérico de base de datos
  return createErrorResponse(
    'Error interno de la base de datos',
    { code: 'DATABASE_ERROR' },
    500
  )
}

/**
 * Wrapper para manejar APIs de forma consistente
 * Maneja autenticación, validación y errores automáticamente
 */
export function withApiHandler<T extends Record<string, any> = {}>(
  handler: (context: {
    user: { id: string; email: string | null; name: string | null; timezone: string }
    params: T
    request: NextRequest
  }) => Promise<NextResponse>
) {
  return async function(request: NextRequest, context: { params?: T }) {
    try {
      // 1. Verificar autenticación
      const authResult = await withAuth(request)
      if (authResult.error || !authResult.user) {
        return createErrorResponse(
          authResult.error || 'Usuario no autenticado',
          null,
          authResult.status
        )
      }

      // 2. Ejecutar el handler con el contexto preparado
      return await handler({
        user: authResult.user,
        params: (context?.params || {}) as T,
        request
      })

    } catch (error: any) {
      console.error('Error en API handler:', error)
      
      // Manejar errores específicos de Prisma
      if (error.code && error.code.startsWith('P')) {
        return handlePrismaError(error)
      }
      
      // Error genérico
      return createErrorResponse(
        'Error interno del servidor',
        process.env.NODE_ENV === 'development' ? error.message : undefined,
        500
      )
    }
  }
}

/**
 * Helper para validar y parsear el body de una petición
 */
export async function parseAndValidateBody<T>(
  request: NextRequest,
  schema: z.ZodSchema<T>
): Promise<{ success: true; data: T } | { success: false; response: NextResponse }> {
  try {
    // Intentar parsear el JSON del body
    const body = await request.json()
    
    // Validar con el esquema Zod
    const validation = validateRequest(schema, body)
    
    if (!validation.success) {
      return {
        success: false,
        response: createErrorResponse(
          validation.error.message,
          validation.error.details,
          400
        )
      }
    }
    
    return {
      success: true,
      data: validation.data
    }
    
  } catch (error) {
    return {
      success: false,
      response: createErrorResponse(
        'JSON inválido en el cuerpo de la petición',
        null,
        400
      )
    }
  }
}

/**
 * Helper para validar parámetros de URL
 */
export function validateParams<T>(
  params: any,
  schema: z.ZodSchema<T>
): { success: true; data: T } | { success: false; response: NextResponse } {
  const validation = validateRequest(schema, params)
  
  if (!validation.success) {
    return {
      success: false,
      response: createErrorResponse(
        'Parámetros de URL inválidos',
        validation.error.details,
        400
      )
    }
  }
  
  return {
    success: true,
    data: validation.data
  }
}

/**
 * Helper para validar query parameters
 */
export function validateSearchParams<T>(
  searchParams: URLSearchParams,
  schema: z.ZodSchema<T>
): { success: true; data: T } | { success: false; response: NextResponse } {
  // Convertir URLSearchParams a objeto plano
  const params = Object.fromEntries(searchParams.entries())
  
  const validation = validateRequest(schema, params)
  
  if (!validation.success) {
    return {
      success: false,
      response: createErrorResponse(
        'Parámetros de consulta inválidos',
        validation.error.details,
        400
      )
    }
  }
  
  return {
    success: true,
    data: validation.data
  }
}