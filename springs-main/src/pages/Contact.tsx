import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Facebook, Linkedin, Send, CheckCircle, Navigation } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const COORDS = [
  { label: 'Latitude', value: '+3.7089° N' },
  { label: 'Longitude', value: '34.8770° E' },
  { label: 'Settlement', value: 'Kakuma 2' },
  { label: 'Zone', value: 'Zone 1' },
  { label: 'Block', value: 'Block 6' },
  { label: 'County', value: 'Turkana' },
];

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});

  function validate() {
    const e: Partial<ContactForm> = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSent(true);
  }

  function update(field: keyof ContactForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const inputClass = (field: keyof ContactForm) =>
    `w-full px-4 py-3 rounded-xl bg-slate-800 border ${errors[field] ? 'border-red-500/60' : 'border-slate-600'} focus:border-emerald-500 focus:outline-none text-white placeholder-slate-500 font-body text-sm transition-colors`;

  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      <section className="relative py-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-display font-semibold uppercase tracking-widest mb-3">Connection Centre</motion.p>
            <motion.h1 variants={fadeUp} className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">Reach Out to Us</motion.h1>
            <motion.p variants={fadeUp} className="text-slate-400 font-body text-xl leading-relaxed">Whether you're a donor, partner, volunteer, or community member — we want to hear from you. Our team in Kakuma is ready to connect.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="lg:col-span-2 space-y-5">
              <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-2xl mb-6">Official Contact Details</motion.h2>

              <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/15 flex items-center justify-center flex-shrink-0"><MapPin size={18} className="text-emerald-400" /></div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">Physical Address</h4>
                    <p className="text-slate-400 font-body text-sm leading-relaxed">Kakuma 2, Zone 1, Block 6<br />Turkana County, Kenya</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-5">
                <a href="tel:+254788087696" className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/15 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600/25 transition-colors"><Phone size={18} className="text-emerald-400" /></div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">Phone / WhatsApp</h4>
                    <p className="text-emerald-400 font-mono text-sm group-hover:text-emerald-300 transition-colors">+254 788 087 696</p>
                    <p className="text-slate-500 text-xs font-body mt-0.5">Mon–Fri, 8am–5pm EAT</p>
                  </div>
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-5">
                <a href="mailto:spingshope616@gmail.com" className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600/15 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-600/25 transition-colors"><Mail size={18} className="text-emerald-400" /></div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">Email Address</h4>
                    <p className="text-emerald-400 font-body text-sm break-all group-hover:text-emerald-300 transition-colors">spingshope616@gmail.com</p>
                    <p className="text-slate-500 text-xs font-body mt-0.5">Replies within 48 hours</p>
                  </div>
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-5">
                <h4 className="font-display font-semibold text-white text-sm mb-3">Social Profiles</h4>
                <div className="flex gap-3">
                  <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-blue-900/40 border border-slate-700 hover:border-blue-500/40 text-slate-400 hover:text-blue-300 transition-all text-sm font-body">
                    <Facebook size={16} />Facebook
                  </a>
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-sky-900/40 border border-slate-700 hover:border-sky-500/40 text-slate-400 hover:text-sky-300 transition-all text-sm font-body">
                    <Linkedin size={16} />LinkedIn
                  </a>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="glass-panel rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Navigation size={15} className="text-amber-400" />
                  <h4 className="font-display font-semibold text-white text-sm">Operational Coordinates</h4>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {COORDS.map((c, idx) => (
                    <div key={idx} className="bg-slate-800/60 rounded-lg px-3 py-2">
                      <div className="text-slate-500 text-xs font-body mb-0.5">{c.label}</div>
                      <div className="text-amber-400 font-mono text-xs font-medium">{c.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="lg:col-span-3">
              <motion.h2 variants={fadeUp} className="font-display font-bold text-white text-2xl mb-6">Send Us a Message</motion.h2>
              {!sent ? (
                <motion.form onSubmit={handleSubmit} variants={stagger} className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
                  <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Full Name *</label>
                      <input type="text" placeholder="Your name" value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass('name')} />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Email *</label>
                      <input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass('email')} />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Subject</label>
                    <input type="text" placeholder="How can we help?" value={form.subject} onChange={(e) => update('subject', e.target.value)} className={inputClass('subject')} />
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-1.5 block">Message *</label>
                    <textarea rows={6} placeholder="Your message..." value={form.message} onChange={(e) => update('message', e.target.value)} className={`${inputClass('message')} resize-none`} />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </motion.div>
                  <motion.button variants={fadeUp} type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold transition-all shadow-lg shadow-emerald-900/30">
                    <Send size={16} />Send Message
                  </motion.button>
                  <motion.p variants={fadeUp} className="text-slate-500 text-xs font-body text-center">
                    Alternatively, email us directly at{' '}
                    <a href="mailto:spingshope616@gmail.com" className="text-emerald-400 hover:text-emerald-300">spingshope616@gmail.com</a>
                  </motion.p>
                </motion.form>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-5 min-h-[420px]">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white text-2xl mb-2">Message Sent!</h3>
                    <p className="text-slate-400 font-body text-sm leading-relaxed max-w-sm">
                      Thank you for reaching out, <strong className="text-white">{form.name}</strong>. We'll respond to <strong className="text-emerald-400">{form.email}</strong> within 48 hours.
                    </p>
                  </div>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="px-6 py-2.5 rounded-xl border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 font-display font-semibold text-sm transition-colors">
                    Send Another
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
