import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";
import styles from "./TextField.module.scss";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? (props.name ? String(props.name) : undefined);
    const errorId =
      error && inputId ? `${inputId}-error` : error ? "input-error" : undefined;

    return (
      <div className={styles.textField}>
        {label && (
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${styles.input} ${error ? styles["input--error"] : ""} ${className || ""}`}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          {...props}
        />
        <span className={styles.error} id={errorId} style={{ visibility: error ? 'visible' : 'hidden' }}>
          {error || 'Placeholder'}
        </span>
      </div>
    );
  }
);

TextField.displayName = "TextField";
