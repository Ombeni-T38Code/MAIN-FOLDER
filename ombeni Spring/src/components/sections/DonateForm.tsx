import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, CreditCard, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function DonateForm() {
  const [amount, setAmount] = useState<string>("50");
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(false);

  const amounts = ["25", "50", "100", "250", "500"];

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock donation process
    setTimeout(() => {
      setLoading(false);
      toast.success(`Thank you for your generous support of $${amount}!`);
    }, 1500);
  };

  return (
    <section id="donate" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto bg-slate-50 rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col lg:flex-row">
          {/* Left Side: Content */}
          <div className="lg:w-1/2 p-10 md:p-16 bg-emerald-600 text-white relative">
             <div className="absolute top-0 right-0 p-8">
                <Heart className="w-16 h-16 text-white/10" fill="currentColor" />
             </div>
             
             <h2 className="text-sm font-bold tracking-widest text-emerald-200 uppercase mb-4">Invest in Change</h2>
             <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Your Kindness Can <span className="text-emerald-300">Empower Communities</span> Today</h3>
             
             <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-xl h-fit">
                     <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-bold text-xl mb-1">Transparency</h4>
                     <p className="text-emerald-50">We are committed to full accountability for all resources entrusted to us.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-xl h-fit">
                     <Heart className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-bold text-xl mb-1">Direct Impact</h4>
                     <p className="text-emerald-50">Your support directly funds education, livelihoods, and environmental resilience in Kakuma.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-white/10 p-3 rounded-xl h-fit">
                     <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                     <h4 className="font-bold text-xl mb-1">Secure Payment</h4>
                     <p className="text-emerald-50">Your information is protected by bank-level encryption.</p>
                  </div>
                </div>
             </div>
             
             <div className="pt-8 border-t border-white/20">
                <p className="italic text-emerald-100">
                  "We believe that lasting change begins within the community. Thank you for standing with us."
                </p>
                <p className="mt-4 font-bold">\u2014 Springs of Hope Team</p>
             </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-1/2 p-10 md:p-16 bg-white">
            <form onSubmit={handleDonate} className="space-y-8">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-6">Choose an amount to give</h4>
                <div className="grid grid-cols-3 gap-3">
                  {amounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setIsCustom(false);
                      }}
                      className={`py-4 rounded-2xl font-bold text-lg transition-all border-2 ${
                        !isCustom && amount === amt
                          ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-200"
                          : "bg-white border-slate-100 text-slate-600 hover:border-emerald-200"
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsCustom(true)}
                    className={`py-4 rounded-2xl font-bold text-lg transition-all border-2 ${
                      isCustom
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-200"
                        : "bg-white border-slate-100 text-slate-600 hover:border-emerald-200"
                    }`}
                  >
                    Custom
                  </button>
                </div>
                
                {isCustom && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4"
                  >
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount"
                        className="pl-8 h-14 rounded-xl border-slate-200 text-lg font-medium focus-visible:ring-emerald-500"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-bold text-slate-900">Your Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" className="h-12 rounded-xl border-slate-200" required />
                  <Input placeholder="Last Name" className="h-12 rounded-xl border-slate-200" required />
                </div>
                <Input type="email" placeholder="Email Address" className="h-12 rounded-xl border-slate-200" required />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-16 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xl font-bold shadow-lg shadow-emerald-100 transition-all active:scale-[0.98]"
              >
                {loading ? "Processing..." : `Donate $${amount} Now`}
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
