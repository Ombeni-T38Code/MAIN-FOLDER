import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "Foundation",
    title: "Refugee-Led Response",
    desc: "Springs Of Hope was established within the Kakuma Refugee Camp as a community-rooted organization to address immediate needs through displacement-informed solutions.",
  },
  {
    year: "Integration",
    title: "Bridging Communities",
    desc: "We expanded our reach to the Kalobeyei settlement and surrounding host communities in Turkana County, fostering harmony and shared progress.",
  },
  {
    year: "Pillar Growth",
    title: "Strategic Impact",
    desc: "Developing our multi-faceted model focusing on livelihoods, education, environmental protection, and mental wellbeing.",
  },
  {
    year: "Today",
    title: "Empowering Change",
    desc: "A recognized Refugee-Led Organization (RLO) breaking aid dependency cycles and unlocking sustainable pathways for thousands.",
  },
];

export default function History() {
  return (
    <div className="bg-white">
      <PageHeader
        category="About Us"
        title="Our Story"
        description="Tracing our journey from a community-led response to a leading RLO in Turkana County."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/kakuma-landscape-eae96c7c-1781853888013.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative border-l-2 border-emerald-100 ml-4 md:ml-0 md:before:absolute md:before:left-1/2 md:before:-ml-px md:before:h-full md:before:w-0.5 md:before:bg-emerald-100 md:border-0">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative mb-16 md:flex items-center ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden md:block absolute left-1/2 -ml-3 w-6 h-6 rounded-full bg-emerald-600 border-4 border-white shadow-sm z-10"></div>
                  
                  <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"}`}>
                    <div className={`bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-md ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                      <div className="text-2xl font-black text-emerald-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
