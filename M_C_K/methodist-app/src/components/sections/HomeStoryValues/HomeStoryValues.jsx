// import { Link } from 'react-router-dom';
// import { ArrowRight, BookOpen, Heart, Music, Users } from 'lucide-react';

// const values = [
//   {
//     icon: Heart,
//     title: 'Love & Grace',
//     desc: 'Rooted in the love of Christ, we extend grace to every person who walks through our doors.',
//   },
//   {
//     icon: Users,
//     title: 'Community',
//     desc: 'Building authentic relationships that go beyond Sunday mornings into everyday life.',
//   },
//   {
//     icon: BookOpen,
//     title: 'Scripture',
//     desc: "Every message is grounded in the truth of God's Word, taught clearly and practically.",
//   },
//   {
//     icon: Music,
//     title: 'Worship',
//     desc: 'Heartfelt worship that lifts eyes toward heaven and strengthens the soul.',
//   },
// ];

// export default function HomeStoryValues() {
//   return (
//     <>
//       <section className="home__story section-frame">
//         <div className="home__container">
//           <div className="home__split">
//             <div className="reveal-up">
//               <p className="section-kicker home__kicker">Our Heart</p>
//               <h2 className="home__section-title">A Church Built on Grace &amp; Truth</h2>
//               <p className="home__body">
//                 For over 30 years, Grace Community Church has been a home for people from all walks of life.
//                 Whether you&apos;re exploring faith for the first time or looking to deepen your walk with God,
//                 there is a place here for you.
//               </p>
//               <p className="home__body">
//                 Our pastors, staff, and congregation are committed to loving God and loving our neighbors,
//                 living out the gospel in practical, meaningful ways throughout Springfield and beyond.
//               </p>
//               <Link to="/about" className="home__text-link">
//                 Learn More About Us <ArrowRight size={16} />
//               </Link>
//             </div>

//             <div className="home__story-media glass-panel reveal-up-delay">
//               <div className="home__story-image-wrap">
//                 <img
//                   src="https://images.pexels.com/photos/1550336/pexels-photo-1550336.jpeg?auto=compress&cs=tinysrgb&w=800"
//                   alt="Community gathering"
//                   className="home__story-image"
//                 />
//                 <div className="home__story-badge">
//                   <strong>30+</strong>
//                   <span>Years Serving Springfield</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="home__values">
//         <div className="home__container">
//           <div className="home__section-header reveal-up">
//             <p className="section-kicker home__kicker home__kicker--center">What We Stand For</p>
//             <h2 className="home__section-title home__section-title--center">Our Core Values</h2>
//           </div>

//           <div className="home__values-grid">
//             {values.map(({ icon: Icon, title, desc }) => (
//               <article key={title} className="home__value-card surface-card glass-panel">
//                 <div className="home__value-icon">
//                   <Icon size={24} />
//                 </div>
//                 <h3>{title}</h3>
//                 <p>{desc}</p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import React from 'react';
import './HomeStoryValues.scss';
import { Heart, BookOpen, Users } from 'lucide-react';

const HomeStoryValues = () => {
  const valueItems = [
    {
      icon: <Heart size={20} />,
      title: "Love & Grace",
      text: "We believe every person is made in the image of God and deserves dignity, love, and belonging in our community."
    },
    {
      icon: <BookOpen size={20} />,
      title: "Scripture-Rooted",
      text: "Our teaching is grounded in the Word of God, applied to everyday life in practical, meaningful ways."
    },
    {
      icon: <Users size={20} />,
      title: "True Community",
      text: "We are committed to authentic relationships — walking through life together in all its seasons."
    }
  ];

  return (
    <section className="home-story-values">
      <div className="hsv-grid-container">
        
        {/* Visual Composition Section */}
        <div className="hsv-image-collage">
          <div className="hsv-img-wrapper hsv-tall">
            <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600" alt="Family Connection" />
          </div>
          <div className="hsv-img-wrapper hsv-taller">
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600" alt="Joyful Community" />
          </div>
          <div className="hsv-img-wrapper hsv-wide">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800" alt="Group Discussion" />
            {/* Reference Context: Screenshot 2026-04-29 081910.jpg */}
          </div>

          <div className="hsv-years-badge">
            <span className="hsv-number">25+</span>
            <span className="hsv-label">Years of Ministry</span>
          </div>
        </div>

        {/* Narrative & Values Section */}
        <div className="hsv-content-area">
          <span className="hsv-category-label">Our Story</span>
          <h2 className="hsv-title">A Church Built on <br /><span>Faith & Love</span></h2>
          
          <p className="hsv-desc">
            Founded in 1999, Grace Community Church began as a small gathering of believers with a vision to create a place where everyone could encounter the living God. Today, we are a vibrant family of over 1,200 members from all walks of life.
          </p>

          <div className="hsv-feature-list">
            {valueItems.map((item, index) => (
              <div key={index} className="hsv-feature-item">
                <div className="hsv-icon-box">{item.icon}</div>
                <div className="hsv-text-box">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeStoryValues;