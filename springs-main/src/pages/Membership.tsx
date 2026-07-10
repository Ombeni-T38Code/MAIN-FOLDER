import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, CheckCircle, Star, Heart, AlertCircle, Send, MapPin } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data';

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

const BLOCKS = ['Block 1', 'Block 2', 'Block 3', 'Block 4', 'Block 5', 'Block 6', 'Kalobeyei Settlement'];

interface FormState {
  fullName: string;
  age: string;
  gender: string;
  zone: string;
  block: string;
  phone: string;
  email: string;
  reason: string;
}

export default function Membership() {
  const [form, setForm] = useState<FormState>({ fullName: '', age: '', gender: '', zone: '', block: '', phone: '', email: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.age || parseInt(form.age) < 18) e.age = 'Must be 18 or older';
    if (!form.gender) e.gender = 'Please select gender';
    if (!form.block) e.block = 'Please select your block';
    if (!form.phone.trim()) e.phone = 'Phone number required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  }

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const inputClass = (field: keyof FormState) =>
    `w-full px-4 py-3 rounded-xl bg-slate-800 border ${errors[field] ? 'border-red-500/60' : 'border-slate-600'} focus:border-emerald-500 focus:outline-none text-white placeholder-slate-500 font-body text-sm transition-colors`;

  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      <section className="relative py-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Community Hub</motion.p>
            <motion.h1 variants={fadeUp} className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">Join Our Community</motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-xl leading-relaxed">Membership in Springs Of Hope is an investment in collective dignity. We welcome any resident of Kakuma or Kalobeyei aged 18 and above who shares our values.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              { icon: <Users size={20} />, title: 'Eligibility', points: ['Age 18 years or above', 'Resident of Kakuma or Kalobeyei', 'Commitment to organizational values', 'No prior membership required'], color: 'from-emerald-600 to-emerald-800', accent: 'text-emerald-400' },
              { icon: <Heart size={20} />, title: 'Contribution', points: ['KES 200/month for Ordinary Members', 'Prevents aid dependency culture', 'Pooled for emergency welfare fund', 'Waiver process for hardship cases'], color: 'from-amber-600 to-amber-800', accent: 'text-amber-400' },
              { icon: <Star size={20} />, title: 'Benefits', points: ['Voting rights at General Assembly', 'Access to VSLAs and training', 'Priority programme enrolment', 'Community welfare safety net'], color: 'from-sky-600 to-sky-800', accent: 'text-sky-400' },
            ].map((card, idx) => (
              <motion.div key={idx} variants={fadeUp} className="glass-panel rounded-2xl p-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-4 shadow-lg`}>{card.icon}</div>
                <h3 className="font-display font-bold text-white text-base mb-3">{card.title}</h3>
                <ul className="space-y-2">
                  {card.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className={`${card.accent} mt-0.5 flex-shrink-0`} />
                      <span className="text-slate-400 font-body text-sm">{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex items-start gap-3 p-4 rounded-xl glass-panel border-amber-500/20 max-w-3xl">
            <AlertCircle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
            <p className="text-slate-400 font-body text-sm leading-relaxed">
              <strong className="text-amber-300">Why we charge a nominal contribution:</strong> The KES 200/month fee is intentional. Springs Of Hope believes that zero-cost membership fosters dependency. Small contributions build ownership, accountability, and community pride in the organization's outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Tiers</motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl">Membership Categories</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEMBERSHIP_TIERS.map((tier, idx) => (
              <motion.div key={idx} variants={fadeUp} className={`relative glass-panel rounded-2xl p-6 flex flex-col transition-all ${tier.highlight ? 'border-emerald-500/40 ring-1 ring-emerald-500/20 shadow-xl shadow-emerald-900/20' : 'hover:border-slate-600/60'}`}>
                {tier.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-display font-bold shadow-lg">Leadership Track</div>}
                <h3 className="font-display font-bold text-white text-lg mb-1">{tier.name}</h3>
                <div className="text-emerald-400 font-mono text-sm mb-3">{tier.contribution}</div>
                <p className="text-slate-400 font-body text-sm leading-relaxed mb-5 flex-1">{tier.description}</p>
                <ul className="space-y-2">
                  {tier.privileges.map((p, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 font-body text-xs leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Register</motion.p>
            <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-3xl sm:text-4xl">Candidate Application</motion.h2>
          </motion.div>

          {!submitted ? (
            <motion.form onSubmit={handleSubmit} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <motion.div variants={fadeUp}>
                <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Full Name *</label>
                <input type="text" placeholder="Your full name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className={inputClass('fullName')} />
                {errors.fullName && <p className="text-red-400 text-xs mt-1 font-body">{errors.fullName}</p>}
              </motion.div>
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Age *</label>
                  <input type="number" min="18" placeholder="18+" value={form.age} onChange={(e) => update('age', e.target.value)} className={inputClass('age')} />
                  {errors.age && <p className="text-red-400 text-xs mt-1 font-body">{errors.age}</p>}
                </div>
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Gender *</label>
                  <select value={form.gender} onChange={(e) => update('gender', e.target.value)} className={inputClass('gender')}>
                    <option value="">Select...</option>
                    <option>Female</option><option>Male</option><option>Prefer not to say</option>
                  </select>
                  {errors.gender && <p className="text-red-400 text-xs mt-1 font-body">{errors.gender}</p>}
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Zone</label>
                  <input type="text" placeholder="e.g. Zone 1" value={form.zone} onChange={(e) => update('zone', e.target.value)} className={inputClass('zone')} />
                </div>
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Block / Area *</label>
                  <select value={form.block} onChange={(e) => update('block', e.target.value)} className={inputClass('block')}>
                    <option value="">Select...</option>
                    {BLOCKS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                  {errors.block && <p className="text-red-400 text-xs mt-1 font-body">{errors.block}</p>}
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Phone *</label>
                  <input type="tel" placeholder="+254..." value={form.phone} onChange={(e) => update('phone', e.target.value)} className={inputClass('phone')} />
                  {errors.phone && <p className="text-red-400 text-xs mt-1 font-body">{errors.phone}</p>}
                </div>
                <div>
                  <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Email</label>
                  <input type="email" placeholder="Optional" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass('email')} />
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Why do you want to join?</label>
                <textarea rows={3} placeholder="Share your motivation..." value={form.reason} onChange={(e) => update('reason', e.target.value)} className={`${inputClass('reason')} resize-none`} />
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                <MapPin size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-emerald-300 text-xs font-body leading-relaxed">Submit this form to register your candidacy. A Springs Of Hope field officer will contact you within 3 business days to complete your onboarding.</p>
              </motion.div>
              <motion.button variants={fadeUp} type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold transition-all shadow-lg shadow-emerald-900/30">
                <Send size={16} />Submit Application
              </motion.button>
            </motion.form>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel rounded-2xl p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={32} className="text-emerald-400" />
              </div>
              <h3 className="font-display font-bold text-white text-2xl mb-2">Application Received!</h3>
              <p className="text-slate-400 font-body text-sm leading-relaxed max-w-sm mx-auto mb-6">
                Thank you, <strong className="text-white">{form.fullName}</strong>. Our field officer will reach out within 3 business days to complete your membership onboarding.
              </p>
              <div className="text-left bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between"><span className="text-slate-400">Name</span><span className="text-white">{form.fullName}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Location</span><span className="text-white">{form.block}{form.zone ? `, ${form.zone}` : ''}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Contact</span><span className="text-white">{form.phone}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Submitted</span><span className="text-amber-400">{new Date().toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}</span></div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
