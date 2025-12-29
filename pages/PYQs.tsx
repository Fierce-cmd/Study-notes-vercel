
import React, { useState } from 'react';
import { Search, Filter, ShoppingBag, Download, CheckCircle2 } from 'lucide-react';
import { SUBJECTS } from '../constants';
import { useStore } from '../context/StoreContext';

export const PYQs: React.FC = () => {
  const { pyqs, buyPYQ } = useStore();
  const [activeSubject, setActiveSubject] = useState('All');
  const [isPurchasing, setIsPurchasing] = useState<string | null>(null);

  const filteredPYQs = pyqs.filter(pyq => 
    activeSubject === 'All' || pyq.subject === activeSubject
  );

  const handlePurchase = (id: string) => {
    setIsPurchasing(id);
    // Simulate a short processing time
    setTimeout(() => {
      buyPYQ(id, 'user@example.com');
      setIsPurchasing(null);
      alert('Purchase successful! You can now download the solutions.');
    }, 1500);
  };

  const handleDownload = (pyq: any) => {
    const content = `PYQ Solutions: ${pyq.subject} ${pyq.year}\nType: ${pyq.examType}\n\nThis is a simulated high-quality solution PDF.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pyq.subject.replace(/\s+/g, '_')}_${pyq.year}_Solutions.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12">
        <span className="text-purple-400 font-bold uppercase tracking-widest text-xs">Exam Ready Solutions</span>
        <h1 className="text-4xl font-extrabold mt-2 mb-4">Expert PYQ Solutions</h1>
        <p className="text-gray-500 max-w-2xl">Step-by-step solutions for previous year questions. Master the exam pattern and boost your confidence for just ₹9.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-3">
          <div className="glass-card p-6 rounded-[32px] sticky top-24 border border-white/5 shadow-2xl shadow-black/50">
            <h3 className="font-bold mb-6 flex items-center space-x-2 text-sm uppercase tracking-wider text-gray-400">
              <Filter className="w-4 h-4 text-purple-500" />
              <span>Filter Solutions</span>
            </h3>
            <div className="space-y-1">
              <button 
                onClick={() => setActiveSubject('All')}
                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all text-sm ${activeSubject === 'All' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 font-bold' : 'text-gray-400 hover:bg-white/5'}`}
              >
                All Content
              </button>
              {SUBJECTS.map(sub => (
                <button 
                  key={sub.id}
                  onClick={() => setActiveSubject(sub.name)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-all text-sm ${activeSubject === sub.name ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 font-bold' : 'text-gray-400 hover:bg-white/5'}`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
            
            <div className="mt-10 p-4 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
               <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-tighter mb-2">Student Deal</p>
               <p className="text-xs text-gray-300 leading-relaxed font-medium">Unlock full semester solutions pack for just ₹49</p>
               <button className="mt-3 w-full py-2 bg-indigo-600 rounded-lg text-[10px] font-bold uppercase hover:bg-indigo-500 transition-colors">Upgrade Now</button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPYQs.map(pyq => (
            <div key={pyq.id} className="glass-card overflow-hidden rounded-[40px] flex flex-col hover:border-purple-500/50 transition-all group border border-white/5 relative">
              <div className="p-8 pb-0">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 rounded-2xl flex items-center justify-center font-bold text-xs flex-col">
                    <span>{pyq.semester.split(' ')[0]}</span>
                    <span>{pyq.semester.split(' ')[1]}</span>
                  </div>
                  <span className={`px-3 py-1 text-[10px] rounded-full border uppercase font-bold tracking-widest ${pyq.isPurchased ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-white/5 text-gray-500 border-white/10'}`}>
                    {pyq.isPurchased ? 'Unlocked' : pyq.examType}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                  {pyq.subject} <br /> {pyq.examType} {pyq.year}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {pyq.description}
                </p>
                
                <div className="bg-white/5 rounded-2xl p-5 mb-8 border border-white/5">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block mb-3">Solution Coverage</span>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>Full Step-by-Step Logic</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span>Diagrams Included</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-auto p-8 pt-0">
                {pyq.isPurchased ? (
                  <button 
                    onClick={() => handleDownload(pyq)}
                    className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-green-600/20 transition-all"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download PDF</span>
                  </button>
                ) : (
                  <button 
                    disabled={isPurchasing === pyq.id}
                    onClick={() => handlePurchase(pyq.id)}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-indigo-600/20 transition-all disabled:opacity-50"
                  >
                    {isPurchasing === pyq.id ? (
                      <span className="animate-pulse">Processing...</span>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>Buy Solutions (₹{pyq.price})</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
