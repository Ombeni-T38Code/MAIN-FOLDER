import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader
        category="Get In Touch"
        title="Contact Us"
        description="We'd love to hear from you. Get in touch with our team in Kakuma for any inquiries or partnership ideas."
      />
      <ContactForm />
      
      <section className="py-24 bg-white">
         <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 text-center">
               <div className="space-y-4">
                  <div className="bg-emerald-50 p-4 rounded-full w-fit mx-auto text-emerald-600">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Our Location</h3>
                  <p className="text-slate-500">Kakuma Refugee Camp & Kalobeyei Settlement<br />Turkana County, Kenya</p>
               </div>
               <div className="space-y-4">
                  <div className="bg-emerald-50 p-4 rounded-full w-fit mx-auto text-emerald-600">
                    <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Email Us</h3>
                  <p className="text-slate-500">springshope784@gmail.com</p>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
