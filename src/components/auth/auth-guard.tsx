"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useRequireAuth } from "@/hooks/use-session"
import { Loader2 } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  redirectTo?: string
  fallback?: React.ReactNode
}

export function AuthGuard({ 
  children, 
  redirectTo = "/auth/signin",
  fallback 
}: AuthGuardProps) {
  const router = useRouter()
  const { loading, session, requireSignIn } = useRequireAuth()

  useEffect(() => {
    if (!loading && requireSignIn) {
      const currentPath = window.location.pathname
      const redirectUrl = `${redirectTo}?callbackUrl=${encodeURIComponent(currentPath)}`
      router.push(redirectUrl)
    }
  }, [loading, requireSignIn, redirectTo, router])

  if (loading) {
    return fallback || <AuthGuardFallback />
  }

  if (requireSignIn) {
    return null // Redirect is happening
  }

  return <>{children}</>
}

function AuthGuardFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
        <p className="text-slate-600">Verificando autenticación...</p>
      </div>
    </div>
  )
}