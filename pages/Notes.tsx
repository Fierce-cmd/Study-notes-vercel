
import React, { useState } from 'react';
import { Search, Filter, Download, BookOpen, ExternalLink, FileText, Eye } from 'lucide-react';
import { SUBJECTS } from '../constants';
import { useStore } from '../context/StoreContext';

export const Notes: React.FC = () => {
  const { notes, recordDownload } = useStore();
  const [activeSubject, setActiveSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = notes.filter(note => {
    const matchesSubject = activeSubject === 'All' || note.subject === activeSubject;
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          note.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleViewNotes = (note: any) => {
    recordDownload(note.title);
    if (note.downloadUrl && note.downloadUrl !== '#') {
      window.open(note.downloadUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('The link for this note is currently being processed by the admin. Please check back later!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-12">
        <span className="text-purple-400 font-bold uppercase tracking-widest text-xs">Academic Excellence</span>
        <h1 className="text-4xl font-extrabold mt-2 mb-4">Curated Study Notes</h1>
        <p className="text-gray-500 max-w-2xl">High-quality, comprehensive notes for B.Tech CSE 3rd semester. Designed for clarity and quick revision.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-3 space-y-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search titles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          <div>
            <h3 className="font-bold mb-4 flex items-center space-x-2 text-sm uppercase tracking-wider text-gray-400">
              <Filter className="w-4 h-4" />
              <span>Subjects</span>
            </h3>
            <div className="space-y-1">
              <button 
                onClick={() => setActiveSubject('All')}
                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all text-sm ${activeSubject === 'All' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20 font-bold' : 'text-gray-400 hover:bg-white/5'}`}
              >
                All Subjects
              </button>
              {SUBJECTS.map(sub => (
                <button 
                  key={sub.id}
                  onClick={() => setActiveSubject(sub.name)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-all text-sm ${activeSubject === sub.name ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20 font-bold' : 'text-gray-400 hover:bg-white/5'}`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 space-y-6">
          {filteredNotes.length > 0 ? (
            filteredNotes.map(note => (
              <div key={note.id} className="glass-card p-8 rounded-[32px] hover:border-purple-500/50 transition-all group border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-purple-600/5 blur-xl group-hover:bg-purple-600/10 transition-all"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-purple-600/10 text-purple-400 border border-purple-500/20 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-purple-600/20 transition-colors">
                      <FileText className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-500/10 px-2 py-0.5 rounded">{note.subject}</span>
                        <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase">{note.fileSize}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{note.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{note.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {note.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-500 border border-white/5 uppercase font-medium">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex md:flex-col gap-3 shrink-0">
                    <button 
                      onClick={() => handleViewNotes(note)}
                      className="flex-1 md:flex-none px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Notes</span>
                    </button>
                    <button className="flex-1 md:flex-none px-6 py-3 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center justify-center space-x-2">
                      <ExternalLink className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 bg-white/5 rounded-[40px] border border-dashed border-white/10 flex flex-col items-center">
              <BookOpen className="w-12 h-12 text-gray-600 mb-4" />
              <p className="text-gray-400 font-medium">No notes found matching your criteria.</p>
              <button 
                onClick={() => {setActiveSubject('All'); setSearchQuery('');}}
                className="mt-4 text-purple-400 text-sm font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
