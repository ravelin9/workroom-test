import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { removeToast } from "~/features/toast/toastSlice";
import { Toast } from "../Toast/Toast";
import styles from "./ToastContainer.module.scss";

export const ToastContainer = () => {
  const dispatch = useAppDispatch();
  const toasts = useAppSelector((state) => state.toast.toasts);

  const handleClose = (id: string) => {
    dispatch(removeToast(id));
  };

  return (
    <div className={styles.container}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          variant={toast.variant}
          onClose={() => handleClose(toast.id)}
        />
      ))}
    </div>
  );
};
