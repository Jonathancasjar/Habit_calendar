import { Metadata } from "next"
import { UserMenu } from "@/components/auth/user-menu"
import { Calendar, BarChart3, Plus, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: "Dashboard | Habit Calendar",
  description: "Tu panel de control de hábitos",
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Habit Calendar</span>
            </div>

            {/* User menu */}
            <UserMenu />
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            ¡Bienvenido a tu Dashboard!
          </h1>
          <p className="text-slate-600">
            Aquí podrás ver el resumen de tus hábitos y progreso diario.
          </p>
        </div>

        {/* Success message */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Zap className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-900">
                ¡Autenticación funcionando perfectamente!
              </h3>
              <p className="text-green-700 mt-1">
                El sistema de NextAuth.js está configurado correctamente. Ya puedes comenzar a usar la aplicación.
              </p>
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">0</p>
                <p className="text-slate-600">Hábitos creados</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">0%</p>
                <p className="text-slate-600">Tasa de completitud</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">0</p>
                <p className="text-slate-600">Racha actual</p>
              </div>
            </div>
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Próximos pasos
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Plus className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900">Crear tu primer hábito</h3>
                <p className="text-slate-600 text-sm">
                  La funcionalidad de crear hábitos estará disponible en la Fase 4-5.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900">Configurar tu calendario</h3>
                <p className="text-slate-600 text-sm">
                  El calendario interactivo será implementado en la Fase 5.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium text-slate-900">Ver tus estadísticas</h3>
                <p className="text-slate-600 text-sm">
                  Analytics detallados vendrán en las Fases 7-8.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Development info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            🎉 Fase 3 completada exitosamente
          </h3>
          <div className="text-blue-800 space-y-2">
            <p>✅ Sistema de autenticación con NextAuth.js</p>
            <p>✅ OAuth con Google y GitHub configurado</p>
            <p>✅ Base de datos con tablas de sesión</p>
            <p>✅ Middleware de protección de rutas</p>
            <p>✅ Componentes de UI responsivos</p>
          </div>
        </div>
      </div>
    </div>
  )
}