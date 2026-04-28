import React from 'react';
import { ShieldAlert, MapPin, PhoneCall, Video, MessageSquare, Calendar, BookOpen, GraduationCap, TrendingUp, CheckCircle } from 'lucide-react';

const Features = () => {
  return (
    <div className="flex flex-col min-h-screen bg-accent">
      
      {/* Page Header */}
      <section className="pt-20 pb-16 bg-white border-b border-pastel text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Empowerment Toolkit</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Explore the tools designed to keep you safe, help you grow, and prepare you for a brilliant future.</p>
        </div>
      </section>

      {/* Feature 1: SOS */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-red-100 rounded-3xl transform -rotate-3 scale-105 -z-10"></div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-50">
              <div className="bg-red-50 text-red-500 w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <ShieldAlert size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Simulated Alert Interface</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                  <MapPin className="text-red-500" />
                  <div>
                    <p className="font-semibold text-gray-800">Live Location Tracking</p>
                    <p className="text-sm text-gray-500">Broadcasting to emergency contacts</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-4">
                  <PhoneCall className="text-red-500" />
                  <div>
                    <p className="font-semibold text-gray-800">Auto-Dial Authorities</p>
                    <p className="text-sm text-gray-500">Connecting to local police...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">SOS Emergency Mode</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Your safety is our absolute priority. With our one-tap SOS system, you are never alone. Whether you're walking home late or find yourself in an uncomfortable situation, help is just a button away.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Instantly share your live GPS location.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Send automated text alerts to your designated family members.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Direct bridge to local law enforcement.</li>
            </ul>
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-red-500/30">
              Set Up Emergency Contacts
            </button>
          </div>
        </div>
      </section>

      {/* Feature 2: Mentorship */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Mentorship Bridge</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Guidance can change the trajectory of a life. Connect with experienced professionals, psychologists, and career experts who understand your journey and are here to help you navigate it.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> 1-on-1 text chat and secure video consultations.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Book sessions that fit your schedule.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Verified mentors in tech, finance, and mental health.</li>
            </ul>
            <button className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-primary/30">
              Find a Mentor
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="/mentorship.png" 
              alt="Mentorship Session" 
              className="rounded-3xl shadow-xl w-full"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'; }}
            />
            {/* Overlay Elements */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-pastel flex items-center gap-4">
              <div className="bg-green-100 text-green-600 p-3 rounded-full"><Video size={24} /></div>
              <div>
                <p className="font-bold text-gray-800">Session Booked</p>
                <p className="text-xs text-gray-500">Tomorrow at 10:00 AM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Knowledge Hub */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-pastel">
              <div className="bg-blue-50 text-blue-500 p-3 rounded-xl inline-block mb-4"><TrendingUp /></div>
              <h4 className="font-bold text-gray-800 mb-2">Financial Literacy</h4>
              <p className="text-sm text-gray-500">Learn to manage, save, and invest your money.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-pastel mt-8">
              <div className="bg-purple-50 text-primary p-3 rounded-xl inline-block mb-4"><ShieldAlert /></div>
              <h4 className="font-bold text-gray-800 mb-2">Self-Defense</h4>
              <p className="text-sm text-gray-500">Basic physical and psychological defense tactics.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-pastel -mt-8">
              <div className="bg-pink-50 text-pink-500 p-3 rounded-xl inline-block mb-4"><GraduationCap /></div>
              <h4 className="font-bold text-gray-800 mb-2">Digital Skills</h4>
              <p className="text-sm text-gray-500">Coding, digital marketing, and staying safe online.</p>
            </div>
            <div className="bg-primary p-6 rounded-2xl shadow-sm text-white flex flex-col justify-center items-center text-center">
              <span className="text-3xl font-bold mb-2">50+</span>
              <span className="text-sm opacity-90">Free Courses Available</span>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Knowledge Hub</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Education is the most powerful weapon which you can use to change the world. Our interactive learning modules are specifically curated to address modern challenges.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Bite-sized, interactive lessons.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Gamified progress tracking and certificates.</li>
              <li className="flex items-center gap-3 text-gray-700"><CheckCircle className="text-green-500" size={20} /> Community forums for peer-to-peer learning.</li>
            </ul>
            <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg">
              Start Learning Free
            </button>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Features;
