"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSession } from "@/hooks/use-session"
import { SignOutButton } from "./signout-button"
import { 
  User, 
  Settings, 
  Calendar,
  BarChart3,
  ChevronDown,
  LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"

export function UserMenu() {
  const { user, isAuthenticated } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Cerrar menú al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (!isAuthenticated || !user) {
    return (
      <Link
        href="/auth/signin"
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        <User className="h-4 w-4" />
        Iniciar Sesión
      </Link>
    )
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="relative">
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name || "Usuario"}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>
          )}
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-slate-900">
            {user.name || "Usuario"}
          </p>
          <p className="text-xs text-slate-500">
            {user.email}
          </p>
        </div>
        <ChevronDown className={cn(
          "h-4 w-4 text-slate-500 transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
          {/* User info */}
          <div className="px-4 py-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Usuario"}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">
                    {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {user.name || "Usuario"}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="py-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              <Calendar className="h-4 w-4" />
              Dashboard
            </Link>
            <Link
              href="/habits"
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              <BarChart3 className="h-4 w-4" />
              Mis Hábitos
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              <Settings className="h-4 w-4" />
              Configuración
            </Link>
          </div>

          {/* Sign out */}
          <div className="border-t border-slate-100 pt-1">
            <div className="px-4 py-2">
              <SignOutButton
                variant="ghost"
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                showIcon={true}
              >
                Cerrar Sesión
              </SignOutButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}