import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  onDonate: () => void;
  onExplore: () => void;
}

export function Hero({ onDonate, onExplore }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/kakuma-landscape-eae96c7c-1781853888013.webp"
          alt="Springs of Hope Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-6">
            <span>Refugee-Led Organization • Kakuma, Kenya</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Empowering <span className="text-emerald-400">Refugee Communities</span> through Community-Led Action
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-3xl mx-auto">
            Based in Kakuma and Kalobeyei, Springs of Hope is a refugee-led organization dedicated to livelihood empowerment, education, climate resilience, and mental health support for a self-reliant future.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={onDonate}
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-14 text-lg rounded-full w-full sm:w-auto shadow-lg shadow-emerald-900/20 group"
            >
              Support Our Mission
              <Heart className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" />
            </Button>
            <Button
              onClick={onExplore}
              variant="outline"
              size="lg"
              className="text-white border-white/30 hover:bg-white/10 px-8 h-14 text-lg rounded-full w-full sm:w-auto group"
            >
              Explore Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 hidden lg:block">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-1">RLO</div>
              <div className="text-slate-300 text-sm">Refugee-Led Org</div>
            </div>
            <div className="text-center border-x border-white/10">
              <div className="text-3xl font-bold text-emerald-400 mb-1">Kakuma</div>
              <div className="text-slate-300 text-sm">Operational Base</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-1">100%</div>
              <div className="text-slate-300 text-sm">Community Rooted</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
