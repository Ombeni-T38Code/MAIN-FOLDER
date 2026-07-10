import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The vocational training at Springs of Hope changed my life. I now have the skills to support my family and a dream for my future.",
    author: "Sarah A.",
    role: "Livelihood Program Graduate",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/success-story-1-39a67fd1-1781864400515.webp",
  },
  {
    quote: "I found a community that understands me. The mental health support helped me find peace amidst the challenges of displacement.",
    author: "John D.",
    role: "MHPSS Participant",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/success-story-2-ce7e360c-1781864400370.webp",
  },
  {
    quote: "Springs of Hope isn't just an organization; it's a family. Their mentorship program gave me the confidence to pursue higher education.",
    author: "Fatima R.",
    role: "Education Beneficiary",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/community-impact-image-5a08ce3f-1781864401070.webp",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Voice of the Community</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Real Stories, Real Impact</h3>
          <p className="text-slate-600 text-lg">
            Hear from the people whose lives have been transformed through our community-led initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-emerald-100 -z-0" />
              <p className="text-slate-600 text-lg italic mb-8 relative z-10 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={t.image}
                  alt={t.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-emerald-50"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{t.author}</h4>
                  <p className="text-sm text-emerald-600 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
