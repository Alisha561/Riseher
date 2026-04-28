import React from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ShieldAlert, LogOut, Shield } from 'lucide-react';
import { API_URL } from '../config';

export default function Navbar({ currentUser, token, onLogout }) {
  const triggerSOS = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

    toast.loading('Acquiring location...', { id: 'sos' });
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const locationStr = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        
        fetch(`${API_URL}/api/sos`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ location: locationStr })
        })
        .then(res => res.json())
        .then(data => {
          toast.success('🚨 SOS Alert Sent! Help is on the way.', { id: 'sos', duration: 6000 });
        })
        .catch(err => {
          toast.error('Failed to send SOS', { id: 'sos' });
        });
      },
      async (error) => {
        try {
          await fetch(`${API_URL}/api/sos`, {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ location: 'Location Denied' })
          });
          toast.success('🚨 SOS Alert Sent without location.', { id: 'sos' });
        } catch (err) {
          toast.error('Failed to send SOS', { id: 'sos' });
        }
      }
    );
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
            R
          </div>
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600 hidden sm:block">
            RiseHer
          </h1>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 border-r border-slate-200 pr-4">
            <Link to="/" className="text-slate-600 hover:text-brand-600 font-bold transition-colors">Home</Link>
            {currentUser.email === 'admin@riseher.com' && (
              <Link to="/admin" className="flex items-center gap-1 text-red-600 hover:text-red-700 font-bold transition-colors">
                <Shield size={18} /> Admin
              </Link>
            )}
            <div className="text-right ml-4 border-l border-slate-200 pl-4">
              <p className="text-sm font-bold text-slate-800">Welcome, {currentUser.name}</p>
              <button onClick={onLogout} className="flex items-center justify-end gap-1 text-xs text-slate-500 hover:text-brand-600 font-medium transition-colors mt-0.5">
                <LogOut size={12} /> Sign Out
              </button>
            </div>
          </div>
          
          <button 
            onClick={triggerSOS}
            className="group relative bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-red-500/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full"></span>
            <ShieldAlert size={20} className="relative z-10 animate-pulse-slow" />
            <span className="relative z-10 tracking-wide">QUICK SOS</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
