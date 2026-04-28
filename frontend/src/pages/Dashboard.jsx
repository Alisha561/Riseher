import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Calendar, X, BookOpen, Clock, MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_URL } from '../config';

export default function Dashboard({ currentUser, token }) {
  const [mentors, setMentors] = useState([]);
  const [resources, setResources] = useState([]);
  const [communityPosts, setCommunityPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [mentorSlots, setMentorSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  
  // Modal states
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/mentors`)
      .then(res => res.json())
      .then(data => setMentors(data))
      .catch(err => console.error(err));

    fetch(`${API_URL}/api/resources`)
      .then(res => res.json())
      .then(data => setResources(data))
      .catch(err => console.error(err));
      
    fetchPosts();
    fetchAppointments();
  }, []);

  const fetchAppointments = () => {
    fetch(`${API_URL}/api/appointments`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAppointments(data))
      .catch(err => console.error(err));
  };

  const handleMentorClick = (mentor) => {
    setSelectedMentor(mentor);
    fetch(`${API_URL}/api/mentor_slots/${mentor.id}`)
      .then(res => res.json())
      .then(data => setMentorSlots(data))
      .catch(err => console.error(err));
  };

  const fetchPosts = () => {
    fetch(`${API_URL}/api/community_posts`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setCommunityPosts(data))
      .catch(err => console.error(err));
  };

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      toast.error('Please select a slot');
      return;
    }

    const payload = {
      mentor_id: selectedMentor.id,
      slot_id: selectedSlot.id,
      date: `${selectedSlot.date} ${selectedSlot.start_time}`
    };

    fetch(`${API_URL}/api/appointments`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
      if (data.error) throw new Error(data.error);
      toast.success(`Session scheduled with ${selectedMentor.name}!`);
      setSelectedMentor(null);
      setSelectedSlot(null);
      fetchAppointments();
    })
    .catch(err => toast.error('Failed to schedule session'));
  };

  const handleCancelAppointment = (id) => {
    fetch(`${API_URL}/api/appointments/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(() => {
      toast.success('Appointment cancelled');
      fetchAppointments();
    })
    .catch(err => toast.error('Failed to cancel appointment'));
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    fetch(`${API_URL}/api/community_posts`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ content: newPost })
    })
    .then(res => res.json())
    .then(data => {
      if (data.error) throw new Error(data.error);
      toast.success('Post added to community!');
      setNewPost('');
      fetchPosts();
    })
    .catch(err => toast.error('Failed to add post'));
  };

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-10"
    >
      
      {/* Mentorship Section */}
      <section className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-600 font-bold text-xs uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-brand-500"></span> Expert Guidance
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">Mentorship Hub</h2>
            <p className="text-slate-500 mt-2 text-lg">Connect with experienced professionals for guidance and support.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map(mentor => (
            <div key={mentor.id} className="group bg-slate-50 rounded-3xl p-6 hover:bg-gradient-to-b hover:from-white hover:to-brand-50 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1 transition-all duration-300 border border-slate-200/60 flex flex-col h-full">
              <div className="flex items-center gap-5 mb-5">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-brand-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  {mentor.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-slate-900 leading-tight">{mentor.name}</h3>
                  <p className="text-sm font-medium text-brand-600 mt-1">{mentor.expertise}</p>
                </div>
              </div>
              <div className="flex-grow"></div>
              <button 
                onClick={() => handleMentorClick(mentor)}
                className="w-full bg-white text-slate-700 font-bold py-3 rounded-xl border border-slate-200 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-all duration-300 shadow-sm mt-4 flex justify-center items-center gap-2"
              >
                <Calendar size={18} /> View Slots
              </button>
            </div>
          ))}
        </div>

        {appointments.length > 0 && (
          <div className="mt-8 pt-8 border-t border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-4">My Upcoming Appointments</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {appointments.map(appt => (
                <div key={appt.id} className="bg-brand-50 rounded-xl p-4 border border-brand-100 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-brand-900">{appt.mentor_name}</h4>
                    <p className="text-sm text-brand-700">{new Date(appt.date).toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={() => handleCancelAppointment(appt.id)}
                    className="text-red-500 hover:text-red-700 bg-white p-2 rounded-full shadow-sm"
                    title="Cancel Appointment"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Knowledge Base Section */}
        <section className="lg:col-span-2 bg-slate-900 rounded-[2rem] shadow-2xl p-8 md:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-300 font-bold text-xs uppercase tracking-wider mb-3 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-400"></span> Learn & Grow
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white">Knowledge Base</h2>
            <p className="text-slate-400 mt-2">Curated resources designed to empower you with skills for safety and well-being.</p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map(resource => (
              <div key={resource.id} className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-7 hover:bg-slate-800 hover:border-brand-500/50 transition-all duration-300 flex flex-col h-full cursor-pointer"
                   onClick={() => setSelectedArticle(resource)}>
                <span className="inline-block self-start text-xs font-bold text-indigo-300 bg-indigo-900/50 px-3 py-1.5 rounded-lg mb-5 border border-indigo-700/50">
                  {resource.category}
                </span>
                <h3 className="font-bold text-xl mb-3 text-slate-100 group-hover:text-brand-300 transition-colors">
                  {resource.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-grow line-clamp-3">
                  {resource.content}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1"><Clock size={12}/> 5 min read</span>
                  <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition-all transform group-hover:translate-x-1">
                    &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Community Forum */}
        <section className="bg-white rounded-[2rem] shadow-xl p-8 border border-slate-100 flex flex-col h-[600px]">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs uppercase tracking-wider mb-2">
              <MessageSquare size={12} /> Community Hub
            </div>
            <h2 className="text-2xl font-black text-slate-800">Support Forum</h2>
          </div>
          
          <div className="flex-grow overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
            {communityPosts.length === 0 ? (
              <div className="text-center text-slate-400 mt-10">No posts yet. Be the first to share!</div>
            ) : (
              communityPosts.map(post => (
                <div key={post.id} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      {post.user_name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">{post.user_name}</h4>
                      <p className="text-xs text-slate-500">{new Date(post.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="text-slate-700 text-sm">{post.content}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handlePostSubmit} className="mt-auto flex gap-2">
            <input 
              type="text" 
              value={newPost}
              onChange={e => setNewPost(e.target.value)}
              placeholder="Share your thoughts..." 
              className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition-colors flex items-center justify-center">
              <Send size={18} />
            </button>
          </form>
        </section>
      </div>

      {/* Schedule Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-[100] p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative">
            <button 
              onClick={() => setSelectedMentor(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full"
            >
              <X size={20} />
            </button>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Book a Session</h3>
            <p className="text-slate-500 mb-6">Schedule time with <span className="font-bold text-brand-600">{selectedMentor.name}</span></p>
            
            <form onSubmit={handleSchedule}>
              <div className="mb-6">
                <label className="block text-sm font-bold text-slate-700 mb-3">Available Slots</label>
                {mentorSlots.length === 0 ? (
                  <p className="text-slate-500 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">No available slots at the moment.</p>
                ) : (
                  <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                    {mentorSlots.map(slot => (
                      <div 
                        key={slot.id} 
                        onClick={() => setSelectedSlot(slot)}
                        className={`cursor-pointer border p-3 rounded-xl text-center text-sm transition-all ${selectedSlot?.id === slot.id ? 'border-brand-500 bg-brand-50 text-brand-700 font-bold ring-2 ring-brand-500/20' : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50'}`}
                      >
                        <div className="font-medium text-slate-800">{new Date(slot.date).toLocaleDateString()}</div>
                        <div className="text-slate-500 mt-1">{slot.start_time} - {slot.end_time}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button 
                type="submit" 
                disabled={!selectedSlot}
                className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-500/30 transition-colors"
              >
                Confirm Appointment
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex justify-center items-center z-[100] p-4 md:p-8">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col relative overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full uppercase tracking-wider">
                {selectedArticle.category}
              </span>
              <button 
                onClick={() => setSelectedArticle(null)}
                className="text-slate-400 hover:text-slate-600 bg-white shadow-sm p-2 rounded-full border border-slate-200"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-8 overflow-y-auto prose prose-slate max-w-none">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                <BookOpen className="text-brand-500" size={32} />
                {selectedArticle.title}
              </h2>
              <div className="text-lg text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedArticle.content}
                <br/><br/>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.main>
  );
}
