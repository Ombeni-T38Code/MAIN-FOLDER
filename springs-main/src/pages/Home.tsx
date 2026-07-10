import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, Users, BookOpen, Heart, TrendingUp, Shield, ChevronDown } from 'lucide-react';
import { IMPACT_METRICS } from '../data';

interface HomeProps {
  onDonate: () => void;
}

const fadeUp = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const NEWS_ITEMS = [
  { date: 'May 2026', headline: '1,500 shade seedlings planted across Kakuma Zone 1 & 2 reforestation belt.', icon: <Leaf size={14} className="text-emerald-400" /> },
  { date: 'Apr 2026', headline: '24 tailoring trainees graduated from the vocational skills cohort.', icon: <TrendingUp size={14} className="text-amber-400" /> },
  { date: 'Mar 2026', headline: 'Springs Of Hope formally constituted; bylaws adopted by General Assembly.', icon: <Shield size={14} className="text-sky-400" /> },
  { date: 'Feb 2026', headline: '200+ members enrolled in VSLA savings and credit circles across Kalobeyei.', icon: <Users size={14} className="text-rose-400" /> },
];

export default function Home({ onDonate }: HomeProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    };
    el.addEventListener('mousemove', handler);
    return () => el.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: `radial-gradient(ellipse 60% 60% at var(--mx, 50%) var(--my, 40%), rgba(5,150,105,0.12) 0%, transparent 70%), linear-gradient(160deg,#020617 0%,#0f172a 50%,#020617 100%)` }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'url(https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-xs font-body font-medium tracking-wide">Refugee-Led Organization &bull; Kakuma, Kenya</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6">
              Empowering Refugees and{' '}
              <span className="text-gradient-hope">Host Communities</span>{' '}
              for a Better Future
            </motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 text-lg sm:text-xl font-body leading-relaxed max-w-2xl mb-8">
              Springs Of Hope is a community-rooted organization operating at the intersection of livelihoods, education, and environmental resilience in Kakuma and Kalobeyei settlements.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button onClick={onDonate} className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold transition-all shadow-lg shadow-emerald-900/40 hover:scale-105">
                <Heart size={17} />Donate Now
              </button>
              <Link to="/programs" className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-display font-semibold transition-all hover:bg-slate-800/50">
                Our Programs<ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600">
            <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
              <ChevronDown size={18} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {IMPACT_METRICS.map((metric, idx) => (
              <motion.div key={idx} variants={fadeUp} className="glass-panel rounded-2xl p-5 text-center group hover:border-emerald-500/30 transition-all">
                <div className="font-display font-bold text-emerald-400 text-2xl lg:text-3xl mb-1 group-hover:text-emerald-300 transition-colors">{metric.value}</div>
                <div className="text-slate-300 text-xs font-body font-medium leading-tight mb-1">{metric.label}</div>
                {metric.sub && <div className="text-slate-500 text-xs font-body">{metric.sub}</div>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Programme Pillars */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="text-center mb-14">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Our Work</motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">Three Pillars of Impact</motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-lg max-w-2xl mx-auto">Integrated programmes that address the root causes of vulnerability in refugee and host-community contexts.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <TrendingUp size={24} />, color: 'from-emerald-600 to-emerald-800', accent: 'text-emerald-400', hover: 'hover:border-emerald-500/40', title: 'Livelihoods', desc: 'VSLAs, tailoring workshops, and market linkages that generate sustainable income for members.', stat: '24 graduates' },
              { icon: <BookOpen size={24} />, color: 'from-sky-600 to-sky-800', accent: 'text-sky-400', hover: 'hover:border-sky-500/40', title: 'Education & Wellbeing', desc: 'Adult literacy, psychosocial support, and child-friendly learning to restore dignity and hope.', stat: '300+ served' },
              { icon: <Leaf size={24} />, color: 'from-lime-600 to-lime-800', accent: 'text-lime-400', hover: 'hover:border-lime-500/40', title: 'Environment', desc: 'Reforestation and clean cookstoves countering desertification across the Turkana dryland.', stat: '1,500+ seedlings' },
            ].map((pillar, idx) => (
              <motion.div key={idx} variants={fadeUp} className={`glass-panel rounded-2xl p-6 group ${pillar.hover} transition-all`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>{pillar.icon}</div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-white text-lg">{pillar.title}</h3>
                  <span className={`text-xs font-mono ${pillar.accent} bg-slate-800 px-2 py-1 rounded-md`}>{pillar.stat}</span>
                </div>
                <p className="text-slate-400 font-body text-sm leading-relaxed mb-4">{pillar.desc}</p>
                <Link to="/programs" className={`inline-flex items-center gap-1.5 text-sm font-display font-semibold ${pillar.accent} hover:opacity-80 transition-opacity`}>
                  Learn more <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Operations Desk */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Operations Desk</motion.p>
              <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">Recent Field Activity</motion.h2>
              <motion.p variants={fadeUp} className="text-slate-400 font-body leading-relaxed mb-8">Stay connected with what's happening on the ground in Kakuma and Kalobeyei. Every update reflects real programme activity verified by our field officers.</motion.p>
              <motion.div variants={stagger} className="space-y-3">
                {NEWS_ITEMS.map((item, idx) => (
                  <motion.div key={idx} variants={fadeUp} className="flex items-start gap-4 p-4 rounded-xl glass-panel hover:border-slate-600/60 transition-all">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">{item.icon}</div>
                    <div>
                      <span className="text-slate-500 text-xs font-mono block mb-1">{item.date}</span>
                      <p className="text-slate-300 text-sm font-body leading-relaxed">{item.headline}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg" alt="Community tree planting in Kakuma" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-body">
                    <Leaf size={12} />Tree planting campaign — Kakuma Zone 1
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 border-y border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-4">
              Every Contribution Plants a <span className="text-gradient-hope">Seed of Change</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-lg mb-8 max-w-xl mx-auto leading-relaxed">Whether you donate, volunteer, or join as a member — your involvement directly fuels livelihoods, literacy, and life in Kakuma.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={onDonate} className="flex items-center gap-2 px-7 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-lg transition-all shadow-xl shadow-emerald-900/40 hover:scale-105">
                <Heart size={19} />Donate Now
              </button>
              <Link to="/membership" className="flex items-center gap-2 px-7 py-4 rounded-xl border border-slate-600 hover:border-emerald-500/50 text-slate-300 hover:text-white font-display font-bold text-lg transition-all">
                <Users size={19} />Join Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
