import React, { useState, useEffect } from 'react';
import { User, Observation } from './types';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import HseApp from './components/HseApp';
import AdminPanel from './components/AdminPanel';
import CompleteProfileScreen from './components/CompleteProfileScreen';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'hse_app' | 'admin_panel'>('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Theme initialization
    const storedTheme = localStorage.getItem('hse_theme') as 'light' | 'dark' | null;
    handleThemeChange(storedTheme || 'light');

    // User, session, and observation initialization
    try {
      const storedUsers = localStorage.getItem('hse_users');
      const sessionUser = localStorage.getItem('hse_session');
      const storedObservations = localStorage.getItem('hse_observations');
      
      let initialUsers: User[] = [];
      if (!storedUsers) {
        const adminUser: User = { 
          name: 'OMAR QASIM', 
          username: 'OMAR QASIM', 
          password: 'HSE998877',
          department: 'HSE Department',
          profilePicture: '',
          employeeId: 'SCOP-001',
          isProfileComplete: true, // Admin profile is complete by default
        };
        initialUsers = [adminUser];
        localStorage.setItem('hse_users', JSON.stringify(initialUsers));
      } else {
        initialUsers = JSON.parse(storedUsers);
      }
      setUsers(initialUsers);

      if (storedObservations) {
        setObservations(JSON.parse(storedObservations));
      }

      if (sessionUser) {
        const loggedInUser = JSON.parse(sessionUser);
        // Sync session user with latest from users list
        const fullUser = initialUsers.find(u => u.username === loggedInUser.username);
        setCurrentUser(fullUser || loggedInUser);
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('hse_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogin = (username: string, password_raw: string): boolean => {
    const user = users.find(u => u.username === username && u.password === password_raw);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('hse_session', JSON.stringify(user));
      setView('dashboard');
      return true;
    }
    return false;
  };

  const handleSignup = (username: string, password_raw: string): boolean => {
    if (users.some(u => u.username === username)) {
      return false; // Username already exists
    }
    
    const newUser: User = { 
        name: 'New User', // Placeholder name
        username, 
        password: password_raw,
        isProfileComplete: false, // Profile is not complete yet
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('hse_users', JSON.stringify(updatedUsers));
    
    // Log in the new user immediately to start profile completion
    setCurrentUser(newUser);
    localStorage.setItem('hse_session', JSON.stringify(newUser));
    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('hse_session');
  };

  const updateUser = (updatedUser: User) => {
    // Update the master list of users
    const updatedUsers = users.map(u => 
      u.username === updatedUser.username ? updatedUser : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('hse_users', JSON.stringify(updatedUsers));
    
    // Update the current session
    setCurrentUser(updatedUser);
    localStorage.setItem('hse_session', JSON.stringify(updatedUser));
  };
  
  const handleProfileCompletion = (profileData: User) => {
    const completedUser = {
      ...profileData,
      isProfileComplete: true,
    };
    updateUser(completedUser);
    // After completion, the app will re-render and show the dashboard.
  };

  const handleUpdateObservations = (newObservations: Observation[]) => {
    setObservations(newObservations);
    localStorage.setItem('hse_observations', JSON.stringify(newObservations));
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-200 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  // Application flow logic
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} onSignup={handleSignup} />;
  }

  if (!currentUser.isProfileComplete) {
    return <CompleteProfileScreen user={currentUser} onProfileComplete={handleProfileCompletion} />;
  }
  
  const renderCurrentView = () => {
    switch (view) {
      case 'hse_app':
        return (
          <HseApp 
            onBackToDashboard={() => setView('dashboard')}
            observations={observations}
            onUpdateObservations={handleUpdateObservations}
          />
        );
      case 'admin_panel':
        return <AdminPanel users={users} onBack={() => setView('dashboard')} />;
      case 'dashboard':
      default:
        return (
          <Dashboard 
            user={currentUser} 
            onLogout={handleLogout} 
            onShowHseApp={() => setView('hse_app')}
            onShowAdminPanel={() => setView('admin_panel')}
            theme={theme}
            onThemeChange={handleThemeChange}
            onUpdateUser={updateUser}
          />
        );
    }
  };

  return (
    <div className="h-screen w-full">
      {renderCurrentView()}
    </div>
  );
};

export default App;