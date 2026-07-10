import PageHeader from "../components/PageHeader";
import ContactForm from "../components/sections/ContactForm";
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
          <div className="grid gap-12 md:grid-cols-2">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <MapPin className="h-8 w-8" />
              </div>

              <h3 className="mb-2 text-xl font-bold text-slate-900">
                Our Location
              </h3>

              <p className="text-slate-600">
                Kakuma Refugee Camp &amp; Kalobeyei Settlement
                <br />
                Turkana County, Kenya
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Mail className="h-8 w-8" />
              </div>

              <h3 className="mb-2 text-xl font-bold text-slate-900">
                Email Us
              </h3>

              <p className="text-slate-600">
                springshope784@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}