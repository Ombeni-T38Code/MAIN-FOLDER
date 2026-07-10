import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "../ui/Button";
import styles from "./Hero.module.css";

export default function Hero({ onDonate, onExplore }) {
  return (
    <section id="home" className={styles.hero}>
      {/* Background */}
      <div className={styles.background}>
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/4579a543-a759-4cd2-9cd5-865f854d33f0/kakuma-landscape-eae96c7c-1781853888013.webp"
          alt="Springs of Hope"
        />
        <div className={styles.overlay}></div>
      </div>

      {/* Content */}
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.badge}>
            Refugee-Led Organization • Kakuma, Kenya
          </span>

          <h1 className={styles.title}>
            Empowering
            <span> Refugee Communities</span>
            <br />
            Through Community-Led Action
          </h1>

          <p className={styles.description}>
            Springs of Hope works with refugees and host communities to
            strengthen livelihoods, improve access to education, promote
            climate resilience, and support mental health and wellbeing for a
            brighter future.
          </p>

          <div className={styles.actions}>
            <Button
              onClick={onDonate}
              className={`${styles.button} ${styles.primary}`}
            >
              Support Our Mission
              <Heart size={20} fill="currentColor" />
            </Button>

            <Button
              onClick={onExplore}
              variant="outline"
              className={`${styles.button} ${styles.secondary}`}
            >
              Explore Our Work
              <ArrowRight size={20} />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className={styles.statsWrapper}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <h3>RLO</h3>
            <p>Refugee-Led Organization</p>
          </div>

          <div className={styles.stat}>
            <h3>Kakuma</h3>
            <p>Operational Base</p>
          </div>

          <div className={styles.stat}>
            <h3>100%</h3>
            <p>Community Rooted</p>
          </div>
        </div>
      </div>
    </section>
  );
}