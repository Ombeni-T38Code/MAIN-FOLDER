import React from 'react';
import './HomeMinistries.scss';
import { Baby, Users, Heart, Book, Globe, Music, ArrowRight } from 'lucide-react';

const HomeMinistries = () => {
  const ministries = [
    {
      title: "Children's Ministry",
      age: "Ages 0-12",
      desc: "A safe, fun environment where children discover the love of Jesus through age-appropriate worship and teaching.",
      icon: <Baby size={20} />,
      colorClass: "m-blue"
    },
    {
      title: "Youth Ministry",
      age: "Ages 13-18",
      desc: "A dynamic community where teenagers can ask hard questions, build friendships, and grow in their faith.",
      icon: <Users size={20} />,
      colorClass: "m-green"
    },
    {
      title: "Women's Ministry",
      age: "All women",
      desc: "Bible studies, retreats, and discipleship that strengthen women in their identity and calling.",
      icon: <Heart size={20} />,
      colorClass: "m-pink"
    },
    {
      title: "Men's Ministry",
      age: "All men",
      desc: "Monthly gatherings, mentorship, and accountability groups for men pursuing godly character.",
      icon: <Book size={20} />,
      colorClass: "m-gray"
    },
    {
      title: "Missions & Outreach",
      age: "Everyone",
      desc: "Local and global mission partnerships that take the gospel to the ends of the earth.",
      icon: <Globe size={20} />,
      colorClass: "m-yellow"
    },
    {
      title: "Worship Arts",
      age: "Musicians & Creatives",
      desc: "Serving through music, media, and creative arts to facilitate powerful corporate worship experiences.",
      icon: <Music size={20} />,
      colorClass: "m-purple"
    }
  ];

  return (
    <section id="ministries" className="home-ministries">
      <div className="hm-header">
        <span className="hm-label">Get Involved</span>
        <h2 className="hm-title">Our Ministries</h2>
        <p className="hm-subtitle">
          There's a place for every person, every age, and every gifting to serve and grow.
        </p>
      </div>

      <div className="hm-grid">
        {ministries.map((m, index) => (
          <div key={index} className={`hm-card ${m.colorClass}`}>
            <div className="hm-card-icon">
              {m.icon}
            </div>
            
            <div className="hm-card-header">
              <h3>{m.title}</h3>
              <span className="hm-age-tag">{m.age}</span>
            </div>
            
            <p className="hm-card-desc">{m.desc}</p>
            
            <a href={`#${m.title.toLowerCase().replace(/\s/g, '-')}`} className="hm-connect">
              Get connected <ArrowRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeMinistries;