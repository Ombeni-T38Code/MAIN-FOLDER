import React from 'react';
import styles from './Membership.module.css';

export default function Membership() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>RLO Membership Registration</h1>
        <p className={styles.subtitle}>
          Become a formal partner or member of Springs Of Hope. Serving refugees and host communities across the Kakuma Camp & Kalobeyei ecosystem.
        </p>
        
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.row}>
            <div>
              <label className={styles.label}>Full Legal Name</label>
              <input type="text" className={styles.input} placeholder="John Doe" required />
            </div>
            <div>
              <label className={styles.label}>Email Address</label>
              <input type="email" className={styles.input} placeholder="name@domain.com" required />
            </div>
          </div>

          <div>
            <label className={styles.label}>Preferred Thematic Area Alignment</label>
            <select className={styles.select}>
              <option>Livelihood & VSLA Frameworks</option>
              <option>Education, Mentorship & Girl-Child Care</option>
              <option>Environmental Conservation & Eco-Energy</option>
            </select>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Submit Application Registry Request
          </button>
        </form>
      </div>
    </div>
  );
}