import React, { useState } from 'react';
import './App.css';
import LandingPage from './components/LandingPage';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import { Toaster } from './components/ui/toaster';
import { AuthProvider, useAuth } from './context/AuthContext';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'auth', 'dashboard'
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('signup'); // 'signup' or 'signin'

  const handleGetStarted = () => {
    setAuthMode('signup');
    setCurrentView('auth');
  };

  const handleSignIn = () => {
    setAuthMode('signin');
    setCurrentView('auth');
  };

  const handleAuthSuccess = () => {
    // Mock user data for demo
    setUser({
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      subscription: 'free_trial'
    });
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleUpgrade = () => {
    // Mock upgrade - in real app this would redirect to payment
    alert('Upgrade functionality would redirect to payment processing.');
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentView('landing');
  };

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
          user={user}
          onUpgrade={handleUpgrade}
          onSignOut={handleSignOut} 
        />
      )}
      <Toaster />
    </div>
  );
}

export default App;