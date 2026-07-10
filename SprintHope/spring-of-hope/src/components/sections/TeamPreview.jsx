import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin } from "lucide-react";

const team = [
  {
    name: "Emmanuel John",
    role: "Executive Director",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/team-member-1---executive-director-5491c513-1781864399854.webp",
  },
  {
    name: "Rebecca Akot",
    role: "Education Coordinator",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/team-member-2---education-coordinator-9a10dbd9-1781864400942.webp",
  },
  {
    name: "Samuel Deng",
    role: "Environment Lead",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/team-member-3---environment-lead-17cee5fc-1781864400820.webp",
  },
];

export function TeamPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Our Leadership</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
              Driven by <span className="text-emerald-600">Community</span> Passion
            </h3>
          </div>
          <Button
            asChild
            variant="ghost"
            className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 text-lg font-semibold group"
          >
            <Link to="/about/team">
              Meet All Members
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <div className="flex gap-3">
                    <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-emerald-600 transition-colors">
                      <Mail className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-emerald-600 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h4>
              <p className="text-emerald-600 font-semibold">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
