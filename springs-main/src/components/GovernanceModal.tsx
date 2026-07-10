import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, ChevronRight, Download, Shield } from 'lucide-react';
import { GOVERNANCE_SECTIONS } from '../data';

interface GovernanceModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GovernanceModal({ open, onClose }: GovernanceModalProps) {
  const [activeSection, setActiveSection] = useState(0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
          <motion.div
            className="relative w-full max-w-2xl glass-panel rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 py-5 border-b border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <FileText size={18} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Governance Charter</h3>
                  <p className="text-slate-400 text-xs font-body">Adopted March 30, 2026 &bull; Springs Of Hope Organization</p>
                </div>
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="flex h-[480px]">
              <div className="w-56 flex-shrink-0 border-r border-slate-700/60 overflow-y-auto p-3 space-y-1">
                {GOVERNANCE_SECTIONS.map((section, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSection(idx)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-body transition-all flex items-center justify-between gap-2 ${
                      activeSection === idx
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/25'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    <span className="leading-relaxed">{section.title}</span>
                    <ChevronRight size={12} className="flex-shrink-0" />
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <h4 className="font-display font-bold text-white text-base">{GOVERNANCE_SECTIONS[activeSection].title}</h4>
                    <ul className="space-y-3">
                      {GOVERNANCE_SECTIONS[activeSection].articles.map((article, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-md bg-amber-500/20 flex-shrink-0 flex items-center justify-center mt-0.5">
                            <span className="text-amber-400 font-mono text-xs">{idx + 1}</span>
                          </span>
                          <p className="text-slate-300 text-sm font-body leading-relaxed">{article}</p>
                        </li>
                      ))}
                    </ul>
                    {GOVERNANCE_SECTIONS[activeSection].title.includes('11') && (
                      <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/8 border border-amber-500/20">
                        <Shield size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
                        <p className="text-amber-300 text-xs font-body leading-relaxed">
                          This critical safeguard ensures no single individual can authorize fund disbursements. Dual commercial signatories are required for all withdrawals.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-700/60 flex items-center justify-between">
              <p className="text-slate-500 text-xs font-mono">Official Bylaws &bull; Constituted 30 March 2026</p>
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white text-xs font-display font-semibold transition-colors"
                onClick={() => alert("PDF download would be initiated from the organization's document server.")}
              >
                <Download size={13} />
                Download PDF
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
