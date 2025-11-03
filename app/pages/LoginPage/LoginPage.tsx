import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { useLoginMutation } from "~/services/authApi";
import { setCredentials } from "~/features/auth/authSlice";
import { showToast } from "~/features/toast/toastSlice";
import {
  Logo,
  TextField,
  PasswordField,
  Button,
  GoogleSignInButton,
} from "~/components";
import { HeroSection } from "~/components/HeroSection/HeroSection";
import styles from "../AuthPage.module.scss";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Invalid email format. Please enter a valid email."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(8, "Password must be at least 8 characters."),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await login(data).unwrap();
      dispatch(setCredentials(response));
      dispatch(showToast({ message: "Welcome back!", variant: "success" }));
      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } catch (error: unknown) {
      const err = error as { status?: number };
      if (err?.status === 404) {
        setError("email", {
          message: "This email is not registered. Try again or sign up.",
        });
      } else if (err?.status === 401) {
        setError("password", {
          message: "Invalid password. Please try again.",
        });
      } else {
        dispatch(
          showToast({
            message: "Something went wrong. Please try again.",
            variant: "error",
          })
        );
      }
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/home", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className={styles.authPage}>
      <div className={styles.formContainer}>
        <div className={styles.formContent}>
          <Logo />

          <div className={styles.header}>
            <h1 className={styles.title}>Welcome Back 👋</h1>
            <p className={styles.subtitle}>
              Log in to access your projects and bring your ideas to life
            </p>
          </div>

          <GoogleSignInButton mode="signin" />

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>OR</span>
            <span className={styles.dividerLine} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <TextField
              {...register("email")}
              type="email"
              label="Email"
              placeholder="Enter your email"
              error={errors.email?.message}
              autoComplete="email"
            />

            <PasswordField
              {...register("password")}
              placeholder="Enter your password"
              label="Password"
              error={errors.password?.message}
              autoComplete="current-password"
            />

            <Button type="submit" loading={isLoading}>
              Log in
            </Button>
          </form>

          <div className={styles.links}>
            <p className={styles.linkText}>
              Don&apos;t have an account?{" "}
              <Link to="/register" className={styles.link}>
                Sign up
              </Link>
            </p>
            <Link to="/forgot-password" className={styles.link}>
              Forgot Password?
            </Link>
          </div>

          <footer className={styles.footer}>
            <p className={styles.footerText}>
              By signing up to the Workroom platform you understand and agree
              with our{" "}
              <a href="#" className={styles.footerLink}>
                Terms of Use
              </a>{" "}
              and{" "}
              <a href="#" className={styles.footerLink}>
                Privacy Policy
              </a>
            </p>
            <p className={styles.footerEmail}>
              Having trouble? Contact us at{" "}
              <a href="mailto:workroom@everypixel.com">
                workroom@everypixel.com
              </a>
            </p>
          </footer>
        </div>
      </div>

      <HeroSection />
    </div>
  );
}
