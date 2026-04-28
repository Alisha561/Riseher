import React from 'react';
import { Shield, Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-pastel mt-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="bg-primary p-2 rounded-full text-white">
              <Shield size={24} />
            </div>
            <span className="text-2xl font-bold gradient-text">RiseHer</span>
          </Link>
          <p className="text-gray-500 mb-6 leading-relaxed">
            From Classroom to Code – Building a Safer Future for Girls. A digital guardian and mentorship platform.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-800">Platform</h3>
          <ul className="space-y-3">
            <li><Link to="/features" className="text-gray-500 hover:text-primary transition-colors">Features</Link></li>
            <li><Link to="/how-it-works" className="text-gray-500 hover:text-primary transition-colors">How It Works</Link></li>
            <li><Link to="/impact" className="text-gray-500 hover:text-primary transition-colors">Our Impact</Link></li>
            <li><Link to="/about" className="text-gray-500 hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-800">Features</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">SOS Emergency</a></li>
            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Mentorship Bridge</a></li>
            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Knowledge Hub</a></li>
            <li><a href="#" className="text-gray-500 hover:text-primary transition-colors">Chatbot Assistant</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 text-gray-800">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-gray-500">
              <MapPin size={20} className="text-primary shrink-0" />
              <span>123 Innovation Drive, Tech City, TC 10010</span>
            </li>
            <li className="flex items-center gap-3 text-gray-500">
              <Phone size={20} className="text-primary shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3 text-gray-500">
              <Mail size={20} className="text-primary shrink-0" />
              <span>hello@riseher.org</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">© {new Date().getFullYear()} RiseHer Platform. All rights reserved.</p>
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-primary">Privacy Policy</a>
          <a href="#" className="hover:text-primary">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
