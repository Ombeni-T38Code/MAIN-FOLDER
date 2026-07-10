import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Music, Heart, MessageCircle, Palette, Theater, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MentalHealth() {
  const features = [
    {
      title: "Music for Social Cohesion",
      desc: "Using music as a tool for advocacy and bringing different communities together in harmony.",
      icon: <Music className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "Play Therapy",
      desc: "Helping children process trauma and express themselves through guided play and interaction.",
      icon: <Users className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Counseling",
      desc: "Professional mental health support and psychosocial services for individuals and groups.",
      icon: <Heart className="w-8 h-8 text-amber-600" />,
    },
    {
      title: "Art & Storytelling",
      desc: "Drawing, painting, and storytelling workshops to help process experiences and share narratives.",
      icon: <Palette className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "Theatre",
      desc: "Community theatre performances that raise awareness and promote peace building.",
      icon: <Theater className="w-8 h-8 text-purple-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="MHPSS & Peace Building"
        description="Supporting mental health and spiritual wellbeing through creative expression and community support."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-music-art-04eb6053-1781853889097.webp"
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
                Healing Through Expression
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                In the context of displacement, mental health and psychosocial support (MHPSS) are vital. We use creative arts—music, theatre, and drawing—to foster healing and social cohesion.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Our programs aim to reduce social tension and promote peace building between different refugee groups and host communities.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">MHPSS</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Holistic Support</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">Peace</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Building Focus</div>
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
