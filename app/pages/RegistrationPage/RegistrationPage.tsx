import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { useRegisterMutation } from "~/services/authApi";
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

const registerSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Invalid email format. Please enter a valid email."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(8, "Password must be at least 8 characters.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "This password is too weak. Try a stronger one."
    ),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegistrationPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const [register, { isLoading }] = useRegisterMutation();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const response = await register(data).unwrap();
      dispatch(setCredentials(response));
      dispatch(
        showToast({
          message: "Account created successfully!",
          variant: "success",
        })
      );
      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } catch (error: unknown) {
      const err = error as { status?: number };
      if (err?.status === 409) {
        setError("email", {
          message: "This email is already registered. Try logging in.",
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
            <h1 className={styles.title}>Step In. Create. Inspire.</h1>
            <p className={styles.subtitle}>
              AI-powered tools to bring your ideas to life. Start your journey
              now!
            </p>
          </div>

          <GoogleSignInButton mode="signup" />

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>OR</span>
            <span className={styles.dividerLine} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <TextField
              {...registerField("email")}
              type="email"
              id="email"
              label="Email"
              placeholder="Enter your email"
              error={errors.email?.message}
              autoComplete="email"
            />

            <PasswordField
              {...registerField("password")}
              id="password"
              label="Password"
              placeholder="Enter your password"
              error={errors.password?.message}
              autoComplete="new-password"
            />

            <Button type="submit" loading={isLoading}>
              Sign Up
            </Button>
          </form>

          <div className={styles.links}>
            <p className={styles.linkText}>
              Already have an account?{" "}
              <Link to="/login" className={styles.link}>
                Log In
              </Link>
            </p>
            <span style={{ height: '1.5em', visibility: 'hidden' }}>Placeholder</span>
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
