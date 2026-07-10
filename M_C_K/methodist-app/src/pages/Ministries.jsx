import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from './About';

const ministries = [
  {
    title: "Children's Ministry",
    age: 'Ages 0-12',
    image: 'https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'From nursery through 5th grade, we provide a safe, fun, and engaging environment where kids discover who God is and how much He loves them.',
    cta: 'Learn More',
  },
  {
    title: 'Student Ministry',
    age: 'Ages 13-18',
    image: 'https://images.pexels.com/photos/8468459/pexels-photo-8468459.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'We walk alongside teens through the challenges of adolescence, building authentic faith, real friendships, and godly character.',
    cta: 'Learn More',
  },
  {
    title: 'Young Adults',
    age: 'Ages 18-30',
    image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'College students and young professionals find community, mentorship, and purpose as they navigate life\'s biggest decisions.',
    cta: 'Learn More',
  },
  {
    title: "Women's Ministry",
    age: 'All Women',
    image: 'https://images.pexels.com/photos/3184451/pexels-photo-3184451.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Through Bible studies, events, and small groups, women at all stages of life grow deeper in faith and connection.',
    cta: 'Learn More',
  },
  {
    title: "Men's Ministry",
    age: 'All Men',
    image: 'https://images.pexels.com/photos/1181352/pexels-photo-1181352.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Men gather to sharpen each other in faith, leadership, and brotherhood - from early morning prayer to outdoor retreats.',
    cta: 'Learn More',
  },
  {
    title: 'Outreach & Missions',
    age: 'Everyone',
    image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'We are committed to serving our city and the world - locally through food pantries and community events, globally through missionary partnerships.',
    cta: 'Get Involved',
  },
  {
    title: 'Care & Counseling',
    age: 'All Ages',
    image: 'https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Our pastoral care team offers support, prayer, and confidential counseling for those walking through grief, crisis, or life challenges.',
    cta: 'Reach Out',
  },
  {
    title: 'Worship Arts',
    age: 'All Ages',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Musicians, singers, sound technicians, and creatives of all kinds bring Sunday services to life. Join a team and use your gifts.',
    cta: 'Join the Team',
  },
];

export default function Ministries() {
  return (
    <>
      <PageHero
        title="Ministries"
        subtitle="Find your place to grow, serve, and belong at Grace Community."
        image="https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Get Involved</p>
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Ministries</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Every ministry at Grace Community exists to help people take their next step with God and connect meaningfully with others.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ministries.map(({ title, age, image, desc, cta }) => (
              <div key={title} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-white/80 text-xs font-medium">{age}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-stone-900 mb-2">{title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed flex-1 mb-4">{desc}</p>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-amber-600 text-sm font-semibold hover:text-amber-500 transition-colors group/link">
                    {cta} <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-5">Not Sure Where to Start?</h2>
          <p className="text-stone-400 text-lg mb-8 max-w-2xl mx-auto">
            Our Connection Team is here to help you find the perfect place to plug in. Reach out or plan a visit - we'd love to point you in the right direction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/plan-a-visit" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition">
              Plan a Visit <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition border border-white/20">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
