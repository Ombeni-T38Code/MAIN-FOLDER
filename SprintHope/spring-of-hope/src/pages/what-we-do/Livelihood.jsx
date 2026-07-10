import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, Handshake, Scissors, Zap, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Livelihood() {
  const features = [
    {
      title: "VSLA",
      desc: "Village Savings Loans and Association (VSLA) providing community-based microfinance solutions.",
      icon: <Coins className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "Economic Recovery",
      desc: "Supporting the recovery of livelihoods through market linkage and resource provision.",
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Inclusive Economy",
      desc: "Ensuring that all community members, including the most vulnerable, have access to economic opportunities.",
      icon: <Handshake className="w-8 h-8 text-amber-600" />,
    },
    {
      title: "Poultry Rearing",
      desc: "Technical training and startup support for sustainable poultry farming as a source of income.",
      icon: <Zap className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "Tailoring",
      desc: "Professional tailoring and dressmaking courses to equip individuals with marketable skills.",
      icon: <Scissors className="w-8 h-8 text-purple-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Livelihood & Economic Recovery"
        description="Fostering self-reliance through economic empowerment and skill-building programs."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelivelihood-tailoring-e8b18e47-1781853889124.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
                Building Economic Resilience
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Our livelihood initiatives are designed to move families from dependency to self-reliance. By providing skills and access to finance, we empower them to build their own futures.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Through our VSLA model and vocational training like tailoring and poultry rearing, we are creating a more inclusive and resilient economy in Kakuma.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">VSLA</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Savings Model</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">Skills</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Based Training</div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
