import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Database, ShieldCheck, Globe } from 'lucide-react';
import { ARCHITECT_DATA } from '../../data/dummyData';

export function DatabaseDesignDiagram() {
  const [hoveredEntity, setHoveredEntity] = useState(null);
  const { users, books, loans } = ARCHITECT_DATA.entities;

  const EntityCard = ({ entity, id, delay = 0 }) => {
    const highlighted = hoveredEntity === id;
    return (
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -4, scale: 1.02 }}
        onMouseEnter={() => setHoveredEntity(id)}
        onMouseLeave={() => setHoveredEntity(null)}
        className={`w-full max-w-[205px] rounded-2xl bg-white border-2 px-5 py-4 text-center transition-all cursor-default ${
          highlighted
            ? 'border-violet-500 shadow-[0_14px_32px_-10px_rgba(139,92,246,0.42)]'
            : 'border-violet-300/90 shadow-xs'
        }`}
      >
        <div className="text-[15px] font-bold text-slate-900 pb-2 mb-2 border-b border-slate-100">
          {entity.name}
        </div>
        <ul className="space-y-1.5 text-[12.5px] text-slate-600">
          {entity.fields.map((field) => (
            <li
              key={field.name}
              className={`rounded-md px-2 py-0.5 transition-colors ${
                field.isFk && hoveredEntity === field.target
                  ? 'bg-violet-50 text-violet-700 font-semibold'
                  : ''
              }`}
              title={field.type}
            >
              {field.name}
            </li>
          ))}
        </ul>
      </motion.div>
    );
  };

  return (
    <div className="relative w-full py-4 sm:py-6 px-2 flex flex-col items-center justify-center min-h-[370px]">
      {/* Desktop ER Layout matching Screenshot 7 with animated relationship pulses */}
      <div className="w-full max-w-[560px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 justify-items-center">
          <EntityCard entity={users} id="users" delay={0.04} />
          <EntityCard entity={books} id="books" delay={0.12} />
        </div>

        {/* Clean Orthogonal Connectors with animated flowing dots */}
        <div className="hidden sm:block w-full h-14">
          <svg viewBox="0 0 560 56" className="w-full h-full overflow-visible">
            {/* Left elbow: users -> loans */}
            <path
              d="M 135 0 L 135 28 L 245 28 L 245 56"
              fill="none"
              stroke={hoveredEntity === 'users' || hoveredEntity === 'loans' ? '#7c3aed' : '#a78bfa'}
              strokeWidth={hoveredEntity === 'users' || hoveredEntity === 'loans' ? 2.4 : 1.7}
              className={hoveredEntity === 'users' || hoveredEntity === 'loans' ? 'animate-dash-flow' : ''}
            />
            <circle r="3.2" fill="#8b5cf6">
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                path="M 135 0 L 135 28 L 245 28 L 245 56"
              />
            </circle>

            {/* Right elbow: books -> loans */}
            <path
              d="M 425 0 L 425 28 L 315 28 L 315 56"
              fill="none"
              stroke={hoveredEntity === 'books' || hoveredEntity === 'loans' ? '#7c3aed' : '#a78bfa'}
              strokeWidth={hoveredEntity === 'books' || hoveredEntity === 'loans' ? 2.4 : 1.7}
              className={hoveredEntity === 'books' || hoveredEntity === 'loans' ? 'animate-dash-flow' : ''}
            />
            <circle r="3.2" fill="#8b5cf6">
              <animateMotion
                dur="2.4s"
                begin="1.2s"
                repeatCount="indefinite"
                path="M 425 0 L 425 28 L 315 28 L 315 56"
              />
            </circle>

            <text x="148" y="21" fontSize="10" fill="#7c3aed" fontWeight="600">
              1 : N
            </text>
            <text x="390" y="21" fontSize="10" fill="#7c3aed" fontWeight="600">
              1 : N
            </text>
          </svg>
        </div>

        <div className="flex justify-center mt-5 sm:mt-0">
          <EntityCard entity={loans} id="loans" delay={0.2} />
        </div>
      </div>

      <p className="text-[11.5px] text-slate-400 mt-5 text-center">
        Hover any Firestore collection to inspect relational references
      </p>
    </div>
  );
}

export function SystemArchitectureDiagram() {
  const tiers = [
    {
      title: 'Presentation Layer',
      tech: 'HTML, CSS, JavaScript Client',
      desc: 'Responsive student & librarian web interface for catalogue search and loan actions',
      icon: Globe,
      border: 'border-cyan-300',
      badge: 'bg-cyan-50 text-cyan-700',
    },
    {
      title: 'API & Access Control Layer',
      tech: 'Python with FastAPI (REST API)',
      desc: 'Validates inputs, enforces role checks (Student, Librarian, Admin), routes /books & /loans',
      icon: ShieldCheck,
      border: 'border-blue-300',
      badge: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Service & Business Logic Layer',
      tech: 'Modular Services (Accounts, Catalogue, Loans)',
      desc: 'Handles search indexing, copy availability rules, due dates, and return processing',
      icon: Server,
      border: 'border-violet-300',
      badge: 'bg-violet-50 text-violet-700',
    },
    {
      title: 'Data Persistence Layer',
      tech: 'Firebase Firestore',
      desc: 'Stores structured users, books, and loans collections with real-time consistency',
      icon: Database,
      border: 'border-emerald-300',
      badge: 'bg-emerald-50 text-emerald-700',
    },
  ];

  return (
    <div className="py-4 px-2 sm:px-4 space-y-2.5 min-h-[370px] flex flex-col justify-center">
      {tiers.map((tier, idx) => {
        const Icon = tier.icon;
        return (
          <React.Fragment key={tier.title}>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.09, duration: 0.32 }}
              whileHover={{ x: 4, scale: 1.01 }}
              className={`rounded-xl bg-white border-2 ${tier.border} px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start sm:items-center gap-3">
                <div className={`p-2 rounded-lg shrink-0 ${tier.badge}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-slate-900">{tier.title}</div>
                  <div className="text-xs text-slate-500">{tier.desc}</div>
                </div>
              </div>
              <span className={`self-start sm:self-center shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${tier.badge}`}>
                {tier.tech}
              </span>
            </motion.div>
            {idx < tiers.length - 1 && (
              <div className="flex justify-center relative h-4 overflow-hidden">
                <div className="h-full w-0.5 bg-gradient-to-b from-slate-300 to-violet-400" />
                <span className="absolute top-0 w-1.5 h-1.5 rounded-full bg-violet-500 animate-packet-slide-y" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function UmlDiagramsView() {
  const [umlType, setUmlType] = useState('use-case');

  return (
    <div className="py-3 px-2 sm:px-4 min-h-[370px] flex flex-col">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {[
          { id: 'use-case', label: 'Use Case' },
          { id: 'class', label: 'Class Diagram' },
          { id: 'sequence', label: 'Sequence Diagram' },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setUmlType(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              umlType === tab.id
                ? 'bg-violet-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
            }`}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {umlType === 'use-case' && (
          <motion.div
            key="use-case"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex-1 overflow-x-auto flex items-center justify-center"
          >
            <svg viewBox="0 0 600 280" className="w-full max-w-[580px] h-auto">
              <rect x="165" y="16" width="270" height="248" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="300" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                Smart Library System
              </text>

              {[
                { label: 'Student', x: 65, y: 95, color: '#06b6d4' },
                { label: 'Librarian', x: 65, y: 205, color: '#8b5cf6' },
                { label: 'Admin', x: 535, y: 150, color: '#10b981' },
              ].map((actor) => (
                <g key={actor.label}>
                  <circle cx={actor.x} cy={actor.y - 22} r="10" fill="none" stroke={actor.color} strokeWidth="2" />
                  <line x1={actor.x} y1={actor.y - 12} x2={actor.x} y2={actor.y + 10} stroke={actor.color} strokeWidth="2" />
                  <line x1={actor.x - 14} y1={actor.y - 3} x2={actor.x + 14} y2={actor.y - 3} stroke={actor.color} strokeWidth="2" />
                  <line x1={actor.x} y1={actor.y + 10} x2={actor.x - 12} y2={actor.y + 26} stroke={actor.color} strokeWidth="2" />
                  <line x1={actor.x} y1={actor.y + 10} x2={actor.x + 12} y2={actor.y + 26} stroke={actor.color} strokeWidth="2" />
                  <text x={actor.x} y={actor.y + 42} textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                    {actor.label}
                  </text>
                </g>
              ))}

              {[
                { label: 'Search Catalogue', y: 78 },
                { label: 'View Active Loans', y: 126 },
                { label: 'Issue & Return Book', y: 174 },
                { label: 'Manage Books & Roles', y: 222 },
              ].map((uc) => (
                <g key={uc.label}>
                  <ellipse cx="300" cy={uc.y} rx="98" ry="18" fill="#ffffff" stroke="#8b5cf6" strokeWidth="1.5" />
                  <text x="300" y={uc.y + 4} textAnchor="middle" fontSize="11" fontWeight="500" fill="#1e293b">
                    {uc.label}
                  </text>
                </g>
              ))}

              <line x1="84" y1="90" x2="202" y2="78" stroke="#94a3b8" strokeWidth="1.4" />
              <line x1="84" y1="100" x2="202" y2="126" stroke="#94a3b8" strokeWidth="1.4" />
              <line x1="84" y1="196" x2="202" y2="174" stroke="#94a3b8" strokeWidth="1.4" />
              <line x1="84" y1="208" x2="202" y2="222" stroke="#94a3b8" strokeWidth="1.4" />
              <line x1="516" y1="152" x2="398" y2="222" stroke="#94a3b8" strokeWidth="1.4" />
            </svg>
          </motion.div>
        )}

        {umlType === 'class' && (
          <motion.div
            key="class"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 items-start pt-2"
          >
            {[
              {
                name: 'User',
                attrs: ['+ userId: str', '+ name: str', '+ email: str', '+ role: Role'],
                methods: ['+ login()', '+ viewLoans()'],
                accent: 'border-blue-300 bg-blue-50/50',
              },
              {
                name: 'Book',
                attrs: ['+ bookId: str', '+ title: str', '+ author: str', '+ copies: int'],
                methods: ['+ isAvailable()', '+ updateCopies()'],
                accent: 'border-violet-300 bg-violet-50/50',
              },
              {
                name: 'Loan',
                attrs: ['+ loanId: str', '+ userId: str', '+ bookId: str', '+ dueDate: date'],
                methods: ['+ issueBook()', '+ returnBook()'],
                accent: 'border-emerald-300 bg-emerald-50/50',
              },
            ].map((cls, idx) => (
              <motion.div
                key={cls.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className={`rounded-xl border-2 ${cls.accent} overflow-hidden bg-white shadow-xs`}
              >
                <div className="px-3 py-2 font-bold text-center text-xs text-slate-900 border-b border-slate-200/80 bg-slate-50">
                  {cls.name}
                </div>
                <div className="px-3 py-2 font-mono text-[11px] text-slate-600 space-y-0.5 border-b border-slate-100">
                  {cls.attrs.map((a) => (
                    <div key={a}>{a}</div>
                  ))}
                </div>
                <div className="px-3 py-2 font-mono text-[11px] text-violet-700 space-y-0.5">
                  {cls.methods.map((m) => (
                    <div key={m}>{m}</div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {umlType === 'sequence' && (
          <motion.div
            key="sequence"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex-1 overflow-x-auto flex items-center justify-center"
          >
            <svg viewBox="0 0 600 265" className="w-full max-w-[580px] h-auto">
              {[
                { label: 'Librarian UI', x: 85, color: '#06b6d4' },
                { label: 'FastAPI Router', x: 245, color: '#6366f1' },
                { label: 'Book Service', x: 405, color: '#8b5cf6' },
                { label: 'Firestore DB', x: 540, color: '#10b981' },
              ].map((col) => (
                <g key={col.label}>
                  <rect x={col.x - 52} y="14" width="104" height="30" rx="8" fill="#ffffff" stroke={col.color} strokeWidth="1.8" />
                  <text x={col.x} y="33" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1e293b">
                    {col.label}
                  </text>
                  <line x1={col.x} y1="44" x2={col.x} y2="250" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
                </g>
              ))}

              {[
                { y: 82, x1: 85, x2: 245, text: 'POST /loans/issue' },
                { y: 122, x1: 245, x2: 405, text: 'checkCopies(bookId)' },
                { y: 162, x1: 405, x2: 540, text: 'createLoanDoc()' },
                { y: 202, x1: 540, x2: 245, text: '201 Loan Created', dashed: true },
                { y: 234, x1: 245, x2: 85, text: 'Loan Confirmation', dashed: true },
              ].map((msg, i) => (
                <g key={i}>
                  <line
                    x1={msg.x1}
                    y1={msg.y}
                    x2={msg.x2}
                    y2={msg.y}
                    stroke={msg.dashed ? '#10b981' : '#6366f1'}
                    strokeWidth="1.6"
                    strokeDasharray={msg.dashed ? '4 3' : undefined}
                  />
                  <polygon
                    points={
                      msg.x2 > msg.x1
                        ? `${msg.x2},${msg.y} ${msg.x2 - 8},${msg.y - 4} ${msg.x2 - 8},${msg.y + 4}`
                        : `${msg.x2},${msg.y} ${msg.x2 + 8},${msg.y - 4} ${msg.x2 + 8},${msg.y + 4}`
                    }
                    fill={msg.dashed ? '#10b981' : '#6366f1'}
                  />
                  <text
                    x={(msg.x1 + msg.x2) / 2}
                    y={msg.y - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="500"
                    fill="#334155"
                  >
                    {msg.text}
                  </text>
                </g>
              ))}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
