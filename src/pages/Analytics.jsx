import React from 'react'
import { useApp } from '../context/AppContext'
import ProgressTracker from '../components/ProgressTracker'
import AIInsightCard from '../components/AIInsightCard'
import { TrendingUp, Target, Clock, Zap } from 'lucide-react'

export default function Analytics() {
  const { state } = useApp()
  const { focusSessions, biofeedbackData } = state

  const totalSessions = focusSessions.length
  const totalFocusTime = focusSessions.reduce((acc, session) => {
    if (session.endTime) {
      return acc + (new Date(session.endTime) - new Date(session.startTime))
    }
    return acc
  }, 0)

  const avgFocusScore = biofeedbackData.focusScore
  const avgStressLevel = biofeedbackData.stressLevel

  const insights = [
    {
      type: "analysis",
      title: "Focus Performance Trends",
      description: "Your focus scores have improved by 15% over the past week. Morning sessions show consistently higher performance.",
      metric: "+15%",
      icon: TrendingUp
    },
    {
      type: "recommendation", 
      title: "Optimal Session Length",
      description: "Data suggests your peak focus duration is 28 minutes. Consider extending your sessions slightly.",
      metric: "28 min",
      icon: Target
    },
    {
      type: "analysis",
      title: "Stress Management",
      description: "Your stress levels decrease by 23% during forest soundscape sessions compared to silence.",
      metric: "-23%",
      icon: Zap
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-4">Focus Analytics</h1>
        <p className="text-textSecondary">
          Track your progress and discover insights to optimize your focus sessions.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">{totalSessions}</div>
          <div className="text-sm text-textSecondary">Total Sessions</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent mb-2">
            {Math.round(totalFocusTime / (1000 * 60 * 60))}h
          </div>
          <div className="text-sm text-textSecondary">Focus Time</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary mb-2">
            {Math.round(avgFocusScore * 100)}%
          </div>
          <div className="text-sm text-textSecondary">Avg Focus Score</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent mb-2">
            {Math.round((1 - avgStressLevel) * 100)}%
          </div>
          <div className="text-sm text-textSecondary">Calm Level</div>
        </div>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <div className="card lg:col-span-2">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Progress Overview</h3>
          <ProgressTracker sessions={focusSessions} showDetailed={true} />
        </div>

        {/* AI Insights */}
        {insights.map((insight, index) => (
          <div key={index} className="card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <insight.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-textPrimary">{insight.title}</h4>
                  <span className="text-lg font-bold text-primary">{insight.metric}</span>
                </div>
                <p className="text-sm text-textSecondary">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Session History */}
        <div className="card lg:col-span-2">
          <h3 className="text-xl font-semibold text-textPrimary mb-6">Recent Sessions</h3>
          <div className="space-y-4">
            {focusSessions.slice(-5).reverse().map((session, index) => (
              <div key={session.sessionId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-textPrimary">
                      {session.soundscapeConfig.name}
                    </div>
                    <div className="text-sm text-textSecondary">
                      {new Date(session.startTime).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-textPrimary">
                    {session.endTime 
                      ? Math.round((new Date(session.endTime) - new Date(session.startTime)) / (1000 * 60))
                      : session.duration / 60
                    } min
                  </div>
                  <div className="text-sm text-textSecondary">
                    Focus: {Math.round((session.biofeedbackData?.focusScore || 0.8) * 100)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}