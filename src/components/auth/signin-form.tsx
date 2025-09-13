"use client"

import { useState } from "react"
import { signIn, getProviders } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { Github, Chrome, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function SignInForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard"
  const error = searchParams.get("error")
  
  const [isLoading, setIsLoading] = useState(false)
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null)

  const handleProviderSignIn = async (providerId: string) => {
    try {
      setIsLoading(true)
      setLoadingProvider(providerId)
      
      await signIn(providerId, {
        callbackUrl,
        redirect: true,
      })
    } catch (error) {
      console.error("Error signing in:", error)
    } finally {
      setIsLoading(false)
      setLoadingProvider(null)
    }
  }

  const providers = [
    {
      id: "google",
      name: "Google", 
      icon: Chrome,
      className: "bg-white hover:bg-gray-50 text-gray-900 border border-gray-300",
    },
    {
      id: "github",
      name: "GitHub",
      icon: Github, 
      className: "bg-gray-900 hover:bg-gray-800 text-white",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Error message */}
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-red-800">
                Error de autenticación
              </h3>
              <p className="text-sm text-red-700 mt-1">
                {error === "OAuthSignin" && "Error conectando con el proveedor OAuth"}
                {error === "OAuthCallback" && "Error en el callback OAuth"} 
                {error === "OAuthCreateAccount" && "No se pudo crear la cuenta"}
                {error === "EmailCreateAccount" && "No se pudo crear la cuenta con este email"}
                {error === "Callback" && "Error en el callback de autenticación"}
                {error === "OAuthAccountNotLinked" && "Esta cuenta ya está vinculada a otro método de login"}
                {error === "EmailSignin" && "No se pudo enviar el email de verificación"}
                {error === "CredentialsSignin" && "Credenciales inválidas"}
                {error === "SessionRequired" && "Sesión requerida para acceder"}
                {!["OAuthSignin", "OAuthCallback", "OAuthCreateAccount", "EmailCreateAccount", "Callback", "OAuthAccountNotLinked", "EmailSignin", "CredentialsSignin", "SessionRequired"].includes(error) && "Ha ocurrido un error inesperado"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Provider buttons */}
      <div className="space-y-3">
        {providers.map((provider) => {
          const Icon = provider.icon
          const isProviderLoading = loadingProvider === provider.id
          
          return (
            <button
              key={provider.id}
              onClick={() => handleProviderSignIn(provider.id)}
              disabled={isLoading}
              className={cn(
                "w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                provider.className
              )}
            >
              {isProviderLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Icon className="h-5 w-5" />
              )}
              <span>
                {isProviderLoading 
                  ? "Conectando..." 
                  : `Continuar con ${provider.name}`
                }
              </span>
            </button>
          )
        })}
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-slate-500">
            Rápido y seguro
          </span>
        </div>
      </div>

      {/* Benefits */}
      <div className="text-center space-y-2">
        <p className="text-sm text-slate-600">
          ✨ Sin contraseñas que recordar
        </p>
        <p className="text-sm text-slate-600">
          🔒 Tu información está protegida
        </p>
        <p className="text-sm text-slate-600">
          ⚡ Acceso inmediato a tus hábitos
        </p>
      </div>
    </div>
  )
}