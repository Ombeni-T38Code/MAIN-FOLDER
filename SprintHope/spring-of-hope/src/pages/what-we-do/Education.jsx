import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Users, School, PenTool, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Education() {
  const features = [
    {
      title: "Remedial Classes",
      desc: "Supporting students with extra academic help to ensure they stay on track and excel in their studies.",
      icon: <School className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: "After-school Tutoring",
      desc: "Providing a safe and conducive environment for students to complete homework and receive guidance.",
      icon: <Users className="w-8 h-8 text-blue-600" />,
    },
    {
      title: "Bursary Linkage",
      desc: "Connecting deserving students with scholarship opportunities and financial aid for higher education.",
      icon: <Globe className="w-8 h-8 text-amber-600" />,
    },
    {
      title: "OVC Mentorship",
      desc: "Specific mentorship and support for Orphans and Vulnerable Children (OVCs) to ensure they thrive.",
      icon: <GraduationCap className="w-8 h-8 text-rose-600" />,
    },
    {
      title: "School Supply Drives",
      desc: "Ensuring every child has the necessary tools—books, uniforms, and stationery—to learn effectively.",
      icon: <BookOpen className="w-8 h-8 text-purple-600" />,
    },
    {
      title: "Language Training",
      desc: "Offering English and French classes to broaden communication skills and global opportunities.",
      icon: <PenTool className="w-8 h-8 text-indigo-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Education & Mentorship"
        description="Breaking the cycle of poverty through knowledge, skills, and dedicated mentorship for the next generation."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-mentorship-da8ff39a-1781853888568.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
                Empowering Through Knowledge
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                At Springs of Hope, we believe that education is the cornerstone of self-reliance. Our programs are designed to support students at every stage of their academic journey.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                From remedial classes for those struggling to catch up, to mentorship for vulnerable children, we provide a holistic support system that ensures no child is left behind.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">OVCs</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Mentorship Focus</div>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-3xl font-black text-emerald-600 mb-1">2+</div>
                   <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Languages Taught</div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
         <div className="container mx-auto px-4 relative z-10 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to support a student?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Your support can provide a child with a school supply kit, uniforms, and mentorship for a brighter future.
            </p>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 h-16 text-lg font-bold rounded-2xl">
              Support Our Education Program
            </Button>
         </div>
      </section>
    </div>
  );
}
