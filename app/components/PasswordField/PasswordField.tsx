import type { InputHTMLAttributes } from "react";
import { forwardRef, useState } from "react";
import EyeIcon from "~/assets/icons/eye.svg";
import styles from "./PasswordField.module.scss";

interface PasswordFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
      setIsVisible(!isVisible);
    };

    const inputId = id ?? (props.name ? String(props.name) : undefined);
    const errorId =
      error && inputId ? `${inputId}-error` : error ? "password-error" : undefined;

    return (
      <div className={styles.passwordField}>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        )}
        <div className={styles.inputWrapper}>
          <input
            ref={ref}
            type={isVisible ? "text" : "password"}
            id={inputId}
            className={`${styles.input} ${error ? styles["input--error"] : ""} ${className || ""}`}
            aria-invalid={Boolean(error)}
            aria-describedby={errorId}
            {...props}
          />
          <button
            type="button"
            className={styles.toggleButton}
            onClick={toggleVisibility}
            aria-label={isVisible ? "Hide password" : "Show password"}
          >
            <img
              src={EyeIcon}
              alt=""
              className={`${styles.eyeIcon} ${isVisible ? styles["eyeIcon--visible"] : ""}`}
            />
          </button>
        </div>
        <span className={styles.error} id={errorId} style={{ visibility: error ? 'visible' : 'hidden' }}>
          {error || 'Placeholder'}
        </span>
      </div>
    );
  }
);

PasswordField.displayName = "PasswordField";
