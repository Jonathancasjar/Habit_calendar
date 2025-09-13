// Tipos principales para el sistema de hábitos

export interface Habit {
  id: string
  name: string
  description?: string
  color: string
  icon: string
  frequency: 'daily' | 'weekly' | 'monthly'
  target: number // objetivo (ej: 1 para diario, 3 para semanal)
  category: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}

export interface HabitRecord {
  id: string
  habitId: string
  date: string // formato YYYY-MM-DD
  completed: boolean
  value?: number // para hábitos con valores (ej: vasos de agua)
  notes?: string
  createdAt: Date
}

export interface User {
  id: string
  email: string
  name: string
  timezone: string
  preferences: UserPreferences
}

export interface UserPreferences {
  notificationsEnabled: boolean
  emailNotifications: boolean
  reminderTimes: string[] // horarios de recordatorios
  weekStartsOn: 0 | 1 // domingo=0, lunes=1
}

export interface HabitStats {
  habitId: string
  currentStreak: number
  longestStreak: number
  completionRate: number
  totalCompletions: number
}