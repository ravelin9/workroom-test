import { describe, it, expect, beforeEach, vi } from "vitest";
import authReducer, { setCredentials, logout } from "./authSlice";
import type { AuthState, AuthResponse } from "~/types/auth";

const STORAGE_KEYS = {
  TOKEN: "app.auth.token",
  USER: "app.auth.user",
};

describe("authSlice", () => {
  const mockAuthResponse: AuthResponse = {
    token: "mock.jwt.token",
    user: {
      id: "1",
      email: "test@example.com",
      name: "Test User",
    },
  };

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe("initial state", () => {
    it("should return unauthenticated state when localStorage is empty", () => {
      const state = authReducer(undefined, { type: "@@INIT" });

      expect(state).toEqual({
        token: null,
        user: null,
        isAuthenticated: false,
      });
    });
  });

  describe("setCredentials", () => {
    it("should set token, user and isAuthenticated to true", () => {
      const initialState: AuthState = {
        token: null,
        user: null,
        isAuthenticated: false,
      };

      const state = authReducer(initialState, setCredentials(mockAuthResponse));

      expect(state.token).toBe(mockAuthResponse.token);
      expect(state.user).toEqual(mockAuthResponse.user);
      expect(state.isAuthenticated).toBe(true);
    });

    it("should save credentials to localStorage", () => {
      const initialState: AuthState = {
        token: null,
        user: null,
        isAuthenticated: false,
      };

      authReducer(initialState, setCredentials(mockAuthResponse));

      expect(localStorage.getItem(STORAGE_KEYS.TOKEN)).toBe(
        mockAuthResponse.token
      );
      expect(localStorage.getItem(STORAGE_KEYS.USER)).toBe(
        JSON.stringify(mockAuthResponse.user)
      );
    });

    it("should overwrite existing credentials", () => {
      const existingState: AuthState = {
        token: "old.token",
        user: { id: "0", email: "old@example.com", name: "Old User" },
        isAuthenticated: true,
      };

      const state = authReducer(existingState, setCredentials(mockAuthResponse));

      expect(state.token).toBe(mockAuthResponse.token);
      expect(state.user).toEqual(mockAuthResponse.user);
      expect(state.isAuthenticated).toBe(true);
    });
  });

  describe("logout", () => {
    it("should clear token, user and set isAuthenticated to false", () => {
      const authenticatedState: AuthState = {
        token: mockAuthResponse.token,
        user: mockAuthResponse.user,
        isAuthenticated: true,
      };

      const state = authReducer(authenticatedState, logout());

      expect(state.token).toBeNull();
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });

    it("should remove credentials from localStorage", () => {
      localStorage.setItem(STORAGE_KEYS.TOKEN, mockAuthResponse.token);
      localStorage.setItem(
        STORAGE_KEYS.USER,
        JSON.stringify(mockAuthResponse.user)
      );

      const authenticatedState: AuthState = {
        token: mockAuthResponse.token,
        user: mockAuthResponse.user,
        isAuthenticated: true,
      };

      authReducer(authenticatedState, logout());

      expect(localStorage.getItem(STORAGE_KEYS.TOKEN)).toBeNull();
      expect(localStorage.getItem(STORAGE_KEYS.USER)).toBeNull();
    });

    it("should work when called on already logged out state", () => {
      const loggedOutState: AuthState = {
        token: null,
        user: null,
        isAuthenticated: false,
      };

      const state = authReducer(loggedOutState, logout());

      expect(state.token).toBeNull();
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });
  });
});
