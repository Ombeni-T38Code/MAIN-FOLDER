import { motion } from 'motion/react';
import { Shield, Users, FileText, CheckCircle, MapPin, Eye, Target } from 'lucide-react';
import { LEADERS } from '../data';

interface AboutProps {
  onGovernance: () => void;
}

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const RLO_ADVANTAGES = [
  'Decision-making rooted in lived refugee experience',
  'Lower administrative overhead — more funds reach the field',
  'Authentic community trust enabling sensitive programme delivery',
  'Direct accountability to beneficiaries rather than distant donors',
  'Agile response to emerging needs without bureaucratic delay',
];

export default function About({ onGovernance }: AboutProps) {
  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Our Identity</motion.p>
            <motion.h1 variants={fadeUp} className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">Who We Are</motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-xl leading-relaxed">
              Springs Of Hope Organization is a Refugee-Led Organization (RLO) constituted in Kakuma 2, Turkana County, Kenya. We are by refugees, for refugees — and for the host communities we share life with.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Vision, Mission & Area of Operation */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Area of Operation */}
            <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-6 group hover:border-emerald-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <MapPin size={18} className="text-white" />
              </div>
              <div className="text-emerald-400 font-mono text-xs mb-1 uppercase tracking-widest">Area of Operation</div>
              <h3 className="font-display font-bold text-white text-lg mb-3">Where We Work</h3>
              <p className="text-slate-400 font-body text-sm leading-relaxed">
                The organization operates within <strong className="text-slate-200">Kakuma Refugee Camp</strong>, <strong className="text-slate-200">Kalobeyei Settlement</strong>, and surrounding host communities in <strong className="text-slate-200">Turkana County, Kenya</strong>.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-6 group hover:border-amber-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <Eye size={18} className="text-white" />
              </div>
              <div className="text-amber-400 font-mono text-xs mb-1 uppercase tracking-widest">Vision</div>
              <h3 className="font-display font-bold text-white text-lg mb-3">Our Vision</h3>
              <p className="text-slate-400 font-body text-sm leading-relaxed italic">
                "A self-reliant, empowered, and environmentally sustainable refugee and host community for a better future."
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-6 group hover:border-sky-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-600 to-sky-800 flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <Target size={18} className="text-white" />
              </div>
              <div className="text-sky-400 font-mono text-xs mb-1 uppercase tracking-widest">Mission</div>
              <h3 className="font-display font-bold text-white text-lg mb-3">Our Mission</h3>
              <p className="text-slate-400 font-body text-sm leading-relaxed italic">
                "To improve livelihoods, mental and spiritual wellbeing, promote access to education, and support environmental conservation and climate resilience among vulnerable communities."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="https://images.pexels.com/photos/8942991/pexels-photo-8942991.jpeg" alt="Vocational skills workshop" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-body">
                    Vocational skills workshop — Kakuma
                  </span>
                </div>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Our Story</motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl mb-5 leading-tight">Born from Community, Built for Community</motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-slate-400 font-body leading-relaxed">
                <p>Springs Of Hope was founded by refugees who recognized that sustainable change in Kakuma would only come from within the community itself. As a Refugee-Led Organization, every decision we make is informed by people with direct, lived experience of displacement.</p>
                <p>We operate across Kakuma and Kalobeyei settlements, delivering integrated support across three pillars: livelihoods, education and wellbeing, and environmental resilience. Our approach minimizes dependency while maximizing dignified self-sufficiency.</p>
                <p>Formally constituted on March 30, 2026, Springs Of Hope now serves hundreds of community members across all age groups, with a particular emphasis on women, youth, and families navigating protracted displacement.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RLO Advantage */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <motion.div variants={stagger}>
              <motion.p variants={fadeUp} className="text-amber-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">The RLO Difference</motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl mb-5 leading-tight">Why a Refugee-Led Organization Matters</motion.h2>
              <motion.p variants={fadeUp} className="text-slate-400 font-body leading-relaxed mb-6">Traditional humanitarian structures often deliver aid from the outside in. As an RLO, Springs Of Hope reverses this model — reducing costs, increasing authenticity, and ensuring that every shilling goes further.</motion.p>
              <motion.ul variants={stagger} className="space-y-3">
                {RLO_ADVANTAGES.map((adv, idx) => (
                  <motion.li key={idx} variants={fadeUp} className="flex items-start gap-3">
                    <CheckCircle size={17} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300 font-body text-sm leading-relaxed">{adv}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Governance Card */}
            <motion.div variants={fadeUp}>
              <div className="glass-panel rounded-2xl p-6 border-amber-500/20">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                    <FileText size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-base">Governance Charter</h3>
                    <p className="text-slate-400 text-xs font-body">Adopted 30 March 2026</p>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Organizational Status', value: 'Refugee-Led Organization (RLO)' },
                    { label: 'Registered Address', value: 'Kakuma 2, Zone 1, Block 6' },
                    { label: 'Jurisdiction', value: 'Turkana County, Kenya' },
                    { label: 'Legal Constitution', value: 'March 30, 2026' },
                    { label: 'Financial Safeguard', value: 'Dual Signatory (Article 11)' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-4 py-2.5 border-b border-slate-700/50 last:border-0">
                      <span className="text-slate-500 text-xs font-body">{item.label}</span>
                      <span className="text-slate-200 text-xs font-mono text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/8 border border-amber-500/20 mb-5">
                  <Shield size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <p className="text-amber-200 text-xs font-body leading-relaxed">
                    <strong className="font-semibold">Article 11 — Financial Safety Rule:</strong> All fund withdrawals require dual commercial signatures from the Chairperson plus either the Treasurer or Secretary.
                  </p>
                </div>
                <button onClick={onGovernance} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/25 text-amber-300 font-display font-semibold text-sm transition-all">
                  <FileText size={15} />Browse Full Charter
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="text-center mb-14">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Leadership</motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">Governance Council</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-lg max-w-2xl mx-auto leading-relaxed">Our leadership team combines deep community roots with administrative expertise and strategic vision.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERS.map((leader, idx) => (
              <motion.div key={idx} variants={fadeUp} className="glass-panel rounded-2xl p-6 text-center group hover:border-slate-600/60 transition-all">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${leader.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <span className="font-display font-bold text-white text-lg">{leader.initials}</span>
                </div>
                <h3 className="font-display font-bold text-white text-base mb-1">{leader.name}</h3>
                <p className="text-emerald-400 text-xs font-body font-medium mb-3 uppercase tracking-wide">{leader.role}</p>
                <p className="text-slate-400 text-xs font-body leading-relaxed">{leader.bio}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3 }} className="mt-10 flex items-start gap-3 p-4 rounded-2xl glass-panel max-w-2xl mx-auto border-slate-700/40">
            <Users size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
            <p className="text-slate-400 text-sm font-body leading-relaxed">The Leadership Council serves an elected one-year term and is accountable to the General Assembly of all Ordinary Members. Elections are held annually with open nominations.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
