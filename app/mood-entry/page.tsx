'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { MoodCharacter } from '@/components/features/mood-character'
import { MoodSlider } from '@/components/features/mood-slider'
import { saveMoodEntry, getMoodEntryByDate } from '@/lib/storage/mood-storage'

export default function MoodEntryPage() {
  const router = useRouter()
  const [mood, setMood] = useState(5)
  const [sleepHours, setSleepHours] = useState(7)
  const [stressLevel, setStressLevel] = useState(5)
  const [journal, setJournal] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Check if entry exists for today
  useEffect(() => {
    const today = new Date()
    const existingEntry = getMoodEntryByDate(today)
    if (existingEntry) {
      setMood(existingEntry.mood)
      setSleepHours(existingEntry.sleep_hours)
      setStressLevel(existingEntry.stress_level)
      setJournal(existingEntry.journal || '')
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      saveMoodEntry({
        user_id: 'local-user', // Will be replaced with actual user ID when auth is added
        mood,
        sleep_hours: sleepHours,
        stress_level: stressLevel,
        journal: journal || undefined,
      })
      
      // Small delay for UX
      await new Promise(resolve => setTimeout(resolve, 500))
      
      router.push('/dashboard')
    } catch (error) {
      console.error('Error saving mood entry:', error)
      alert('Failed to save entry. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-yellow-100 to-orange-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-white/50 rounded-full transition-colors"
          >
            ←
          </button>
          <h1 className="text-2xl font-semibold">How are you really feeling today?</h1>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="p-2 hover:bg-white/50 rounded-full transition-colors"
          >
            {isSubmitting ? '...' : '✓'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Character Display */}
          <div className="flex justify-center">
            <MoodCharacter mood={mood} />
          </div>

          {/* Mood Slider */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
            <MoodSlider value={mood} onChange={setMood} />
          </Card>

          {/* Sleep Hours */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
            <Label htmlFor="sleep" className="text-lg font-semibold mb-4 block">
              How many hours did you sleep last night?
            </Label>
            <div className="flex items-center gap-4">
              <Input
                id="sleep"
                type="number"
                min="0"
                max="24"
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
                className="flex-1 text-center text-2xl font-bold"
              />
              <span className="text-gray-600">hours</span>
            </div>
          </Card>

          {/* Stress Level */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
            <Label className="text-lg font-semibold mb-4 block">
              Stress Level: {stressLevel}/10
            </Label>
            <div className="flex gap-2">
              {[...Array(10)].map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setStressLevel(i + 1)}
                  className={`flex-1 h-8 rounded-md transition-all ${
                    i < stressLevel
                      ? 'bg-gradient-to-r from-red-400 to-red-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </Card>

          {/* Journal */}
          <Card className="p-6 bg-white/80 backdrop-blur-sm shadow-lg">
            <Label htmlFor="journal" className="text-lg font-semibold mb-4 block">
              How was your day? (Optional)
            </Label>
            <Textarea
              id="journal"
              value={journal}
              onChange={(e) => setJournal(e.target.value)}
              placeholder="Share your thoughts..."
              rows={4}
              className="resize-none"
            />
          </Card>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            size="lg"
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg h-14"
          >
            {isSubmitting ? 'Saving...' : 'Save Mood Entry'}
          </Button>
        </form>
      </div>
    </div>
  )
}

