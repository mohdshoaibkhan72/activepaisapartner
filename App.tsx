import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { CreateCase } from './views/CreateCase';
import { Tracking } from './views/Tracking';
import { Payouts } from './views/Payouts';
import { Profile } from './views/Profile';
import { Support } from './views/Support';
import { Knowledge } from './views/Knowledge';
import { APP_NAME } from './constants';
import { Button, Input, Card } from './components/ui';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'PARTNER' | 'ADMIN'>('PARTNER');
  const [activeView, setActiveView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);

  // Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
    }, 800);
  };

  const renderView = () => {
    switch(activeView) {
      case 'dashboard': return <Dashboard />;
      case 'new-case': return <CreateCase onSuccess={() => setActiveView('tracking')} />;
      case 'tracking': return <Tracking onNavigate={setActiveView} />;
      case 'payouts': return <Payouts />;
      case 'support': return <Support />;
      case 'knowledge': return <Knowledge />;
      case 'profile': return <Profile />;
      default: return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
           <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-800 rounded-xl flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                A
              </div>
           </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to {APP_NAME}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Partner Portal for Authorized DSAs
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <Card className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              <Input label="Partner ID / Email" type="text" placeholder="AP-XXXX" required />
              <Input label="Password" type="password" required />

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-purple-600 hover:text-purple-500">
                    Forgot your password?
                  </a>
                </div>
              </div>

              <div>
                <Button 
                   type="submit" 
                   className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-900 hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                   disabled={isLoading}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </div>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">
                    New Partner?
                  </span>
                </div>
              </div>

              <div className="mt-6 text-center">
                 <a href="#" className="text-blue-600 hover:text-blue-500 font-medium">Register as a Partner</a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      activeView={activeView} 
      onNavigate={setActiveView} 
      userRole={userRole}
      onLogout={() => setIsAuthenticated(false)}
    >
      {renderView()}
    </Layout>
  );
};

export default App;