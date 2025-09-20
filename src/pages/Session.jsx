import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import SessionTimer from '../components/SessionTimer'
import SoundscapePlayer from '../components/SoundscapePlayer'
import BiofeedbackDisplay from '../components/BiofeedbackDisplay'
import { Pause, Play, Square, SkipForward } from 'lucide-react'

export default function Session({ onEndSession }) {
  const { state, dispatch } = useApp()
  const { currentSession, biofeedbackData, soundscapes } = state
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(25 * 60) // 25 minutes in seconds
  const [currentPhase, setCurrentPhase] = useState('focus') // 'focus' or 'break'

  useEffect(() => {
    if (!currentSession) {
      // Start a new session
      dispatch({
        type: 'START_SESSION',
        payload: {
          soundscapeConfig: soundscapes[0],
          duration: 25 * 60,
          activityType: 'focus'
        }
      })
    }
  }, [currentSession, dispatch, soundscapes])

  useEffect(() => {
    let interval = null
    if (isPlaying && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => time - 1)
      }, 1000)
    } else if (timeRemaining === 0) {
      handlePhaseComplete()
    }
    return () => clearInterval(interval)
  }, [isPlaying, timeRemaining])

  const handlePhaseComplete = () => {
    if (currentPhase === 'focus') {
      setCurrentPhase('break')
      setTimeRemaining(5 * 60) // 5 minute break
      setIsPlaying(false)
    } else {
      handleEndSession()
    }
  }

  const handleEndSession = () => {
    dispatch({ type: 'END_SESSION' })
    onEndSession()
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!currentSession) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Session Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span>{currentPhase === 'focus' ? 'Focus Session' : 'Break Time'}</span>
        </div>
        <h1 className="text-3xl font-bold text-textPrimary">
          {currentPhase === 'focus' ? 'Deep Focus Mode' : 'Take a Break'}
        </h1>
      </div>

      {/* Main Timer */}
      <div className="card text-center mb-8">
        <div className="mb-8">
          <div className="text-6xl md:text-8xl font-bold text-textPrimary mb-4 font-mono">
            {formatTime(timeRemaining)}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all duration-1000"
              style={{ 
                width: `${((25 * 60 - timeRemaining) / (25 * 60)) * 100}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="btn-primary flex items-center space-x-2"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          
          <button
            onClick={handlePhaseComplete}
            className="btn-secondary flex items-center space-x-2"
          >
            <SkipForward className="w-5 h-5" />
            <span>Skip</span>
          </button>
          
          <button
            onClick={handleEndSession}
            className="btn-secondary flex items-center space-x-2 text-red-600 border-red-200 hover:bg-red-50"
          >
            <Square className="w-5 h-5" />
            <span>End</span>
          </button>
        </div>
      </div>

      {/* Session Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Soundscape Player */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Active Soundscape</h3>
          <SoundscapePlayer 
            soundscape={currentSession.soundscapeConfig}
            isPlaying={isPlaying}
          />
        </div>

        {/* Real-time Biofeedback */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Biofeedback</h3>
          <BiofeedbackDisplay data={biofeedbackData} showDetailed={true} />
        </div>
      </div>

      {/* Session Tips */}
      <div className="card mt-8">
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Focus Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-textSecondary">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Breathe deeply:</strong> Take slow, deep breaths to maintain calm focus.
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Minimize distractions:</strong> Put your phone away and close unnecessary tabs.
            </div>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
            <div>
              <strong>Stay hydrated:</strong> Keep water nearby to maintain optimal cognitive function.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}