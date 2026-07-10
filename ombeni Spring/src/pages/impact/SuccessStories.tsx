import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  {
    name: "Empowered Youth",
    location: "Kakuma Refugee Camp",
    title: "From Dependency to Self-Reliance",
    content: "Through our tailoring and vocational training, many youth in Kakuma are now starting their own small businesses, providing for their families and contributing to the local marketplace.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/livelihood-tailoring-e8b18e47-1781853889124.webp",
  },
  {
    name: "Resilient Learners",
    location: "Kalobeyei Settlement",
    title: "Unlocking Potential Through Education",
    content: "Our remedial classes and mentorship programs have helped hundreds of children stay in school and excel academically, despite the challenges of displacement.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/education-mentorship-da8ff39a-1781853888568.webp",
  },
];

export default function SuccessStories() {
  return (
    <div className="bg-white">
      <PageHeader
        category="Our Impact"
        title="Success Stories"
        description="The real-life transformations that your generosity makes possible in Turkana County."
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:items-center gap-12 lg:gap-20 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="lg:w-1/2">
                  <div className="relative">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-emerald-600 p-6 rounded-3xl shadow-xl text-white">
                       <Quote className="w-8 h-8 opacity-50 mb-2" />
                       <p className="font-bold text-lg">{story.name}</p>
                       <p className="text-emerald-100 text-sm">{story.location}</p>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2">
                   <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">Impact Spotlight</h3>
                   <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">{story.title}</h2>
                   <p className="text-lg text-slate-600 leading-relaxed mb-8 italic">"{story.content}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-emerald-600 text-white text-center">
         <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Every story starts with support.</h2>
            <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
               You can be the reason someone's life changes today. Join us in writing the next success story in Springs of Hope.
            </p>
            <button className="bg-white text-emerald-600 px-10 h-16 text-lg font-bold rounded-2xl hover:bg-emerald-50 transition-colors">
               Support Our Work
            </button>
         </div>
      </section>
    </div>
  );
}
