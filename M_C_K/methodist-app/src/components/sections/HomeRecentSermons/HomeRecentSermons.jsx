import React from 'react';
import './HomeRecentSermons.scss';
import { Play, BookOpen, Clock, ArrowRight } from 'lucide-react';

const HomeRecentSermons = () => {
  const sidebarSermons = [
    {
      series: "Life in the Spirit",
      title: "Walking in the Spirit",
      date: "Apr 20, 2025",
      duration: "38 min",
      img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=200"
    },
    {
      series: "Philippians: Joy in All Things",
      title: "Peace That Passes Understanding",
      date: "Apr 13, 2025",
      duration: "45 min",
      img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200"
    }
  ];

  return (
    <section id="sermons" className="home-recent-sermons">
      <div className="hrs-header">
        <div className="hrs-title-group">
          <span className="hrs-label">From the Pulpit</span>
          <h2 className="hrs-main-title">Recent Sermons</h2>
        </div>
        <a href="#sermons" className="hrs-full-library">
          Full sermon library <ArrowRight size={16} />
        </a>
      </div>

      <div className="hrs-grid">
        {/* Featured Large Sermon */}
        <div className="hrs-featured">
          <div className="hrs-featured-inner">
            <img 
              src="https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800" 
              alt="The God Who Sees You" 
              className="hrs-bg-img"
            />
            <div className="hrs-featured-overlay">
              <span className="hrs-series-tag">NAMES OF GOD</span>
              <h3 className="hrs-featured-title">The God Who Sees You</h3>
              
              <div className="hrs-meta">
                <span>Pastor James Whitfield</span>
                <span className="hrs-divider">•</span>
                <span className="hrs-meta-item"><BookOpen size={14} /> Genesis 16:1-13</span>
                <span className="hrs-divider">•</span>
                <span className="hrs-meta-item"><Clock size={14} /> 42 min</span>
              </div>

              <button className="hrs-watch-btn">
                <Play size={16} fill="currentColor" /> Watch Now
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Sermons */}
        <div className="hrs-sidebar">
          {sidebarSermons.map((sermon, index) => (
            <div key={index} className="hrs-sidebar-card">
              <div className="hrs-side-img">
                <img src={sermon.img} alt={sermon.title} />
                <div className="hrs-play-circle">
                  <Play size={12} fill="currentColor" />
                </div>
              </div>
              <div className="hrs-side-content">
                <span className="hrs-side-series">{sermon.series}</span>
                <h4 className="hrs-side-title">{sermon.title}</h4>
                <p className="hrs-side-meta">{sermon.date} • {sermon.duration}</p>
              </div>
            </div>
          ))}

          <a href="#sermons" className="hrs-browse-all">
            <ArrowRight size={16} /> Browse all sermons
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomeRecentSermons;