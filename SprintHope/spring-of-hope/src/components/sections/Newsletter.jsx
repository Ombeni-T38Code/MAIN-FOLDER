import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thank you for subscribing to our newsletter!");
    setEmail("");
  };

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-emerald-600 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          
          <div className="max-w-xl relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Stay Connected with Our Progress
            </h3>
            <p className="text-emerald-50 text-lg mb-0">
              Join our community of supporters. Receive monthly updates on our impact and how your support is making a difference.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full lg:max-w-md relative z-10">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 bg-white/10 border-white/20 text-white placeholder:text-emerald-100 rounded-xl focus:ring-white/30 focus:border-white/40"
                required
              />
              <Button
                type="submit"
                size="lg"
                className="bg-white text-emerald-600 hover:bg-emerald-50 h-14 px-8 rounded-xl font-bold transition-all shrink-0"
              >
                Subscribe
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </div>
            <p className="text-emerald-100/60 text-xs mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
