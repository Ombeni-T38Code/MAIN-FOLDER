import { PageHeader } from "@/components/PageHeader";
import { DonateForm } from "@/components/sections/DonateForm";
import { motion } from "framer-motion";
import { Gift, Heart, Calendar, Coffee } from "lucide-react";

export default function WaysToGive() {
  const options = [
    {
      title: "One-Time Donation",
      desc: "A single gift can provide immediate relief and jumpstart a community project in Kakuma.",
      icon: <Gift className="w-8 h-8 text-rose-500" />,
    },
    {
      title: "Monthly Giving",
      desc: "Join our circle of consistent supporters who provide the stability we need for long-term programs.",
      icon: <Calendar className="w-8 h-8 text-emerald-500" />,
    },
    {
      title: "Community Partner",
      desc: "Work with us as a local or international partner to scale our impact in Turkana County.",
      icon: <Heart className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "In-Kind Support",
      desc: "Donate school supplies, tools, or equipment that directly support our vocational training.",
      icon: <Coffee className="w-8 h-8 text-amber-500" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="Get Involved"
        title="Ways to Give"
        description="Every contribution, no matter the size, helps us build a brighter future for our community."
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Invest in Resilience</h2>
            <p className="text-lg text-slate-600">
              There are many ways to support Springs of Hope. Choose the one that's right for you and help us change lives in Kakuma and Kalobeyei.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {options.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:bg-white transition-all duration-500"
              >
                <div className="bg-white p-4 rounded-2xl shadow-sm w-fit mb-6">
                  {option.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{option.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{option.desc}</p>
              </motion.div>
            ))}
          </div>

          <DonateForm />
        </div>
      </section>
    </div>
  );
}
