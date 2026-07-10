import { motion } from "framer-motion";

const milestones = [
  {
    year: "2021",
    title: "The Beginning",
    description: "Founded as a grassroots initiative by refugee community leaders in Kakuma to address education gaps.",
  },
  {
    year: "2022",
    title: "Livelihood Launch",
    description: "Expanded into economic empowerment with vocational training and poultry farming projects.",
  },
  {
    year: "2023",
    title: "Environmental Resilience",
    description: "Initiated large-scale tree planting and climate education programs across the settlement.",
  },
  {
    year: "2024",
    title: "Holistic Healing",
    description: "Launched our MHPSS program, integrating music and play therapy for communal healing.",
  },
  {
    year: "2025",
    title: "Regional Recognition",
    description: "Registered as a formal RLO and expanded partnerships with international humanitarian agencies.",
  },
];

export function Timeline() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Our Journey</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Milestones of Hope</h3>
          <p className="text-slate-600 text-lg">
            From a small gathering to a robust organization, follow our path of resilience and growth.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-slate-100 hidden md:block"></div>

          <div className="space-y-12 relative">
            {milestones.map((m, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1 w-full text-center md:text-left">
                  <div className={`p-8 rounded-[2rem] bg-slate-50 border border-slate-100 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}>
                    <span className="inline-block px-4 py-1 rounded-full bg-emerald-600 text-white font-bold text-sm mb-4">
                      {m.year}
                    </span>
                    <h4 className="text-2xl font-bold text-slate-900 mb-3">{m.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{m.description}</p>
                  </div>
                </div>

                <div className="relative z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white border-4 border-emerald-600 shadow-lg shrink-0">
                  <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
                </div>

                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
