import { Heart, Target, Users, TrendingUp } from 'lucide-react';
import { PageHero } from './About';

export default function Giving() {
  return (
    <>
      <PageHero
        title="Give"
        subtitle="Support our mission to spread God's love and transform lives in our community."
        image="https://images.pexels.com/photos/3807511/pexels-photo-3807511.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-stone-900 mb-6">
            Why Your Gift Matters
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed mb-8">
            Your generous contributions enable us to continue our work of spreading the Gospel, 
            serving the community, and nurturing spiritual growth for all ages.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="flex gap-4">
              <Heart className="text-rose-500 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Spiritual Care</h3>
                <p className="text-stone-600">Support pastoral care, counseling, and spiritual development programs.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Target className="text-amber-500 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Community Outreach</h3>
                <p className="text-stone-600">Enable us to serve those in need through various community programs.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Users className="text-blue-500 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Youth Programs</h3>
                <p className="text-stone-600">Fund engaging activities and events for our young people.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <TrendingUp className="text-green-500 flex-shrink-0" size={32} />
              <div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Facility Maintenance</h3>
                <p className="text-stone-600">Keep our church facilities welcoming and well-maintained.</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-stone-900 mb-4">Ways to Give</h3>
            <ul className="space-y-3 text-stone-600">
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">•</span>
                Sunday offering at the church service
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">•</span>
                Online giving through our secure giving portal
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">•</span>
                Automatic monthly transfers (ACH)
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">•</span>
                Stock or mutual fund donations
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold">•</span>
                Contact our office for other giving options
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
