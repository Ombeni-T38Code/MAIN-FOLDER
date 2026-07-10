import { motion } from "framer-motion";
import { CheckCircle2, Target, Eye, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function About() {
  const values = [
    {
      title: "Our Mission",
      desc: "To improve livelihoods, mental and spiritual wellbeing, promote access to education, and support environmental conservation and climate resilience.",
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
      desc: "We operate within Kakuma Refugee Camp, Kalobeyei Settlement, and surrounding host communities in Turkana County, Kenya.",
      icon: <Users className="w-6 h-6 text-purple-600" />,
      color: "bg-purple-50",
    },
  ];

  const highlights = [
    "Direct impact in Kakuma and Kalobeyei settlements",
    "Holistic approach to mental health and peacebuilding",
    "Empowering livelihoods through skills and VSLA programs",
    "Promoting education and environmental resilience",
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">
              Who We Are
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Founded by refugees to{" "}
              <span className="text-emerald-600">
                strengthen communities
              </span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Springs of Hope is a community-led nonprofit organization based in
              Kakuma, Kenya, dedicated to empowering refugees and host
              communities through education, sustainable livelihoods,
              environmental conservation, and wellbeing initiatives.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We work alongside communities to strengthen resilience, promote
              self-reliance, and create lasting impact through skills
              development, entrepreneurship, climate action, and social
              empowerment programs.
            </p>

            <div className="space-y-4 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <Button
              asChild
              size="lg"
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8"
            >
              <Link to="/about/history">Learn Our Story</Link>
            </Button>
          </motion.div>

          {/* Image */}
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
                alt="Springs of Hope Community"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-8 -left-8 hidden md:block bg-emerald-600 text-white p-8 rounded-2xl shadow-xl max-w-xs">
              <h3 className="text-4xl font-bold mb-2">RLO</h3>
              <p className="text-emerald-100">
                Refugee-Led Organization based in Kakuma, Kenya
              </p>
            </div>
          </motion.div>
        </div>

        {/* Mission / Vision / Operations */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`${value.color} p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all`}
            >
              <div className="bg-white p-3 rounded-xl w-fit shadow-sm mb-6">
                {value.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {value.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}