import React, { useState } from 'react';
import { AlertTriangle, X, MapPin } from 'lucide-react';
import { API_URL } from '../config';

const FloatingSOS = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isActive, setIsActive] = useState(false);

  const handleTrigger = () => {
    setIsOpen(true);
    // Simulate countdown or immediate trigger
    let count = 5;
    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count <= 0) {
        clearInterval(timer);
        setIsActive(true);
        triggerBackendSOS();
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setIsOpen(false);
    setIsActive(false);
    setCountdown(5);
  };

  const triggerBackendSOS = async () => {
    const token = localStorage.getItem('token');
    
    const sendSOS = async (locationStr) => {
      try {
        await fetch(`${API_URL}/api/sos`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ location: locationStr })
        });
        console.log("SOS Alert Sent!");
      } catch (e) {
        console.error("SOS Failed:", e);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          sendSOS(`${position.coords.latitude},${position.coords.longitude}`);
        },
        (error) => {
          sendSOS('Location Denied');
        }
      );
    } else {
      sendSOS('Location Not Supported');
    }
  };

  return (
    <>
      <button 
        onClick={handleTrigger}
        className="fixed bottom-6 right-6 z-50 bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-2xl shadow-red-500/50 flex items-center justify-center transition-transform hover:scale-110 active:scale-95 animate-pulse"
      >
        <AlertTriangle size={32} />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center relative shadow-2xl animate-in zoom-in duration-300">
            {!isActive ? (
              <>
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl font-bold text-red-500">{countdown}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Triggering SOS</h2>
                <p className="text-gray-500 mb-8">Alerting local authorities and emergency contacts in...</p>
                <button 
                  onClick={cancelSOS}
                  className="w-full py-4 rounded-xl font-bold text-white bg-gray-800 hover:bg-gray-900 transition-colors"
                >
                  CANCEL
                </button>
              </>
            ) : (
              <>
                <button onClick={cancelSOS} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800">
                  <X size={24} />
                </button>
                <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/30">
                  <AlertTriangle size={48} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-red-500 mb-2">SOS ACTIVATED</h2>
                <p className="text-gray-600 mb-6">Your live location has been shared. Help is on the way.</p>
                <div className="bg-red-50 text-red-800 p-4 rounded-xl flex items-center gap-3 text-left">
                  <MapPin className="shrink-0" />
                  <span className="text-sm font-medium">Tracking location live...</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingSOS;
