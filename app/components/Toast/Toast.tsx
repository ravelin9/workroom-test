import { useEffect } from "react";
import styles from "./Toast.module.scss";

interface ToastProps {
  message: string;
  variant?: "success" | "error";
  onClose: () => void;
  duration?: number;
}

export const Toast = ({
  message,
  variant = "success",
  onClose,
  duration = 3000,
}: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`${styles.toast} ${styles[`toast--${variant}`]}`}>
      <span className={styles.message}>{message}</span>
      <button
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};
