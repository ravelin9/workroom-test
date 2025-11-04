import type { ReactNode } from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "~/test/test-utils";
import LoginPage from "./LoginPage";

const mockNavigate = vi.fn();

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    Link: ({ children, to }: { children: ReactNode; to: string }) => (
      <a href={to}>{children}</a>
    ),
  };
});

describe("LoginPage - Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe("Page Structure", () => {
    it("should render all form elements", () => {
      renderWithProviders(<LoginPage />);

      expect(screen.getByRole("heading", { name: /Welcome Back/i })).toBeInTheDocument();
      expect(screen.getByText(/Log in to access your projects/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/Enter your password/i)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /^Log in$/i })).toBeInTheDocument();
    });

    it("should render link to registration page", () => {
      renderWithProviders(<LoginPage />);

      const signUpLink = screen.getByText(/Sign up/i);
      expect(signUpLink.closest("a")).toHaveAttribute("href", "/register");
    });

    it("should render forgot password link", () => {
      renderWithProviders(<LoginPage />);

      expect(screen.getByText(/Forgot Password/i)).toBeInTheDocument();
    });
  });

  describe("Form Validation", () => {
    it("should show error when email is empty", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const submitButton = screen.getByRole("button", { name: /^Log in$/i });
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText("Email is required.")).toBeInTheDocument();
      });
    });

    it("should show error when password is empty", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "user@example.com");
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText("Password is required.")).toBeInTheDocument();
      });
    });

    it("should show error when password is less than 8 characters", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "user@example.com");
      await user.type(passwordInput, "short");
      await user.click(submitButton);

      await waitFor(() => {
        expect(
          screen.getByText("Password must be at least 8 characters.")
        ).toBeInTheDocument();
      });
    });

    it("should clear validation errors when user corrects input", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText("Email is required.")).toBeInTheDocument();
      });

      await user.type(emailInput, "user@example.com");

      await waitFor(() => {
        expect(screen.queryByText("Email is required.")).not.toBeInTheDocument();
      });
    });
  });

  describe("Successful Login", () => {
    it("should successfully login with valid credentials", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "user@example.com");
      await user.type(passwordInput, "Test1234!");
      await user.click(submitButton);

      await waitFor(
        () => {
          expect(mockNavigate).toHaveBeenCalledWith("/home");
        },
        { timeout: 3000 }
      );
    });

    it("should disable submit button while loading", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "user@example.com");
      await user.type(passwordInput, "Test1234!");

      expect(submitButton).not.toBeDisabled();

      await user.click(submitButton);

      expect(submitButton).toBeDisabled();

      await waitFor(
        () => {
          expect(mockNavigate).toHaveBeenCalled();
        },
        { timeout: 3000 }
      );
    });

    it("should save credentials to localStorage on successful login", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "user@example.com");
      await user.type(passwordInput, "Test1234!");
      await user.click(submitButton);

      await waitFor(() => {
        const token = localStorage.getItem("app.auth.token");
        const userStr = localStorage.getItem("app.auth.user");

        expect(token).toBeTruthy();
        expect(userStr).toBeTruthy();

        if (userStr) {
          const userData = JSON.parse(userStr);
          expect(userData.email).toBe("user@example.com");
          expect(userData.name).toBe("Test User");
        }
      });
    });
  });

  describe("Failed Login", () => {
    it("should not save credentials to localStorage on failed login", async () => {
      const user = userEvent.setup();
      renderWithProviders(<LoginPage />);

      const emailInput = screen.getByLabelText(/Email/i);
      const passwordInput = screen.getByPlaceholderText(/Enter your password/i);
      const submitButton = screen.getByRole("button", { name: /^Log in$/i });

      await user.type(emailInput, "nonexistent@example.com");
      await user.type(passwordInput, "Test1234!");
      await user.click(submitButton);

      await waitFor(
        () => {
          expect(
            screen.getByText("This email is not registered. Try again or sign up.")
          ).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      expect(localStorage.getItem("app.auth.token")).toBeNull();
      expect(localStorage.getItem("app.auth.user")).toBeNull();
    });
  });

  describe("Authenticated User Redirect", () => {
    it("should redirect authenticated user to home page", async () => {
      const mockAuthState = {
        auth: {
          token: "mock.token",
          user: { id: "1", email: "user@example.com", name: "Test User" },
          isAuthenticated: true,
        },
      };

      renderWithProviders(<LoginPage />, { preloadedState: mockAuthState });

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith("/home", { replace: true });
      });
    });
  });
});
