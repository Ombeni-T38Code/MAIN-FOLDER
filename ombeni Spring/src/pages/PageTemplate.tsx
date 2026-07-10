import { motion } from "framer-motion";

interface PageTemplateProps {
  title: string;
  description: string;
}

export default function PageTemplate({ title, description }: PageTemplateProps) {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">{title}</h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">{description}</p>
          
          <div className="bg-emerald-50 rounded-3xl p-8 md:p-12 border border-emerald-100">
             <h2 className="text-2xl font-bold text-emerald-900 mb-4">Coming Soon</h2>
             <p className="text-emerald-700">
               We are currently working hard to bring you more detailed information about this area of our work. 
               Please check back soon for updates!
             </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
