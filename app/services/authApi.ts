import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { AuthCredentials, AuthResponse } from "~/types/auth";

type AuthError = Error & { status?: number };

const MOCK_CREDENTIALS = {
  email: "user@example.com",
  password: "Test1234!",
};

const MOCK_DELAY = 800;

const mockLogin = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  const emailMatches = credentials.email === MOCK_CREDENTIALS.email;
  const passwordMatches = credentials.password === MOCK_CREDENTIALS.password;

  if (emailMatches && passwordMatches) {
    const token = `mock.${btoa(JSON.stringify({ email: credentials.email, iat: Date.now() }))}.signature`;

    return {
      token,
      user: {
        id: "1",
        name: "Test User",
        email: credentials.email,
      },
    };
  }

  const error = new Error(
    emailMatches
      ? "Invalid password. Please try again."
      : "This email is not registered. Try again or sign up."
  ) as AuthError;
  error.status = emailMatches ? 401 : 404;
  throw error;
};

const mockRegister = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  if (credentials.email === MOCK_CREDENTIALS.email) {
    const error = new Error(
      "This email is already registered. Try logging in."
    ) as AuthError;
    error.status = 409;
    throw error;
  }

  const token = `mock.${btoa(JSON.stringify({ email: credentials.email, iat: Date.now() }))}.signature`;

  return {
    token,
    user: {
      id: Math.random().toString(36).substring(7),
      name: credentials.email.split("@")[0],
      email: credentials.email,
    },
  };
};

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, AuthCredentials>({
      queryFn: async (credentials) => {
        try {
          const data = await mockLogin(credentials);
          return { data };
        } catch (error) {
          const err = error as AuthError | undefined;
          return {
            error: {
              status: err?.status ?? 401,
              data: {
                message:
                  err?.message ?? "Authentication failed",
              },
            },
          };
        }
      },
    }),
    register: builder.mutation<AuthResponse, AuthCredentials>({
      queryFn: async (credentials) => {
        try {
          const data = await mockRegister(credentials);
          return { data };
        } catch (error) {
          const err = error as AuthError | undefined;
          return {
            error: {
              status: err?.status ?? 400,
              data: {
                message:
                  err?.message ?? "Registration failed",
              },
            },
          };
        }
      },
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
