import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { HeartPulse, Activity, ShieldPlus, Baby } from "lucide-react";

export default function Healthcare() {
  const initiatives = [
    {
      title: "Mobile Medical Clinics",
      desc: "Bringing basic medical care, vaccinations, and screenings to remote areas without permanent facilities.",
      icon: <Activity className="w-8 h-8 text-rose-500" />,
    },
    {
      title: "Maternal Health",
      desc: "Specialized care for expecting mothers and infants to reduce mortality rates and ensure healthy starts.",
      icon: <Baby className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Disease Prevention",
      desc: "Widespread immunization programs and education on sanitation to prevent the spread of infectious diseases.",
      icon: <ShieldPlus className="w-8 h-8 text-emerald-500" />,
    },
    {
      title: "Emergency Relief",
      desc: "Rapid response medical aid during natural disasters, epidemics, or humanitarian crises.",
      icon: <HeartPulse className="w-8 h-8 text-amber-500" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Healthcare Outreach"
        description="Ensuring that distance and poverty never stand in the way of essential medical care."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/healthcare-impact-d95477cf-1781853097056.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Healing Communities</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We provide essential healthcare services to the world's most vulnerable populations. By combining mobile clinics with community health education, we create a sustainable model for long-term health improvement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {initiatives.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex gap-8 p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm h-fit group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-rose-50 border-y border-rose-100">
        <div className="container mx-auto px-4">
           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                 <img
                   src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
                   alt="Medical care"
                   className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl"
                 />
              </div>
              <div className="order-1 lg:order-2">
                 <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Impact in Numbers</h2>
                 <div className="space-y-8">
                    {[
                      { label: "Patients Treated Annually", value: "50,000+" },
                      { label: "Vaccinations Administered", value: "120,000+" },
                      { label: "Community Health Workers Trained", value: "500+" },
                      { label: "Emergency Responses Dispatched", value: "24" },
                    ].map((stat, i) => (
                      <div key={i} className="flex items-center justify-between border-b border-rose-200 pb-4">
                         <span className="text-slate-600 font-medium">{stat.label}</span>
                         <span className="text-2xl font-black text-rose-600">{stat.value}</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
