import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Droplets, Sun, Wind, ShieldCheck } from "lucide-react";

export default function CleanWater() {
  const steps = [
    {
      title: "Geographical Survey",
      desc: "Identifying underground aquifers and optimal locations for sustainable water extraction.",
      icon: <Wind className="w-8 h-8 text-sky-500" />,
    },
    {
      title: "Solar Pump Installation",
      desc: "Using clean, renewable energy to power pumps that provide a consistent water flow without fuel costs.",
      icon: <Sun className="w-8 h-8 text-amber-500" />,
    },
    {
      title: "Filtration Systems",
      desc: "Implementing advanced filtration to ensure water is safe from contaminants and water-borne diseases.",
      icon: <Droplets className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "WASH Education",
      desc: "Teaching communities Water, Sanitation, and Hygiene (WASH) practices to maximize health benefits.",
      icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Clean Water Initiative"
        description="Water is life. We're dedicated to bringing safe, sustainable water to the world's most parched regions."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/water-impact-db0567b4-1781853097067.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Solving the Global Water Crisis
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                In many parts of the world, women and children walk for hours every day just to fetch water that is often contaminated. This takes them away from school and work, and exposes them to life-threatening diseases.
              </p>
              <div className="p-10 rounded-[3rem] bg-sky-600 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-20"><Droplets size={120} /></div>
                 <h4 className="text-2xl font-bold mb-4 relative z-10">Our Solar Solution</h4>
                 <p className="relative z-10 text-sky-50 leading-relaxed">
                   By using solar power to pump water directly to village centers, we provide communities with a reliable source of clean water that requires minimal maintenance and zero fuel costs.
                 </p>
              </div>
            </motion.div>

            <div className="space-y-6">
               {steps.map((step, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.1 }}
                   className="flex gap-6 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 transition-all"
                 >
                   <div className="shrink-0 bg-white p-3 rounded-xl shadow-sm h-fit">
                      {step.icon}
                   </div>
                   <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
         <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-slate-900 mb-4">The Impact of Clean Water</h2>
               <p className="text-slate-600">See how one well can transform an entire community.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { title: "Health", desc: "90% reduction in water-borne diseases like cholera and dysentery." },
                 { title: "Education", desc: "50% increase in school attendance, as children no longer have to spend mornings fetching water." },
                 { title: "Economy", desc: "Women have 15-20 extra hours per week to dedicate to small businesses and agriculture." },
               ].map((item, i) => (
                 <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-center">
                    <h3 className="text-2xl font-bold text-sky-600 mb-4">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
