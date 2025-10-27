'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function HomePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          MoodTracker 💫
        </h1>
        <Button variant="ghost" onClick={() => router.push('/auth/login')}>
          Sign In
        </Button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-4 max-w-4xl flex flex-col items-center justify-center text-center py-12">
        <div className="text-8xl mb-6 animate-bounce">😊</div>
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          How are you feeling today?
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl">
          Track your mood, understand your emotions, and discover patterns in your mental wellbeing with our mood tracker.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 w-full">
          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Daily Mood Entry</h3>
            <p className="text-gray-600">
              Log your sleep, mood, and stress levels in seconds
            </p>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Visual Insights</h3>
            <p className="text-gray-600">
              See your emotional trends over time with charts and graphs
            </p>
          </Card>

          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-xl font-semibold mb-2">Mental HealthAssistant</h3>
            <p className="text-gray-600">
              Get personalized reflections and tips based on your data
            </p>
          </Card>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4">
          <Button
            size="lg"
            onClick={() => router.push('/mood-entry')}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg"
          >
            Start Tracking →
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => router.push('/dashboard')}
            className="px-8 py-6 text-lg"
          >
            View Demo
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-6 text-center text-gray-600">
        <p>For better mental health awareness!</p>
      </footer>
    </div>
  )
}
