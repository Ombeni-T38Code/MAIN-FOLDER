import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './About.scss';

const staff = [
  { name: 'Pastor James Walker', role: 'Senior Pastor', image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Pastor Sarah Mitchell', role: 'Associate Pastor', image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'David Chen', role: 'Worship Director', image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { name: 'Rachel Thompson', role: "Children's Ministry Director", image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

const beliefs = [
  { title: 'The Bible', desc: 'We believe the Holy Scriptures are the inspired, inerrant Word of God - the supreme authority in all matters of faith and life.' },
  { title: 'The Trinity', desc: 'We believe in one God who eternally exists in three persons: Father, Son, and Holy Spirit.' },
  { title: 'Salvation', desc: 'We believe salvation is by grace through faith in Jesus Christ alone - His death, burial, and resurrection.' },
  { title: 'The Church', desc: 'We believe the Church is the body of Christ, called to make disciples and reflect His love in the world.' },
];

function PageHero({ title, subtitle, image }) {
  return (
    <section className="about-hero relative flex h-80 items-center justify-center overflow-hidden sm:h-[28rem]">
      <div className="about-hero__bg absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }} />
      <div className="about-hero__overlay absolute inset-0 bg-[linear-gradient(135deg,rgba(28,25,23,0.82),rgba(28,25,23,0.54),rgba(120,53,15,0.34))]" />
      <div className="about-hero__container relative z-10 px-4 text-center">
        <div className="about-hero__card reveal-up mx-auto max-w-3xl rounded-[2rem] px-8 py-10 sm:px-12">
          <p className="about-hero__kicker mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-amber-200">Grace Community Church</p>
          <h1 className="about-hero__title mb-4 text-5xl text-white sm:text-6xl">{title}</h1>
          <p className="about-hero__subtitle mx-auto max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

export { PageHero };

export default function About() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Learn who we are, what we believe, and why we do what we do."
        image="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      {/* Story Section */}
      <section className="about-story py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="about-story__content reveal-up">
              <p className="about-story__kicker section-kicker mb-4">Our Story</p>
              <h2 className="about-story__heading mb-6 text-5xl">30 Years of Grace</h2>
              <p className="about-story__text mb-4 text-lg leading-relaxed text-stone-600">
                Grace Community Church was founded in 1993 by a small group of believers who gathered in a living room with a simple vision: to create a church that felt less like an institution and more like a family.
              </p>
              <p className="about-story__text mb-4 text-lg leading-relaxed text-stone-600">
                From those humble beginnings, God has grown Grace Community into a congregation of thousands, planting ministries in the community, supporting missionaries around the globe, and changing lives one Sunday at a time.
              </p>
              <p className="about-story__text text-lg leading-relaxed text-stone-600">
                Today we remain committed to the same values: authentic community, life-giving worship, and the transforming power of the Gospel.
              </p>
            </div>

            <div className="about-story__gallery glass-panel reveal-up-delay rounded-[2rem] p-5">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Church community" className="about-story__img h-52 w-full rounded-2xl object-cover" />
                <img src="https://images.pexels.com/photos/8468459/pexels-photo-8468459.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Worship" className="about-story__img about-story__img--offset-down mt-8 h-52 w-full rounded-2xl object-cover" />
                <img src="https://images.pexels.com/photos/3184353/pexels-photo-3184353.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Ministry" className="about-story__img about-story__img--offset-up -mt-8 h-52 w-full rounded-2xl object-cover" />
                <img src="https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Prayer" className="about-story__img h-52 w-full rounded-2xl object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beliefs / Doctrine Section */}
      <section className="about-doctrine bg-white/60 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="about-doctrine__header mb-14 text-center reveal-up">
            <p className="about-doctrine__kicker section-kicker justify-center mb-4">Doctrine</p>
            <h2 className="about-doctrine__heading mb-4 text-5xl">What We Believe</h2>
            <p className="about-doctrine__subheading mx-auto max-w-2xl text-stone-500">Our theology is anchored in Scripture and shaped by the great traditions of the Christian faith.</p>
          </div>
          
          <div className="about-doctrine__grid mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
            {beliefs.map(({ title, desc }) => (
              <div key={title} className="about-doctrine__card surface-card glass-panel rounded-[1.75rem] p-8">
                <div className="about-doctrine__icon-wrapper mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100">
                  <div className="about-doctrine__icon-dot h-4 w-4 rounded-full bg-amber-500" />
                </div>
                <h3 className="about-doctrine__card-title mb-3 text-2xl">{title}</h3>
                <p className="about-doctrine__card-desc leading-relaxed text-stone-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Staff Section */}
      <section className="about-staff py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="about-staff__header mb-14 text-center reveal-up">
            <p className="about-staff__kicker section-kicker justify-center mb-4">Leadership</p>
            <h2 className="about-staff__heading text-5xl">Meet Our Team</h2>
          </div>
          
          <div className="about-staff__grid grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map(({ name, role, image }) => (
              <div key={name} className="about-staff__card text-center group reveal-up-delay">
                <div className="about-staff__avatar-wrapper soft-ring mx-auto mb-5 h-44 w-44 overflow-hidden rounded-full border border-white/70 bg-white/70 p-2">
                  <img src={image} alt={name} className="about-staff__avatar h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <h3 className="about-staff__name text-2xl">{name}</h3>
                <p className="about-staff__role mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="about-cta relative overflow-hidden bg-stone-950 py-20 text-white">
        <div className="about-cta__bg-gradient absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(180,83,9,0.28),transparent_32%)]" />
        <div className="about-cta__container relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="about-cta__heading mb-4 text-5xl text-white">Come Experience Community</h2>
          <p className="about-cta__text mb-8 text-lg text-stone-300">There&apos;s no better way to understand who we are than by joining us. We&apos;d love to see you this Sunday.</p>
          <Link to="/plan-a-visit" className="about-cta__btn warm-button inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5">
            Plan a Visit <ArrowRight className="about-cta__btn-icon h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}