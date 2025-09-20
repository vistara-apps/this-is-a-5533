import React, { useState, useEffect } from 'react'
import { Play, Pause, Square } from 'lucide-react'

export default function SessionTimer({ 
  duration = 25 * 60, 
  onComplete, 
  onStateChange,
  variant = 'running' 
}) {
  const [timeRemaining, setTimeRemaining] = useState(duration)
  const [isActive, setIsActive] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    let interval = null
    
    if (isActive && !isPaused && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            setIsActive(false)
            if (onComplete) onComplete()
            return 0
          }
          return time - 1
        })
      }, 1000)
    } else {
      clearInterval(interval)
    }
    
    return () => clearInterval(interval)
  }, [isActive, isPaused, timeRemaining, onComplete])

  useEffect(() => {
    if (onStateChange) {
      onStateChange({
        isActive,
        isPaused,
        timeRemaining,
        progress: ((duration - timeRemaining) / duration) * 100
      })
    }
  }, [isActive, isPaused, timeRemaining, duration, onStateChange])

  const handleStart = () => {
    setIsActive(true)
    setIsPaused(false)
  }

  const handlePause = () => {
    setIsPaused(!isPaused)
  }

  const handleReset = () => {
    setIsActive(false)
    setIsPaused(false)
    setTimeRemaining(duration)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((duration - timeRemaining) / duration) * 100

  return (
    <div className="text-center space-y-6">
      {/* Progress Circle */}
      <div className="relative w-48 h-48 mx-auto">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gray-200"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-primary transition-all duration-1000"
            strokeDasharray={`${progress * 2.827} 282.7`}
          />
        </svg>
        
        {/* Timer Display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-textPrimary font-mono">
              {formatTime(timeRemaining)}
            </div>
            <div className="text-sm text-textSecondary mt-1">
              {isActive 
                ? (isPaused ? 'Paused' : 'Focusing') 
                : 'Ready to start'
              }
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="btn-primary flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Start</span>
          </button>
        ) : (
          <>
            <button
              onClick={handlePause}
              className="btn-secondary flex items-center space-x-2"
            >
              {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
            
            <button
              onClick={handleReset}
              className="btn-secondary flex items-center space-x-2 text-red-600 border-red-200 hover:bg-red-50"
            >
              <Square className="w-5 h-5" />
              <span>Stop</span>
            </button>
          </>
        )}
      </div>

      {/* Session Info */}
      <div className="text-sm text-textSecondary">
        <div>Session Duration: {Math.floor(duration / 60)} minutes</div>
        <div>Progress: {Math.round(progress)}% complete</div>
      </div>
    </div>
  )
}