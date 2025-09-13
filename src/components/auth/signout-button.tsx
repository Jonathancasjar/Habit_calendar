"use client"

import { useState } from "react"
import { signOut } from "next-auth/react"
import { LogOut, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface SignOutButtonProps {
  children?: React.ReactNode
  className?: string
  variant?: "default" | "ghost" | "destructive"
  showIcon?: boolean
  redirectTo?: string
}

export function SignOutButton({
  children,
  className,
  variant = "ghost",
  showIcon = true,
  redirectTo = "/",
}: SignOutButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSignOut = async () => {
    try {
      setIsLoading(true)
      await signOut({ 
        callbackUrl: redirectTo,
        redirect: true 
      })
    } catch (error) {
      console.error("Error signing out:", error)
      setIsLoading(false)
    }
  }

  const variants = {
    default: "bg-slate-900 hover:bg-slate-800 text-white",
    ghost: "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
    destructive: "bg-red-600 hover:bg-red-700 text-white",
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        showIcon && <LogOut className="h-4 w-4" />
      )}
      <span>
        {isLoading ? "Cerrando sesión..." : (children || "Cerrar sesión")}
      </span>
    </button>
  )
}