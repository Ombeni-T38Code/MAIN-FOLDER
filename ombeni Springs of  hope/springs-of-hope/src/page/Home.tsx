import React from 'react';
import Hero from '../components/Home/Hero';
import MetricsGrid from '../components/Home/MetricsGrid';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <Hero />
      
      <section className={styles.calloutSection}>
        <div className={styles.calloutBox}>
          <h2 className={styles.title}>Area of Operation</h2>
          <p className={styles.description}>
            The organization operationally implements developmental programs within **Kakuma Refugee Camp**, **Kalobeyei settlement**, and the surrounding host communities inside **Turkana County, Kenya**.
          </p>
        </div>
      </section>

      <MetricsGrid />
    </div>
  );
}