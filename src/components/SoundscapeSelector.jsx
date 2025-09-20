import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Play, Lock, Volume2 } from 'lucide-react'

export default function SoundscapeSelector({ onSelect }) {
  const { state } = useApp()
  const { soundscapes, user } = state
  const [selectedSoundscape, setSelectedSoundscape] = useState(soundscapes[0])

  const handleSelect = (soundscape) => {
    setSelectedSoundscape(soundscape)
    if (onSelect) {
      onSelect(soundscape)
    }
  }

  return (
    <div className="space-y-4">
      {/* Duration Settings */}
      <div className="flex space-x-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Focus Duration
          </label>
          <select className="w-full p-2 border border-gray-200 rounded-md text-sm">
            <option value="15">15 minutes</option>
            <option value="25" selected>25 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-textPrimary mb-2">
            Break Duration
          </label>
          <select className="w-full p-2 border border-gray-200 rounded-md text-sm">
            <option value="5" selected>5 minutes</option>
            <option value="10">10 minutes</option>
            <option value="15">15 minutes</option>
          </select>
        </div>
      </div>

      {/* Soundscape Selection */}
      <div>
        <h4 className="text-sm font-medium text-textPrimary mb-4">Choose Your Soundscape</h4>
        <div className="grid grid-cols-1 gap-3">
          {soundscapes.map((soundscape) => {
            const isLocked = soundscape.isPremium && user.subscriptionTier === 'free'
            const isSelected = selectedSoundscape.soundscapeId === soundscape.soundscapeId
            
            return (
              <button
                key={soundscape.soundscapeId}
                onClick={() => !isLocked && handleSelect(soundscape)}
                disabled={isLocked}
                className={`p-4 rounded-lg border text-left transition-all ${
                  isSelected
                    ? 'border-primary bg-primary/5'
                    : isLocked
                    ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                    : 'border-gray-200 hover:border-primary/50 hover:bg-primary/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {isLocked ? (
                        <Lock className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-textPrimary flex items-center space-x-2">
                        <span>{soundscape.name}</span>
                        {soundscape.isPremium && (
                          <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">
                            Premium
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-textSecondary">
                        {soundscape.description}
                      </div>
                    </div>
                  </div>
                  
                  {isSelected && !isLocked && (
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
                
                {/* Sound Layers Preview */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {soundscape.layers.map((layer, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                    >
                      {layer}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Premium Upgrade CTA */}
      {user.subscriptionTier === 'free' && (
        <div className="mt-6 p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg border border-accent/20">
          <div className="text-sm">
            <div className="font-medium text-textPrimary mb-1">
              Unlock Premium Soundscapes
            </div>
            <div className="text-textSecondary mb-3">
              Access ocean waves, cafe ambience, and more with AuraFlow Premium.
            </div>
            <button className="text-primary font-medium hover:underline">
              Upgrade to Premium →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}