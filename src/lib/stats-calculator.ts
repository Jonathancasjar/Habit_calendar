import { prisma } from '@/lib/prisma'
import { format, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns'

/**
 * Tipos para las estadísticas
 */
export interface HabitStreakStats {
  habitId: string
  currentStreak: number
  longestStreak: number
  lastCompletedDate: string | null
}

export interface HabitCompletionStats {
  habitId: string
  totalDays: number
  completedDays: number
  completionRate: number
  thisWeek: {
    completed: number
    total: number
    rate: number
  }
  thisMonth: {
    completed: number
    total: number
    rate: number
  }
}

export interface OverallUserStats {
  totalHabits: number
  activeHabits: number
  totalCompletions: number
  averageCompletionRate: number
  bestStreak: {
    habitId: string
    habitName: string
    streak: number
  } | null
  habitsByCategory: Record<string, number>
}

/**
 * Calcula la racha actual y más larga para un hábito específico
 */
export async function calculateHabitStreaks(habitId: string, userId: string): Promise<HabitStreakStats> {
  // Obtener todos los registros completados del hábito, ordenados por fecha
  const completedRecords = await prisma.habitRecord.findMany({
    where: {
      habitId,
      userId,
      completed: true
    },
    orderBy: {
      date: 'desc'
    },
    select: {
      date: true
    }
  })

  if (completedRecords.length === 0) {
    return {
      habitId,
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null
    }
  }

  // Convertir fechas string a objetos Date para cálculos
  const dates = completedRecords.map(record => new Date(record.date))
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Calcular racha actual
  let currentStreak = 0
  let checkDate = new Date(today)
  
  // Si no se completó ayer ni hoy, la racha actual es 0
  const lastCompletedDate = dates[0]
  const daysSinceLastCompletion = Math.floor((today.getTime() - lastCompletedDate.getTime()) / (1000 * 60 * 60 * 24))
  
  if (daysSinceLastCompletion <= 1) {
    // Calcular racha hacia atrás desde hoy/ayer
    for (const completedDate of dates) {
      const formattedCheckDate = format(checkDate, 'yyyy-MM-dd')
      const formattedCompletedDate = format(completedDate, 'yyyy-MM-dd')
      
      if (formattedCheckDate === formattedCompletedDate) {
        currentStreak++
        checkDate = subDays(checkDate, 1)
      } else {
        break
      }
    }
  }

  // Calcular racha más larga
  let longestStreak = 0
  let tempStreak = 0
  let previousDate: Date | null = null

  for (const completedDate of dates.reverse()) { // Ordenar cronológicamente
    if (previousDate === null) {
      tempStreak = 1
    } else {
      const dayDifference = Math.floor((completedDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24))
      
      if (dayDifference === 1) {
        tempStreak++
      } else {
        longestStreak = Math.max(longestStreak, tempStreak)
        tempStreak = 1
      }
    }
    
    previousDate = completedDate
    longestStreak = Math.max(longestStreak, tempStreak)
  }

  return {
    habitId,
    currentStreak,
    longestStreak,
    lastCompletedDate: format(lastCompletedDate, 'yyyy-MM-dd')
  }
}

/**
 * Calcula estadísticas de completación para un hábito específico
 */
export async function calculateHabitCompletion(habitId: string, userId: string): Promise<HabitCompletionStats> {
  const habit = await prisma.habit.findFirst({
    where: { id: habitId, userId }
  })

  if (!habit) {
    throw new Error('Hábito no encontrado')
  }

  // Calcular desde que se creó el hábito hasta hoy
  const habitStartDate = habit.createdAt
  const today = new Date()
  
  // Estadísticas generales
  const totalRecords = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      date: {
        gte: format(habitStartDate, 'yyyy-MM-dd'),
        lte: format(today, 'yyyy-MM-dd')
      }
    }
  })

  const completedRecords = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      completed: true,
      date: {
        gte: format(habitStartDate, 'yyyy-MM-dd'),
        lte: format(today, 'yyyy-MM-dd')
      }
    }
  })

  // Estadísticas de esta semana
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }) // Lunes
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 })
  
  const thisWeekTotal = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      date: {
        gte: format(weekStart, 'yyyy-MM-dd'),
        lte: format(weekEnd, 'yyyy-MM-dd')
      }
    }
  })

  const thisWeekCompleted = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      completed: true,
      date: {
        gte: format(weekStart, 'yyyy-MM-dd'),
        lte: format(weekEnd, 'yyyy-MM-dd')
      }
    }
  })

  // Estadísticas de este mes
  const monthStart = startOfMonth(today)
  const monthEnd = endOfMonth(today)
  
  const thisMonthTotal = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      date: {
        gte: format(monthStart, 'yyyy-MM-dd'),
        lte: format(monthEnd, 'yyyy-MM-dd')
      }
    }
  })

  const thisMonthCompleted = await prisma.habitRecord.count({
    where: {
      habitId,
      userId,
      completed: true,
      date: {
        gte: format(monthStart, 'yyyy-MM-dd'),
        lte: format(monthEnd, 'yyyy-MM-dd')
      }
    }
  })

  return {
    habitId,
    totalDays: totalRecords,
    completedDays: completedRecords,
    completionRate: totalRecords > 0 ? Math.round((completedRecords / totalRecords) * 10000) / 100 : 0,
    thisWeek: {
      completed: thisWeekCompleted,
      total: thisWeekTotal,
      rate: thisWeekTotal > 0 ? Math.round((thisWeekCompleted / thisWeekTotal) * 10000) / 100 : 0
    },
    thisMonth: {
      completed: thisMonthCompleted,
      total: thisMonthTotal,
      rate: thisMonthTotal > 0 ? Math.round((thisMonthCompleted / thisMonthTotal) * 10000) / 100 : 0
    }
  }
}

/**
 * Calcula estadísticas generales del usuario
 */
export async function calculateOverallUserStats(userId: string): Promise<OverallUserStats> {
  // Estadísticas básicas de hábitos
  const totalHabits = await prisma.habit.count({
    where: { userId }
  })

  const activeHabits = await prisma.habit.count({
    where: { userId, isActive: true }
  })

  const totalCompletions = await prisma.habitRecord.count({
    where: { userId, completed: true }
  })

  // Obtener todos los hábitos activos para calcular estadísticas
  const userHabits = await prisma.habit.findMany({
    where: { userId, isActive: true },
    select: { id: true, name: true, category: true }
  })

  // Calcular promedio de completación
  let totalCompletionRate = 0
  let habitWithBestStreak: { habitId: string; habitName: string; streak: number } | null = null
  
  for (const habit of userHabits) {
    const completionStats = await calculateHabitCompletion(habit.id, userId)
    totalCompletionRate += completionStats.completionRate

    const streakStats = await calculateHabitStreaks(habit.id, userId)
    if (!habitWithBestStreak || streakStats.currentStreak > habitWithBestStreak.streak) {
      habitWithBestStreak = {
        habitId: habit.id,
        habitName: habit.name,
        streak: streakStats.currentStreak
      }
    }
  }

  const averageCompletionRate = userHabits.length > 0 ? 
    Math.round((totalCompletionRate / userHabits.length) * 100) / 100 : 0

  // Agrupar hábitos por categoría
  const habitsByCategory: Record<string, number> = {}
  for (const habit of userHabits) {
    habitsByCategory[habit.category] = (habitsByCategory[habit.category] || 0) + 1
  }

  return {
    totalHabits,
    activeHabits,
    totalCompletions,
    averageCompletionRate,
    bestStreak: habitWithBestStreak,
    habitsByCategory
  }
}