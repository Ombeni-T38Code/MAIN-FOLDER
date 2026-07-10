import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Leaf, Droplets, Recycle, ThermometerSun, TreePine, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Environment() {
  const initiatives = [
    {
      title: "Afforestation & Seedlings",
      desc: "Large-scale tree planting and nurturing seedlings to restore local ecosystems and combat desertification.",
      icon: <TreePine className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Water Management",
      desc: "Strategic community solutions for water conservation and sustainable management of fragile resources.",
      icon: <Droplets className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Waste Recycling",
      desc: "Innovative projects to manage and recycle waste, creating a cleaner and greener living environment.",
      icon: <Recycle className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Climate Awareness",
      desc: "Training and institutional education to prepare communities for climate risks and adaptation.",
      icon: <ThermometerSun className="w-6 h-6 text-emerald-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Environment & Climate Resilience"
        description="Encouraging proactive environmental protection through sustainable community solutions."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-afforestation-a8d45146-1781853888360.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Guardians of the Landscape</h2>
              <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
                <p>
                  We encourage proactive environmental protection through sustainable community solutions designed for long-term ecological balance. Our strategic initiatives focus heavily on large-scale tree planting, community water conservation, innovative waste recycling, climate risk awareness, and institutional environmental education.
                </p>
                <p>
                  We actively support vulnerable communities to protect fragile natural resources and develop highly practical solutions for pressing climate challenges. By integrating traditional ecological knowledge with contemporary conservation techniques, we prepare local populations to adapt effectively to shifting weather patterns.
                </p>
                <p>
                  Our goal remains focused on empowering community members to serve as lifelong guardians of their immediate landscape, securing a clean, green future for generations.
                </p>
              </div>

              <div className="mt-10 p-8 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                  <Map className="w-5 h-5" />
                  Local Adaptation
                </h3>
                <p className="text-emerald-800">
                  By focusing on Turkana County's specific environmental context, we ensure our solutions are practical and sustainable for the Kakuma and Kalobeyei climate.
                </p>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {initiatives.map((initiative, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="bg-emerald-50 p-3 rounded-xl w-fit mb-4">{initiative.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-2">{initiative.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{initiative.desc}</p>
                </motion.div>
              ))}
              
              <div className="sm:col-span-2 mt-4">
                <div className="bg-slate-900 rounded-2xl p-8 text-white">
                  <h4 className="text-xl font-bold mb-4">Support Climate Resilience</h4>
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    Help us plant 10,000 more trees and secure water resources for our community.
                  </p>
                  <Button asChild className="bg-emerald-600 hover:bg-emerald-700 w-full rounded-xl">
                    <Link to="/involved/donate">Plant a Future</Link>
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
