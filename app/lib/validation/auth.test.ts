import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema } from "./auth";

describe("Auth Validation Schemas", () => {
  describe("loginSchema", () => {
    describe("email validation", () => {
      it("should accept valid email", () => {
        const result = loginSchema.safeParse({
          email: "user@example.com",
          password: "Test1234!",
        });

        expect(result.success).toBe(true);
      });

      it("should reject empty email", () => {
        const result = loginSchema.safeParse({
          email: "",
          password: "Test1234!",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe("Email is required.");
        }
      });

      it("should reject invalid email format", () => {
        const result = loginSchema.safeParse({
          email: "invalid-email",
          password: "Test1234!",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "Invalid email format. Please enter a valid email."
          );
        }
      });

      it("should reject email without domain", () => {
        const result = loginSchema.safeParse({
          email: "user@",
          password: "Test1234!",
        });

        expect(result.success).toBe(false);
      });
    });

    describe("password validation", () => {
      it("should accept valid password", () => {
        const result = loginSchema.safeParse({
          email: "user@example.com",
          password: "validpass123",
        });

        expect(result.success).toBe(true);
      });

      it("should reject empty password", () => {
        const result = loginSchema.safeParse({
          email: "user@example.com",
          password: "",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe("Password is required.");
        }
      });

      it("should reject password shorter than 8 characters", () => {
        const result = loginSchema.safeParse({
          email: "user@example.com",
          password: "short",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "Password must be at least 8 characters."
          );
        }
      });

      it("should accept password exactly 8 characters", () => {
        const result = loginSchema.safeParse({
          email: "user@example.com",
          password: "12345678",
        });

        expect(result.success).toBe(true);
      });
    });
  });

  describe("registerSchema", () => {
    describe("email validation", () => {
      it("should accept valid email", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "Test1234!",
        });

        expect(result.success).toBe(true);
      });

      it("should reject empty email", () => {
        const result = registerSchema.safeParse({
          email: "",
          password: "Test1234!",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe("Email is required.");
        }
      });

      it("should reject invalid email format", () => {
        const result = registerSchema.safeParse({
          email: "not-an-email",
          password: "Test1234!",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "Invalid email format. Please enter a valid email."
          );
        }
      });
    });

    describe("password validation", () => {
      it("should accept strong password with lowercase, uppercase and digit", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "Test1234",
        });

        expect(result.success).toBe(true);
      });

      it("should reject empty password", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe("Password is required.");
        }
      });

      it("should reject password shorter than 8 characters", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "Test12",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "Password must be at least 8 characters."
          );
        }
      });

      it("should reject weak password without uppercase", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "test1234",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "This password is too weak. Try a stronger one."
          );
        }
      });

      it("should reject weak password without lowercase", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "TEST1234",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "This password is too weak. Try a stronger one."
          );
        }
      });

      it("should reject weak password without digit", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "TestTest",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.issues[0].message).toBe(
            "This password is too weak. Try a stronger one."
          );
        }
      });

      it("should accept password with special characters", () => {
        const result = registerSchema.safeParse({
          email: "user@example.com",
          password: "Test1234!@#$",
        });

        expect(result.success).toBe(true);
      });
    });
  });
});
