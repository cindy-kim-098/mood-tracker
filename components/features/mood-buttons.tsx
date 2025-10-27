'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface MoodButtonsProps {
  selectedMood?: string
  onMoodSelect: (mood: string) => void
}

export function MoodButtons({ selectedMood, onMoodSelect }: MoodButtonsProps) {
  const moods = [
    { label: 'Excellent', value: 'excellent', emoji: '😄' },
    { label: 'Great', value: 'great', emoji: '😊' },
    { label: 'Good', value: 'good', emoji: '🙂' },
    { label: 'Okay', value: 'okay', emoji: '😐' },
    { label: 'Not Great', value: 'not-great', emoji: '😟' },
    { label: 'Bad', value: 'bad', emoji: '😔' },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {moods.map((mood) => (
        <Button
          key={mood.value}
          onClick={() => onMoodSelect(mood.value)}
          variant={selectedMood === mood.value ? 'default' : 'outline'}
          className={cn(
            'h-20 flex flex-col gap-1 transition-all duration-200',
            selectedMood === mood.value
              ? 'bg-purple-500 hover:bg-purple-600 text-white border-purple-600'
              : 'bg-white hover:bg-purple-50'
          )}
        >
          <span className="text-3xl">{mood.emoji}</span>
          <span className="text-xs font-medium">{mood.label}</span>
        </Button>
      ))}
    </div>
  )
}

