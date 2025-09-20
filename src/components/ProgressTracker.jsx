import React from 'react'
import { Calendar, Clock, Target, TrendingUp } from 'lucide-react'

export default function ProgressTracker({ sessions, variant = 'streak', showDetailed = false }) {
  const totalSessions = sessions.length
  const totalFocusTime = sessions.reduce((acc, session) => {
    if (session.endTime) {
      return acc + (new Date(session.endTime) - new Date(session.startTime))
    }
    return acc
  }, 0)

  const avgSessionLength = totalSessions > 0 ? totalFocusTime / totalSessions / (1000 * 60) : 0
  const currentStreak = calculateStreak(sessions)

  function calculateStreak(sessions) {
    if (sessions.length === 0) return 0
    
    const today = new Date()
    const sortedSessions = sessions
      .filter(s => s.endTime)
      .sort((a, b) => new Date(b.startTime) - new Date(a.startTime))
    
    let streak = 0
    let currentDate = new Date(today)
    
    for (let i = 0; i < 7; i++) {
      const dateStr = currentDate.toDateString()
      const hasSessionOnDate = sortedSessions.some(
        session => new Date(session.startTime).toDateString() === dateStr
      )
      
      if (hasSessionOnDate) {
        streak++
      } else if (i > 0) {
        break
      }
      
      currentDate.setDate(currentDate.getDate() - 1)
    }
    
    return streak
  }

  const weeklyData = generateWeeklyData(sessions)

  function generateWeeklyData(sessions) {
    const data = []
    const today = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      const daysSessions = sessions.filter(session =>
        new Date(session.startTime).toDateString() === date.toDateString() && session.endTime
      )
      
      const dayFocusTime = daysSessions.reduce((acc, session) => {
        return acc + (new Date(session.endTime) - new Date(session.startTime))
      }, 0)
      
      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        sessions: daysSessions.length,
        focusTime: dayFocusTime / (1000 * 60), // in minutes
        day: date.getDate()
      })
    }
    
    return data
  }

  if (!showDetailed) {
    return (
      <div className="space-y-6">
        {/* Key Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{currentStreak}</div>
            <div className="text-sm text-textSecondary">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{totalSessions}</div>
            <div className="text-sm text-textSecondary">Total Sessions</div>
          </div>
        </div>

        {/* Weekly Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-textSecondary mb-2">
            <span>This Week</span>
            <span>{Math.round(totalFocusTime / (1000 * 60 * 60))}h total</span>
          </div>
          <div className="flex space-x-1">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex-1 bg-gray-200 rounded-sm h-2 relative">
                <div
                  className="bg-gradient-to-t from-accent to-primary rounded-sm h-full transition-all duration-300"
                  style={{ height: `${Math.min((day.focusTime / 60) * 100, 100)}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-textSecondary mt-1">
            {weeklyData.map((day, index) => (
              <span key={index}>{day.date}</span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg">
          <Target className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{currentStreak}</div>
          <div className="text-sm text-textSecondary">Day Streak</div>
        </div>
        
        <div className="text-center p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg">
          <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">{totalSessions}</div>
          <div className="text-sm text-textSecondary">Sessions</div>
        </div>
        
        <div className="text-center p-4 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-lg">
          <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">
            {Math.round(totalFocusTime / (1000 * 60 * 60))}h
          </div>
          <div className="text-sm text-textSecondary">Focus Time</div>
        </div>
        
        <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-lg">
          <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-textPrimary">
            {Math.round(avgSessionLength)}m
          </div>
          <div className="text-sm text-textSecondary">Avg Session</div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div>
        <h4 className="text-lg font-semibold text-textPrimary mb-4">Weekly Progress</h4>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="flex items-end justify-between space-x-2 h-32 mb-4">
            {weeklyData.map((day, index) => {
              const maxHeight = Math.max(...weeklyData.map(d => d.focusTime))
              const height = maxHeight > 0 ? (day.focusTime / maxHeight) * 100 : 0
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col justify-end h-24 mb-2">
                    <div
                      className="w-full bg-gradient-to-t from-accent to-primary rounded-t transition-all duration-500 min-h-1"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-textSecondary">{day.date}</div>
                  <div className="text-xs font-medium text-textPrimary">
                    {Math.round(day.focusTime)}m
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Monthly Goal Progress */}
      <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 rounded-lg border border-primary/10">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-textPrimary">Monthly Goal</h4>
          <span className="text-sm text-textSecondary">
            {Math.round((totalFocusTime / (1000 * 60 * 60)) / 40 * 100)}% complete
          </span>
        </div>
        
        <div className="w-full bg-white rounded-full h-3 mb-2">
          <div
            className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min((totalFocusTime / (1000 * 60 * 60)) / 40 * 100, 100)}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-sm text-textSecondary">
          <span>{Math.round(totalFocusTime / (1000 * 60 * 60))}h focused</span>
          <span>40h goal</span>
        </div>
      </div>
    </div>
  )
}