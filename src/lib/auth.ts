import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"
import { prisma } from "@/lib/prisma"
import type { DefaultSession } from "next-auth"

// Extender tipos de NextAuth para incluir campos personalizados
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      timezone?: string
    } & DefaultSession["user"]
  }
  
  interface User {
    timezone?: string
  }
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID!,
      clientSecret: process.env.AUTH_GITHUB_SECRET!,
    }),
  ],
  
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout", 
    error: "/auth/error",
  },
  
  callbacks: {
    session: async ({ session, user }) => {
      if (session.user) {
        session.user.id = user.id
        session.user.timezone = user.timezone
      }
      return session
    },
    
    async signIn({ user, account, profile }) {
      // Auto-crear UserPreferences al primer login
      if (account?.provider && user.id) {
        const existingPrefs = await prisma.userPreferences.findUnique({
          where: { userId: user.id }
        })
        
        if (!existingPrefs) {
          await prisma.userPreferences.create({
            data: {
              userId: user.id,
              // Valores por defecto ya están en el schema
            }
          })
        }
      }
      return true
    },
  },
  
  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60, // 30 días
  },
  
  events: {
    async createUser({ user }) {
      console.log(`✅ Nuevo usuario creado: ${user.email} (${user.id})`)
    },
    async signIn({ user, account, isNewUser }) {
      if (isNewUser) {
        console.log(`🎉 Primer login: ${user.email} via ${account?.provider}`)
      } else {
        console.log(`🔄 Login: ${user.email} via ${account?.provider}`)
      }
    },
  },
})