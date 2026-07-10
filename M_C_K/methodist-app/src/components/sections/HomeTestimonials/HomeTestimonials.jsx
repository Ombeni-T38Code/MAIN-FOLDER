import React from 'react';
import './HomeTestimonials.scss';
import { Quote } from 'lucide-react';

const HomeTestimonials = () => {
  const testimonials = [
    {
      text: "Grace Community Church changed my life. I walked in alone and broken, and found a family that helped me heal and grow in ways I never thought possible.",
      name: "Maria T.",
      since: "Member since 2018",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
    },
    {
      text: "The teaching here is the most practical and scripture-centered I've ever encountered. Pastor James has a gift for making the Word come alive in everyday life.",
      name: "David K.",
      since: "Member since 2015",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
    },
    {
      text: "Our kids absolutely love the children's ministry. They beg to come to church every week! We couldn't be more grateful for the dedicated teachers here.",
      name: "Lauren & Chris M.",
      since: "Members since 2020",
      image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=100"
    }
  ];

  return (
    <section id="testimonials" className="home-testimonials">
      <div className="ht-header">
        <span className="ht-label">Changed Lives</span>
        <h2 className="ht-title">Stories of Grace</h2>
      </div>

      <div className="ht-grid">
        {testimonials.map((t, index) => (
          <div key={index} className="ht-card">
            <div className="ht-quote-icon">
              <Quote size={24} fill="currentColor" />
            </div>
            
            <p className="ht-text">{t.text}</p>
            
            <div className="ht-author">
              <div className="ht-avatar">
                <img src={t.image} alt={t.name} />
              </div>
              <div className="ht-author-info">
                <h4 className="ht-name">{t.name}</h4>
                <span className="ht-since">{t.since}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeTestimonials;