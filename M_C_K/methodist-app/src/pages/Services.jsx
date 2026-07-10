import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { PageHero } from './About';

const services = [
  {
    day: 'Sunday',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
    sessions: [
      { time: '8:00 AM', name: 'Early Worship Service', location: 'Main Sanctuary', desc: 'A quieter, traditional worship experience with hymns and communion on the first Sunday of each month.' },
      { time: '10:30 AM', name: 'Main Worship Service', location: 'Main Sanctuary', desc: 'Our primary gathering featuring contemporary worship, teaching from Scripture, and ministry opportunities.' },
      { time: '10:30 AM', name: 'Children\'s Church', location: 'Education Wing', desc: 'Engaging age-appropriate worship and Bible lessons for kids ages 3-12 during the main service.' },
    ],
  },
  {
    day: 'Wednesday',
    image: 'https://images.pexels.com/photos/208315/pexels-photo-208315.jpeg?auto=compress&cs=tinysrgb&w=800',
    sessions: [
      { time: '7:00 PM', name: 'Midweek Bible Study', location: 'Fellowship Hall', desc: 'A deeper dive into Scripture with interactive discussion, prayer, and community.' },
      { time: '7:00 PM', name: 'Youth Group', location: 'Youth Center', desc: 'Middle and high school students gather for fun, worship, and real conversations about faith.' },
    ],
  },
  {
    day: 'Friday',
    image: 'https://images.pexels.com/photos/1550336/pexels-photo-1550336.jpeg?auto=compress&cs=tinysrgb&w=800',
    sessions: [
      { time: '6:30 PM', name: 'Young Adults Night', location: 'The Loft', desc: 'College students and young professionals connect over worship, the Word, and great conversation.' },
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        title="Services"
        subtitle="Find a time and service that fits your life. All are welcome."
        image="https://images.pexels.com/photos/2258536/pexels-photo-2258536.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Join Us</p>
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Weekly Gatherings</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              From Sunday morning worship to midweek studies, we have multiple opportunities to connect with God and community.
            </p>
          </div>

          <div className="space-y-16">
            {services.map(({ day, image, sessions }) => (
              <div key={day} className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
                <div className="lg:col-span-2">
                  <div className="rounded-2xl overflow-hidden shadow-md h-64">
                    <img src={image} alt={day} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-2xl font-bold text-stone-900">{day}</h3>
                    <div className="w-10 h-1 bg-amber-500 rounded mt-2" />
                  </div>
                </div>
                <div className="lg:col-span-3 space-y-5">
                  {sessions.map(({ time, name, location, desc }) => (
                    <div key={name} className="bg-stone-50 rounded-2xl p-6 border border-stone-100 hover:border-amber-200 hover:shadow-sm transition-all">
                      <div className="flex flex-wrap gap-4 mb-3">
                        <span className="inline-flex items-center gap-1.5 text-amber-600 text-sm font-semibold">
                          <Clock className="w-4 h-4" /> {time}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-stone-500 text-sm">
                          <MapPin className="w-4 h-4" /> {location}
                        </span>
                      </div>
                      <h4 className="font-bold text-stone-900 text-lg mb-2">{name}</h4>
                      <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-amber-400 font-semibold tracking-widest uppercase text-sm mb-3">Can't Make It In Person?</p>
          <h2 className="text-4xl font-bold mb-5">Watch Online</h2>
          <p className="text-stone-400 text-lg mb-8 max-w-2xl mx-auto">All of our Sunday services are livestreamed and available to watch afterward on our website and YouTube channel.</p>
          <Link to="/sermons" className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition">
            Watch Sermons <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
    
