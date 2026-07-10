import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Building2, Handshake, Globe, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CorporatePartners() {
  const benefits = [
    {
      title: "Brand Alignment",
      desc: "Associate your brand with a globally recognized and respected humanitarian organization.",
      icon: <Handshake className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "Employee Engagement",
      desc: "Boost morale and retention by offering your employees unique volunteering opportunities.",
      icon: <Building2 className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Global Impact",
      desc: "Directly fund large-scale projects that transform entire communities and regions.",
      icon: <Globe className="w-8 h-8 text-amber-600" />,
    },
    {
      title: "Tax Benefits",
      desc: "Receive full tax documentation for your corporate social responsibility contributions.",
      icon: <Zap className="w-8 h-8 text-rose-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="Get Involved"
        title="Corporate Partnership"
        description="Collaborate with us to create a sustainable world. Your organization can be the catalyst for global change."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/corporate-partnership-745935fc-1781853099728.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
           <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Partnering for Progress</h2>
              <p className="text-lg text-slate-600">
                We work with businesses of all sizes to design partnership models that align with their corporate values and our humanitarian goals.
              </p>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 text-center"
                >
                   <div className="inline-flex p-4 rounded-2xl bg-white shadow-sm mb-6 text-emerald-600">
                      {benefit.icon}
                   </div>
                   <h3 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
                   <p className="text-slate-500 text-sm leading-relaxed">{benefit.desc}</p>
                </motion.div>
              ))}
           </div>

           <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                 <h2 className="text-3xl md:text-5xl font-bold mb-8">Corporate Match Program</h2>
                 <p className="text-emerald-50 text-lg leading-relaxed mb-8">
                    Double your employees' impact by matching their donations. It's an easy way to show your commitment to the causes your team cares about.
                 </p>
                 <Button className="bg-white text-emerald-600 hover:bg-emerald-50 px-10 h-16 text-lg font-bold rounded-2xl shadow-xl">
                    Get the Partnership Kit
                 </Button>
              </div>
              <div className="lg:w-1/2">
                 <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: "Active Partners", value: "120+" },
                      { label: "Funds Matched", value: "$4.5M" },
                      { label: "Countries Supported", value: "32" },
                      { label: "Partner Events", value: "850+" },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/10 p-8 rounded-3xl border border-white/20">
                         <div className="text-3xl font-black mb-1">{stat.value}</div>
                         <div className="text-[10px] uppercase font-bold tracking-widest text-emerald-200">{stat.label}</div>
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
