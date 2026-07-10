import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Music, MessageCircle, Heart, Palette, Theater, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function MentalHealth() {
  const methods = [
    {
      title: "Music & Advocacy",
      desc: "Using music as a tool for social cohesion, emotional expression, and community advocacy.",
      icon: <Music className="w-6 h-6 text-rose-600" />,
    },
    {
      title: "Professional Counseling",
      desc: "Safe spaces for individuals to receive professional support and process traumatic experiences.",
      icon: <MessageCircle className="w-6 h-6 text-rose-600" />,
    },
    {
      title: "Play Therapy",
      desc: "Structured play sessions for children to express emotions and develop healthy coping mechanisms.",
      icon: <Heart className="w-6 h-6 text-rose-600" />,
    },
    {
      title: "Creative Arts",
      desc: "Storytelling, drawing, painting, and theatre to reconnect with cultural roots and heal together.",
      icon: <Palette className="w-6 h-6 text-rose-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="MHPSS & Peace Building"
        description="Promoting deep healing, emotional wellbeing, and peaceful communities through inclusive frameworks."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-music-art-04eb6053-1781853889097.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Healing Hearts, Building Peace</h2>
              <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
                <p>
                  We promote deep healing, emotional wellbeing, and peaceful communities through inclusive mental health frameworks and customized psychosocial support programs. Through professional counseling, cultural storytelling, collaborative creative activities, music integration, play therapy, and active community engagement.
                </p>
                <p>
                  We help displaced individuals recover from trauma, reconnect deeply, and strengthen peaceful relationships. Our focus relies on establishing safe, supportive spaces where communal trust can grow and historical wounds can heal together.
                </p>
                <p>
                  By combining modern therapeutic approaches with traditional peace-building strategies, we encourage harmony and minimize conflict, enabling diverse populations to build unified, resilient futures rooted firmly in empathy, mutual respect, and collaborative understanding.
                </p>
              </div>

              <div className="mt-10 p-8 bg-rose-50 rounded-2xl border border-rose-100 flex items-start gap-6">
                <div className="bg-rose-600 p-3 rounded-xl text-white shrink-0">
                  <Theater className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-rose-900 mb-2">Theatre for Change</h3>
                  <p className="text-rose-800 text-sm">
                    Our community theatre programs allow youth to dramatize challenges and co-create solutions for peaceful coexistence.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {methods.map((method, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="bg-rose-50 p-3 rounded-xl w-fit mb-4">{method.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-2">{method.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{method.desc}</p>
                </motion.div>
              ))}
              
              <div className="sm:col-span-2 mt-4">
                <div className="bg-slate-900 rounded-2xl p-8 text-white">
                  <h4 className="text-xl font-bold mb-4">Support Our Healing Programs</h4>
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    Help us reach more individuals with counseling and peace-building initiatives in Kakuma and Kalobeyei.
                  </p>
                  <Button asChild className="bg-rose-600 hover:bg-rose-700 w-full rounded-xl">
                    <Link to="/involved/donate">Support Healing</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
