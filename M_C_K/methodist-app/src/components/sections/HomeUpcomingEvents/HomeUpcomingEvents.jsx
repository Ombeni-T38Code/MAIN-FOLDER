import React from 'react';
import { Link } from 'react-router-dom';
import './HomeUpcomingEvents.scss';
import { MapPin, ArrowRight } from 'lucide-react';

const HomeUpcomingEvents = () => {
  const events = [
    {
      id: 1,
      month: 'MAY',
      day: '4',
      category: 'Community',
      categoryClass: 'cat-community',
      image:
        'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200',
      title: 'Spring Family Picnic',
      location: 'Riverside Park Pavilion',
      description:
        'A fun afternoon of food, games, and fellowship for the whole family. Bring a dish to share!',
    },
    {
      id: 2,
      month: 'MAY',
      day: '11',
      category: 'Worship',
      categoryClass: 'cat-worship',
      image:
        'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200',
      title: 'Prayer & Worship Night',
      location: 'Main Sanctuary',
      description:
        'Join us for a powerful night of worship, prayer, and spiritual encouragement.',
    },
    {
      id: 3,
      month: 'MAY',
      day: '18',
      category: 'Youth',
      categoryClass: 'cat-youth',
      image:
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200',
      title: 'Youth Retreat Sign-Up',
      location: 'Blue Ridge Mountains',
      description:
        'Registration is now open for our annual youth retreat. Secure your spot early!',
    },
    {
      id: 4,
      month: 'JUN',
      day: '1',
      category: 'Outreach',
      categoryClass: 'cat-outreach',
      image:
        'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200',
      title: 'Community Outreach Day',
      location: 'Downtown Grace City',
      description:
        'Serve the community through food distribution, clean-up activities, and prayer.',
    },
  ];

  return (
    <section className="home-upcoming-events">
      <div className="hue-container">
        {/* Header */}
        <div className="hue-header">
          <div className="hue-header-left">
            <span className="hue-label">What’s Happening</span>
            <h2 className="hue-title">Upcoming Events</h2>
            <p className="hue-subtitle">
              Stay connected with our latest church events, gatherings, and
              community activities.
            </p>
          </div>

          <Link to="/events" className="hue-view-all-link">
            View All Events
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Events Grid */}
        <div className="hue-grid">
          {events.map((event) => (
            <div key={event.id} className="hue-card">
              {/* Image */}
              <div className="hue-card-image">
                <img src={event.image} alt={event.title} loading="lazy" />

                {/* Date Badge */}
                <div className="hue-date-badge">
                  <span className="hue-month">{event.month}</span>
                  <span className="hue-day">{event.day}</span>
                </div>

                {/* Category */}
                <div className={`hue-category-tag ${event.categoryClass}`}>
                  {event.category}
                </div>
              </div>

              {/* Content */}
              <div className="hue-card-body">
                <h3 className="hue-event-title">{event.title}</h3>

                <div className="hue-event-location">
                  <MapPin size={15} />
                  <span>{event.location}</span>
                </div>

                <p className="hue-event-desc">{event.description}</p>

                <button className="hue-learn-more">
                  Learn More
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeUpcomingEvents;