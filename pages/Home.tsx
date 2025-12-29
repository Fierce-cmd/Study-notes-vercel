
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  BadgeIndianRupee, 
  CheckCircle2, 
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { SUBJECTS } from '../constants';

export const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-32 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full -z-10"></div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-300 mb-8">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          <span>B.Tech CSE 3rd Semester Materials</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 gradient-text">
          Free Notes & <br /> PYQ Solutions
        </h1>
        <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed">
          Access comprehensive study materials for your 3rd semester. Free notes for all subjects and affordable PYQ solutions starting at just ₹9.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/notes" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center space-x-2">
            <span>View Free Notes</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
          <Link to="/pyqs" className="w-full sm:w-auto px-8 py-4 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-500 transition-all border border-purple-500/50 flex items-center justify-center space-x-2">
            <ShoppingBag className="w-4 h-4" />
            <span>Buy PYQ Solutions</span>
          </Link>
        </div>
      </section>

      {/* Stats/Quick Features */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
        <div className="glass-card p-8 rounded-3xl flex items-center space-x-6">
          <div className="w-12 h-12 bg-yellow-500/20 text-yellow-500 rounded-2xl flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Instant Access</h3>
            <p className="text-gray-500 text-sm">Download immediately after purchase</p>
          </div>
        </div>
        <div className="glass-card p-8 rounded-3xl flex items-center space-x-6">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-500 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Secure Payments</h3>
            <p className="text-gray-500 text-sm">Encrypted transactions via Stripe</p>
          </div>
        </div>
        <div className="glass-card p-8 rounded-3xl flex items-center space-x-6">
          <div className="w-12 h-12 bg-purple-500/20 text-purple-500 rounded-2xl flex items-center justify-center">
            <BadgeIndianRupee className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Affordable</h3>
            <p className="text-gray-500 text-sm">PYQ solutions starting at ₹9</p>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="max-w-6xl mx-auto px-4 mb-32">
        <div className="text-center mb-16">
          <span className="text-purple-400 font-bold uppercase tracking-widest text-xs">Curriculum</span>
          <h2 className="text-4xl font-bold mt-2">3rd Semester Subjects</h2>
          <p className="text-gray-500 mt-4">Expertly crafted notes and step-by-step PYQ solutions for all core subjects</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {SUBJECTS.map((subject) => (
            <div key={subject.id} className="glass-card p-6 rounded-3xl text-center hover:scale-105 transition-transform cursor-pointer group">
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center ${subject.color} group-hover:bg-purple-500 transition-colors`}>
                {subject.icon}
              </div>
              <h3 className="font-bold text-sm">{subject.name}</h3>
              <p className="text-gray-500 text-[10px] mt-1">LEARN MORE →</p>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Promo */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
        <div className="glass-card p-10 rounded-[40px] border-l-4 border-l-purple-600">
          <span className="bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Free Forever</span>
          <h2 className="text-3xl font-extrabold mt-6 mb-4">Master Your Basics <br /> with Study Notes</h2>
          <p className="text-gray-400 mb-8">Deep-dive into every topic with our comprehensive notes. Download high-quality PDFs and study anywhere, anytime.</p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              <span>All Subjects Covered</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              <span>Clean and Minimal UI</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-purple-500" />
              <span>PDF Ready for Print</span>
            </li>
          </ul>
          <Link to="/notes" className="inline-flex items-center space-x-2 text-purple-400 font-bold hover:translate-x-1 transition-transform">
            <span>Get Free Notes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="glass-card p-10 rounded-[40px] bg-gradient-to-br from-indigo-900/20 to-purple-900/10">
          <span className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Exam Ready</span>
          <h2 className="text-3xl font-extrabold mt-6 mb-4">Ace Exams with <br /> PYQ Solutions</h2>
          <p className="text-gray-400 mb-8">Don't just study, study smart. Get step-by-step solutions to previous year questions and understand the pattern.</p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              <span>Past 5 Years Papers</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              <span>Exam Tips & Tricks</span>
            </li>
            <li className="flex items-center space-x-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              <span>Lowest Price Guaranteed</span>
            </li>
          </ul>
          <Link to="/pyqs" className="inline-flex items-center space-x-2 text-indigo-400 font-bold hover:translate-x-1 transition-transform">
            <span>Buy PYQ Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials Placeholder */}
      <section className="max-w-6xl mx-auto px-4 text-center mb-32">
         <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Loved by Students</h2>
          <p className="text-gray-500">Join 500+ students who use StudyVerse daily</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[1, 2, 3].map(i => (
             <div key={i} className="glass-card p-8 rounded-3xl text-left">
               <div className="flex items-center space-x-4 mb-4">
                 <div className="w-10 h-10 rounded-full bg-purple-600/50"></div>
                 <div>
                   <h4 className="font-bold text-sm">Student Name</h4>
                   <p className="text-[10px] text-gray-500">B.Tech 3rd Sem</p>
                 </div>
               </div>
               <p className="text-gray-400 text-sm italic leading-relaxed">
                 "StudyVerse made my exam prep so much easier. The notes are clean and the PYQ solutions are spot on!"
               </p>
             </div>
           ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 mb-20">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 p-16 rounded-[48px] text-center shadow-2xl shadow-purple-600/20">
          <h2 className="text-4xl font-extrabold mb-6">Ready to Shine?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Join hundreds of students who are already using StudyVerse to excel in their B.Tech journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-100 transition-all">
              Start For Free
            </button>
            <button className="px-10 py-4 bg-white/10 text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm">
              Explore PYQs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
