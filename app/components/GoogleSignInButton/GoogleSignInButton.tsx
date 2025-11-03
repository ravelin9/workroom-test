import type { ButtonHTMLAttributes } from "react";
import GoogleIcon from "~/assets/images/LogoGoogle.svg";
import styles from "./GoogleSignInButton.module.scss";

interface GoogleSignInButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  mode?: "signin" | "signup";
}

export const GoogleSignInButton = ({
  mode = "signin",
  className,
  ...props
}: GoogleSignInButtonProps) => {
  const text =
    mode === "signin" ? "Sign In with Google" : "Sign Up with Google";

  return (
    <button
      className={`${styles.googleButton} ${className || ""}`}
      type="button"
      {...props}
    >
      <img src={GoogleIcon} alt="Google" className={styles.googleIcon} />
      <span className={styles.text}>{text}</span>
    </button>
  );
};
