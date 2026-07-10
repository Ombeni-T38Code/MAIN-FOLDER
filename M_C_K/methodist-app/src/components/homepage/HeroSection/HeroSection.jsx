import { Link } from "react-router-dom";
import "./HeroSection.scss";
import { imageGroup1, imageGroup2, imageGroup3 } from "./heroImages";

// Hero Features Data
const heroFeatures = [
  {
    title: "Spirit-filled Worship",
    description: "Moments to connect with God through prayer, song, and reflection.",
  },
  {
    title: "Biblical Teaching",
    description: "Preaching and lessons rooted in Scripture for everyday life.",
  },
  {
    title: "Loving Community",
    description: "Grow, serve, and belong with fellow believers in Christ.",
  },
];

// Image Card Component
export function ImageCard({ image, index }) {
  return (
    <div className="hero-image-card">
      <img src={image} alt={`Church moment ${index + 1}`} loading="lazy" />
    </div>
  );
}

// Gallery Column Component
export function GalleryColumn({ images, reverse = false }) {
  return (
    <div className={`hero-gallery-column ${reverse ? "reverse" : ""}`}>
      <div className="imageSlider">
        {images.map((image, index) => (
          <ImageCard image={image} index={index} key={`${image}-${index}`} />
        ))}
      </div>
    </div>
  );
}

// Main HeroSection Component
export default function HeroSection() {
  return (
    <header className="hero-section">
      <div className="hero-shell">
        {/* Intro Section */}
        <div className="hero-intro">
          <div className="hero-badge-row">
            <p className="hero-kicker">Welcome to</p>
            <span className="hero-live-pill">Faith. Service. Fellowship.</span>
          </div>
          <h1>
            Methodist
            <span>Church</span>
          </h1>
          <p className="hero-copy">Experience the power of God&apos;s word</p>
          <p className="hero-support-copy">
            A warm place to worship, grow in truth, and walk in faith with others pursuing Christ together.
          </p>
          <div className="hero-actions">
            <Link to="/church-locations" className="hero-button hero-button-primary">
              Find a Church
            </Link>
            <Link to="/resources" className="hero-button hero-button-secondary">
              Learn More
            </Link>
          </div>
          <div className="hero-feature-strip" aria-label="Church highlights">
            {heroFeatures.map((feature) => (
              <div className="hero-feature-card" key={feature.title}>
                <strong>{feature.title}</strong>
                <span>{feature.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="hero-gallery">
          <div className={`hero-gallery-column`}>
            <div className="imageSlider">
              {imageGroup1.map((image, index) => (
                <div className="hero-image-card" key={`${image}-${index}`}>
                  <img src={image} alt={`Church moment ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div className={`hero-gallery-column reverse`}>
            <div className="imageSlider">
              {imageGroup2.map((image, index) => (
                <div className="hero-image-card" key={`${image}-${index}`}>
                  <img src={image} alt={`Church moment ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
          <div className={`hero-gallery-column`}>
            <div className="imageSlider">
              {imageGroup3.map((image, index) => (
                <div className="hero-image-card" key={`${image}-${index}`}>
                  <img src={image} alt={`Church moment ${index + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
