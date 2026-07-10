import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Shield } from "lucide-react";

export default function MissionVision() {
  const values = [
    {
      title: "Resilience",
      desc: "We believe in the innate strength of our community to overcome displacement and build better futures.",
      icon: <Shield className="w-8 h-8 text-emerald-500" />,
    },
    {
      title: "Sustainability",
      desc: "Our initiatives are designed for long-term impact, reducing aid dependency through self-reliance.",
      icon: <Target className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Empathy",
      desc: "As refugees ourselves, we approach our work with deep understanding and shared experience.",
      icon: <Heart className="w-8 h-8 text-rose-500" />,
    },
    {
      title: "Empowerment",
      desc: "We focus on unlocking the potential of every individual through skills, tools, and opportunity.",
      icon: <Eye className="w-8 h-8 text-amber-500" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="About Us"
        title="Our Mission & Vision"
        description="Driven by the resilience of our community in Kakuma and Kalobeyei."
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                To improve livelihoods, mental & spiritual wellbeings, promote access to education, and support environmental conservation and climate resilience among vulnerable communities.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                As a Refugee-Led Organization, we understand the unique challenges of our community and strive to create home-grown solutions that foster long-term resilience and dignity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-emerald-600 p-12 rounded-[2.5rem] text-white"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-emerald-100">Our Vision</h2>
              <p className="text-xl leading-relaxed italic border-l-4 border-emerald-400 pl-6">
                "A self-reliant, empowered, and environmentally sustainable refugee and host community for better future."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600">The principles that guide our work and define our organization.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
