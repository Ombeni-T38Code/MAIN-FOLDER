import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Droplets, Leaf, Recycle, Wind, CloudRain, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Environment() {
  const features = [
    {
      title: "Water Management",
      desc: "Implementing sustainable water harvesting and management systems for the community.",
      icon: <Droplets className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Afforestation",
      desc: "Seedling distribution and tree planting initiatives to combat deforestation and desertification.",
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "Waste Recycling",
      desc: "Community-led waste management and recycling projects to keep our environment clean.",
      icon: <Recycle className="w-8 h-8 text-amber-600" />,
    },
    {
      title: "Climate Awareness",
      desc: "Training and workshops to educate the community on climate resilience and environmental care.",
      icon: <Wind className="w-8 h-8 text-indigo-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Environment & Climate Resilience"
        description="Supporting environmental conservation and building resilience against the harsh impacts of climate change."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-afforestation-a8d45146-1781853888360.webp"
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
                Protecting Our Future
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                In Turkana County, environmental conservation is not just about nature; it's about survival. Our programs focus on building a sustainable ecosystem for refugees and host communities.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Through water management and afforestation, we are working to create a greener, more resilient environment that can withstand the challenges of climate change.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">Tree</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Seedlings Planted</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">Water</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Management Systems</div>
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
