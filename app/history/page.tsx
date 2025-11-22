'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getAllMoodEntries, getMoodEntryByDate, deleteMoodEntry } from '@/lib/storage/mood-storage'
import { MoodEntry } from '@/lib/types/database'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'

export default function HistoryPage() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null)
  const entries = getAllMoodEntries()

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const entriesByDate = useMemo(() => {
    const map = new Map<string, MoodEntry>()
    entries.forEach(entry => {
      const dateKey = new Date(entry.created_at).toISOString().split('T')[0]
      map.set(dateKey, entry)
    })
    return map
  }, [entries])

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return 'bg-green-200 text-green-800'
    if (mood >= 6) return 'bg-blue-200 text-blue-800'
    if (mood >= 4) return 'bg-yellow-200 text-yellow-800'
    if (mood >= 2) return 'bg-orange-200 text-orange-800'
    return 'bg-red-200 text-red-800'
  }

  const handleDateClick = (date: Date) => {
    const entry = getMoodEntryByDate(date)
    setSelectedEntry(entry)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      deleteMoodEntry(id)
      setSelectedEntry(null)
      // Force re-render
      window.location.reload()
    }
  }

  const previousMonth = () => setCurrentDate(subMonths(currentDate, 1))
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mood History</h1>
            <p className="text-gray-600">View and manage your past mood entries</p>
          </div>
          <Button onClick={() => router.push('/mood-entry')} className="bg-gradient-to-r from-purple-500 to-pink-500">
            + New Entry
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="md:col-span-2">
            <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <Button variant="outline" onClick={previousMonth}>←</Button>
                <h2 className="text-2xl font-semibold">{format(currentDate, 'MMMM yyyy')}</h2>
                <Button variant="outline" onClick={nextMonth}>→</Button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {/* Day Headers */}
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}

                {/* Empty cells for days before month start */}
                {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-16" />
                ))}

                {/* Days */}
                {daysInMonth.map(day => {
                  const dateKey = day.toISOString().split('T')[0]
                  const entry = entriesByDate.get(dateKey)
                  const isToday = isSameDay(day, new Date())

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => handleDateClick(day)}
                      className={`h-16 rounded-lg border-2 transition-all hover:scale-105 ${
                        isToday
                          ? 'border-purple-500 bg-purple-50'
                          : entry
                          ? 'border-gray-300 bg-white'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="text-sm font-semibold mb-1">{format(day, 'd')}</div>
                      {entry && (
                        <div className={`text-xs px-1 py-0.5 rounded ${getMoodColor(entry.mood)}`}>
                          {entry.mood}/10
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* Entry Details */}
          <div>
            <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
              {selectedEntry ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">
                      {format(new Date(selectedEntry.created_at), 'MMMM d, yyyy')}
                    </h3>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(selectedEntry.id)}
                    >
                      Delete
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Mood</div>
                      <div className={`text-2xl font-bold px-3 py-2 rounded-lg ${getMoodColor(selectedEntry.mood)}`}>
                        {selectedEntry.mood}/10
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-1">Sleep Hours</div>
                      <div className="text-xl font-semibold">{selectedEntry.sleep_hours} hours</div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-1">Stress Level</div>
                      <div className="text-xl font-semibold">{selectedEntry.stress_level}/10</div>
                    </div>

                    {selectedEntry.journal && (
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Journal</div>
                        <div className="text-sm bg-gray-50 p-3 rounded-lg">{selectedEntry.journal}</div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <div className="text-4xl mb-2">📅</div>
                  <p>Select a date to view entry details</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-around items-center py-3">
            <button 
              onClick={() => router.push('/dashboard')}
              className="flex flex-col items-center gap-1 text-gray-400"
            >
              <span className="text-2xl">🏠</span>
              <span className="text-xs">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-purple-600">
              <span className="text-2xl">📋</span>
              <span className="text-xs">History</span>
            </button>
            <button 
              onClick={() => router.push('/chat')}
              className="flex flex-col items-center gap-1 text-gray-400"
            >
              <span className="text-2xl">💬</span>
              <span className="text-xs">Chat</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400">
              <span className="text-2xl">👤</span>
              <span className="text-xs">Profile</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}


