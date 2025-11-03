import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { AuthCredentials, AuthResponse } from '~/types/auth';

const MOCK_CREDENTIALS = {
  email: 'user@example.com',
  password: 'Test1234!',
};

const MOCK_DELAY = 800;

const mockLogin = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  if (
    credentials.email === MOCK_CREDENTIALS.email &&
    credentials.password === MOCK_CREDENTIALS.password
  ) {
    const token = `mock.${btoa(JSON.stringify({ email: credentials.email, iat: Date.now() }))}.signature`;

    return {
      token,
      user: {
        id: '1',
        name: 'Test User',
        email: credentials.email,
      },
    };
  }

  throw new Error(
    credentials.email !== MOCK_CREDENTIALS.email
      ? 'This email is not registered. Try again or sign up.'
      : 'Invalid password. Please try again.'
  );
};

const mockRegister = async (
  credentials: AuthCredentials
): Promise<AuthResponse> => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY));

  if (credentials.email === MOCK_CREDENTIALS.email) {
    throw new Error('This email is already registered. Try logging in.');
  }

  const token = `mock.${btoa(JSON.stringify({ email: credentials.email, iat: Date.now() }))}.signature`;

  return {
    token,
    user: {
      id: Math.random().toString(36).substring(7),
      name: credentials.email.split('@')[0],
      email: credentials.email,
    },
  };
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, AuthCredentials>({
      queryFn: async (credentials) => {
        try {
          const data = await mockLogin(credentials);
          return { data };
        } catch (error) {
          return {
            error: {
              status: 401,
              data: {
                message:
                  error instanceof Error
                    ? error.message
                    : 'Authentication failed',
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
          return {
            error: {
              status: 400,
              data: {
                message:
                  error instanceof Error ? error.message : 'Registration failed',
              },
            },
          };
        }
      },
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
