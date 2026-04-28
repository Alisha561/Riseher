import React from 'react';

const Impact = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Our Impact</h1>
        <p className="text-xl text-gray-600 mb-12">Numbers that tell a story of empowerment and safety.</p>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 bg-pastel rounded-3xl">
            <h2 className="text-5xl font-extrabold text-primary mb-2">10k+</h2>
            <p className="font-medium text-gray-800">Girls Protected</p>
          </div>
          <div className="p-8 bg-pastel rounded-3xl">
            <h2 className="text-5xl font-extrabold text-primary mb-2">5,000</h2>
            <p className="font-medium text-gray-800">Mentorship Hours</p>
          </div>
          <div className="p-8 bg-pastel rounded-3xl">
            <h2 className="text-5xl font-extrabold text-primary mb-2">50+</h2>
            <p className="font-medium text-gray-800">NGO Partners</p>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 italic text-lg text-gray-600">
          "RiseHer gave me the courage to pursue computer science. My mentor guided me through every doubt, and I always feel safe knowing the SOS feature is in my pocket." <br/>
          <span className="block mt-4 font-bold text-gray-900">— Sarah J., Student</span>
        </div>
      </div>
    </div>
  );
};

export default Impact;
