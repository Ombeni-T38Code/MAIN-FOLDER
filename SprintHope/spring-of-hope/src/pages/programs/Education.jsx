import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { BookOpen, Users, GraduationCap, School, Languages, BookCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Education() {
  const programs = [
    {
      title: "Remedial & After-school",
      desc: "Specialized support for students to bridge learning gaps and excel in their academic journeys.",
      icon: <BookOpen className="w-6 h-6 text-amber-600" />,
    },
    {
      title: "Mentorship for OVCs",
      desc: "Dedicated guidance for Orphan and Vulnerable Children to ensure they have the support needed to stay in school.",
      icon: <Users className="w-6 h-6 text-amber-600" />,
    },
    {
      title: "Language Development",
      desc: "English and French classes to improve communication and open global opportunities for learners.",
      icon: <Languages className="w-6 h-6 text-amber-600" />,
    },
    {
      title: "School Supply Drives",
      desc: "Distributing vital school supplies to ensure students have the tools necessary for learning.",
      icon: <School className="w-6 h-6 text-amber-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Education & Mentorship Support"
        description="Improving access to quality education through customized learning support structures."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-mentorship-da8ff39a-1781853888568.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Unlocking Brighter Realities</h2>
              <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
                <p>
                  We dramatically improve access to quality education through customized learning support structures and inspirational mentorship programs. Our daily work includes academic tutoring, specialized remedial classes, distributing vital school supplies, individualized mentorship for vulnerable children, interactive language development, and long-term educational guidance.
                </p>
                <p>
                  We fundamentally believe that consistent academic assistance opens doors to brighter realities for youth navigating systemic disadvantages. By nurturing critical thinking, creative expression, and strong leadership traits, we prepare young students to step forward confidently.
                </p>
                <p>
                  Our goal is to help learners achieve their highest personal goals and step forward as change-makers within their communities, effectively reshaping the future landscape of education and opportunity in Kakuma and Kalobeyei.
                </p>
              </div>

              <div className="mt-10 p-8 bg-amber-50 rounded-2xl border border-amber-100">
                <h3 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2">
                  <BookCheck className="w-5 h-5" />
                  Bursary Linkage
                </h3>
                <p className="text-amber-800">
                  We help connect deserving students with financial support and scholarship opportunities to continue their education beyond primary levels.
                </p>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="bg-amber-50 p-3 rounded-xl w-fit mb-4">{program.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-2">{program.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{program.desc}</p>
                </motion.div>
              ))}
              
              <div className="sm:col-span-2 mt-4">
                <div className="bg-slate-900 rounded-2xl p-8 text-white">
                  <h4 className="text-xl font-bold mb-4">Empower a Learner</h4>
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    Your gift provides school supplies, tutoring, and mentorship for a child in Kakuma.
                  </p>
                  <Button asChild className="bg-amber-600 hover:bg-amber-700 w-full rounded-xl">
                    <Link to="/involved/donate">Support Education</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
