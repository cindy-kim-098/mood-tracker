'use client'

import { MoodEntry } from '@/lib/types/database'

const STORAGE_KEY = 'mood-tracker-entries'

export function saveMoodEntry(entry: Omit<MoodEntry, 'id' | 'created_at' | 'updated_at'>): MoodEntry {
  const entries = getAllMoodEntries()
  const newEntry: MoodEntry = {
    ...entry,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  
  entries.push(newEntry)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  return newEntry
}

export function getAllMoodEntries(): MoodEntry[] {
  if (typeof window === 'undefined') return []
  
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function getMoodEntriesByDateRange(startDate: Date, endDate: Date): MoodEntry[] {
  const entries = getAllMoodEntries()
  return entries.filter(entry => {
    const entryDate = new Date(entry.created_at)
    return entryDate >= startDate && entryDate <= endDate
  })
}

export function getMoodEntryByDate(date: Date): MoodEntry | null {
  const entries = getAllMoodEntries()
  const dateStr = date.toISOString().split('T')[0]
  
  return entries.find(entry => {
    const entryDateStr = new Date(entry.created_at).toISOString().split('T')[0]
    return entryDateStr === dateStr
  }) || null
}

export function getMoodEntriesForWeek(date: Date = new Date()): MoodEntry[] {
  const startOfWeek = new Date(date)
  startOfWeek.setDate(date.getDate() - date.getDay())
  startOfWeek.setHours(0, 0, 0, 0)
  
  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  endOfWeek.setHours(23, 59, 59, 999)
  
  return getMoodEntriesByDateRange(startOfWeek, endOfWeek)
}

export function getMoodEntriesForMonth(date: Date = new Date()): MoodEntry[] {
  const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1)
  const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999)
  
  return getMoodEntriesByDateRange(startOfMonth, endOfMonth)
}

export function getAverageMood(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0
  const sum = entries.reduce((acc, entry) => acc + entry.mood, 0)
  return Math.round((sum / entries.length) * 10) / 10
}

export function getAverageSleep(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0
  const sum = entries.reduce((acc, entry) => acc + entry.sleep_hours, 0)
  return Math.round((sum / entries.length) * 10) / 10
}

export function getAverageStress(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0
  const sum = entries.reduce((acc, entry) => acc + entry.stress_level, 0)
  return Math.round((sum / entries.length) * 10) / 10
}

export function deleteMoodEntry(id: string): boolean {
  const entries = getAllMoodEntries()
  const filtered = entries.filter(entry => entry.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  return filtered.length < entries.length
}


