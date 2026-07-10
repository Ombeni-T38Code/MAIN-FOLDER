import React from 'react';
import './HomeContact.scss';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const HomeContact = () => {
  const contactInfo = [
    { 
      icon: <MapPin size={18} />, 
      label: "ADDRESS", 
      value: "123 Faith Avenue, Grace City, GC 45678" 
    },
    { 
      icon: <Phone size={18} />, 
      label: "PHONE", 
      value: "(555) 012-3456" 
    },
    { 
      icon: <Mail size={18} />, 
      label: "EMAIL", 
      value: "hello@gracecommunity.church" 
    },
    { 
      icon: <Clock size={18} />, 
      label: "OFFICE HOURS", 
      value: "Mon–Fri, 9 AM – 5 PM" 
    },
  ];

  return (
    <section id="contact" className="home-contact">
      <div className="hc-header">
        <span className="hc-pretitle">Get in Touch</span>
        <h2 className="hc-main-title">We'd Love to Hear From You</h2>
        <p className="hc-subtitle">
          Whether you're planning your first visit, looking for prayer, or want to 
          volunteer — reach out and someone from our team will respond within 24 hours.
        </p>
      </div>

      <div className="hc-container">
        {/* Left: Contact Info & Image */}
        <div className="hc-sidebar">
          <div className="hc-info-list">
            {contactInfo.map((item, index) => (
              <div key={index} className="hc-info-item">
                <div className="hc-icon-wrapper">{item.icon}</div>
                <div className="hc-info-text">
                  <span className="hc-info-label">{item.label}</span>
                  <p className="hc-info-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hc-map-card">
            <img 
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600" 
              alt="Church Location" 
            />
            <div className="hc-map-badge">
              <MapPin size={14} className="badge-icon" />
              <span>Grace Community Church</span>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="hc-form-wrapper">
          <form className="hc-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" placeholder="John Smith" required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" placeholder="john@email.com" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="(555) 000-0000" />
              </div>
              <div className="form-group">
                <label>I'm interested in</label>
                <select>
                  <option>Select an option</option>
                  <option>Visiting</option>
                  <option>Prayer Request</option>
                  <option>Volunteering</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea placeholder="How can we help you?" rows="5" required></textarea>
            </div>

            <button type="submit" className="hc-submit-btn">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HomeContact;