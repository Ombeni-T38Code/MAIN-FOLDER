import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "David Lokiru",
    role: "Executive Director",
    bio: "A visionary leader with deep roots in the Kakuma community, dedicated to empowering fellow refugees through sustainable initiatives.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/executive-director-5a4591c4-1781863379582.webp",
  },
  {
    name: "Sarah Akot",
    role: "Operations Manager",
    bio: "Ensures the smooth day-to-day running of our programs with a focus on efficiency and community accountability.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/operations-manager-993b87e6-1781863379316.webp",
  },
  {
    name: "John Malish",
    role: "Education Coordinator",
    bio: "Passionate about unlocking potential through learning, John manages our remedial and mentorship programs.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-coordinator-37ce05b2-1781863380006.webp",
  },
  {
    name: "Grace Achan",
    role: "Livelihood Program Lead",
    bio: "Expert in economic empowerment, supporting VSLA groups and vocational training projects across the camp.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-lead-7fbc0d17-1781863379874.webp",
  },
  {
    name: "Samuel Deng",
    role: "MHPSS Specialist",
    bio: "Provides compassionate counseling and peace-building workshops to foster emotional wellbeing and social cohesion.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-specialist-9653cb5a-1781863380604.webp",
  },
  {
    name: "Esther Ladu",
    role: "Environmental Lead",
    bio: "A champion for climate resilience, Esther spearheads our tree-planting and waste-recycling initiatives.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-lead-b1d5a6e4-1781863380074.webp",
  },
  {
    name: "Peter Gatluak",
    role: "Outreach Officer",
    bio: "Building bridges between refugee and host communities to ensure inclusive participation in all our programs.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/outreach-officer-7cfebbdb-1781863379548.webp",
  },
];

export default function Team() {
  return (
    <div className="bg-white">
      <PageHeader
        category="About Us"
        title="Our Team"
        description="Meet the passionate individuals working to bring hope and self-reliance to Kakuma."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/team-members-ce3b9fdf-1781853096761.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Who Leads Us</h2>
            <p className="text-lg text-slate-600">
              As a Refugee-Led Organization (RLO), our leadership comes directly from the community we serve. This ensures our programs are relevant, impactful, and sustainable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-6 shadow-md transition-transform duration-500 group-hover:-translate-y-2">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-emerald-600 font-medium mb-4">{member.role}</p>
                <p className="text-slate-500 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Want to partner with us?</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto">
            We are always looking for organizations and individuals to collaborate with in Turkana County.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
