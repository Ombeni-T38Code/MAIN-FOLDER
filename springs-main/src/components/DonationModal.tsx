import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, CheckCircle, Shield, Smartphone, CreditCard, Building2 } from 'lucide-react';
import { DONATION_TIERS } from '../data';

interface DonationModalProps {
  open: boolean;
  onClose: () => void;
}

type Channel = 'mpesa' | 'paypal' | 'wire';

const CHANNEL_DETAILS: Record<Channel, { label: string; detail: string; icon: React.ReactNode }> = {
  mpesa: { label: 'M-Pesa', detail: 'Buy Goods Till: 616239', icon: <Smartphone size={16} /> },
  paypal: { label: 'PayPal / Card', detail: 'International Supporters', icon: <CreditCard size={16} /> },
  wire: { label: 'Bank Wire', detail: 'Joint-Account Transfer', icon: <Building2 size={16} /> },
};

export default function DonationModal({ open, onClose }: DonationModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [channel, setChannel] = useState<Channel>('mpesa');
  const [receipt, setReceipt] = useState<{ amount: number; ref: string; channel: Channel } | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const effectiveAmount = selectedAmount ?? (customAmount ? parseInt(customAmount, 10) : 0);
  const selectedTier = DONATION_TIERS.find((t) => t.amount === selectedAmount);

  function getImpact(): string {
    if (selectedTier) return selectedTier.impact;
    if (effectiveAmount >= 12000) return 'Covers programme operational support for participating households';
    if (effectiveAmount >= 8000) return 'Seeds a VSLA savings cycle for one sub-group';
    if (effectiveAmount >= 5000) return 'Provides a complete sewing kit for one trainee';
    if (effectiveAmount >= 3000) return 'Supplies literacy booklets for 3 adult learners';
    if (effectiveAmount >= 1500) return 'Plants 5 shade seedlings in the reforestation belt';
    return 'Supports community wellbeing programmes';
  }

  function generateRef(): string {
    return 'SOH-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  }

  function handleSubmit() {
    if (!effectiveAmount || effectiveAmount < 100) return;
    setReceipt({ amount: effectiveAmount, ref: generateRef(), channel });
    setSubmitted(true);
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setSelectedAmount(null);
      setCustomAmount('');
      setChannel('mpesa');
      setReceipt(null);
      setSubmitted(false);
    }, 300);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={handleClose} />
          <motion.div
            className="relative w-full max-w-lg glass-panel rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 py-5 border-b border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600/20 flex items-center justify-center">
                  <Heart size={18} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Support Springs Of Hope</h3>
                  <p className="text-slate-400 text-xs font-body">100% goes to community programmes</p>
                </div>
              </div>
              <button onClick={handleClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 max-h-[70vh] overflow-y-auto">
              {!submitted ? (
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-3 block">Choose an Amount (KES)</label>
                    <div className="grid grid-cols-3 gap-2">
                      {DONATION_TIERS.map((tier) => (
                        <button
                          key={tier.amount}
                          onClick={() => { setSelectedAmount(tier.amount); setCustomAmount(''); }}
                          className={`px-3 py-2.5 rounded-xl border text-sm font-display font-semibold transition-all ${
                            selectedAmount === tier.amount
                              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                              : 'border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {tier.amount.toLocaleString()}
                          <span className="block text-xs font-body font-normal opacity-70 mt-0.5 truncate">{tier.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-2 block">Custom Amount (KES)</label>
                    <input
                      type="number"
                      min="100"
                      placeholder="Enter any amount..."
                      value={customAmount}
                      onChange={(e) => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-600 focus:border-emerald-500 focus:outline-none text-white placeholder-slate-500 font-body text-sm transition-colors"
                    />
                  </div>

                  {effectiveAmount > 0 && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                      <CheckCircle size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                      <p className="text-emerald-300 text-sm font-body leading-relaxed">{getImpact()}</p>
                    </motion.div>
                  )}

                  <div>
                    <label className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider mb-2 block">Payment Channel</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(Object.keys(CHANNEL_DETAILS) as Channel[]).map((ch) => (
                        <button
                          key={ch}
                          onClick={() => setChannel(ch)}
                          className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-body transition-all ${
                            channel === ch
                              ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                              : 'border-slate-600 bg-slate-800/50 text-slate-400 hover:border-slate-500'
                          }`}
                        >
                          {CHANNEL_DETAILS[ch].icon}
                          <span className="font-semibold">{CHANNEL_DETAILS[ch].label}</span>
                          <span className="opacity-70 text-center leading-tight">{CHANNEL_DETAILS[ch].detail}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <Shield size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <p className="text-slate-400 text-xs font-body leading-relaxed">
                      Per our bylaws (Article 11), all withdrawals require dual signatures from the Chairperson and Treasurer/Secretary. Your donation is protected.
                    </p>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={!effectiveAmount || effectiveAmount < 100}
                    className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-display font-bold transition-all shadow-lg shadow-emerald-900/30 disabled:shadow-none"
                  >
                    {effectiveAmount >= 100 ? `Pledge KES ${effectiveAmount.toLocaleString()}` : 'Select or Enter Amount'}
                  </button>
                </div>
              ) : (
                receipt && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-5">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 flex items-center justify-center mx-auto">
                      <CheckCircle size={32} className="text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-xl">Pledge Recorded!</h3>
                      <p className="text-slate-400 text-sm font-body mt-1">Thank you for supporting Springs Of Hope</p>
                    </div>
                    <div className="text-left bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 space-y-3 font-mono">
                      <div className="flex justify-between text-xs"><span className="text-slate-400">Reference</span><span className="text-amber-400 font-semibold">{receipt.ref}</span></div>
                      <div className="flex justify-between text-xs"><span className="text-slate-400">Amount</span><span className="text-white font-semibold">KES {receipt.amount.toLocaleString()}</span></div>
                      <div className="flex justify-between text-xs"><span className="text-slate-400">Channel</span><span className="text-white">{CHANNEL_DETAILS[receipt.channel].label}</span></div>
                      <div className="flex justify-between text-xs"><span className="text-slate-400">Date</span><span className="text-white">{new Date().toLocaleDateString('en-KE', { day: '2-digit', month: 'short', year: 'numeric' })}</span></div>
                      <div className="border-t border-slate-700 pt-3 text-xs text-slate-500 leading-relaxed">
                        Disbursement requires dual authorization: Chairperson (Milo Augustine) + Treasurer/Secretary per Article 11 of the Springs Of Hope bylaws.
                      </div>
                    </div>
                    {receipt.channel === 'mpesa' && (
                      <div className="bg-green-900/20 border border-green-700/30 rounded-xl p-3 text-sm text-green-300 font-body">
                        Send via M-Pesa <span className="font-mono font-bold">Buy Goods Till: 616239</span>
                      </div>
                    )}
                    <button onClick={handleClose} className="w-full py-3 rounded-xl border border-slate-600 text-slate-300 hover:text-white hover:border-slate-500 font-display font-semibold text-sm transition-colors">
                      Close
                    </button>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
