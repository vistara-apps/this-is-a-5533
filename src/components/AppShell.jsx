import React from 'react'
import { BarChart3, Home, Play, Settings, Target } from 'lucide-react'

export default function AppShell({ children, currentView, onNavigate }) {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'session', name: 'Focus', icon: Target },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-textPrimary">AuraFlow</h1>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'text-primary bg-primary/10'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                )
              })}
            </nav>

            <div className="flex items-center space-x-4">
              <div className="text-xs text-textSecondary">
                Free Plan
              </div>
              <button className="btn-primary text-sm py-2">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-surface border-t border-gray-100 fixed bottom-0 left-0 right-0 z-50">
        <div className="flex">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex-1 flex flex-col items-center py-2 px-3 ${
                  currentView === item.id
                    ? 'text-primary'
                    : 'text-textSecondary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.name}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-16 md:pb-0">
        {children}
      </main>
    </div>
  )
}