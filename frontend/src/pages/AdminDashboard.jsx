import React, { useEffect, useState } from 'react';
import { ShieldAlert, Users, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { io } from 'socket.io-client';
import { API_URL } from '../config';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function AdminDashboard({ token }) {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/sos`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAlerts(data))
      .catch(err => console.error(err));

    const socket = io(API_URL, {
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });
    
    const handleAlert = (newAlert) => setAlerts(prev => [newAlert, ...prev]);
    const handleStatusUpdate = ({ id, status }) => setAlerts(prev => prev.map(a => a.id == id ? { ...a, status } : a));

    socket.on('sos_alert', handleAlert);
    socket.on('sos_status_update', handleStatusUpdate);

    return () => {
      socket.off('sos_alert', handleAlert);
      socket.off('sos_status_update', handleStatusUpdate);
      socket.disconnect();
    };
  }, [token]);

  const handleStatusChange = async (id, status) => {
    try {
      await fetch(`${API_URL}/api/sos/${id}/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status })
      });
    } catch (err) {
      console.error("Failed to update status");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-3">
          <ShieldAlert className="text-red-500" size={36} />
          Safety Operations Center
        </h1>
        <p className="text-slate-500 mt-2">Real-time monitoring of SOS alerts across the platform.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col h-[600px] z-0">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center z-10">
            <h2 className="font-bold text-slate-700 text-lg">Active Emergency Map</h2>
          </div>
          <div className="flex-grow">
            <MapContainer center={[39.8283, -98.5795]} zoom={4} style={{ height: '100%', width: '100%', zIndex: 0 }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              {alerts.map(alert => {
                if (alert.location === 'Location Denied' || !alert.location) return null;
                const [lat, lng] = alert.location.split(',').map(Number);
                if (isNaN(lat) || isNaN(lng)) return null;
                return (
                  <Marker key={alert.id} position={[lat, lng]}>
                    <Popup>
                      <strong>SOS Alert ({alert.status})</strong><br/>
                      User: {alert.user_name || alert.user_id}<br/>
                      Time: {new Date(alert.timestamp).toLocaleTimeString()}
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col h-[600px]">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <h2 className="font-bold text-slate-700 text-lg">Alert Log</h2>
            <span className="bg-red-100 text-red-700 font-bold px-3 py-1 rounded-full text-sm flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              {alerts.length} Total
            </span>
          </div>
          
          <div className="divide-y divide-slate-100 overflow-y-auto flex-grow">
            {alerts.length === 0 ? (
              <div className="p-8 text-center text-slate-500">No alerts found.</div>
            ) : (
              alerts.map(alert => (
                <div key={alert.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-100 p-3 rounded-2xl text-red-600 shrink-0">
                      <ShieldAlert size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-lg">SOS Triggered</h3>
                        <span className={`text-xs font-bold px-2 py-1 rounded-md ${alert.status === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {alert.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 mt-2 text-sm text-slate-600">
                        <span className="flex items-center gap-1"><MapPin size={16} className="text-slate-400" /> {alert.location}</span>
                        <span className="flex items-center gap-1"><Users size={16} className="text-slate-400" /> {alert.user_name || 'User ' + alert.user_id}</span>
                        <span className="flex items-center gap-1"><Clock size={16} className="text-slate-400" /> {new Date(alert.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  {alert.status !== 'RESOLVED' && (
                    <button 
                      onClick={() => handleStatusChange(alert.id, 'RESOLVED')}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-xl font-bold transition-colors w-full xl:w-auto whitespace-nowrap"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
