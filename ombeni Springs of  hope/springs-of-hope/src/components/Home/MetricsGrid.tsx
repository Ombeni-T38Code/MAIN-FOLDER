import React from 'react';
import styles from './MetricsGrid.module.css';

export default function MetricsGrid() {
  const objectives = [
    {
      id: "5.1",
      title: "Livelihood Solutions",
      cardStyle: styles.blueCard,
      items: ["Income-generating activities for youth/women", "Vocational, artistic & entrepreneurship streams", "Village Savings and Loan Groups (VSLA) coordination"]
    },
    {
      id: "5.2",
      title: "Educational Inclusions",
      cardStyle: styles.purpleCard,
      items: ["Quality learning access for children & youth", "Targeted life skills & functional literacy", "Girl-child inclusion & holistic psychosocial care"]
    },
    {
      id: "5.3",
      title: "Climate & Ecosystems",
      cardStyle: styles.greenCard,
      items: ["Tree planting actions & localized recycling", "Climate variance baseline community awareness", "Renewable bio-energy systems deployments"]
    }
  ];

  return (
    <section className={styles.metricsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Strategic Mandates</h2>
          <p className={styles.subheading}>Operational metrics deployed mapping across our core thematic vectors in Turkana County.</p>
        </div>
        <div className={styles.grid}>
          {objectives.map((obj) => (
            <div key={obj.id} className={`${styles.card} ${obj.cardStyle}`}>
              <span className={styles.badge}>Objective {obj.id}</span>
              <h3 className={styles.cardTitle}>{obj.title}</h3>
              <ul className={styles.list}>
                {obj.items.map((item, index) => (
                  <li key={index} className={styles.listItem}>
                    <span className={styles.check}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}