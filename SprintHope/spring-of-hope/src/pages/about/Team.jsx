import { motion } from "framer-motion";
import { Mail, Globe, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  {
    name: "David Lokiru",
    role: "Executive Director",
    bio: "A visionary leader dedicated to empowering refugee and host communities through sustainable development and community-led solutions.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/executive-director-5a4591c4-1781863379582.webp",
  },
  {
    name: "Sarah Akot",
    role: "Operations Manager",
    bio: "Coordinates programs and ensures effective implementation of community initiatives and partnerships.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/operations-manager-993b87e6-1781863379316.webp",
  },
  {
    name: "John Malish",
    role: "Education Coordinator",
    bio: "Passionate about creating educational opportunities and empowering young people through learning.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-coordinator-37ce05b2-1781863380006.webp",
  },
  {
    name: "Grace Achan",
    role: "Livelihood Program Lead",
    bio: "Supports entrepreneurship, vocational training, and economic empowerment initiatives.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-lead-7fbc0d17-1781863379874.webp",
  },
  {
    name: "Samuel Deng",
    role: "MHPSS Specialist",
    bio: "Provides psychosocial support, counseling services, and peace-building programs.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/mhpss-specialist-9653cb5a-1781863380604.webp",
  },
  {
    name: "Esther Ladu",
    role: "Environmental Lead",
    bio: "Leads environmental conservation and climate resilience initiatives across communities.",
    image:
      "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/environment-lead-b1d5a6e4-1781863380074.webp",
  },
];

export default function Team() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/team-members-ce3b9fdf-1781853096761.webp"
          alt="Team"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-900/70" />

        <div className="relative z-10 text-center px-4 max-w-4xl text-white">
          <p className="text-emerald-400 font-semibold uppercase tracking-widest mb-4">
            About Us
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Meet Our Team
          </h1>

          <p className="text-lg text-slate-200">
            Dedicated leaders working together to empower refugee and host
            communities through education, livelihoods, wellbeing, and climate
            action.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Leadership & Staff
            </h2>

            <p className="text-lg text-slate-600">
              Our team combines lived experience, professional expertise, and a
              deep commitment to community transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {member.name}
                  </h3>

                  <p className="text-emerald-600 font-semibold mb-4">
                    {member.role}
                  </p>

                  <p className="text-slate-600 leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="flex gap-3">
                    <button className="p-3 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors">
                      <Mail size={18} />
                    </button>

                    <button className="p-3 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors">
                      <LinkIcon size={18} />
                    </button>

                    <button className="p-3 rounded-full bg-slate-100 hover:bg-emerald-100 transition-colors">
                      <Globe size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">
            Interested in Working With Us?
          </h2>

          <p className="text-slate-300 text-lg mb-10">
            We welcome partnerships with organizations, volunteers, donors,
            and community leaders who share our vision for sustainable
            development and empowerment.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-semibold transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}