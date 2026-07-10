import React from 'react';
import { Link } from 'react-router';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.tag}>Refugee-Led Organization (RLO)</span>
        <h1 className={styles.title}>SPRINGS OF HOPE</h1>
        <p className={styles.description}>
          "A self-reliant, empowered, and environmentally sustainable refugee and host community for better future."
        </p>
        <div className={styles.actions}>
          <Link to="/programs" className={styles.primaryBtn}>Explore Strategic Programs</Link>
          <Link to="/membership" className={styles.secondaryBtn}>Register as Member</Link>
        </div>
      </div>
    </section>
  );
}