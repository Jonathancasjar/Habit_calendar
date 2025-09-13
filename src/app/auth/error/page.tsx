import { Metadata } from "next"
import Link from "next/link"
import { AlertCircle, ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Error de Autenticación | Habit Calendar",
  description: "Ha ocurrido un error durante el proceso de autenticación",
}

interface AuthErrorPageProps {
  searchParams: { error?: string }
}

const errorMessages: Record<string, { title: string; description: string }> = {
  Configuration: {
    title: "Error de Configuración",
    description: "Hay un problema con la configuración del servidor. Por favor, inténtalo más tarde.",
  },
  AccessDenied: {
    title: "Acceso Denegado", 
    description: "No tienes permisos para acceder a esta aplicación.",
  },
  Verification: {
    title: "Error de Verificación",
    description: "El token de verificación ha expirado o es inválido. Por favor, solicita uno nuevo.",
  },
  Default: {
    title: "Error de Autenticación",
    description: "Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.",
  },
}

export default function AuthErrorPage({ searchParams }: AuthErrorPageProps) {
  const error = searchParams.error || "Default"
  const errorInfo = errorMessages[error] || errorMessages.Default

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-rose-100 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg border border-red-200 p-8 text-center">
          {/* Ícono de error */}
          <div className="mx-auto mb-6 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>

          {/* Contenido */}
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            {errorInfo.title}
          </h1>
          <p className="text-slate-600 mb-8">
            {errorInfo.description}
          </p>

          {/* Detalles técnicos (solo en desarrollo) */}
          {process.env.NODE_ENV === "development" && error !== "Default" && (
            <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm text-slate-500 mb-2">Código de error:</p>
              <p className="text-sm font-mono text-slate-700">{error}</p>
            </div>
          )}

          {/* Acciones */}
          <div className="space-y-3">
            <Link
              href="/auth/signin"
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Intentar de Nuevo
            </Link>
            
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-2 text-slate-600 hover:text-slate-900 font-medium py-3 px-4 rounded-lg border border-slate-300 hover:border-slate-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al Inicio
            </Link>
          </div>
        </div>

        {/* Ayuda adicional */}
        <p className="text-center text-sm text-slate-600 mt-6">
          ¿Necesitas ayuda?{" "}
          <a 
            href="mailto:support@habitcalendar.com"
            className="text-blue-600 hover:underline"
          >
            Contáctanos
          </a>
        </p>
      </div>
    </div>
  )
}