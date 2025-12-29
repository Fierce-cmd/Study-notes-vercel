
import React from 'react';
import { 
  Database, 
  Binary, 
  Cpu, 
  Terminal, 
  Code2, 
  Hash,
  Layout,
  Layers,
  FileText
} from 'lucide-react';
import { Subject, Note, PYQ } from './types';

export const SUBJECTS: Subject[] = [
  // Added missing code property to fix Subject interface error
  { id: 'ds', name: 'Discrete Structure', code: 'DIS', icon: <Binary className="w-6 h-6" />, color: 'bg-purple-500/20' },
  // Added missing code property to fix Subject interface error
  { id: 'dst', name: 'Data Structures', code: 'DSA', icon: <Database className="w-6 h-6" />, color: 'bg-blue-500/20' },
  // Added missing code property to fix Subject interface error
  { id: 'dsy', name: 'Digital Systems', code: 'DS', icon: <Cpu className="w-6 h-6" />, color: 'bg-red-500/20' },
  // Added missing code property to fix Subject interface error
  { id: 'oop', name: 'OOPM', code: 'OOPM', icon: <Code2 className="w-6 h-6" />, color: 'bg-orange-500/20' },
  // Added missing code property to fix Subject interface error
  { id: 'eees', name: 'EEES', code: 'EEES', icon: <Layers className="w-6 h-6" />, color: 'bg-green-500/20' },
];

export const MOCK_NOTES: Note[] = [
  {
    id: '1',
    title: 'Unit 2 - Linked Lists',
    subject: 'Data Structures',
    description: 'Singly, doubly, and circular linked lists implementation and operations.',
    fileSize: '1.2 MB',
    downloadUrl: '#',
    tags: ['SLL', 'DLL', 'CLL'],
    createdAt: 1715000000000,
    // Added missing downloads property to fix Note interface error
    downloads: 0
  },
  {
    id: '2',
    title: 'Unit 1 - Set Theory',
    subject: 'Discrete Structure',
    description: 'Foundations of sets, operations, and Venn diagrams.',
    fileSize: '0.8 MB',
    downloadUrl: '#',
    tags: ['Sets', 'Relations'],
    createdAt: 1715000000000,
    // Added missing downloads property to fix Note interface error
    downloads: 0
  },
  {
    id: '3',
    title: 'Normalization in DBMS',
    subject: 'Data Structures',
    description: 'Deep dive into 1NF, 2NF, 3NF and BCNF.',
    fileSize: '2.1 MB',
    downloadUrl: '#',
    tags: ['DBMS', 'SQL'],
    createdAt: 1715000000000,
    // Added missing downloads property to fix Note interface error
    downloads: 0
  }
];

export const MOCK_PYQS: PYQ[] = [
  {
    id: 'p1',
    subject: 'Discrete Structures',
    semester: '3rd Sem',
    year: '2023',
    examType: 'EndSem',
    description: 'Complete solutions for DS end semester exam 2023.',
    price: 9,
    // Added missing pdfUrl property to fix PYQ interface error
    pdfUrl: 'https://drive.google.com'
  },
  {
    id: 'p2',
    subject: 'Digital Systems',
    semester: '3rd Sem',
    year: '2023',
    examType: 'EndSem',
    description: 'Detailed solutions for Digital Systems end semester exam 2023.',
    price: 9,
    // Added missing pdfUrl property to fix PYQ interface error
    pdfUrl: 'https://drive.google.com'
  }
];
