import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { BarChart3, PieChart, TrendingUp, Users2 } from "lucide-react";

export default function ImpactStats() {
  const stats = [
    { label: "Learners Empowered", value: "300+", icon: <Users2 className="w-6 h-6" /> },
    { label: "Livelihood Opportunities", value: "120+", icon: <TrendingUp className="w-6 h-6" /> },
    { label: "Community Members Reached", value: "1K+", icon: <BarChart3 className="w-6 h-6" /> },
    { label: "Community-Led Projects", value: "5+", icon: <PieChart className="w-6 h-6" /> },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="Our Impact"
        title="Impact Statistics"
        description="We believe in transparency and measurable results for our community in Kakuma and Kalobeyei."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/impact-data-viz-d91e83f7-1781853097016.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8 mb-24">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-10 rounded-3xl border border-slate-100 text-center hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex p-4 rounded-2xl bg-white text-emerald-600 shadow-sm mb-6">
                  {stat.icon}
                </div>
                <div className="text-4xl font-black text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-500 font-medium text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-16">
             <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Efficiency & Accountability</h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                   As a Refugee-Led Organization, we prioritize direct impact. We ensure that our resources are utilized effectively to strengthen community resilience and foster self-reliance.
                </p>
                <div className="space-y-6">
                   <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-emerald-400 font-bold uppercase tracking-widest text-sm">Programs</span>
                      <span className="text-2xl font-black">90%</span>
                   </div>
                   <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-slate-500 font-bold uppercase tracking-widest text-sm">Administration</span>
                      <span className="text-2xl font-black text-slate-400">7%</span>
                   </div>
                   <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-slate-500 font-bold uppercase tracking-widest text-sm">Fundraising</span>
                      <span className="text-2xl font-black text-slate-400">3%</span>
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                <div className="bg-white/5 h-64 rounded-3xl p-6 flex flex-col justify-end border border-white/10">
                   <div className="text-4xl font-black mb-2">RLO</div>
                   <div className="text-xs text-slate-500 uppercase font-bold">Refugee-Led Org</div>
                </div>
                <div className="bg-emerald-600 h-64 rounded-3xl p-6 flex flex-col justify-end shadow-xl">
                   <div className="text-4xl font-black mb-2">100%</div>
                   <div className="text-xs text-emerald-100 uppercase font-bold">Community Rooted</div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
