import { Metadata } from "next"
import { Suspense } from "react"
import { SignInForm } from "@/components/auth/signin-form"

export const metadata: Metadata = {
  title: "Iniciar Sesión | Habit Calendar",
  description: "Inicia sesión en tu cuenta de Habit Calendar",
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">Habit Calendar</h1>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              ¡Bienvenido de vuelta!
            </h2>
            <p className="text-slate-600">
              Inicia sesión para continuar con tus hábitos
            </p>
          </div>

          {/* Formulario */}
          <Suspense fallback={
            <div className="flex items-center justify-center p-8">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
            </div>
          }>
            <SignInForm />
          </Suspense>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-slate-600 mt-8">
          Al continuar, aceptas nuestros{" "}
          <a href="/terms" className="text-blue-600 hover:underline">
            Términos de Servicio
          </a>{" "}
          y{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">
            Política de Privacidad
          </a>
        </p>
      </div>
    </div>
  )
}