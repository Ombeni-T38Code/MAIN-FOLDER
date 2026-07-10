import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { FileText, Download, ExternalLink } from "lucide-react";

const reports = [
  { year: "2026", title: "Projected Impact Strategy", file: "strategy-2026.pdf" },
  { year: "2025", title: "Community Resilience Review", file: "review-2025.pdf" },
];

export default function AnnualReports() {
  return (
    <div className="bg-white">
      <PageHeader
        category="Our Impact"
        title="Reports & Transparency"
        description="Insights into our operations and the lives we've impacted in Kakuma and Kalobeyei."
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Commitment to Accountability</h2>
            <div className="space-y-4">
               {reports.map((report, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.05 }}
                   className="group flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-emerald-200 hover:shadow-md transition-all cursor-pointer"
                 >
                   <div className="flex items-center gap-6">
                      <div className="bg-white p-4 rounded-xl shadow-sm text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                         <FileText size={24} />
                      </div>
                      <div>
                         <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{report.year}</span>
                         <h3 className="text-xl font-bold text-slate-900">{report.title}</h3>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-bold text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all">
                         <Download size={16} /> View Report
                      </button>
                   </div>
                 </motion.div>
               ))}
            </div>

            <div className="mt-20 p-12 rounded-[2.5rem] bg-emerald-50 border border-emerald-100 flex flex-col md:flex-row items-center gap-10">
               <div className="shrink-0 bg-white p-6 rounded-3xl shadow-sm text-center">
                  <div className="text-4xl font-black text-emerald-600">100%</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Refugee-Led</div>
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Our Promise</h3>
                  <p className="text-slate-600 leading-relaxed">
                     As a community-led organization, we ensure that every resource is utilized to directly benefit the refugee and host communities we serve. Transparency is at the core of our operations.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
