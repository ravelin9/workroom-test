import { useEffect, useRef } from "react";
import personImage from "~/assets/images/person.png";
import card1 from "~/assets/images/card1.webp";
import card2 from "~/assets/images/card2.webp";
import card3 from "~/assets/images/card3.webp";
import card4 from "~/assets/images/card4.webp";
import styles from "./HeroSection.module.scss";

export const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const personRef = useRef<HTMLImageElement>(null);
  const circle1Ref = useRef<HTMLDivElement>(null);
  const circle2Ref = useRef<HTMLDivElement>(null);
  const circle3Ref = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (circle1Ref.current) {
        circle1Ref.current.style.transform = `translate(calc(-50% + ${x * -8}px), ${y * -8}px)`;
      }

      if (circle2Ref.current) {
        circle2Ref.current.style.transform = `translate(calc(-50% + ${x * -10}px), ${y * -10}px)`;
      }

      if (circle3Ref.current) {
        circle3Ref.current.style.transform = `translate(calc(-50% + ${x * -12}px), ${y * -12}px)`;
      }

      if (personRef.current) {
        personRef.current.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
      }

      if (card1Ref.current) {
        card1Ref.current.style.transform = `translate(${x * 35}px, ${y * 35}px)`;
      }

      if (card2Ref.current) {
        card2Ref.current.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
      }

      if (card3Ref.current) {
        card3Ref.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
      }

      if (card4Ref.current) {
        card4Ref.current.style.transform = `translate(${x * 45}px, ${y * 45}px)`;
      }
    };

    const handleMouseLeave = () => {
      if (personRef.current) {
        personRef.current.style.transform = "translate(0, 0)";
      }
      if (circle1Ref.current) {
        circle1Ref.current.style.transform = "translate(-50%, 0)";
      }
      if (circle2Ref.current) {
        circle2Ref.current.style.transform = "translate(-50%, 0)";
      }
      if (circle3Ref.current) {
        circle3Ref.current.style.transform = "translate(-50%, 0)";
      }
      if (card1Ref.current) {
        card1Ref.current.style.transform = "translate(0, 0)";
      }
      if (card2Ref.current) {
        card2Ref.current.style.transform = "translate(0, 0)";
      }
      if (card3Ref.current) {
        card3Ref.current.style.transform = "translate(0, 0)";
      }
      if (card4Ref.current) {
        card4Ref.current.style.transform = "translate(0, 0)";
      }
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className={styles.heroSection} ref={sectionRef}>
      <h2 className={styles.heroTitle}>
        Your AI Studio,
        <br />
        Your Rules
      </h2>

      <div className={styles.content}>
        <div className={styles.personContainer}>
          <div className={styles.circle1} ref={circle1Ref}></div>
          <div className={styles.circle2} ref={circle2Ref}></div>
          <div className={styles.circle3} ref={circle3Ref}></div>
          <img
            src={personImage}
            alt="Person"
            className={styles.personImage}
            ref={personRef}
          />
        </div>

        <div className={`${styles.card} ${styles.card1}`} ref={card1Ref}>
          <img src={card2} alt="Custom Voice Cloning" />
        </div>

        <div className={`${styles.card} ${styles.card2}`} ref={card2Ref}>
          <img src={card3} alt="AI Video Generator" />
        </div>

        <div className={`${styles.card} ${styles.card3}`} ref={card3Ref}>
          <img src={card1} alt="Dynamic Backgrounds" />
        </div>

        <div className={`${styles.card} ${styles.card4}`} ref={card4Ref}>
          <img src={card4} alt="Effortless Editing" />
        </div>
      </div>
    </div>
  );
};
