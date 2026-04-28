import React from 'react';

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-accent py-20 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">How It Works</h1>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-pastel text-left space-y-8">
          <div className="flex gap-4 items-start">
            <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Sign Up Securely</h3>
              <p className="text-gray-600">Create your private profile as a student, mentor, or NGO partner.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Choose Your Support Path</h3>
              <p className="text-gray-600">Navigate to SOS for emergencies, the Mentorship Bridge for guidance, or the Knowledge Hub for learning.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Get Instant Help or Guidance</h3>
              <p className="text-gray-600">Connect with local authorities instantly, chat with mentors via video, or complete certified courses—all in one place.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
