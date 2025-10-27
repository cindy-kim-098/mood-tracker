'use client'

import { cn } from '@/lib/utils'

interface MoodCharacterProps {
  mood: number
  className?: string
}

export function MoodCharacter({ mood, className }: MoodCharacterProps) {
  // Mood scale: 1-10
  // Return a character illustration based on mood
  const getCharacterStyle = () => {
    if (mood >= 8) {
      return '😊' // Happy
    } else if (mood >= 6) {
      return '🙂' // Good
    } else if (mood >= 4) {
      return '😐' // Neutral
    } else if (mood >= 2) {
      return '😟' // Not good
    } else {
      return '😔' // Sad
    }
  }

  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className="text-8xl animate-in fade-in slide-in-from-bottom-4 duration-500">
        {getCharacterStyle()}
      </div>
    </div>
  )
}

