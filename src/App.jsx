import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Session from './pages/Session'
import Analytics from './pages/Analytics'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onStartSession={() => setCurrentView('session')} />
      case 'session':
        return <Session onEndSession={() => setCurrentView('dashboard')} />
      case 'analytics':
        return <Analytics />
      default:
        return <Dashboard onStartSession={() => setCurrentView('session')} />
    }
  }

  return (
    <AppProvider>
      <AppShell currentView={currentView} onNavigate={setCurrentView}>
        {renderView()}
      </AppShell>
    </AppProvider>
  )
}

export default App