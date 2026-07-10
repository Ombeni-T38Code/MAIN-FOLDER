import { BookOpen, Music, Video, Headphones, FileText, Calendar } from 'lucide-react';
import { PageHero } from './About';

export default function Resources() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Bible Studies',
      desc: 'Deepen your faith with our curated Bible study materials and guides.',
      link: '#'
    },
    {
      icon: Music,
      title: 'Worship Music',
      desc: 'Access our worship playlist and hymn arrangements.',
      link: '#'
    },
    {
      icon: Video,
      title: 'Sermon Videos',
      desc: 'Watch past sermons and teachings from our pastors.',
      link: '#'
    },
    {
      icon: Headphones,
      title: 'Podcasts',
      desc: 'Listen to our weekly podcast on spiritual growth and faith.',
      link: '#'
    },
    {
      icon: FileText,
      title: 'Prayer Guides',
      desc: 'Daily prayer guides and spiritual reflection materials.',
      link: '#'
    },
    {
      icon: Calendar,
      title: 'Events Calendar',
      desc: 'Find all upcoming church events and programs.',
      link: '#'
    }
  ];

  return (
    <>
      <PageHero
        title="Resources"
        subtitle="Explore materials to deepen your faith and spiritual journey."
        image="https://images.pexels.com/photos/3427773/pexels-photo-3427773.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Spiritual Resources
            </h2>
            <p className="text-lg text-stone-600">
              Everything you need to grow in your faith journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                  <Icon className="text-amber-500 mb-4" size={40} />
                  <h3 className="text-xl font-bold text-stone-900 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-stone-600 mb-4">
                    {resource.desc}
                  </p>
                  <a href={resource.link} className="text-amber-500 font-semibold hover:text-amber-600">
                    Learn More →
                  </a>
                </div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-stone-900 mb-4">
              Recommended Reading
            </h3>
            <p className="text-stone-600 mb-6">
              Explore a collection of Christian books and publications recommended by our pastoral team.
            </p>
            <button className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition">
              View Reading List
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
