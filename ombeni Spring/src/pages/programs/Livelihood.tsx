import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, Wallet, Bird, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Livelihood() {
  const activities = [
    {
      title: "Village Savings & Loans (VSLA)",
      desc: "Community-based financial groups that provide members with a safe place to save and borrow to invest in small businesses.",
      icon: <Wallet className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Economic Recovery",
      desc: "Supporting individuals and households to rebuild their assets and income-earning potential after displacement.",
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Poultry Rearing",
      desc: "Small-scale livestock projects providing both nutritional security and a steady stream of income for families.",
      icon: <Bird className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: "Tailoring & Vocational Training",
      desc: "Providing technical skills in garment making and other crafts to enable self-employment and marketplace integration.",
      icon: <Scissors className="w-6 h-6 text-emerald-600" />,
    },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        category="What We Do"
        title="Livelihood & Economic Empowerment"
        description="Empowering families to achieve sustainable economic independence through grassroots entrepreneurship."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-tailoring-e8b18e47-1781853889124.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Building Stronger Household Futures</h2>
              <div className="prose prose-lg text-slate-600 max-w-none space-y-6">
                <p>
                  We empower families and communities to achieve sustainable economic independence by expanding diverse livelihood opportunities. Our structured programs support grassroots entrepreneurship, Village Savings and Loan Associations, local vocational training, small poultry projects, and critical economic recovery initiatives.
                </p>
                <p>
                  By training individuals, we help people create stable income streams, improve financial resilience, and build much stronger futures for their households. Through hands-on business mentorship and accessible micro-grants, we break cycles of poverty.
                </p>
                <p>
                  This targeted support ensures marginalized communities gain the specific tools, resources, and structural confidence necessary to pioneer long-term economic stability and cultivate thriving marketplace ecosystems.
                </p>
              </div>

              <div className="mt-10 p-8 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h3 className="text-xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Inclusive Economy
                </h3>
                <p className="text-emerald-800">
                  We focus on creating an economy where every community member, regardless of their background, has the opportunity to participate and prosper.
                </p>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {activities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="bg-emerald-50 p-3 rounded-xl w-fit mb-4">{activity.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-2">{activity.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{activity.desc}</p>
                </motion.div>
              ))}
              
              <div className="sm:col-span-2 mt-4">
                <div className="bg-slate-900 rounded-2xl p-8 text-white">
                  <h4 className="text-xl font-bold mb-4">Support Our Livelihood Projects</h4>
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    Your contribution helps us provide tools, seeds, and training to families in Kakuma and Kalobeyei.
                  </p>
                  <Button asChild className="bg-emerald-600 hover:bg-emerald-700 w-full rounded-xl">
                    <Link to="/involved/donate">Donate Now</Link>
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
