import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, BookOpen, Leaf, ChevronDown, Shield, TrendingUp, CheckCircle, Users, Heart } from 'lucide-react';
import { PROGRAMS } from '../data';

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  briefcase: <Briefcase size={22} />,
  'book-open': <BookOpen size={22} />,
  leaf: <Leaf size={22} />,
};

const PILLAR_COLORS: Record<string, { gradient: string; accent: string; border: string; bg: string }> = {
  livelihoods: { gradient: 'from-emerald-600 to-emerald-800', accent: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/8' },
  education: { gradient: 'from-sky-600 to-sky-800', accent: 'text-sky-400', border: 'border-sky-500/30', bg: 'bg-sky-500/8' },
  environment: { gradient: 'from-lime-600 to-lime-800', accent: 'text-lime-400', border: 'border-lime-500/30', bg: 'bg-lime-500/8' },
};

export default function Programs() {
  const [expanded, setExpanded] = useState<string | null>('livelihoods');
  const program = PROGRAMS.find((p) => p.id === expanded);

  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      <section className="relative py-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Socio-Economic Programmes</motion.p>
            <motion.h1 variants={fadeUp} className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">Three Pillars of Transformation</motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-xl leading-relaxed">Our integrated programme model addresses the interconnected realities of displacement: economic precarity, limited education, and environmental degradation.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {PROGRAMS.map((p) => {
              const colors = PILLAR_COLORS[p.id];
              const isActive = expanded === p.id;
              return (
                <button key={p.id} onClick={() => setExpanded(isActive ? null : p.id)} className={`flex items-center gap-4 p-5 rounded-2xl border text-left transition-all ${isActive ? `${colors.bg} ${colors.border} shadow-lg` : 'glass-panel hover:border-slate-600/60 border-slate-700/50'}`}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white flex-shrink-0 shadow-lg`}>{PILLAR_ICONS[p.icon]}</div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-mono ${isActive ? colors.accent : 'text-slate-500'} mb-0.5`}>{p.pillar}</div>
                    <h3 className="font-display font-bold text-white text-sm leading-tight">{p.title}</h3>
                    <div className={`font-mono text-xs ${colors.accent} mt-1`}>{p.metric} {p.metricLabel}</div>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform flex-shrink-0 ${isActive ? 'rotate-180' : ''}`} />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {program && (
              <motion.div key={program.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                {(() => {
                  const colors = PILLAR_COLORS[program.id];
                  return (
                    <div className="glass-panel rounded-2xl overflow-hidden">
                      <div className={`${colors.bg} border-b ${colors.border} px-6 py-5`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white shadow-lg`}>{PILLAR_ICONS[program.icon]}</div>
                          <div>
                            <span className={`text-xs font-mono ${colors.accent} block`}>{program.pillar}</span>
                            <h3 className="font-display font-bold text-white text-lg">{program.title}</h3>
                          </div>
                          <div className="ml-auto text-right">
                            <div className={`font-display font-bold ${colors.accent} text-2xl`}>{program.metric}</div>
                            <div className="text-slate-400 text-xs font-body">{program.metricLabel}</div>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                          <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wide">About This Pillar</h4>
                          <p className="text-slate-400 font-body text-sm leading-relaxed">{program.description}</p>
                        </div>
                        <div>
                          <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wide">Activities</h4>
                          <ul className="space-y-2.5">
                            {program.activities.map((act, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle size={15} className={`${colors.accent} mt-0.5 flex-shrink-0`} />
                                <span className="text-slate-300 font-body text-sm">{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wide">Accountability</h4>
                          <div className={`${colors.bg} border ${colors.border} rounded-xl p-4`}>
                            <div className="flex items-start gap-2.5">
                              <Shield size={15} className={`${colors.accent} mt-0.5 flex-shrink-0`} />
                              <p className="text-slate-300 font-body text-xs leading-relaxed">{program.accountability}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-amber-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Transparency</motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">How Your Donations Work</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-lg max-w-2xl mx-auto">Every contribution is tracked through our dual-signatory governance system, with regular field reports shared with donors and the community.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Heart size={20} />, step: '01', title: 'Pledge Received', desc: 'Donation pledged through M-Pesa, PayPal, or bank wire to the joint organizational account.' },
              { icon: <Shield size={20} />, step: '02', title: 'Dual Authorization', desc: 'Chairperson + Treasurer/Secretary co-sign all withdrawals per Article 11 bylaws.' },
              { icon: <TrendingUp size={20} />, step: '03', title: 'Field Deployment', desc: 'Funds disbursed directly to programme officers against approved budget lines.' },
              { icon: <Users size={20} />, step: '04', title: 'Community Impact', desc: 'Activities delivered, attendance logged, and outcomes shared in bi-annual reports.' },
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeUp} className="glass-panel rounded-2xl p-5 text-center hover:border-slate-600/60 transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white mx-auto mb-3 shadow-lg shadow-amber-900/30">{step.icon}</div>
                <div className="font-mono text-amber-500 text-xs mb-1">{step.step}</div>
                <h4 className="font-display font-bold text-white text-sm mb-2">{step.title}</h4>
                <p className="text-slate-400 font-body text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
