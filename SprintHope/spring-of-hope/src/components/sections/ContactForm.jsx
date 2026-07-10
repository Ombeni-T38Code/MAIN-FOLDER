import { motion } from "framer-motion";
import { Mail, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function ContactForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-4">
              Get In Touch
            </h2>

            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Have Questions? We'd Love to{" "}
              <span className="text-emerald-600">Hear From You</span>
            </h3>

            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Whether you want to partner with us, volunteer your time, or
              simply learn more about our work in Kakuma and Kalobeyei, our team
              is ready to connect.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-white p-4 rounded-2xl shadow-sm text-emerald-600">
                  <MapPin className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">
                    Our Base
                  </h4>

                  <p className="text-slate-600">
                    Kakuma Refugee Camp & Kalobeyei Settlement
                    <br />
                    Turkana County, Kenya
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-white p-4 rounded-2xl shadow-sm text-emerald-600">
                  <Mail className="w-6 h-6" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">
                    Email Us
                  </h4>

                  <p className="text-slate-600">
                    springshope784@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-emerald-50 p-3 rounded-xl">
                <MessageSquare className="w-6 h-6 text-emerald-600" />
              </div>

              <h4 className="text-2xl font-bold text-slate-900">
                Send us a message
              </h4>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">
                    Full Name
                  </label>

                  <Input
                    placeholder="John Doe"
                    className="h-14 rounded-xl border-slate-200 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">
                    Email
                  </label>

                  <Input
                    type="email"
                    placeholder="john@example.com"
                    className="h-14 rounded-xl border-slate-200 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">
                  Subject
                </label>

                <Input
                  placeholder="How can we help?"
                  className="h-14 rounded-xl border-slate-200 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 ml-1">
                  Message
                </label>

                <Textarea
                  placeholder="Tell us more about your interest..."
                  className="min-h-[150px] rounded-xl border-slate-200 focus:ring-emerald-500 p-4"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-lg font-bold shadow-lg transition-all active:scale-[0.98]"
              >
                Send Message
                <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}