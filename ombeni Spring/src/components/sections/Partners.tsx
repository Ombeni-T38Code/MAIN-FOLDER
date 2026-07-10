import { motion } from "framer-motion";

const partners = [
  { name: "UNHCR", category: "Global Support" },
  { name: "Lutheran World Federation", category: "Implementation" },
  { name: "World Food Programme", category: "Aid Partner" },
  { name: "Danish Refugee Council", category: "Resilience" },
  { name: "Norwegian Refugee Council", category: "Education" },
  { name: "Community Groups", category: "Local Grassroots" },
];

export function Partners() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">Trusted By & Working With</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-300"
            >
              <div className="text-lg font-black text-slate-400 text-center mb-1 group-hover:text-emerald-600">
                {partner.name}
              </div>
              <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                {partner.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
