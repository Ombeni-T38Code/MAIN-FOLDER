import React from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <div className={styles.container}>
      <div>
        <h1 className={styles.title}>Connect With Us</h1>
        <p className={styles.subtitle}>Direct routing channels to our administrative nodes.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Direct Details</h2>
          <div className={styles.infoBlock}>
            <p className={styles.text}><strong>📍 Office Base:</strong> Kakuma Refugee Camp, Kakuma2 Zone1 Block 6, Turkana County, Kenya</p>
            <p className={styles.text}><strong>📞 Primary Line:</strong> +254788087696</p>
            <p className={styles.text}><strong>📧 Secured Email:</strong> spingshope616@gmail.com</p>
          </div>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Digital Networks</h2>
          <div className={styles.infoBlock}>
            <a href="https://www.facebook.com/profile.php?id=61563691622074" target="_blank" rel="noreferrer" className={styles.link}>
              🌐 Official Facebook Profile
            </a>
            <a href="https://www.linkedin.com/in/springs-hope" target="_blank" rel="noreferrer" className={styles.link}>
              💼 Executive LinkedIn Directory
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}