import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../../assets/brand/logo.png";
import "./Footer.scss";

// Contact Section Component
export function ContactSection() {
  return (
    <div>
      <h3>Contact</h3>

      <div className="contact-details">
        <div className="contact-item">
          <span className="contact-icon">📧</span>
          <a href="mailto:contact@methodistchurch.org">contact@methodistchurch.org</a>
        </div>

        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <a href="tel:+254700000000">+254 700 000 000</a>
        </div>

        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <Link to="/church-locations">Find a Church Location</Link>
        </div>
      </div>
    </div>
  );
}

// Copyright Section Component
export function CopyrightSection() {
  const currentYear = new Date().getFullYear();
  return (
    <div className="footer-bottom">
      &copy; {currentYear} The Methodist Church. All rights reserved.
    </div>
  );
}

// Logo Section Component
export function LogoSection() {
  return (
    <div>
      <img
        src={Logo}
        alt="Church Logo"
        className="footer-logo"
      />

      <p className="mission-text">
        The Methodist Church is dedicated to serving the community through
        missions, worship, and spiritual growth.
      </p>
    </div>
  );
}

// Main Footer Component
export default function Footer() {
  return (
    <footer className="tfh-footer">
      <div className="footer-max-width">

        <div className="footer-grid">

          {/* BRAND */}
          <div>
            <img src={Logo} className="main-logo" alt="Methodist Church Kakuma 2 Logo" />

            <p className="mission-description">
              Methodist Church Kakuma 2 is committed to spreading the Gospel,
              building strong faith, and serving the community through love,
              worship, and support.
            </p>

            <p className="app-available-label">JOIN OUR CHURCH COMMUNITY</p>

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              width="140"
              alt="Community Access"
            />
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="link-heading">About Us</h3>
            <ul className="link-list">
              <li><a href="#">Welcome</a></li>
              <li><a href="#">Our History</a></li>
              <li><a href="#">Our Pastors</a></li>
              <li><a href="#">Mission & Vision</a></li>
            </ul>

            <div className="media-social-icons">
              <a href="https://www.youtube.com/@methodistchurchkakuma4919" target="_blank" rel="noreferrer">
                <i className="bx bxl-youtube"></i>
              </a>

              <a href="https://www.facebook.com/profile.php?id=61588973935245" target="_blank" rel="noreferrer">
                <i className="bx bxl-facebook-circle"></i>
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <i className="bx bxl-instagram"></i>
              </a>
            </div>
          </div>

          {/* CONNECT */}
          <div>
            <h3 className="link-heading">Connect</h3>
            <ul className="link-list">
              <li><a href="#">Location</a></li>
              <li><a href="#">Join Online Service</a></li>
              <li><a href="#">Sermons</a></li>
              <li><a href="#">Prayer Requests</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="link-heading">Contact Us</h3>

            <div className="contact-info-item">
              <MapPin size={18} />
              <span>Kakuma 2, Turkana County, Kenya</span>
            </div>

            <div className="contact-info-item">
              <Mail size={18} />
              <span>methodistkakuma2@gmail.com</span>
            </div>

            <div className="contact-info-item">
              <Phone size={18} />
              <span>+254 700 000 000</span>
            </div>

            <div style={{ marginTop: "20px" }}>
              <button className="btn-auth-outline">Log in</button>
              <button className="btn-auth-outline">Sign up</button>
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="copyright-bottom-bar">
          © 2026 Methodist Church Kakuma 2. All rights reserved.
        </div>

      </div>
    </footer>
  );
}