
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, TrendingDown, FileBox, DownloadCloud, BellRing,
  CreditCard, Search, LogOut, Plus, Trash2, X, Upload,
  LayoutGrid, BookOpen, HelpCircle, Users, Settings, Shield,
  Eye, Edit3, Globe, Activity, History, DollarSign, Lock, AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Note, PYQ, Subject, Notice } from '../types';

type Tab = 'DASHBOARD' | 'NOTES' | 'PYQ' | 'SUBJECTS' | 'NOTICES' | 'REVENUE' | 'DOWNLOADS' | 'PAYMENTS' | 'SECURITY';

export const Admin: React.FC = () => {
  const { 
    notes, pyqs, subjects, notices, purchases, logs,
    addNote, updateNote, deleteNote,
    addPYQ, updatePYQ, deletePYQ,
    addSubject, deleteSubject,
    addNotice, deleteNotice
  } = useStore();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<Tab>('DASHBOARD');
  const [showModal, setShowModal] = useState<'CREATE_NOTE' | 'EDIT_NOTE' | 'CREATE_PYQ' | 'EDIT_PYQ' | 'CREATE_SUBJECT' | 'CREATE_NOTICE' | 'DELETE_CONFIRM' | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Form States
  const [noteForm, setNoteForm] = useState<any>({ title: '', subject: '', description: '', fileSize: '1.5 MB', tags: '', downloadUrl: '' });
  const [pyqForm, setPyqForm] = useState<any>({ subject: '', title: '', year: '2025', examType: 'MidSem', price: 9, pdfUrl: '' });
  const [subjectForm, setSubjectForm] = useState({ name: '', code: '' });
  const [noticeForm, setNoticeForm] = useState({ headline: '', content: '', priority: 'Standard' as any, visibility: 'Active' as any });

  const stats = useMemo(() => {
    const totalRev = purchases.reduce((s, p) => s + p.amount, 0);
    const totalDowns = logs.length;
    return [
      { label: 'Revenue', value: `₹${totalRev}`, change: '+14%', isPositive: true, icon: <DollarSign className="w-5 h-5" />, color: 'text-emerald-400' },
      { label: 'Total Files', value: notes.length + pyqs.length, change: '+2%', isPositive: true, icon: <FileBox className="w-5 h-5" />, color: 'text-blue-400' },
      { label: 'Total Downloads', value: totalDowns, change: '+24%', isPositive: true, icon: <DownloadCloud className="w-5 h-5" />, color: 'text-indigo-400' },
      { label: 'Active Notices', value: notices.filter(n => n.status === 'Active').length, change: 'Live', isPositive: true, icon: <BellRing className="w-5 h-5" />, color: 'text-yellow-400' },
    ];
  }, [notes, pyqs, notices, purchases, logs]);

  const chartData = useMemo(() => [
    { name: 'Tue', revenue: 0, downloads: 0 },
    { name: 'Wed', revenue: 0, downloads: 0 },
    { name: 'Thu', revenue: 15, downloads: 2 },
    { name: 'Fri', revenue: 10, downloads: 1 },
    { name: 'Sat', revenue: 25, downloads: 5 },
    { name: 'Sun', revenue: 40, downloads: 8 },
    { name: 'Mon', revenue: 45, downloads: 12 },
  ], []);

  const handleLogout = () => { logout(); navigate('/login'); };

  const openEditNote = (note: Note) => {
    setSelectedItem(note);
    setNoteForm({ ...note, tags: note.tags.join(', ') });
    setShowModal('EDIT_NOTE');
  };

  const openEditPYQ = (pyq: PYQ) => {
    setSelectedItem(pyq);
    setPyqForm({ ...pyq });
    setShowModal('EDIT_PYQ');
  };

  const confirmDelete = (item: any, type: 'note' | 'pyq' | 'subject') => {
    setSelectedItem({ ...item, itemType: type });
    setShowModal('DELETE_CONFIRM');
  };

  const handleDeleteAction = () => {
    if (selectedItem.itemType === 'note') deleteNote(selectedItem.id);
    if (selectedItem.itemType === 'pyq') deletePYQ(selectedItem.id);
    if (selectedItem.itemType === 'subject') deleteSubject(selectedItem.id);
    setShowModal(null);
  };

  const submitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...noteForm, tags: noteForm.tags.split(',').map((t: string) => t.trim()) };
    if (showModal === 'CREATE_NOTE') addNote(data);
    else updateNote(selectedItem.id, data);
    setShowModal(null);
  };

  const submitPYQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (showModal === 'CREATE_PYQ') addPYQ(pyqForm);
    else updatePYQ(selectedItem.id, pyqForm);
    setShowModal(null);
  };

  const renderTabContent = () => {
    switch(activeTab) {
      case 'DASHBOARD':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Chart */}
              <div className="lg:col-span-2 glass-card p-8 rounded-[40px] border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold">Revenue vs Downloads</h3>
                    <p className="text-xs text-gray-500 mt-1">Activity in the last 7 days</p>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2"><div className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_#8b5cf6]"></div><span className="text-[10px] font-bold text-gray-400 uppercase">Revenue</span></div>
                    <div className="flex items-center space-x-2"><div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div><span className="text-[10px] font-bold text-gray-400 uppercase">Downloads</span></div>
                  </div>
                </div>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f1f23" />
                      <XAxis dataKey="name" stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis stroke="#52525b" fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #333', borderRadius: '16px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      <Area type="monotone" dataKey="downloads" stroke="#6366f1" strokeWidth={3} fillOpacity={0} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              {/* Recent Purchases */}
              <div className="glass-card p-8 rounded-[40px] border border-white/5 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold">Recent Purchases</h3>
                </div>
                <div className="space-y-4 overflow-y-auto custom-scrollbar flex-grow max-h-[250px] pr-2">
                  {purchases.length > 0 ? purchases.slice(0, 5).map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">P</div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-gray-300 truncate max-w-[120px]">{p.email}</span>
                          <span className="text-[8px] text-gray-500 font-bold uppercase">{new Date(p.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded ${p.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {p.status}
                      </span>
                    </div>
                  )) : <p className="text-center text-gray-600 text-xs py-10">No recent sales</p>}
                </div>
                <button onClick={() => setActiveTab('REVENUE')} className="w-full mt-6 py-3 bg-white/5 text-[10px] font-black uppercase tracking-widest text-gray-400 rounded-xl hover:bg-white/10 transition-colors">View All Ledger</button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-card p-8 rounded-[40px] border border-white/5">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Subject Popularity</h4>
                <div className="flex items-end justify-between h-32 space-x-4">
                  <div className="w-full bg-purple-600/20 rounded-t-lg h-[40%] group relative cursor-help">
                    <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/20 transition-all rounded-t-lg"></div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-600">DSA</span>
                  </div>
                  <div className="w-full bg-purple-600 rounded-t-lg h-[90%] shadow-[0_0_20px_#8b5cf633]">
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-600">DS</span>
                  </div>
                  <div className="w-full bg-purple-600/40 rounded-t-lg h-[65%]">
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-600">DIS</span>
                  </div>
                </div>
              </div>
              <div className="glass-card p-8 rounded-[40px] border border-white/5">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Resource Allocation</h4>
                <div className="space-y-5">
                  {[
                    { label: 'Notes', val: notes.length, max: 20, color: 'bg-purple-500' },
                    { label: 'PYQs', val: pyqs.length, max: 20, color: 'bg-indigo-500' },
                    { label: 'Subjects', val: subjects.length, max: 10, color: 'bg-emerald-500' },
                  ].map(r => (
                    <div key={r.label}>
                      <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-1">
                        <span className="uppercase tracking-widest">{r.label}</span>
                        <span>{r.val}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className={`${r.color} h-full rounded-full`} style={{ width: `${(r.val/r.max)*100}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card p-8 rounded-[40px] border border-white/5 flex flex-col justify-center text-center">
                 <div>
                    <span className="text-3xl font-black text-purple-400">4.2%</span>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mt-2">Conversion</p>
                 </div>
                 <div className="w-full h-px bg-white/5 my-8"></div>
                 <div>
                    <span className="text-3xl font-black text-indigo-400">₹12.5</span>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mt-2">Avg Ticket</p>
                 </div>
              </div>
            </div>
          </div>
        );
      case 'NOTES':
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-black tracking-tight">Academic Arsenal</h2>
                <p className="text-gray-500 font-medium text-sm mt-1">Manage and deploy study materials <span className="ml-2 px-2 py-0.5 bg-purple-600/10 text-purple-400 rounded-full text-[10px] font-bold">{notes.length} Files</span></p>
              </div>
              <button onClick={() => { setNoteForm({ title: '', subject: subjects[0]?.name || '', description: '', fileSize: '1.5 MB', tags: '', downloadUrl: '' }); setShowModal('CREATE_NOTE'); }} className="flex items-center space-x-2 px-6 py-3 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5">
                <Plus className="w-5 h-5" />
                <span>Deploy Note</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notes.map(note => (
                <div key={note.id} className="glass-card p-6 rounded-[32px] border border-white/5 group hover:border-purple-500/30 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-purple-600/10 text-purple-400 rounded-xl flex items-center justify-center border border-purple-500/10"><BookOpen className="w-5 h-5" /></div>
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => openEditNote(note)} className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 rounded-lg"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => confirmDelete(note, 'note')} className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-1 truncate">{note.title}</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{note.subject}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <DownloadCloud className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">{note.downloads} Downloads</span>
                    </div>
                    <span className="text-[10px] font-bold text-gray-600">{note.fileSize}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'PYQ':
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-black tracking-tight">Strategic Solutions</h2>
                <p className="text-gray-500 font-medium text-sm mt-1">Exam patterns and solved papers <span className="ml-2 px-2 py-0.5 bg-indigo-600/10 text-indigo-400 rounded-full text-[10px] font-bold">{pyqs.length} Assets</span></p>
              </div>
              <button onClick={() => { setPyqForm({ subject: subjects[0]?.name || '', title: '', year: '2025', examType: 'MidSem', price: 9, pdfUrl: '' }); setShowModal('CREATE_PYQ'); }} className="flex items-center space-x-2 px-6 py-3 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5">
                <Plus className="w-5 h-5" />
                <span>Deploy Solution</span>
              </button>
            </div>
            <div className="space-y-4">
              {pyqs.map(pyq => (
                <div key={pyq.id} className="glass-card p-6 rounded-[32px] border border-white/5 flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                  <div className="flex items-center space-x-6">
                    <div className="w-14 h-14 bg-indigo-600/10 text-indigo-400 rounded-2xl flex items-center justify-center border border-indigo-500/10"><HelpCircle className="w-7 h-7" /></div>
                    <div>
                      <h3 className="text-xl font-bold">{pyq.subject} {pyq.examType} {pyq.year}</h3>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-[10px] font-black text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded uppercase tracking-tighter">{pyq.year}</span>
                        <span className="text-[10px] font-black text-gray-500 bg-white/5 px-2 py-0.5 rounded uppercase tracking-tighter">₹{pyq.price}</span>
                        <span className="text-[10px] font-black text-gray-500 bg-white/5 px-2 py-0.5 rounded uppercase tracking-tighter">{pyq.examType}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={() => openEditPYQ(pyq)} className="p-3 bg-white/5 hover:bg-white/10 text-gray-400 rounded-xl"><Edit3 className="w-5 h-5" /></button>
                    <button onClick={() => confirmDelete(pyq, 'pyq')} className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'SUBJECTS':
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-4xl font-black tracking-tight">Subject Catalog</h2>
                <p className="text-gray-500 font-medium text-sm mt-1">Define curriculum structure <span className="ml-2 px-2 py-0.5 bg-emerald-600/10 text-emerald-400 rounded-full text-[10px] font-bold">{subjects.length} Subjects</span></p>
              </div>
              <button onClick={() => { setSubjectForm({ name: '', code: '' }); setShowModal('CREATE_SUBJECT'); }} className="flex items-center space-x-2 px-6 py-3 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5">
                <Plus className="w-5 h-5" />
                <span>Add Subject</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {subjects.map(sub => (
                <div key={sub.id} className="glass-card p-8 rounded-[40px] border border-white/5 text-center relative group">
                  <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={() => confirmDelete(sub, 'subject')} className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="w-16 h-16 bg-white/5 text-gray-400 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/5"><LayoutGrid className="w-8 h-8" /></div>
                  <h3 className="text-xl font-bold mb-1">{sub.name}</h3>
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{sub.code}</p>
                  <div className="mt-8 flex items-center justify-center space-x-6 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                    <div className="flex flex-col"><span>Resources</span><span className="text-white mt-1">1</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'REVENUE':
        return (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-4xl font-black tracking-tight">Ledger History</h2>
              <p className="text-gray-500 font-medium text-sm mt-1">Audit trail of all financial transactions <span className="ml-2 px-2 py-0.5 bg-indigo-600/10 text-indigo-400 rounded-full text-[10px] font-bold">{purchases.length} Logs</span></p>
            </div>
            <div className="glass-card rounded-[40px] border border-white/5 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <th className="px-8 py-6">Customer</th>
                    <th className="px-8 py-6">Asset</th>
                    <th className="px-8 py-6">Identifiers</th>
                    <th className="px-8 py-6">Status</th>
                    <th className="px-8 py-6">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {purchases.map(p => (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-white/5 text-gray-400 flex items-center justify-center text-[10px] font-black uppercase">P</div>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-300">{p.email}</span>
                            <span className="text-[8px] text-gray-600 font-black uppercase">{new Date(p.timestamp).toLocaleTimeString()}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-xs font-medium text-gray-400">{p.itemName}</td>
                      <td className="px-8 py-6 text-[10px] font-black text-gray-600 uppercase tracking-widest">--- <br/> {p.gateway}</td>
                      <td className="px-8 py-6">
                        <span className={`text-[9px] font-black px-3 py-1 rounded-full border ${p.status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'}`}>
                          {p.status === 'VERIFIED' ? 'VERIFIED' : 'IN REVIEW'}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-bold text-emerald-400">₹{p.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return <div className="text-center py-20 text-gray-600 font-bold uppercase tracking-widest">Component coming soon in next release...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] p-6 lg:p-12 custom-scrollbar">
      {/* Header */}
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-purple-600/20 text-purple-400 rounded-[24px] flex items-center justify-center border border-purple-500/30 shadow-[0_0_30px_#8b5cf633]"><LayoutGrid className="w-8 h-8" /></div>
            <div>
              <h1 className="text-5xl font-black tracking-tighter">Admin Console</h1>
              <p className="text-gray-500 font-bold text-sm flex items-center space-x-2 mt-1 uppercase tracking-widest"><Activity className="w-3.5 h-3.5" /> <span>Real-time Platform Management</span></p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-purple-400 transition-colors" />
              <input type="text" placeholder="Universal Search..." className="bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-6 text-sm w-full lg:w-80 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-medium" />
            </div>
            <button onClick={handleLogout} className="flex items-center space-x-2 px-6 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-gray-400 font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"><LogOut className="w-4 h-4" /> <span>Logout</span></button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-8 rounded-[40px] border border-white/5 relative group overflow-hidden">
               <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-purple-600/5 blur-[40px] rounded-full transition-all group-hover:bg-purple-600/10"></div>
               <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 bg-white/5 rounded-2xl border border-white/5 transition-all group-hover:border-purple-500/20 ${stat.color}`}>{stat.icon}</div>
                  <div className="flex items-center space-x-1 font-bold text-[10px] text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/10">
                     <TrendingUp className="w-3 h-3" />
                     <span>{stat.change}</span>
                  </div>
               </div>
               <h3 className="text-4xl font-black mb-1">{stat.value}</h3>
               <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 bg-white/5 p-1.5 rounded-[24px] border border-white/5 mb-16 w-max max-w-full overflow-x-auto custom-scrollbar no-scrollbar">
          {[
            { id: 'DASHBOARD', icon: <LayoutGrid className="w-4 h-4" /> },
            { id: 'NOTES', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'PYQ', icon: <HelpCircle className="w-4 h-4" /> },
            { id: 'SUBJECTS', icon: <LayoutGrid className="w-4 h-4" /> },
            { id: 'NOTICES', icon: <BellRing className="w-4 h-4" /> },
            { id: 'REVENUE', icon: <DollarSign className="w-4 h-4" /> },
            { id: 'DOWNLOADS', icon: <DownloadCloud className="w-4 h-4" /> },
            { id: 'PAYMENTS', icon: <CreditCard className="w-4 h-4" /> },
            { id: 'SECURITY', icon: <Shield className="w-4 h-4" /> },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center space-x-2.5 px-6 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-purple-600 text-white shadow-[0_10px_30px_#8b5cf64d]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
            >
              {tab.icon}
              <span>{tab.id}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[500px]">
          {renderTabContent()}
        </div>
      </div>

      {/* Modals */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowModal(null)}></div>
          
          <div className="relative glass-card w-full max-w-2xl p-12 rounded-[56px] border border-white/10 shadow-[0_30px_100px_#000] animate-in zoom-in-95 duration-200 overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-4xl font-black tracking-tight uppercase">
                {showModal.startsWith('CREATE') ? `Create ${showModal.split('_')[1]}` : showModal.startsWith('EDIT') ? `Edit ${showModal.split('_')[1]}` : 'Confirm Action'}
              </h2>
              <button onClick={() => setShowModal(null)} className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all"><X className="w-6 h-6" /></button>
            </div>

            {/* Note Form */}
            {(showModal === 'CREATE_NOTE' || showModal === 'EDIT_NOTE') && (
              <form onSubmit={submitNote} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Subject Focus</label>
                    <select value={noteForm.subject} onChange={e => setNoteForm({...noteForm, subject: e.target.value})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none appearance-none">
                      {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Designation</label>
                    <input type="text" value={noteForm.title} onChange={e => setNoteForm({...noteForm, title: e.target.value})} placeholder="e.g. Unit 1: Foundations" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Detailed Context</label>
                  <textarea value={noteForm.description} onChange={e => setNoteForm({...noteForm, description: e.target.value})} placeholder="Summary of the resource..." className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none h-24" required></textarea>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">PDF Asset Link</label>
                  <input type="url" value={noteForm.downloadUrl} onChange={e => setNoteForm({...noteForm, downloadUrl: e.target.value})} placeholder="Supabase/Cloud Link" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                </div>
                <button type="submit" className="w-full py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-3xl hover:bg-gray-200 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)]">Launch Resource</button>
              </form>
            )}

            {/* PYQ Form */}
            {(showModal === 'CREATE_PYQ' || showModal === 'EDIT_PYQ') && (
              <form onSubmit={submitPYQ} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Subject</label>
                    <select value={pyqForm.subject} onChange={e => setPyqForm({...pyqForm, subject: e.target.value})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none appearance-none">
                      {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Title</label>
                    <input type="text" value={pyqForm.title} onChange={e => setPyqForm({...pyqForm, title: e.target.value})} placeholder="2023 Solved Paper" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Year</label>
                    <input type="number" value={pyqForm.year} onChange={e => setPyqForm({...pyqForm, year: e.target.value})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Phase</label>
                    <select value={pyqForm.examType} onChange={e => setPyqForm({...pyqForm, examType: e.target.value as any})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none appearance-none">
                      <option value="MidSem">Mid Sem</option>
                      <option value="EndSem">End Sem</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Price (INR)</label>
                    <input type="number" value={pyqForm.price} onChange={e => setPyqForm({...pyqForm, price: Number(e.target.value)})} className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">PDF Line</label>
                    <input type="url" value={pyqForm.pdfUrl} onChange={e => setPyqForm({...pyqForm, pdfUrl: e.target.value})} placeholder="https://drive.google.com" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                  </div>
                </div>
                <button type="submit" className="w-full py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-3xl hover:bg-gray-200 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)]">Deploy Solution</button>
              </form>
            )}

            {/* Subject Form */}
            {showModal === 'CREATE_SUBJECT' && (
              <form onSubmit={e => { e.preventDefault(); addSubject(subjectForm); setShowModal(null); }} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Full Name</label>
                  <input type="text" value={subjectForm.name} onChange={e => setSubjectForm({...subjectForm, name: e.target.value})} placeholder="Discrete Structures" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-1">Subject Code</label>
                  <input type="text" value={subjectForm.code} onChange={e => setSubjectForm({...subjectForm, code: e.target.value})} placeholder="DS101" className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-purple-500 outline-none" required />
                </div>
                <button type="submit" className="w-full py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-3xl hover:bg-gray-200 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)]">Create Subject</button>
              </form>
            )}

            {/* Delete Confirm */}
            {showModal === 'DELETE_CONFIRM' && (
              <div className="text-center">
                 <div className="w-20 h-20 bg-red-500/10 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-500/10 animate-pulse"><AlertCircle className="w-10 h-10" /></div>
                 <h3 className="text-3xl font-black mb-4">Confirm Deletion</h3>
                 <p className="text-gray-500 text-lg mb-12 max-w-sm mx-auto">Are you sure you want to delete <span className="text-white font-bold">"{selectedItem?.title || selectedItem?.name}"</span>? This action cannot be undone.</p>
                 <div className="grid grid-cols-2 gap-6">
                    <button onClick={() => setShowModal(null)} className="py-5 bg-white/5 text-gray-400 font-black uppercase tracking-widest text-sm rounded-3xl hover:bg-white/10 transition-all">Cancel</button>
                    <button onClick={handleDeleteAction} className="py-5 bg-red-600 text-white font-black uppercase tracking-widest text-sm rounded-3xl hover:bg-red-500 transition-all shadow-[0_20px_40px_rgba(239,68,68,0.2)]">Confirm Delete</button>
                 </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
