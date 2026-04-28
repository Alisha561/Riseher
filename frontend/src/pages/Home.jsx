import React from 'react';
import { ArrowRight, BookOpen, HeartHandshake, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            <div className="inline-block bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full mb-6">
              Empowering Girls Worldwide 🌟
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              From Classroom to Code <br className="hidden md:block"/>
              <span className="gradient-text">Building a Safer Future.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              RiseHer is your digital guardian and mentorship platform. We provide 24/7 safety, career mentorship, and real-world education to help you thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/features" className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-full font-semibold transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-2">
                Join Now <ArrowRight size={20} />
              </Link>
              <button className="bg-white hover:bg-gray-50 text-primary border border-pastel px-8 py-4 rounded-full font-semibold transition-all shadow-sm">
                Get Help
              </button>
            </div>
          </div>
          
          <div className="relative">
            {/* The image will be loaded from public/images once we copy it */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="/hero_girl.png" 
              alt="Girl learning on laptop" 
              className="rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'; }}
            />
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Why RiseHer Exists</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Every day, millions of young girls face challenges—from physical safety concerns to a lack of access to digital skills and mentorship. Our founder witnessed this firsthand during a school visit where bright minds were held back by fear and lack of guidance. 
            </p>
            <p className="text-xl font-medium text-primary">
              We decided to build a bridge. A platform that not only protects but empowers.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Features */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Three core pillars designed to protect, guide, and educate.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-pastel hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-500 mb-6 group-hover:scale-110 transition-transform">
                <ShieldAlert size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">SOS Emergency Mode</h3>
              <p className="text-gray-500 mb-6">One-tap alert system with live location sharing connected instantly to police and your family.</p>
              <Link to="/features" className="text-primary font-semibold flex items-center gap-2">Learn more <ArrowRight size={16}/></Link>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-pastel hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <HeartHandshake size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Mentorship Bridge</h3>
              <p className="text-gray-500 mb-6">Book 1-on-1 sessions with psychologists and career experts via chat or secure video calls.</p>
              <Link to="/features" className="text-primary font-semibold flex items-center gap-2">Learn more <ArrowRight size={16}/></Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-pastel hover:shadow-xl transition-shadow group">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-500 mb-6 group-hover:scale-110 transition-transform">
                <BookOpen size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Knowledge Hub</h3>
              <p className="text-gray-500 mb-6">Interactive courses on financial literacy, self-defense, and digital skills to build your future.</p>
              <Link to="/features" className="text-primary font-semibold flex items-center gap-2">Learn more <ArrowRight size={16}/></Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-5"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to join the movement?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">Whether you want to learn, seek guidance, or become a mentor to inspire the next generation.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-primary/30 transition-all">
              Become a Member
            </button>
            <button className="bg-white text-primary border border-primary hover:bg-primary/5 px-8 py-4 rounded-full font-bold transition-all">
              Become a Mentor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
