import React from 'react'
import { Heart, Activity, Brain, TrendingUp } from 'lucide-react'

export default function BiofeedbackDisplay({ data, variant = 'hr', showDetailed = false }) {
  const { heartRate, hrv, focusScore, stressLevel } = data

  const getStressColor = (level) => {
    if (level < 0.3) return 'text-green-600'
    if (level < 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getFocusColor = (score) => {
    if (score > 0.8) return 'text-green-600'
    if (score > 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const metrics = [
    {
      id: 'heartRate',
      label: 'Heart Rate',
      value: `${Math.round(heartRate)} BPM`,
      icon: Heart,
      color: 'text-red-500',
      description: 'Current heart rate from your connected device'
    },
    {
      id: 'hrv',
      label: 'HRV',
      value: `${Math.round(hrv)} ms`,
      icon: Activity,
      color: 'text-blue-500',
      description: 'Heart rate variability indicates stress and recovery'
    },
    {
      id: 'focusScore',
      label: 'Focus Score',
      value: `${Math.round(focusScore * 100)}%`,
      icon: Brain,
      color: getFocusColor(focusScore),
      description: 'AI-calculated focus level based on biometric data'
    },
    {
      id: 'stressLevel',
      label: 'Stress Level',
      value: `${Math.round(stressLevel * 100)}%`,
      icon: TrendingUp,
      color: getStressColor(stressLevel),
      description: 'Current stress level derived from HRV and heart rate'
    }
  ]

  if (!showDetailed) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className={`w-8 h-8 mx-auto mb-2 ${metric.color}`}>
              <metric.icon className="w-full h-full" />
            </div>
            <div className="text-lg font-semibold text-textPrimary">{metric.value}</div>
            <div className="text-xs text-textSecondary">{metric.label}</div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Real-time Status */}
      <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
        <div className="text-lg font-semibold text-textPrimary mb-2">
          Current State: {focusScore > 0.7 ? 'Deep Focus' : focusScore > 0.5 ? 'Moderate Focus' : 'Low Focus'}
        </div>
        <div className="text-sm text-textSecondary">
          Based on your biometric data from the last 30 seconds
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${metric.color} bg-opacity-10 rounded-full flex items-center justify-center`}>
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
              </div>
              <div>
                <div className="font-medium text-textPrimary">{metric.label}</div>
                {showDetailed && (
                  <div className="text-xs text-textSecondary">{metric.description}</div>
                )}
              </div>
            </div>
            <div className={`text-xl font-bold ${metric.color}`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Trend Indicators */}
      {showDetailed && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-sm font-medium text-green-800 mb-1">Improving</div>
            <div className="text-xs text-green-600">
              Focus score increased by 12% in the last 5 minutes
            </div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm font-medium text-blue-800 mb-1">Stable</div>
            <div className="text-xs text-blue-600">
              Heart rate variability within optimal range
            </div>
          </div>
        </div>
      )}

      {/* AI Recommendations */}
      {showDetailed && stressLevel > 0.6 && (
        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <div className="flex items-start space-x-2">
            <Brain className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-yellow-800 mb-1">
                AI Recommendation
              </div>
              <div className="text-xs text-yellow-700">
                Your stress levels are elevated. Try taking 3 deep breaths or switch to a calming soundscape.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}