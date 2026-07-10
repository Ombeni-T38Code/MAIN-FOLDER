import React from 'react';
import styles from './About.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>About Springs Of Hope</h1>
        <p className={styles.subtitle}>Refugee-Led Organization (RLO) Constitution Profile</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.visionBox}>
          <h2 className={`${styles.boxTitle} ${styles.visionTitle}`}>Our Vision</h2>
          <p className={`${styles.boxText} ${styles.visionText}`}>
            A self-reliant, empowered, and environmentally sustainable refugee and host community for better future.
          </p>
        </div>

        <div className={styles.missionBox}>
          <h2 className={`${styles.boxTitle} ${styles.missionTitle}`}>Our Mission</h2>
          <p className={`${styles.boxText} ${styles.missionText}`}>
            To improve livelihoods, mental & spiritual wellbeing, promote access to education, and support environmental conservation and climate resilience among vulnerable communities.
          </p>
        </div>
      </div>

      <div className={styles.constitutionalCard}>
        <h2 className={styles.cardTitle}>1. Constitutional Character</h2>
        <p className={styles.cardText}>
          The legal name of the organization shall be recognized as <strong>SPRINGS OF HOPE</strong>. It is established fundamentally as an autonomous, progressive <strong>Refugee-Led Organization (RLO)</strong> managing target socio-economic and structural framework challenges natively.
        </p>
      </div>
    </div>
  );
}