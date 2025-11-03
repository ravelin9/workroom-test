import personImage from "~/assets/images/person.png";
import card1 from "~/assets/images/card1.webp";
import card2 from "~/assets/images/card2.webp";
import card3 from "~/assets/images/card3.webp";
import card4 from "~/assets/images/card4.webp";
import styles from "./HeroSection.module.scss";

export const HeroSection = () => {
  return (
    <div className={styles.heroSection}>
      <h2 className={styles.heroTitle}>
        Your AI Studio,
        <br />
        Your Rules
      </h2>

      <div className={styles.content}>
        <div className={styles.personContainer}>
          <div className={styles.circle1}></div>
          <div className={styles.circle2}></div>
          <div className={styles.circle3}></div>
          <img src={personImage} alt="Person" className={styles.personImage} />
        </div>

        <div className={`${styles.card} ${styles.card1}`}>
          <img src={card2} alt="Custom Voice Cloning" />

        </div>

        <div className={`${styles.card} ${styles.card2}`}>
          <img src={card3} alt="AI Video Generator" />

        </div>

        <div className={`${styles.card} ${styles.card3}`}>
          <img src={card1} alt="Dynamic Backgrounds" />
        </div>

        <div className={`${styles.card} ${styles.card4}`}>
          <img src={card4} alt="Effortless Editing" />
        </div>
      </div>
    </div>
  );
};
