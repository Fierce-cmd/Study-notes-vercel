
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, HelpCircle, User, LayoutDashboard, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center group-hover:bg-purple-500 transition-colors">
            <span className="font-bold text-white">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight">StudyVerse</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link 
            to="/notes" 
            className={`flex items-center space-x-1 hover:text-purple-400 transition-colors ${isActive('/notes') ? 'text-purple-400 font-bold' : 'text-gray-400'}`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Notes</span>
          </Link>
          <Link 
            to="/pyqs" 
            className={`flex items-center space-x-1 hover:text-purple-400 transition-colors ${isActive('/pyqs') ? 'text-purple-400 font-bold' : 'text-gray-400'}`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>PYQs</span>
          </Link>
          
          {isAuthenticated ? (
            <Link 
              to="/admin" 
              className={`flex items-center space-x-1 px-4 py-1.5 rounded-full ${isActive('/admin') ? 'bg-purple-600 text-white' : 'bg-white text-black'} font-semibold hover:opacity-90 transition-all`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link 
              to="/login" 
              className={`flex items-center space-x-1 px-4 py-1.5 rounded-full bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 transition-all text-sm font-bold`}
            >
              <LogIn className="w-4 h-4" />
              <span>Admin Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
