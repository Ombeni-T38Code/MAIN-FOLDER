import { PageHeader } from "@/components/PageHeader";
import { motion } from "framer-motion";
import { HandHelping, Map, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function VolunteerPage() {
  return (
    <div className="bg-white">
      <PageHeader
        category="Get Involved"
        title="Volunteer With Us"
        description="Lend your skills and time to support our mission in Kakuma and Kalobeyei."
        image="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/volunteers-working-at-springs-of-hope-39b7905e-1781865884126.webp"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
             <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">How to Get Involved</h2>
                <div className="space-y-12">
                   {[
                     { step: "01", title: "Reach Out", desc: "Contact us via email or our online form to express your interest in volunteering.", icon: <HandHelping className="text-emerald-600" /> },
                     { step: "02", title: "Skills Matching", desc: "We'll discuss your background and how your skills can best serve the community.", icon: <MessageSquare className="text-blue-600" /> },
                     { step: "03", title: "Orientation", desc: "Learn about our community protocols, safety, and project specifics in Turkana County.", icon: <Calendar className="text-amber-600" /> },
                     { step: "04", title: "Impact", desc: "Start working alongside our team to make a difference in the lives of refugees and hosts.", icon: <Map className="text-rose-600" /> },
                   ].map((item, i) => (
                     <div key={i} className="flex gap-6">
                        <div className="text-4xl font-black text-slate-100 shrink-0">{item.step}</div>
                        <div>
                           <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                           <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="bg-slate-900 p-10 md:p-16 rounded-[3rem] text-white shadow-2xl"
             >
                <h3 className="text-3xl font-bold mb-8">Inquiry Form</h3>
                <form className="space-y-6">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase tracking-widest text-slate-500">First Name</label>
                         <Input className="bg-white/5 border-white/10 h-14 rounded-xl text-white focus:bg-white/10" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                         <Input className="bg-white/5 border-white/10 h-14 rounded-xl text-white focus:bg-white/10" placeholder="Doe" />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                      <Input className="bg-white/5 border-white/10 h-14 rounded-xl text-white focus:bg-white/10" placeholder="john@example.com" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Area of Interest</label>
                      <select className="w-full bg-white/5 border border-white/10 h-14 rounded-xl text-white px-4 focus:bg-white/10 outline-none">
                         <option className="bg-slate-900">Education</option>
                         <option className="bg-slate-900">Livelihoods</option>
                         <option className="bg-slate-900">Environment</option>
                         <option className="bg-slate-900">MHPSS</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                      <Textarea className="bg-white/5 border-white/10 rounded-xl text-white focus:bg-white/10 min-h-[150px]" placeholder="How would you like to help?" />
                   </div>
                   <Button className="w-full h-16 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold text-lg">
                      Send Inquiry
                   </Button>
                </form>
             </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}