import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  description: string;
  image?: string;
  category?: string;
}

export function PageHeader({ title, description, image, category }: PageHeaderProps) {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
      {image ? (
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-emerald-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.15),transparent)]"></div>
        </div>
      )}

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {category && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6 uppercase tracking-widest">
              {category}
            </div>
          )}
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
            {title}
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
