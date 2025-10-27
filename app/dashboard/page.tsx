'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const mockMoodData = [
  { date: 'Mon', mood: 7, stress: 6 },
  { date: 'Tue', mood: 8, stress: 5 },
  { date: 'Wed', mood: 6, stress: 7 },
  { date: 'Thu', mood: 5, stress: 8 },
  { date: 'Fri', mood: 7, stress: 6 },
  { date: 'Sat', mood: 9, stress: 3 },
  { date: 'Sun', mood: 8, stress: 4 },
]

const mockDays = [
  { date: 12, mood: 7, color: 'purple' },
  { date: 13, mood: 8, color: 'purple' },
  { date: 16, mood: 7, color: 'purple' },
  { date: 10, mood: 6, color: 'orange' },
  { date: 14, mood: 5, color: 'orange' },
  { date: 15, mood: 9, color: 'green' },
  { date: 11, mood: 8, color: 'green' },
]

export default function DashboardPage() {
  const router = useRouter()
  const [timeframe, setTimeframe] = useState<'week' | 'month' | 'day'>('week')

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Good morning, Dear User 👋</h1>
            <p className="text-gray-600">Here's your emotional wellbeing overview</p>
          </div>
          <button className="p-2 hover:bg-white/50 rounded-full transition-colors relative">
            🔔
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        {/* Timeframe Selector */}
        <div className="flex gap-2 mb-6">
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

        {/* Date Selector */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {mockDays.map((day) => (
            <button
              key={day.date}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl min-w-[60px] transition-all hover:bg-white/50"
            >
              <span className="text-xs text-gray-600">
                {mockDays.indexOf(day) === 0 && 'Dec'}
              </span>
              <span
                className={`text-xl font-semibold w-10 h-10 flex items-center justify-center rounded-full ${
                  day.color === 'purple'
                    ? 'bg-purple-200 text-purple-800'
                    : day.color === 'orange'
                    ? 'bg-orange-200 text-orange-800'
                    : 'bg-green-200 text-green-800'
                }`}
              >
                {day.date}
              </span>
            </button>
          ))}
        </div>

        {/* Mood Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Mood Trend */}
          <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Mood Over the Last Week</h3>
            <div className="h-48 relative">
              <svg viewBox="0 0 400 180" className="w-full h-full">
                <defs>
                  <linearGradient id="moodGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline
                  points={mockMoodData
                    .map(
                      (d, i) =>
                        `${(i / (mockMoodData.length - 1)) * 400},${180 - (d.mood / 10) * 180}`
                    )
                    .join(' ')}
                  fill="url(#moodGradient)"
                  stroke="#a855f7"
                  strokeWidth="3"
                />
                <polyline
                  points={mockMoodData
                    .map(
                      (d, i) =>
                        `${(i / (mockMoodData.length - 1)) * 400},${180 - (d.mood / 10) * 180}`
                    )
                    .join(' ')}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {mockMoodData.map((d, i) => (
                  <circle
                    key={i}
                    cx={(i / (mockMoodData.length - 1)) * 400}
                    cy={180 - (d.mood / 10) * 180}
                    r="4"
                    fill="#a855f7"
                  />
                ))}
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2">Mood unstable last week</p>
          </Card>

          {/* Stress Level */}
          <Card className="p-6 bg-white/90 backdrop-blur-sm shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Average Stress Level</h3>
            <div className="h-48 relative">
              <svg viewBox="0 0 400 180" className="w-full h-full">
                {mockMoodData.map((d, i) => {
                  const barHeight = (d.stress / 10) * 150
                  const x = (i / mockMoodData.length) * 400
                  const width = 400 / mockMoodData.length - 10
                  return (
                    <rect
                      key={i}
                      x={x + 5}
                      y={180 - barHeight}
                      width={width}
                      height={barHeight}
                      rx="8"
                      fill={d.stress > 6 ? '#ef4444' : d.stress > 4 ? '#f97316' : '#22c55e'}
                    />
                  )
                })}
              </svg>
            </div>
            <p className="text-sm text-gray-600 mt-2">Average: 67% this week</p>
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
            <button className="flex flex-col items-center gap-1 text-gray-400">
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

