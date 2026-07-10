import { motion } from "framer-motion";

function PageHeader({ title, description, image, category }) {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center overflow-hidden">
      {image ? (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 via-emerald-600 to-slate-900">
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {category && (
            <span className="inline-block bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 uppercase tracking-widest text-sm px-4 py-2 rounded-full mb-6">
              {category}
            </span>
          )}

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export { PageHeader };
export default PageHeader;