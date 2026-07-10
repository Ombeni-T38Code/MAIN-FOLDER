import React from 'react';
import './HomeServiceTimes.scss';
import { Music, Radio, MapPin, Clock } from 'lucide-react';

const HomeServiceTimes = () => {
  const schedule = [
    {
      day: "Sunday",
      services: [
        { time: "9:00 AM", title: "Traditional Service", desc: "Classic hymns and liturgy in a reverent atmosphere." },
        { time: "11:00 AM", title: "Contemporary Service", desc: "Modern worship with live band and dynamic teaching." },
        { time: "6:00 PM", title: "Evening Prayer", desc: "An intimate gathering for reflection and intercession." }
      ]
    },
    {
      day: "Wednesday",
      services: [
        { time: "7:00 PM", title: "Midweek Bible Study", desc: "Deep dives into Scripture with small-group discussion." }
      ]
    }
  ];

  const badges = [
    { icon: <Music size={16} />, text: "Live Worship" },
    { icon: <Radio size={16} />, text: "Online Streaming" },
    { icon: <MapPin size={16} />, text: "123 Faith Ave, Grace City" },
    { icon: <Clock size={16} />, text: "Doors open 30 min early" }
  ];

  return (
    <section className="home-service-times">
      <div className="hst-header">
        <span className="hst-label">Join Us</span>
        <h2 className="hst-title">Service Times</h2>
        <p className="hst-subtitle">Come as you are. There's a seat for you and your family at every service.</p>
      </div>

      <div className="hst-container">
        {schedule.map((item, index) => (
          <div key={index} className="hst-card">
            <div className="hst-card-header">
              <h3>{item.day}</h3>
            </div>
            <div className="hst-card-content">
              {item.services.map((service, sIndex) => (
                <div key={sIndex} className="hst-service-row">
                  <div className="hst-time">{service.time}</div>
                  <div className="hst-details">
                    <h4>{service.title}</h4>
                    <p>{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="hst-badges">
        {badges.map((badge, bIndex) => (
          <div key={bIndex} className="hst-badge-item">
            <span className="hst-badge-icon">{badge.icon}</span>
            <span className="hst-badge-text">{badge.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeServiceTimes;