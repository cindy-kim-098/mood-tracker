'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface MoodSliderProps {
  value: number
  onChange: (value: number) => void
}

export function MoodSlider({ value, onChange }: MoodSliderProps) {
  const [localValue, setLocalValue] = useState(value)

  const handleChange = (newValue: number) => {
    setLocalValue(newValue)
    onChange(newValue)
  }

  return (
    <div className="w-full">
      <div className="flex justify-between mb-4">
        <span className="text-sm text-muted-foreground">Not great</span>
        <span className="text-sm text-muted-foreground">Excellent</span>
      </div>
      <div className="flex gap-1 h-12">
        {[...Array(10)].map((_, i) => {
          const height = (i + 1) * 8
          const isSelected = i < localValue
          return (
            <button
              key={i}
              onClick={() => handleChange(i + 1)}
              className={cn(
                'flex-1 transition-all duration-200 rounded-t-md',
                isSelected
                  ? 'bg-gradient-to-t from-purple-400 to-purple-300'
                  : 'bg-gray-200'
              )}
              style={{ height: `${height}px`, alignSelf: 'flex-end' }}
              aria-label={`Set mood to ${i + 1}`}
            />
          )
        })}
      </div>
      <div className="text-center mt-4">
        <span className="text-2xl font-semibold text-purple-600">
          {localValue}/10
        </span>
      </div>
    </div>
  )
}

