import { motion } from "framer-motion";
import { Shield, Users, Lightbulb, Heart, Target, Globe } from "lucide-react";

const values = [
  {
    title: "Community-Led",
    description: "Our solutions are born within the community, ensuring they are relevant and sustainable.",
    icon: <Users className="w-8 h-8 text-emerald-600" />,
  },
  {
    title: "Integrity",
    description: "We maintain the highest standards of transparency and accountability in all our actions.",
    icon: <Shield className="w-8 h-8 text-blue-600" />,
  },
  {
    title: "Innovation",
    description: "We embrace creative solutions to address the complex challenges faced by our community.",
    icon: <Lightbulb className="w-8 h-8 text-amber-600" />,
  },
  {
    title: "Empowerment",
    description: "We believe in providing the tools and knowledge for people to build their own futures.",
    icon: <Target className="w-8 h-8 text-rose-600" />,
  },
  {
    title: "Inclusivity",
    description: "We serve everyone regardless of their background, ensuring no one is left behind.",
    icon: <Globe className="w-8 h-8 text-purple-600" />,
  },
  {
    title: "Compassion",
    description: "Empathy is at the heart of everything we do, driving our commitment to serve.",
    icon: <Heart className="w-8 h-8 text-pink-600" />,
  },
];

export function Values() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Our Foundations</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Our Core Values</h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            These principles guide our work and define our commitment to the communities we serve in Kakuma.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6 bg-white p-4 rounded-2xl w-fit shadow-sm">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
