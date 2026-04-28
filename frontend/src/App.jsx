import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import FloatingSOS from './components/FloatingSOS';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setCurrentUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (data) => {
    localStorage.setItem('user', JSON.stringify(data.user));
    localStorage.setItem('token', data.token);
    setCurrentUser(data.user);
    setToken(data.token);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setCurrentUser(null);
    setToken(null);
    navigate('/login');
  };

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-200">
      <Toaster position="top-center" toastOptions={{ duration: 4000, style: { fontWeight: 'bold' } }} />
      {currentUser && <Navbar currentUser={currentUser} token={token} onLogout={handleLogout} />}
      {currentUser && currentUser.role !== 'ADMIN' && <FloatingSOS />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={
            !currentUser ? <AuthPage onLogin={handleLogin} /> : <Navigate to="/" />
          } />
          <Route path="/" element={
            currentUser ? <Dashboard currentUser={currentUser} token={token} /> : <Navigate to="/login" />
          } />
          <Route path="/admin" element={
            currentUser?.role === 'ADMIN' ? <AdminDashboard token={token} /> : <Navigate to="/" />
          } />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
