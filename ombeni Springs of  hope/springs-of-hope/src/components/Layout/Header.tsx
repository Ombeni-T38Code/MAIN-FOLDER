import React from 'react';
import { Link, useLocation } from 'react-router';
import styles from './Header.module.css';

export default function Header() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Programs', path: '/programs' },
    { name: 'Membership', path: '/membership' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        <span className={styles.logoText}>
          SPRINGS OF <span className={styles.logoGreen}>HOPE</span>
        </span>
        <span className={styles.badge}>RLO</span>
      </Link>
      
      <div className={styles.navLinks}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`${styles.link} ${isActive ? styles.activeLink : ''}`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      <Link to="/contact" className={styles.ctaButton}>Get Involved</Link>
    </nav>
  );
}