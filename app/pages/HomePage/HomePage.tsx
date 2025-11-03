import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { logout } from "~/features/auth/authSlice";
import { Button } from "~/components/Button/Button";
import styles from "./HomePage.module.scss";

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Welcome, {user?.name || "User"}!</h1>
        <p className={styles.text}>You have successfully logged in.</p>
        <Button onClick={handleLogout} className={styles.logoutButton}>
          Logout
        </Button>
      </div>
    </div>
  );
};
