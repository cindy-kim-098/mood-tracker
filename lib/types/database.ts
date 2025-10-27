export interface MoodEntry {
  id: string
  user_id: string
  mood: number // 1-10 scale
  sleep_hours: number
  stress_level: number // 1-10 scale
  journal?: string
  created_at: string
  updated_at: string
}

export interface MoodChart {
  date: string
  mood: number
  sleep_hours: number
  stress_level: number
}

