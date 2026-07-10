import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Leaf, Music, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const programs = [
  {
    id: "livelihood",
    title: "Livelihood & Economic Empowerment",
    description: "Empowering families to achieve economic independence through grassroots entrepreneurship, VSLA, vocational training, and poultry projects.",
    icon: <Briefcase className="w-8 h-8 text-blue-600" />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-tailoring-e8b18e47-1781853889124.webp",
    color: "bg-blue-500",
    stats: "Income Generation",
    href: "/what-we-do/livelihood",
  },
  {
    id: "mhpss",
    title: "MHPSS & Peace Building",
    description: "Promoting deep healing and emotional wellbeing through professional counseling, music integration, play therapy, and community engagement.",
    icon: <Music className="w-8 h-8 text-rose-600" />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-music-art-04eb6053-1781853889097.webp",
    color: "bg-rose-500",
    stats: "Communal Trust",
    href: "/what-we-do/mhpss",
  },
  {
    id: "environment",
    title: "Environment & Climate Resilience",
    description: "Focused on large-scale tree planting, community water conservation, waste recycling, and institutional environmental education.",
    icon: <Leaf className="w-8 h-8 text-emerald-600" />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-afforestation-a8d45146-1781853888360.webp",
    color: "bg-emerald-500",
    stats: "Green Future",
    href: "/what-we-do/environment",
  },
  {
    id: "education",
    title: "Education & Mentorship Support",
    description: "Improving access to quality education through customized learning support, academic tutoring, and inspirational mentorship programs.",
    icon: <GraduationCap className="w-8 h-8 text-amber-600" />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-mentorship-da8ff39a-1781853888568.webp",
    color: "bg-amber-500",
    stats: "Next Gen Leaders",
    href: "/what-we-do/education",
  },
];

interface ProgramsProps {
  onDonate: () => void;
}

export function Programs({ onDonate }: ProgramsProps) {
  return (
    <section id="programs" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Our Focus Areas</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Creating Pathways to <span className="text-emerald-600">Self-Reliance</span>
            </h3>
          </div>
          <Button
            asChild
            variant="ghost"
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 text-lg font-semibold group"
          >
            <Link to="/what-we-do/education">
              Explore Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-slate-100 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <span className="text-sm font-bold text-slate-900">{program.stats}</span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="bg-slate-50 p-4 rounded-2xl w-fit mb-6 group-hover:bg-emerald-50 transition-colors duration-500">
                  {program.icon}
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{program.title}</h4>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                  {program.description}
                </p>
                
                <div className="flex flex-col gap-3 mt-auto">
                  <Button
                    asChild
                    className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl w-full h-12 font-bold group/btn"
                  >
                    <Link to={program.href}>
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button
                    onClick={onDonate}
                    variant="outline"
                    className="border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-emerald-600 rounded-xl w-full h-12 font-semibold transition-all"
                  >
                    Support This Program
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-10 md:p-16 rounded-[2.5rem] bg-emerald-600 relative overflow-hidden text-center md:text-left"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-20 -mb-20 blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <h4 className="text-3xl md:text-4xl font-bold text-white mb-6">Building Resilient Communities Together</h4>
              <p className="text-emerald-100 text-lg md:text-xl">
                At Springs Of Hope, we believe lasting change begins within the community. We empower refugees and host communities through education, economic opportunities, and environmental stewardship.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-white text-emerald-600 hover:bg-emerald-50 px-10 h-16 text-lg font-bold rounded-2xl shadow-lg"
              >
                <Link to="/about/history">LEARN MORE ABOUT US</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-white border-white/30 hover:bg-white/10 px-10 h-16 text-lg font-bold rounded-2xl"
              >
                <Link to="/what-we-do/education">EXPLORE ALL PROGRAMMES</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
