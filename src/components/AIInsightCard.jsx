import React from 'react'
import { Brain, TrendingUp, Target, Lightbulb, ArrowRight } from 'lucide-react'

export default function AIInsightCard({ type = 'recommendation', data, variant = 'recommendation' }) {
  const getIcon = () => {
    switch (type) {
      case 'analysis':
        return TrendingUp
      case 'recommendation':
        return Brain
      case 'tip':
        return Lightbulb
      default:
        return Target
    }
  }

  const getColor = () => {
    switch (type) {
      case 'analysis':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'recommendation':
        return 'text-primary bg-primary/10 border-primary/20'
      case 'tip':
        return 'text-accent bg-accent/10 border-accent/20'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const Icon = getIcon()
  const colorClasses = getColor()

  // Default data if none provided
  const defaultData = {
    title: 'AI Insight Ready',
    description: 'Connect your biometric data to receive personalized recommendations.',
    action: 'Learn more about biofeedback integration'
  }

  const insightData = data || defaultData

  return (
    <div className={`p-6 rounded-lg border ${colorClasses.split(' ').slice(1).join(' ')}`}>
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-lg ${colorClasses.split(' ')[1]} ${colorClasses.split(' ')[2]}`}>
          <Icon className={`w-6 h-6 ${colorClasses.split(' ')[0]}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-textPrimary">{insightData.title}</h4>
            <span className={`text-xs px-2 py-1 rounded-full ${colorClasses.split(' ')[1]} ${colorClasses.split(' ')[0]} font-medium`}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </span>
          </div>
          
          <p className="text-sm text-textSecondary mb-4 leading-relaxed">
            {insightData.description}
          </p>
          
          {insightData.action && (
            <button className={`flex items-center space-x-2 text-sm font-medium ${colorClasses.split(' ')[0]} hover:underline`}>
              <span>{insightData.action}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      {/* Additional metrics or data */}
      {insightData.metrics && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-4">
            {insightData.metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className={`text-lg font-bold ${colorClasses.split(' ')[0]}`}>
                  {metric.value}
                </div>
                <div className="text-xs text-textSecondary">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}