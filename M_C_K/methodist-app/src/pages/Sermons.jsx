import { useState } from 'react';
import { Play, Search } from 'lucide-react';
import { PageHero } from './About';

const allSermons = [
  { id: 1, date: 'Apr 27, 2026', title: 'Walking in Renewed Purpose', speaker: 'Pastor James Walker', series: 'New Beginnings', duration: '42 min', image: 'https://images.pexels.com/photos/2258536/pexels-photo-2258536.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 2, date: 'Apr 20, 2026', title: 'The God Who Provides', speaker: 'Pastor Sarah Mitchell', series: 'Faithful', duration: '38 min', image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 3, date: 'Apr 13, 2026', title: 'Abiding in His Presence', speaker: 'Pastor James Walker', series: 'Deeper Still', duration: '45 min', image: 'https://images.pexels.com/photos/208315/pexels-photo-208315.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 4, date: 'Apr 6, 2026', title: 'The Power of Resurrection', speaker: 'Pastor James Walker', series: 'Easter 2026', duration: '50 min', image: 'https://images.pexels.com/photos/1550336/pexels-photo-1550336.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 5, date: 'Mar 30, 2026', title: 'Finding Rest in the Storm', speaker: 'Pastor Sarah Mitchell', series: 'Faithful', duration: '41 min', image: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 6, date: 'Mar 23, 2026', title: 'Unshakeable Faith', speaker: 'David Chen', series: 'New Beginnings', duration: '37 min', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 7, date: 'Mar 16, 2026', title: 'Rooted & Built Up', speaker: 'Pastor James Walker', series: 'Deeper Still', duration: '44 min', image: 'https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 8, date: 'Mar 9, 2026', title: 'The Heart of Worship', speaker: 'David Chen', series: 'Deeper Still', duration: '35 min', image: 'https://images.pexels.com/photos/161194/church-interior-religion-architecture-161194.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 9, date: 'Mar 2, 2026', title: 'Called to Courage', speaker: 'Pastor Sarah Mitchell', series: 'New Beginnings', duration: '40 min', image: 'https://images.pexels.com/photos/1405999/pexels-photo-1405999.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

const series = ['All Series', 'New Beginnings', 'Faithful', 'Deeper Still', 'Easter 2026'];
const speakers = ['All Speakers', 'Pastor James Walker', 'Pastor Sarah Mitchell', 'David Chen'];

export default function Sermons() {
  const [search, setSearch] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('All Series');
  const [selectedSpeaker, setSelectedSpeaker] = useState('All Speakers');

  const filtered = allSermons.filter((s) => {
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) || s.speaker.toLowerCase().includes(search.toLowerCase());
    const matchSeries = selectedSeries === 'All Series' || s.series === selectedSeries;
    const matchSpeaker = selectedSpeaker === 'All Speakers' || s.speaker === selectedSpeaker;
    return matchSearch && matchSeries && matchSpeaker;
  });

  return (
    <>
      <PageHero
        title="Sermons"
        subtitle="Watch, listen to, and share messages from Grace Community Church."
        image="https://images.pexels.com/photos/161194/church-interior-religion-architecture-161194.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      {/* Featured */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-500 font-semibold tracking-widest uppercase text-sm mb-3">Most Recent</p>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 relative rounded-2xl overflow-hidden shadow-md group cursor-pointer">
              <img src={allSermons[0].image} alt={allSermons[0].title} className="w-full h-72 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">{allSermons[0].series}</span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-1">{allSermons[0].title}</h2>
                <p className="text-stone-300 text-sm">{allSermons[0].speaker} &bull; {allSermons[0].date}</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-amber-500/90 rounded-full flex items-center justify-center shadow-lg group-hover:bg-amber-400 transition-colors">
                <Play className="w-7 h-7 text-white ml-1" />
              </div>
            </div>
            <div className="lg:col-span-2 space-y-4">
              {allSermons.slice(1, 4).map((s) => (
                <div key={s.id} className="flex gap-4 items-center group cursor-pointer">
                  <div className="relative flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-stone-900/30 flex items-center justify-center">
                      <Play className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-amber-500 font-medium mb-1">{s.series}</p>
                    <h4 className="font-semibold text-stone-900 text-sm group-hover:text-amber-600 transition-colors leading-snug">{s.title}</h4>
                    <p className="text-stone-400 text-xs mt-1">{s.speaker} &bull; {s.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All sermons */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search sermons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-stone-200 bg-white text-sm outline-none focus:ring-2 focus:ring-amber-300 focus:border-amber-300 transition"
              />
            </div>
            <select
              value={selectedSeries}
              onChange={(e) => setSelectedSeries(e.target.value)}
              className="px-4 py-3 rounded-xl border border-stone-200 bg-white text-sm outline-none focus:ring-2 focus:ring-amber-300 transition text-stone-700"
            >
              {series.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select
              value={selectedSpeaker}
              onChange={(e) => setSelectedSpeaker(e.target.value)}
              className="px-4 py-3 rounded-xl border border-stone-200 bg-white text-sm outline-none focus:ring-2 focus:ring-amber-300 transition text-stone-700"
            >
              {speakers.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-stone-400">No sermons match your search.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((s) => (
                <div key={s.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md hover:-translate-y-1 transition-all duration-200 group cursor-pointer">
                  <div className="relative h-44 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-stone-900/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-amber-500 text-xs font-semibold uppercase tracking-wider mb-1">{s.series}</p>
                    <h3 className="font-bold text-stone-900 group-hover:text-amber-600 transition-colors mb-1">{s.title}</h3>
                    <p className="text-stone-400 text-sm">{s.speaker}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-100 text-xs text-stone-400">
                      <span>{s.date}</span>
                      <span>{s.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
