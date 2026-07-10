import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { PageHero } from './About';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out anytime."
        image="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Get in Touch</p>
                <h2 className="text-3xl font-bold text-stone-900 mb-4">We're Here for You</h2>
                <p className="text-stone-500 leading-relaxed">
                  Our staff is happy to answer questions, pray with you, or help you find the right ministry. Don't hesitate to reach out.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: MapPin, label: 'Address', value: '123 Grace Avenue\nSpringfield, IL 62701' },
                  { icon: Phone, label: 'Phone', value: '(217) 555-0192' },
                  { icon: Mail, label: 'Email', value: 'hello@gracecommunity.org' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-0.5">{label}</p>
                      <p className="text-stone-700 text-sm whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <h3 className="font-bold text-stone-900">Office Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li className="flex justify-between"><span>Monday - Thursday</span><span className="font-medium text-stone-800">9 AM - 5 PM</span></li>
                  <li className="flex justify-between"><span>Friday</span><span className="font-medium text-stone-800">9 AM - 12 PM</span></li>
                  <li className="flex justify-between"><span>Saturday</span><span className="font-medium text-stone-400">Closed</span></li>
                  <li className="flex justify-between"><span>Sunday</span><span className="font-medium text-stone-800">7:30 AM - 1 PM</span></li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {sent ? (
                <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-10 flex flex-col items-center justify-center text-center h-full min-h-96">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">Message Sent!</h3>
                  <p className="text-stone-500">Thank you for reaching out. A member of our team will get back to you within 1-2 business days.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 px-6 py-3 bg-amber-500 text-white text-sm font-semibold rounded-xl hover:bg-amber-400 transition">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm border border-stone-100 p-8 lg:p-10 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">Full Name</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm outline-none focus:border-amber-400 transition placeholder-stone-400 text-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">Email Address</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@email.com"
                        className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm outline-none focus:border-amber-400 transition placeholder-stone-400 text-stone-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">Subject</label>
                    <input
                      required
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm outline-none focus:border-amber-400 transition placeholder-stone-400 text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">Message</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm outline-none focus:border-amber-400 transition placeholder-stone-400 text-stone-900 resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-400 transition shadow flex items-center justify-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="h-72 bg-stone-200 relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1486785/pexels-photo-1486785.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Location map area"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl px-8 py-5 text-center">
            <MapPin className="w-6 h-6 text-amber-500 mx-auto mb-2" />
            <p className="font-bold text-stone-900">123 Grace Avenue</p>
            <p className="text-stone-500 text-sm">Springfield, IL 62701</p>
          </div>
        </div>
      </div>
    </>
  );
}
