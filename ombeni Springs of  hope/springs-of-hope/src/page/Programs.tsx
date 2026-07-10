import React from 'react';
import styles from './Programs.module.css';

export default function Programs() {
  return (
    <div className={styles.container}>
      <div>
        <h1 className={styles.title}>Core Program Frameworks</h1>
        <p className={styles.subtitle}>Natively managed field execution metrics inside Kakuma2 Zone1 Block 6 and external perimeters.</p>
      </div>

      <div className={styles.stack}>
        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>📦 Pillar 5.1 — Economic Empowerment</h3>
          <p className={styles.panelText}>
            Mitigating economic challenges through localized capacity expansion, driving youth and women vocational trainings, and orchestrating functional, accountable VSLA credit circles.
          </p>
        </div>

        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>📚 Pillar 5.2 — Advanced Education Systems</h3>
          <p className={styles.panelText}>
            Sustaining baseline literacy, organizing high-touch community mentoring systems, enforcing protections and educational pathways for the girl-child, alongside direct deployment of targeted spiritual & psychosocial services.
          </p>
        </div>

        <div className={styles.panel}>
          <h3 className={styles.panelTitle}>🌱 Pillar 5.3 — Environmental Preservation</h3>
          <p className={styles.panelText}>
            Combating environmental issues inside the desert climate of Turkana County via planned agroforestry, efficient municipal waste chains, and local distribution pipelines for renewable energy devices.
          </p>
        </div>
      </div>
    </div>
  );
}