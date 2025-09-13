import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Rutas que requieren autenticación
const protectedRoutes = [
  "/dashboard",
  "/habits",
  "/calendar",
  "/settings",
  "/profile",
  "/api/habits",
  "/api/users",
]

// Rutas públicas (accesibles sin autenticación)
const publicRoutes = [
  "/",
  "/auth/signin",
  "/auth/signup", 
  "/auth/error",
  "/about",
  "/contact",
]

// Rutas de autenticación (redirigir si ya está autenticado)
const authRoutes = [
  "/auth/signin",
  "/auth/signup",
]

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Ignorar archivos estáticos y APIs de NextAuth
  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/api/auth/") ||
    pathname.includes(".") // archivos con extensión
  ) {
    return NextResponse.next()
  }

  const session = await auth()
  const isAuthenticated = !!session?.user

  // Ruta exacta protegida
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname === route || pathname.startsWith(route + "/")
  )
  
  // Ruta de autenticación
  const isAuthRoute = authRoutes.includes(pathname)

  // Usuario no autenticado intentando acceder a ruta protegida
  if (isProtectedRoute && !isAuthenticated) {
    const signInUrl = new URL("/auth/signin", request.url)
    signInUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(signInUrl)
  }

  // Usuario autenticado intentando acceder a rutas de auth
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

// Configuración del matcher para optimizar rendimiento
export const config = {
  matcher: [
    /*
     * Ejecutar middleware en todas las rutas excepto:
     * - api routes de NextAuth (handled separately)
     * - _next/static (archivos estáticos)
     * - _next/image (optimización de imágenes)
     * - favicon.ico
     */
    "/((?!api/auth|_next/static|_next/image|favicon.ico).*)",
  ],
}