import Link from "next/link"
import { Calendar, BarChart3, Bell, Brain } from "lucide-react"
import { UserMenu } from "@/components/auth/user-menu"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200">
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

      {/* Hero section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-slate-900 mb-6">
              Construye{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                hábitos
              </span>{" "}
              que duren
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Tu asistente personal inteligente para desarrollar consistencia, 
              visualizar progreso y crear rutinas que transforman vidas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signin"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Comenzar Gratis
              </Link>
              <Link
                href="#features"
                className="bg-white/50 hover:bg-white/70 text-slate-700 font-semibold py-4 px-8 rounded-xl transition-all border border-slate-200"
              >
                Ver Funcionalidades
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <section id="features" className="py-24 bg-white/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Todo lo que necesitas para el éxito
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Herramientas inteligentes diseñadas para hacer el tracking de hábitos 
              simple, motivador y efectivo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Calendario Visual
              </h3>
              <p className="text-slate-600">
                Interfaz intuitiva que muestra tu progreso diario de forma clara y motivadora.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Analytics Avanzados
              </h3>
              <p className="text-slate-600">
                Estadísticas detalladas, streaks, correlaciones y insights sobre tus patrones.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Bell className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Notificaciones Inteligentes
              </h3>
              <p className="text-slate-600">
                Recordatorios personalizados que se adaptan a tus horarios y preferencias.
              </p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                IA Predictiva
              </h3>
              <p className="text-slate-600">
                Predicciones y sugerencias basadas en tu historial para optimizar el éxito.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            ¿Listo para transformar tu vida?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Únete a miles de personas que ya están construyendo hábitos duraderos.
          </p>
          <Link
            href="/auth/signin"
            className="bg-white text-blue-600 hover:text-blue-700 font-semibold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Empezar Ahora - Gratis
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">Habit Calendar</span>
            </div>
            <p className="text-sm">
              © 2024 Habit Calendar. Construido con Next.js, TypeScript y amor por los buenos hábitos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
