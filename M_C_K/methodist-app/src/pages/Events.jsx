import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHero } from "./About";

const events = [
  {
    date: { month: "MAY", day: "4" },
    title: "Spring Community Picnic",
    time: "12:00 PM - 4:00 PM",
    location: "Riverside Park Pavilion",
    category: "Community",
    image:
      "https://images.pexels.com/photos/1405999/pexels-photo-1405999.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "Join the whole church family for food, games, and fellowship at our annual spring picnic. All ages welcome. Bring a dish to share!",
  },
  {
    date: { month: "MAY", day: "11" },
    title: "Mother's Day Brunch",
    time: "9:00 AM - 11:30 AM",
    location: "Fellowship Hall",
    category: "Special Service",
    image:
      "https://images.pexels.com/photos/3184451/pexels-photo-3184451.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "Honor the mothers in our lives with a special brunch and celebration before our 10:30 service.",
  },
  {
    date: { month: "MAY", day: "17" },
    title: "Men's Retreat",
    time: "Fri 6 PM - Sun 12 PM",
    location: "Cedar Ridge Camp",
    category: "Retreat",
    image:
      "https://images.pexels.com/photos/1181352/pexels-photo-1181352.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "A weekend of worship, teaching, brotherhood, and outdoor adventure for the men of Grace Community.",
  },
  {
    date: { month: "JUN", day: "1" },
    title: "Vacation Bible School",
    time: "9:00 AM - 12:00 PM",
    location: "Education Wing",
    category: "Children",
    image:
      "https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "A week-long adventure for kids ages 4-12 filled with Bible stories, crafts, music, and games.",
  },
  {
    date: { month: "JUN", day: "14" },
    title: "Women's Conference",
    time: "8:30 AM - 5:00 PM",
    location: "Main Sanctuary",
    category: "Conference",
    image:
      "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "A full day of worship, powerful speakers, and meaningful connection for women of all ages.",
  },
  {
    date: { month: "JUN", day: "22" },
    title: "Community Serve Day",
    time: "8:00 AM - 2:00 PM",
    location: "Various Locations",
    category: "Outreach",
    image:
      "https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "Volunteer teams spread across the city to serve our neighbors in tangible ways - yard work, food pantry, painting, and more.",
  },
];

const categoryColors = {
  Community: "bg-sky-100 text-sky-700",
  "Special Service": "bg-rose-100 text-rose-700",
  Retreat: "bg-green-100 text-green-700",
  Children: "bg-yellow-100 text-yellow-700",
  Conference: "bg-amber-100 text-amber-700",
  Outreach: "bg-teal-100 text-teal-700",
};

export default function Events() {
  return (
    <>
      <PageHero
        title="Events"
        subtitle="Connect, grow, and serve through our upcoming gatherings and programs."
        image="https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">
              Calendar
            </p>
            <h2 className="text-4xl font-bold text-stone-900">
              Upcoming Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.title}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute top-3 left-3 bg-white rounded-xl shadow px-3 py-2 text-center min-w-14">
                    <p className="text-amber-500 text-xs font-bold tracking-widest">
                      {event.date.month}
                    </p>
                    <p className="text-stone-900 text-2xl font-bold leading-none">
                      {event.date.day}
                    </p>
                  </div>

                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${
                      categoryColors[event.category]
                    }`}
                  >
                    {event.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-stone-900 text-lg mb-3">
                    {event.title}
                  </h3>

                  <p className="text-stone-500 text-sm leading-relaxed mb-4 flex-1">
                    {event.desc}
                  </p>

                  <div className="space-y-1.5 text-xs text-stone-500 border-t border-stone-100 pt-4">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {event.time}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" />
                      {event.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-amber-500">
        <div className="max-w-3xl mx-auto text-center px-4">
          <Calendar className="w-10 h-10 text-white/80 mx-auto mb-4" />

          <h2 className="text-3xl font-bold text-white mb-4">
            Stay in the Loop
          </h2>

          <p className="text-amber-100 mb-8">
            Sign up to receive our weekly newsletter with upcoming events,
            sermons, and church news.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full text-stone-900 placeholder-stone-400 outline-none text-sm"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-stone-900 text-white text-sm font-semibold rounded-full hover:bg-stone-800 transition"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <Link
            to="/contact"
            className="inline-block mt-6 text-amber-100 hover:text-white text-sm underline-offset-2 hover:underline"
          >
            Or contact us to learn more
          </Link>
        </div>
      </section>
    </>
  );
}