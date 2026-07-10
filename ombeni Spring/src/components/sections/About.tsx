import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function About() {
  const values = [
    {
      title: "Our Mission",
      desc: "To improve livelihoods, mental & spiritual wellbeings, promote access to education, and support environmental conservation and climate resilience.",
      icon: <Target className="w-6 h-6 text-emerald-600" />,
      color: "bg-emerald-50",
    },
    {
      title: "Our Vision",
      desc: "A self-reliant, empowered, and environmentally sustainable refugee and host community for a better future.",
      icon: <Eye className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-50",
    },
    {
      title: "Our Operation",
      desc: "We operate within Kakuma Refugee Camp, Kalobeyei settlement and surrounding host communities in Turkana County, Kenya.",
      icon: <Users className="w-6 h-6 text-purple-600" />,
      color: "bg-purple-50",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Who We Are</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Founded by refugees to <span className="text-emerald-600">strengthen communities</span>.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Springs Of Hope is a community-led nonprofit based in Kakuma, Kenya, dedicated to empowering refugees and host communities through education, sustainable livelihoods, and environmental action.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We work alongside communities to strengthen resilience, promote self-reliance, and create lasting impact through skills development, entrepreneurship, and climate initiatives.
            </p>
            
            <div className="mb-10 space-y-4">
              {[
                "Direct impact in Kakuma and Kalobeyei settlements.",
                "Holistic approach to mental health and peace building.",
                "Empowering livelihoods through skills and VSLA.",
                "Promoting education and environmental resilience."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">
              <Link to="/about/history">Learn Our Story</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/kakuma-landscape-eae96c7c-1781853888013.webp"
                alt="Refugee Community in Kakuma"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-emerald-600 p-8 rounded-2xl shadow-xl text-white hidden md:block max-w-[280px]">
              <div className="text-4xl font-bold mb-1">RLO</div>
              <div className="text-emerald-100 font-medium">Refugee-Led Organization based in Kakuma</div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow ${value.color}`}
            >
              <div className="bg-white p-3 rounded-xl w-fit shadow-sm mb-6">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
              <p className="text-slate-600 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
