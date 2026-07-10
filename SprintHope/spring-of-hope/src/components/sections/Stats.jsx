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
    desc: "Refugees and host community members reached through education and inclusion programs.",
  },
  {
    label: "Community-Led Projects",
    value: "5+",
    desc: "Local initiatives advancing resilience, innovation, and sustainable growth.",
  },
  {
    label: "Sustainable Programs",
    value: "2+",
    desc: "Programs strengthening education, livelihoods, wellbeing, and climate action.",
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-600/20 text-emerald-400 text-sm font-semibold uppercase tracking-wider mb-4">
            Our Impact
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Creating Lasting Change
          </h2>

          <p className="text-lg text-slate-400 leading-relaxed">
            Springs of Hope empowers refugees and host communities through
            education, livelihoods, mental wellbeing, environmental
            conservation, and community-led development initiatives.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 text-center hover:bg-white/10 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-extrabold text-emerald-400 mb-3">
                {stat.value}
              </div>

              <h3 className="text-lg font-bold text-white mb-3">
                {stat.label}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-600 text-white font-semibold shadow-lg">
            Building Hope • Empowering Communities • Creating Opportunities
          </div>
        </motion.div>
      </div>
    </section>
  );
}