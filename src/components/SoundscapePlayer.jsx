import React, { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { Play, Pause, Volume2, VolumeX, Settings } from 'lucide-react'

export default function SoundscapePlayer({ soundscape, isPlaying = false }) {
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const audioContextRef = useRef(null)
  const gainNodeRef = useRef(null)
  const oscillatorRef = useRef(null)

  useEffect(() => {
    // Initialize Web Audio API
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      gainNodeRef.current = audioContextRef.current.createGain()
      gainNodeRef.current.connect(audioContextRef.current.destination)
    }

    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop()
        oscillatorRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (audioContextRef.current && gainNodeRef.current) {
      gainNodeRef.current.gain.value = isMuted ? 0 : volume
    }
  }, [volume, isMuted])

  useEffect(() => {
    if (isPlaying && audioContextRef.current) {
      startAudio()
    } else if (oscillatorRef.current) {
      oscillatorRef.current.stop()
      oscillatorRef.current = null
    }
  }, [isPlaying, soundscape])

  const startAudio = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop()
    }

    // Create a simple ambient tone based on soundscape type
    const oscillator = audioContextRef.current.createOscillator()
    const filter = audioContextRef.current.createBiquadFilter()
    
    // Configure based on soundscape
    switch (soundscape.soundscapeId) {
      case 'forest':
        oscillator.frequency.setValueAtTime(80, audioContextRef.current.currentTime)
        filter.frequency.setValueAtTime(400, audioContextRef.current.currentTime)
        break
      case 'rain':
        oscillator.frequency.setValueAtTime(200, audioContextRef.current.currentTime)
        filter.frequency.setValueAtTime(800, audioContextRef.current.currentTime)
        break
      case 'ocean':
        oscillator.frequency.setValueAtTime(60, audioContextRef.current.currentTime)
        filter.frequency.setValueAtTime(300, audioContextRef.current.currentTime)
        break
      default:
        oscillator.frequency.setValueAtTime(100, audioContextRef.current.currentTime)
        filter.frequency.setValueAtTime(500, audioContextRef.current.currentTime)
    }

    oscillator.type = 'sawtooth'
    filter.type = 'lowpass'
    filter.Q.setValueAtTime(1, audioContextRef.current.currentTime)

    oscillator.connect(filter)
    filter.connect(gainNodeRef.current)
    
    oscillator.start()
    oscillatorRef.current = oscillator
  }

  return (
    <div className="space-y-6">
      {/* Soundscape Info */}
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <Volume2 className="w-8 h-8 text-white" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-textPrimary mb-2">{soundscape.name}</h3>
        <p className="text-sm text-textSecondary mb-4">{soundscape.description}</p>
        
        {/* Sound Layers */}
        <div className="flex flex-wrap justify-center gap-2">
          {soundscape.layers.map((layer, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
            >
              {layer}
            </span>
          ))}
        </div>
      </div>

      {/* Volume Control */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-textPrimary">Volume</span>
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-textSecondary hover:text-textPrimary"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-sm text-textSecondary w-8">{Math.round(volume * 100)}</span>
        </div>
      </div>

      {/* Layer Mixing */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-textPrimary">Layer Mixing</span>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="text-textSecondary hover:text-textPrimary"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
        
        {showSettings && (
          <div className="space-y-3">
            {soundscape.layers.map((layer, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-textSecondary capitalize">{layer}</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  defaultValue="0.7"
                  className="w-24 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Status Indicator */}
      {isPlaying && (
        <div className="flex items-center justify-center space-x-2 text-primary">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Playing {soundscape.name}</span>
        </div>
      )}
    </div>
  )
}