import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-accent py-20 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">About Us</h1>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-pastel text-left">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Our Story</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            RiseHer was born from a simple but powerful realization during a school visit in 2023. We saw bright, ambitious girls who were holding themselves back—not because they lacked talent, but because they lacked a safe environment and proper guidance. We realized that technology could be the bridge. We set out to create a platform that acts as a digital guardian and a mentor, all in one.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            To empower young girls globally by providing 24/7 safety, world-class mentorship, and real-world education through accessible technology.
          </p>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <h3 className="font-bold text-gray-800 mb-4">Want to help build a safer future?</h3>
            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-secondary transition-colors">
              Contact Us / Join the Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
