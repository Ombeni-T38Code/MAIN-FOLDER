import { motion } from "framer-motion";

const stats = [
  {
    label: "Learners Empowered",
    value: "300+",
    desc: "Youth and adults trained in digital and vocational skills.",
  },
  {
    label: "Livelihood Opportunities",
    value: "120+",
    desc: "People supported through entrepreneurship and income generation.",
  },
  {
    label: "Community Members Reached",
    value: "1K+",
    desc: "Refugees and hosts reached through education and inclusion.",
  },
  {
    label: "Community-Led Projects",
    value: "5+",
    desc: "Local initiatives advancing resilience and sustainable growth.",
  },
  {
    label: "Sustainable Programs",
    value: "2+",
    desc: "Programs strengthening education, livelihoods, and wellbeing.",
  },
];

export function Stats() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">OUR IMPACT SINCE 2026</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Creating Community Impact</h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            Springs Of Hope expands access to education, strengthens livelihoods, promotes social inclusion, and supports sustainable community growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="text-4xl md:text-5xl font-black text-emerald-500 mb-4 transition-transform group-hover:scale-110">
                {stat.value}
              </div>
              <div className="text-lg font-bold text-slate-100 mb-2">{stat.label}</div>
              <p className="text-sm text-slate-400 leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
