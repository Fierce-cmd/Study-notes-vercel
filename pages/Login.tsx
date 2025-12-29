
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, ShieldAlert } from 'lucide-react';

export const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin');
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="glass-card w-full max-w-md p-10 rounded-[40px] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-indigo-600"></div>
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-600/20 text-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-purple-500/20">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black mb-2">Admin Portal</h2>
          <p className="text-gray-500 text-sm">Enter password to access dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 px-1">Security Key</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-white/5 border ${error ? 'border-red-500' : 'border-white/10'} rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-center tracking-[0.5em] font-bold`}
            />
          </div>

          {error && (
            <div className="flex items-center space-x-2 text-red-400 text-xs font-bold bg-red-400/10 p-3 rounded-xl border border-red-400/20 animate-in shake duration-300">
              <ShieldAlert className="w-4 h-4" />
              <span>Invalid security credentials. Try again.</span>
            </div>
          )}

          <button 
            type="submit"
            className="w-full py-4 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5 uppercase tracking-widest text-sm"
          >
            Authenticate
          </button>
        </form>

        <p className="text-center text-[10px] text-gray-600 mt-8 font-medium">
          Note: Simulated password is <code className="text-purple-400 bg-purple-400/5 px-1 rounded">admin123</code>
        </p>
      </div>
    </div>
  );
};
