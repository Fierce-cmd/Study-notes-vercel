
import React from 'react';

export interface Note {
  id: string;
  title: string;
  subject: string;
  description: string;
  fileSize: string;
  downloadUrl: string;
  tags: string[];
  createdAt: number;
  downloads: number;
}

export interface PYQ {
  id: string;
  subject: string;
  semester: string;
  year: string;
  examType: 'MidSem' | 'EndSem';
  description: string;
  price: number;
  isPurchased?: boolean;
  pdfUrl: string;
}

export interface Notice {
  id: string;
  headline: string;
  content: string;
  priority: 'Standard' | 'High';
  status: 'Active' | 'Inactive';
  createdAt: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  // Updated from string to React.ReactNode to support Lucide icons used in constants.tsx
  icon?: React.ReactNode;
  color?: string;
}

export interface Log {
  id: string;
  identity: string;
  assetRedeemed: string;
  timestamp: number;
}

export interface PurchaseRecord {
  id: string;
  itemId: string;
  itemName: string;
  email: string;
  amount: number;
  timestamp: number;
  status: 'PENDING' | 'COMPLETED' | 'VERIFIED' | 'BLOCKED';
  gateway: string;
}

export interface StoreContextType {
  notes: Note[];
  pyqs: PYQ[];
  subjects: Subject[];
  notices: Notice[];
  purchases: PurchaseRecord[];
  logs: Log[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'downloads'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  addPYQ: (pyq: Omit<PYQ, 'id'>) => void;
  updatePYQ: (id: string, pyq: Partial<PYQ>) => void;
  deletePYQ: (id: string) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  deleteSubject: (id: string) => void;
  addNotice: (notice: Omit<Notice, 'id' | 'createdAt'>) => void;
  deleteNotice: (id: string) => void;
  buyPYQ: (id: string, email: string) => void;
  recordDownload: (assetName: string) => void;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}
