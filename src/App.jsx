import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Phones from './pages/Phones';
import Sales from './pages/Sales';
import Login from './pages/Login';

// Simple auth check
const isAuthenticated = () => {
  return localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('authToken');
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" />;
};

// Navigation Component
function Navigation() {
  const location = useLocation();
  
  // Don't show nav on login page
  if (location.pathname === '/login') return null;

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('authToken');
    window.location.href = '/login';
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center">
              <span className="mr-2">📱</span>
              Magazin CRM
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className={`${
                location.pathname === '/' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } font-medium transition-colors pb-1`}
            >
              Dashboard
            </Link>
            <Link 
              to="/phones" 
              className={`${
                location.pathname === '/phones' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } font-medium transition-colors pb-1`}
            >
              Kirim
            </Link>
            <Link 
              to="/sales" 
              className={`${
                location.pathname === '/sales' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
              } font-medium transition-colors pb-1`}
            >
              Sotuv
            </Link>
            <button
              onClick={handleLogout}
              className="text-gray-700 hover:text-red-600 font-medium transition-colors flex items-center"
            >
              <span className="mr-1">🚪</span>
              Chiqish
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/phones" 
              element={
                <ProtectedRoute>
                  <Phones />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/sales" 
              element={
                <ProtectedRoute>
                  <Sales />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;