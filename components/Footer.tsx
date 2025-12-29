
import React from 'react';
import { Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/5 py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">S</span>
            </div>
            <span className="text-xl font-bold tracking-tight">StudyVerse</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your one-stop destination for B.Tech CSE 3rd semester study materials. 
            We provide everything you need to ace your exams.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-purple-400">Free Notes</a></li>
            <li><a href="#" className="hover:text-purple-400">PYQ Solutions</a></li>
            <li><a href="#" className="hover:text-purple-400">Admin Access</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Subjects</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-purple-400">Discrete Structure</a></li>
            <li><a href="#" className="hover:text-purple-400">Data Structures</a></li>
            <li><a href="#" className="hover:text-purple-400">Digital Systems</a></li>
            <li><a href="#" className="hover:text-purple-400">OOPM</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Connect With Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-all">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs text-gray-500">
        <p>© 2024 StudyVerse. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
