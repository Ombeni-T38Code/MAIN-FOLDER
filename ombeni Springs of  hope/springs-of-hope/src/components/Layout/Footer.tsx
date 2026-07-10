import React from 'react';
import { Link } from 'react-router';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <h3 className={styles.title}>SPRINGS OF HOPE</h3>
          <p className={styles.text}>
            A specialized Refugee-Led Organization (RLO) working within Kakuma and Kalobeyei to foster long-term self-reliance.
          </p>
        </div>
        
        <div>
          <h4 className={styles.heading}>Quick Navigation</h4>
          <ul className={styles.list}>
            <li><Link to="/" className={styles.footerLink}>Home Dashboard</Link></li>
            <li><Link to="/about" className={styles.footerLink}>Mission & Vision</Link></li>
            <li><Link to="/programs" className={styles.footerLink}>Core Frameworks</Link></li>
            <li><Link to="/membership" className={styles.footerLink}>Join RLO Fleet</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>HQ Field Location</h4>
          <p className={styles.text}>
            Kakuma Refugee Camp,<br />
            Kakuma2 Zone1 Block 6,<br />
            Turkana County, Kenya
          </p>
        </div>

        <div>
          <h4 className={styles.heading}>Official Channels</h4>
          <div className={styles.text}>
            <p>📞 <a href="tel:+254788087696" className={styles.footerLink}>+254788087696</a></p>
            <p>📧 <a href="mailto:spingshope616@gmail.com" className={styles.footerLink}>spingshope616@gmail.com</a></p>
          </div>
          <div className={styles.socials}>
            <a href="https://www.facebook.com/profile.php?id=61563691622074" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Facebook</a>
            <a href="https://www.linkedin.com/in/springs-hope" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>LinkedIn</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} Springs Of Hope (RLO). All rights reserved.
      </div>
    </footer>
  );
}