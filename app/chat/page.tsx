'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const mockTests = [
  {
    id: 1,
    title: 'The balance of life today',
    emoji: '😊',
    duration: '15 min',
    color: 'green',
  },
  {
    id: 2,
    title: 'Your source of negativity',
    emoji: '😟',
    duration: '30 min',
    color: 'purple',
  },
  {
    id: 3,
    title: 'Triggers of bad moods',
    emoji: '😰',
    duration: '20 min',
    color: 'orange',
  },
]

const mockMessages = [
  {
    role: 'assistant' as const,
    content: "Hey! I've been analyzing your mood entries, and I noticed your stress levels have increased recently. Want to talk about it?",
  },
  {
    role: 'user' as const,
    content: 'Yeah, I have been feeling more anxious lately.',
  },
  {
    role: 'assistant' as const,
    content: "I understand. Looking at your data, your sleep has been shorter on days when stress is higher. The following exercises might help:",
  },
]

export default function ChatPage() {
  const router = useRouter()
  const [selectedTest, setSelectedTest] = useState<number | null>(null)
  const [messages, setMessages] = useState(mockMessages)
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { role: 'user', content: input }])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "I hear you. Let's work through this together. Would you like to try a quick breathing exercise?",
        },
      ])
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 pb-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Your AI Assistant</h1>
          <button className="p-2 hover:bg-white/50 rounded-full">⋮</button>
        </div>

        {/* Alert */}
        <Card className="p-4 mb-6 bg-orange-50 border-orange-200 text-orange-800">
          <p className="font-semibold">⚠️ Your condition has worsened recently</p>
          <p className="text-sm mt-1">Consider trying some of the exercises below</p>
        </Card>

        {/* Mood Trend */}
        <Card className="p-6 mb-6 bg-white/90 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-semibold mb-4">Mood over the last week</h3>
          <div className="h-40 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 400 160" className="w-full h-full">
              <defs>
                <linearGradient id="chatGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                points="0,100 50,90 100,110 150,95 200,85 250,80 300,75 350,70 400,65"
                fill="url(#chatGradient)"
                stroke="#a855f7"
                strokeWidth="4"
              />
              <circle cx="400" cy="65" r="6" fill="#ec4899" />
            </svg>
          </div>
        </Card>

        {/* Tests Section */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Tests to understand the reasons</h3>
          <div className="space-y-4">
            {mockTests.map((test) => (
              <Card
                key={test.id}
                className="p-5 bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{test.emoji}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{test.title}</h4>
                    <p className="text-sm text-gray-600">{test.duration}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Start →
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Chat Section */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Chat with Assistant</h3>
          <Card className="p-4 bg-white/90 backdrop-blur-sm shadow-lg h-96 flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      msg.role === 'user'
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1"
              />
              <Button onClick={handleSend} className="bg-purple-500 hover:bg-purple-600">
                Send →
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-around items-center py-3">
            <button 
              onClick={() => router.push('/dashboard')}
              className="flex flex-col items-center gap-1 text-gray-400"
            >
              <span className="text-2xl">🏠</span>
              <span className="text-xs">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-gray-400">
              <span className="text-2xl">📋</span>
              <span className="text-xs">History</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-purple-600">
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

