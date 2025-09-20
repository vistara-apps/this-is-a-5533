import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user_1',
    email: 'user@example.com',
    subscriptionTier: 'free',
    preferences: {
      preferredSounds: ['nature', 'rain'],
      sessionDuration: 25,
      breakDuration: 5
    }
  },
  currentSession: null,
  focusSessions: [],
  soundscapes: [
    {
      soundscapeId: 'forest',
      name: 'Forest Ambience',
      description: 'Gentle forest sounds with birds and rustling leaves',
      layers: ['birds', 'wind', 'leaves'],
      isPremium: false
    },
    {
      soundscapeId: 'rain',
      name: 'Gentle Rain',
      description: 'Soft rainfall with distant thunder',
      layers: ['rain', 'thunder'],
      isPremium: false
    },
    {
      soundscapeId: 'ocean',
      name: 'Ocean Waves',
      description: 'Rhythmic ocean waves on a peaceful beach',
      layers: ['waves', 'seagulls'],
      isPremium: true
    },
    {
      soundscapeId: 'cafe',
      name: 'Coffee Shop',
      description: 'Ambient cafe sounds with gentle chatter',
      layers: ['chatter', 'coffee', 'music'],
      isPremium: true
    }
  ],
  biofeedbackData: {
    heartRate: 72,
    hrv: 35,
    focusScore: 0.8,
    stressLevel: 0.3
  },
  aiRecommendations: []
}

function appReducer(state, action) {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...state,
        currentSession: {
          sessionId: Date.now().toString(),
          userId: state.user.userId,
          startTime: new Date(),
          soundscapeConfig: action.payload.soundscapeConfig,
          duration: action.payload.duration,
          activityType: action.payload.activityType
        }
      }
    
    case 'END_SESSION':
      if (!state.currentSession) return state
      
      const completedSession = {
        ...state.currentSession,
        endTime: new Date(),
        biofeedbackData: state.biofeedbackData
      }
      
      return {
        ...state,
        currentSession: null,
        focusSessions: [...state.focusSessions, completedSession]
      }
    
    case 'UPDATE_BIOFEEDBACK':
      return {
        ...state,
        biofeedbackData: { ...state.biofeedbackData, ...action.payload }
      }
    
    case 'ADD_AI_RECOMMENDATION':
      return {
        ...state,
        aiRecommendations: [
          ...state.aiRecommendations,
          {
            recommendationId: Date.now().toString(),
            userId: state.user.userId,
            type: action.payload.type,
            details: action.payload.details,
            generatedAt: new Date()
          }
        ]
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Simulate biofeedback data updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.currentSession) {
        dispatch({
          type: 'UPDATE_BIOFEEDBACK',
          payload: {
            heartRate: 65 + Math.random() * 20,
            hrv: 25 + Math.random() * 20,
            focusScore: 0.6 + Math.random() * 0.4,
            stressLevel: Math.random() * 0.5
          }
        })
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [state.currentSession])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}