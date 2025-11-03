import LogoSvg from "~/assets/images/Logo.svg";
import styles from "./Logo.module.scss";

export const Logo = () => {
  return (
    <div className={styles.logo}>
      <img
        src={LogoSvg}
        alt="EVERYPIXEL WorkRoom"
        className={styles.logoImage}
      />
    </div>
  );
};
