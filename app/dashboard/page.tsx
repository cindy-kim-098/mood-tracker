'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  getMoodEntriesForWeek,
  getMoodEntriesForMonth,
  getAllMoodEntries,
  getAverageMood,
  getAverageSleep,
  getAverageStress,
} from '@/lib/storage/mood-storage'
import { format, startOfWeek, endOfWeek, eachDayOfInterval, subWeeks, addWeeks, subMonths, addMonths } from 'date-fns'

export default function DashboardPage() {
  const router = useRouter()
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'day'>('week')
  const [currentDate, setCurrentDate] = useState(new Date())
  const [entries, setEntries] = useState(getAllMoodEntries())

  // Refresh entries when component mounts or when navigating
  useEffect(() => {
    const refreshEntries = () => setEntries(getAllMoodEntries())
    refreshEntries()
    const interval = setInterval(refreshEntries, 1000) // Refresh every second
    return () => clearInterval(interval)
  }, [])

  const weekEntries = useMemo(() => getMoodEntriesForWeek(currentDate), [currentDate, entries])
  const monthEntries = useMemo(() => getMoodEntriesForMonth(currentDate), [currentDate, entries])
  const displayEntries = timeframe === 'week' ? weekEntries : monthEntries

  const weekStart = startOfWeek(currentDate)
  const weekEnd = endOfWeek(currentDate)
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  // Prepare chart data
  const chartData = useMemo(() => {
    if (timeframe === 'week') {
      return weekDays.map(day => {
        const entry = entries.find(e => {
          const entryDate = new Date(e.created_at)
          return entryDate.toDateString() === day.toDateString()
        })
        return {
          date: format(day, 'EEE'),
          mood: entry?.mood || 0,
          stress: entry?.stress_level || 0,
          sleep: entry?.sleep_hours || 0,
          hasData: !!entry,
        }
      })
    } else {
      // For month, show weekly averages
      const weeks: { mood: number; stress: number; week: string }[] = []
      for (let i = 0; i < 4; i++) {
        const weekStart = startOfWeek(subWeeks(currentDate, 3 - i))
        const weekEntries = getMoodEntriesForWeek(weekStart)
        weeks.push({
          mood: getAverageMood(weekEntries) || 0,
          stress: getAverageStress(weekEntries) || 0,
          week: `Week ${i + 1}`,
        })
      }
      return weeks.map((w, i) => ({
        date: w.week,
        mood: w.mood,
        stress: w.stress,
        sleep: 0,
        hasData: w.mood > 0,
      }))
    }
  }, [timeframe, currentDate, entries, weekDays])

  const avgMood = getAverageMood(displayEntries)
  const avgSleep = getAverageSleep(displayEntries)
  const avgStress = getAverageStress(displayEntries)

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return 'bg-green-200 text-green-800'
    if (mood >= 6) return 'bg-blue-200 text-blue-800'
    if (mood >= 4) return 'bg-yellow-200 text-yellow-800'
    if (mood >= 2) return 'bg-orange-200 text-orange-800'
    return 'bg-red-200 text-red-800'
  }

  const navigateWeek = (direction: 'prev' | 'next') => {
    setCurrentDate(direction === 'next' ? addWeeks(currentDate, 1) : subWeeks(currentDate, 1))
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(direction === 'next' ? addMonths(currentDate, 1) : subMonths(currentDate, 1))
  }

  const maxMood = Math.max(...chartData.map(d => d.mood), 1)
  const maxStress = Math.max(...chartData.map(d => d.stress), 1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100 pb-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Good morning! 👋</h1>
            <p className="text-gray-600">Here's your emotional wellbeing overview</p>
          </div>
          <button
            onClick={() => router.push('/mood-entry')}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            + Log Mood
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4 bg-white/90 backdrop-blur-sm">
            <div className="text-sm text-gray-600 mb-1">Avg Mood</div>
            <div className={`text-2xl font-bold ${getMoodColor(avgMood)} px-2 py-1 rounded`}>
              {avgMood > 0 ? avgMood.toFixed(1) : 'N/A'}
            </div>
          </Card>
          <Card className="p-4 bg-white/90 backdrop-blur-sm">
            <div className="text-sm text-gray-600 mb-1">Avg Sleep</div>
            <div className="text-2xl font-bold text-blue-600">
              {avgSleep > 0 ? `${avgSleep.toFixed(1)}h` : 'N/A'}
            </div>
          </Card>
          <Card className="p-4 bg-white/90 backdrop-blur-sm">
            <div className="text-sm text-gray-600 mb-1">Avg Stress</div>
            <div className="text-2xl font-bold text-red-600">
              {avgStress > 0 ? `${avgStress.toFixed(1)}/10` : 'N/A'}
            </div>
          </Card>
        </div>

        {/* Timeframe Selector */}
        <div className="flex gap-2 mb-4">
          <Button
            variant={timeframe === 'month' ? 'default' : 'outline'}
            onClick={() => setTimeframe('month')}
            className={timeframe === 'month' ? 'bg-black text-white' : ''}
          >
            Month
          </Button>
          <Button
            variant={timeframe === 'week' ? 'default' : 'outline'}
            onClick={() => setTimeframe('week')}
            className={timeframe === 'week' ? 'bg-black text-white' : ''}
          >
            Week
          </Button>
          <Button
            variant={timeframe === 'day' ? 'default' : 'outline'}
            onClick={() => setTimeframe('day')}
            className={timeframe === 'day' ? 'bg-black text-white' : ''}
          >
            Day
          </Button>
        </div>

        {/* Navigation */}
        {timeframe === 'week' && (
          <div className="flex items-center justify-between mb-4">
            <Button variant="outline" onClick={() => navigateWeek('prev')}>← Previous</Button>
            <span className="font-semibold">
              {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
            </span>
            <Button variant="outline" onClick={() => navigateWeek('next')}>Next →</Button>
          </div>
        )}

        {timeframe === 'month' && (
          <div className="flex items-center justify-between mb-4">
            <Button variant="outline" onClick={() => navigateMonth('prev')}>← Previous</Button>
            <span className="font-semibold">{format(currentDate, 'MMMM yyyy')}</span>
            <Button variant="outline" onClick={() => navigateMonth('next')}>Next →</Button>
          </div>
        )}

        {/* Mood Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Mood Trend */}
          <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
            <h3 className="text-lg font-semibold mb-4">
              Mood Over {timeframe === 'week' ? 'the Week' : 'the Month'}
            </h3>
            {chartData.some(d => d.hasData) ? (
              <div className="h-48 relative">
                <svg viewBox="0 0 400 180" className="w-full h-full">
                  <defs>
                    <linearGradient id="moodGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points={chartData
                      .map(
                        (d, i) =>
                          `${(i / Math.max(chartData.length - 1, 1)) * 400},${180 - (d.mood / Math.max(maxMood, 1)) * 180}`
                      )
                      .join(' ')}
                    fill="url(#moodGradient)"
                    stroke="#a855f7"
                    strokeWidth="3"
                  />
                  <polyline
                    points={chartData
                      .map(
                        (d, i) =>
                          `${(i / Math.max(chartData.length - 1, 1)) * 400},${180 - (d.mood / Math.max(maxMood, 1)) * 180}`
                      )
                      .join(' ')}
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {chartData.map((d, i) => (
                    <circle
                      key={i}
                      cx={(i / Math.max(chartData.length - 1, 1)) * 400}
                      cy={180 - (d.mood / Math.max(maxMood, 1)) * 180}
                      r="4"
                      fill={d.hasData ? '#a855f7' : '#e5e7eb'}
                    />
                  ))}
                </svg>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-gray-400">
                No data available. Log your first mood entry!
              </div>
            )}
            <p className="text-sm text-gray-600 mt-2">
              {avgMood > 0
                ? `Average: ${avgMood.toFixed(1)}/10`
                : 'Start logging to see your mood trends'}
            </p>
          </Card>

          {/* Stress Level */}
          <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Stress Level</h3>
            {chartData.some(d => d.hasData) ? (
              <div className="h-48 relative">
                <svg viewBox="0 0 400 180" className="w-full h-full">
                  {chartData.map((d, i) => {
                    const barHeight = (d.stress / Math.max(maxStress, 1)) * 150
                    const x = (i / chartData.length) * 400
                    const width = 400 / chartData.length - 10
                    return (
                      <rect
                        key={i}
                        x={x + 5}
                        y={180 - barHeight}
                        width={width}
                        height={barHeight}
                        rx="8"
                        fill={
                          d.hasData
                            ? d.stress > 6
                              ? '#ef4444'
                              : d.stress > 4
                              ? '#f97316'
                              : '#22c55e'
                            : '#e5e7eb'
                        }
                      />
                    )
                  })}
                </svg>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-gray-400">
                No data available
              </div>
            )}
            <p className="text-sm text-gray-600 mt-2">
              {avgStress > 0
                ? `Average: ${avgStress.toFixed(1)}/10`
                : 'Log entries to track stress levels'}
            </p>
          </Card>
        </div>

        {/* Exercises Section */}
        <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Exercises for you</h3>
          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-red-100 to-orange-100 rounded-xl">
            <div className="text-6xl">🌊</div>
            <div className="flex-1">
              <h4 className="font-semibold">Relieve stress</h4>
              <p className="text-sm text-gray-600">Breathing practice • 15 min</p>
            </div>
            <Button variant="outline" size="sm">
              Start →
            </Button>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-around items-center py-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex flex-col items-center gap-1 text-purple-600"
            >
              <span className="text-2xl">🏠</span>
              <span className="text-xs">Home</span>
            </button>
            <button
              onClick={() => router.push('/history')}
              className="flex flex-col items-center gap-1 text-gray-400"
            >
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
