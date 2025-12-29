
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Note, PYQ, PurchaseRecord, StoreContextType, Subject, Notice, Log } from '../types';
import { MOCK_NOTES, MOCK_PYQS } from '../constants';

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_SUBJECTS: Subject[] = [
  { id: '1', name: 'Data Structures', code: 'DSA' },
  { id: '2', name: 'Digital Systems', code: 'DS' },
  { id: '3', name: 'Discrete Structure', code: 'DIS' },
  { id: '4', name: 'EEES', code: 'EEES' },
  { id: '5', name: 'OOPM', code: 'OOPM' },
];

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('studyverse_notes_v2');
    return saved ? JSON.parse(saved) : MOCK_NOTES.map(n => ({ ...n, downloads: Math.floor(Math.random() * 50) }));
  });

  const [pyqs, setPyqs] = useState<PYQ[]>(() => {
    const saved = localStorage.getItem('studyverse_pyqs_v2');
    return saved ? JSON.parse(saved) : MOCK_PYQS.map(p => ({ ...p, pdfUrl: 'https://drive.google.com' }));
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('studyverse_subjects');
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('studyverse_notices');
    return saved ? JSON.parse(saved) : [{ id: '1', headline: 'Welcome', content: 'StudyVerse is live!', priority: 'Standard', status: 'Active', createdAt: Date.now() }];
  });

  const [purchases, setPurchases] = useState<PurchaseRecord[]>(() => {
    const saved = localStorage.getItem('studyverse_purchases_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState<Log[]>(() => {
    const saved = localStorage.getItem('studyverse_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('studyverse_notes_v2', JSON.stringify(notes));
    localStorage.setItem('studyverse_pyqs_v2', JSON.stringify(pyqs));
    localStorage.setItem('studyverse_subjects', JSON.stringify(subjects));
    localStorage.setItem('studyverse_notices', JSON.stringify(notices));
    localStorage.setItem('studyverse_purchases_v2', JSON.stringify(purchases));
    localStorage.setItem('studyverse_logs', JSON.stringify(logs));
  }, [notes, pyqs, subjects, notices, purchases, logs]);

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'downloads'>) => {
    const newNote: Note = {
      ...noteData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      downloads: 0
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const updateNote = (id: string, noteData: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...noteData } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const addPYQ = (pyqData: Omit<PYQ, 'id'>) => {
    const newPYQ: PYQ = {
      ...pyqData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setPyqs(prev => [newPYQ, ...prev]);
  };

  const updatePYQ = (id: string, pyqData: Partial<PYQ>) => {
    setPyqs(prev => prev.map(p => p.id === id ? { ...p, ...pyqData } : p));
  };

  const deletePYQ = (id: string) => {
    setPyqs(prev => prev.filter(p => p.id !== id));
  };

  const addSubject = (subData: Omit<Subject, 'id'>) => {
    const newSub: Subject = { ...subData, id: Math.random().toString(36).substr(2, 9) };
    setSubjects(prev => [...prev, newSub]);
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  };

  const addNotice = (noticeData: Omit<Notice, 'id' | 'createdAt'>) => {
    const newNotice: Notice = { ...noticeData, id: Math.random().toString(36).substr(2, 9), createdAt: Date.now() };
    setNotices(prev => [newNotice, ...prev]);
  };

  const deleteNotice = (id: string) => {
    setNotices(prev => prev.filter(n => n.id !== id));
  };

  const buyPYQ = (id: string, email: string) => {
    const pyq = pyqs.find(p => p.id === id);
    if (!pyq) return;
    const newPurchase: PurchaseRecord = {
      id: Math.random().toString(36).substr(2, 9),
      itemId: id,
      itemName: `${pyq.subject} ${pyq.examType} ${pyq.year}`,
      email,
      amount: pyq.price,
      timestamp: Date.now(),
      status: 'PENDING',
      gateway: 'RAZORPAY'
    };
    setPurchases(prev => [newPurchase, ...prev]);
    setPyqs(prev => prev.map(p => p.id === id ? { ...p, isPurchased: true } : p));
  };

  const recordDownload = (assetName: string) => {
    const newLog: Log = {
      id: Math.random().toString(36).substr(2, 9),
      identity: 'typical',
      assetRedeemed: assetName,
      timestamp: Date.now()
    };
    setLogs(prev => [newLog, ...prev]);
    // Also increment download counter for notes if matching
    setNotes(prev => prev.map(n => n.title === assetName ? { ...n, downloads: n.downloads + 1 } : n));
  };

  return (
    <StoreContext.Provider value={{ 
      notes, pyqs, subjects, notices, purchases, logs,
      addNote, updateNote, deleteNote,
      addPYQ, updatePYQ, deletePYQ,
      addSubject, deleteSubject,
      addNotice, deleteNotice,
      buyPYQ, recordDownload
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};
