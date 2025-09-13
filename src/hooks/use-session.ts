"use client"

import { useSession as useNextAuthSession } from "next-auth/react"
import type { Session } from "next-auth"

export interface ExtendedSession extends Session {
  user: {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
    timezone?: string
  }
}

export function useSession() {
  const { data: session, status, update } = useNextAuthSession()

  return {
    session: session as ExtendedSession | null,
    status,
    update,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    isUnauthenticated: status === "unauthenticated",
    user: session?.user || null,
  }
}

export function useRequireAuth() {
  const { session, status, isAuthenticated } = useSession()

  if (status === "loading") {
    return { loading: true, session: null, user: null }
  }

  if (!isAuthenticated || !session?.user) {
    return { loading: false, session: null, user: null, requireSignIn: true }
  }

  return {
    loading: false,
    session,
    user: session.user,
    requireSignIn: false,
  }
}