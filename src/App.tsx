import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import { Layout } from './components/Layout';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (username: string, password: string) => {
    // Simple authentication - in a real app, this would be more secure
    if (username && password) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return <Layout onLogout={handleLogout} />;
}

export default App;