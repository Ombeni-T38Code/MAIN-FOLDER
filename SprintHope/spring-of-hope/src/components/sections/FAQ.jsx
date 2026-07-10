import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Where does Springs of Hope operate?",
    answer: "We primarily operate in the Kakuma Refugee Camp and Kalobeyei Integrated Settlement in Turkana County, Kenya, serving both refugee and host communities.",
  },
  {
    question: "How can I support your mission?",
    answer: "You can support us through financial donations, volunteering your time/skills, or partnering with us for specific programs. Visit our 'Get Involved' section for more details.",
  },
  {
    question: "Are you a registered organization?",
    answer: "Yes, Springs of Hope is a fully registered Refugee-Led Organization (RLO) in Kenya, committed to transparency and community empowerment.",
  },
  {
    question: "How are donation funds used?",
    answer: "100% of public donations go directly toward our four core programs: Education, Livelihoods, Mental Health, and Environmental Resilience. We maintain strict financial reporting standards.",
  },
  {
    question: "Can I volunteer remotely?",
    answer: "Yes, we often have needs for remote volunteers in areas like digital mentorship, grant writing, communications, and technical support.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">Common Questions</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl border border-slate-100 px-6 shadow-sm overflow-hidden"
              >
                <AccordionTrigger className="text-left text-lg font-bold text-slate-900 hover:no-underline hover:text-emerald-600 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
