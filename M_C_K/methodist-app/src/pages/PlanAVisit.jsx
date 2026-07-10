import { Link } from 'react-router-dom';
import { Clock, MapPin, Car, Baby, Coffee, ArrowRight } from 'lucide-react';

const steps = [
  { icon: Clock, title: 'Pick a Service', desc: 'Choose between our 8:00 AM or 10:30 AM Sunday service. Both are welcoming and about 75 minutes long.' },
  { icon: MapPin, title: 'Find Us', desc: 'We\'re located at 123 Grace Avenue, Springfield, IL 62701. Free parking is available on site and on nearby streets.' },
  { icon: Coffee, title: 'Arrive Early', desc: 'Come 10 minutes early and grab a free coffee in the lobby. Our welcome team will be there to greet you.' },
  { icon: Baby, title: 'Bring Your Kids', desc: 'Children\'s Church runs during the main service for ages 3-12. Nursery is available for infants and toddlers.' },
];

const faqs = [
  { q: 'What should I wear?', a: 'Come as you are - seriously. You\'ll see everything from jeans and T-shirts to dress clothes. We care far more about your presence than your appearance.' },
  { q: 'How long is the service?', a: 'Services typically run about 75 minutes, including worship music, announcements, and the message.' },
  { q: 'Is there parking?', a: 'Yes! We have a free parking lot on the east side of the building and additional street parking nearby.' },
  { q: 'What about my kids?', a: 'Children\'s Church is available for ages 3-12 during the 10:30 service. Nursery is open for infants and toddlers during both services.' },
  { q: 'Do I have to give money?', a: 'Absolutely not. We pass a giving box but there is zero expectation or pressure. Giving is for those who are part of the church family.' },
  { q: 'Can I come alone?', a: 'Of course! Many people come for the first time by themselves. Our welcome team will make sure you feel right at home.' },
];

export default function PlanAVisit() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/1550336/pexels-photo-1550336.jpeg?auto=compress&cs=tinysrgb&w=1600')" }}
        />
        <div className="absolute inset-0 bg-stone-900/65" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="text-amber-400 tracking-widest uppercase text-sm font-semibold mb-4">We've Been Expecting You</p>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">Plan Your Visit</h1>
          <p className="text-stone-200 text-lg max-w-xl mx-auto">
            Taking the step to visit a new church can feel daunting. We want to make it as easy and comfortable as possible.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Getting Here</p>
            <h2 className="text-4xl font-bold text-stone-900">What to Expect</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-stone-200 z-0 -translate-x-4" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center mx-auto -mt-8 mb-4 relative">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-stone-900 mb-2">{title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service times */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Sunday Services</p>
            <h2 className="text-3xl font-bold text-stone-900">Pick Your Service</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              { time: '8:00 AM', style: 'Traditional', desc: 'A quieter service with classic hymns and an intimate atmosphere. Great for those who prefer a more reflective morning.' },
              { time: '10:30 AM', style: 'Contemporary', desc: 'Our main service with live contemporary worship, children\'s programming, and a full congregational experience.' },
            ].map(({ time, style, desc }) => (
              <div key={time} className="bg-white rounded-2xl p-8 border border-stone-100 shadow-sm text-center">
                <p className="text-4xl font-bold text-stone-900 mb-1">{time}</p>
                <p className="text-amber-500 font-semibold mb-4">{style}</p>
                <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-white rounded-2xl p-6 border border-stone-100 shadow-sm flex flex-col sm:flex-row items-center gap-4">
            <Car className="w-8 h-8 text-amber-500 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-stone-900">Getting Here</h3>
              <p className="text-stone-500 text-sm mt-1">123 Grace Avenue, Springfield, IL 62701. Free parking lot on the east side. 10 minutes from I-72 via Exit 94.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">FAQ</p>
            <h2 className="text-4xl font-bold text-stone-900">Common Questions</h2>
          </div>
          <div className="space-y-5">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                <h3 className="font-bold text-stone-900 mb-2">{q}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-amber-500">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
          <p className="text-amber-100 mb-8">Our team is happy to help. Reach out and we'll get back to you quickly.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-amber-600 font-semibold rounded-full hover:bg-amber-50 transition shadow">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
