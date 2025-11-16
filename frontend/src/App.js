import React, { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import UpgradeDialog from './components/UpgradeDialog';
import { Toaster } from './components/ui/toaster';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppContent() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'auth', 'dashboard'
  const [authMode, setAuthMode] = useState('signup'); // 'signup' or 'signin'
  const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false);
  const { isAuthenticated, loading } = useAuth();

  // Auto-redirect to dashboard if authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      setCurrentView('dashboard');
    } else if (!loading) {
      setCurrentView('landing');
    }
  }, [isAuthenticated, loading]);

  const handleGetStarted = () => {
    setAuthMode('signup');
    setCurrentView('auth');
  };

  const handleSignIn = () => {
    setAuthMode('signin');
    setCurrentView('auth');
  };

  const handleAuthSuccess = () => {
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleUpgrade = () => {
    setIsUpgradeDialogOpen(true);
  };

  const handleSignOut = () => {
    setCurrentView('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg flex items-center justify-center mx-auto mb-4">
            <div className="w-6 h-6 bg-white transform rotate-45 rounded-sm animate-pulse"></div>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {currentView === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />
      )}
      {currentView === 'auth' && (
        <AuthForm 
          onSuccess={handleAuthSuccess} 
          onBack={handleBackToLanding}
          initialMode={authMode}
        />
      )}
      {currentView === 'dashboard' && (
        <Dashboard 
          onUpgrade={handleUpgrade}
          onSignOut={handleSignOut} 
        />
      )}
      <UpgradeDialog 
        isOpen={isUpgradeDialogOpen}
        onClose={() => setIsUpgradeDialogOpen(false)}
      />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;