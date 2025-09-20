import React from 'react'
import { useApp } from '../context/AppContext'
import SoundscapeSelector from '../components/SoundscapeSelector'
import BiofeedbackDisplay from '../components/BiofeedbackDisplay'
import ProgressTracker from '../components/ProgressTracker'
import AIInsightCard from '../components/AIInsightCard'
import { Play, Zap, Trophy, Clock } from 'lucide-react'

export default function Dashboard({ onStartSession }) {
  const { state } = useApp()
  const { user, focusSessions, biofeedbackData } = state

  const totalFocusTime = focusSessions.reduce((acc, session) => {
    if (session.endTime) {
      return acc + (new Date(session.endTime) - new Date(session.startTime))
    }
    return acc
  }, 0)

  const stats = [
    {
      label: 'Focus Streak',
      value: '7 days',
      icon: Zap,
      color: 'text-accent'
    },
    {
      label: 'Total Focus Time',
      value: `${Math.round(totalFocusTime / (1000 * 60 * 60))}h`,
      icon: Clock,
      color: 'text-primary'
    },
    {
      label: 'Sessions Today',
      value: focusSessions.filter(s => 
        new Date(s.startTime).toDateString() === new Date().toDateString()
      ).length,
      icon: Trophy,
      color: 'text-accent'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-textPrimary mb-4">
          Tune your mind, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
            master your focus
          </span>
        </h1>
        <p className="text-lg text-textSecondary mb-8 max-w-2xl mx-auto">
          AI-powered focus enhancement with adaptive soundscapes and biofeedback 
          for knowledge workers, students, and creatives.
        </p>
        <button
          onClick={onStartSession}
          className="btn-primary flex items-center space-x-2 mx-auto text-lg px-8 py-4"
        >
          <Play className="w-5 h-5" />
          <span>Start Focus Session</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card text-center">
            <div className={`w-12 h-12 ${stat.color} mx-auto mb-4 flex items-center justify-center rounded-full bg-opacity-10`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-textPrimary mb-1">{stat.value}</div>
            <div className="text-sm text-textSecondary">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Biofeedback Display */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Current State</h3>
          <BiofeedbackDisplay data={biofeedbackData} />
        </div>

        {/* Quick Session Setup */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Quick Start</h3>
          <SoundscapeSelector />
        </div>

        {/* Progress Tracker */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Progress</h3>
          <ProgressTracker sessions={focusSessions} />
        </div>

        {/* AI Insights */}
        <div className="card">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">AI Insights</h3>
          <AIInsightCard 
            type="recommendation"
            data={{
              title: "Optimize Your Morning Sessions",
              description: "Based on your biofeedback data, you show 23% higher focus scores during 9-11 AM sessions.",
              action: "Schedule your most important work during this window."
            }}
          />
        </div>
      </div>
    </div>
  )
}