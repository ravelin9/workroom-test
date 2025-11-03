import { configureStore } from "@reduxjs/toolkit";
import authReducer from "~/features/auth/authSlice";
import toastReducer from "~/features/toast/toastSlice";
import { authApi } from "~/services/authApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    toast: toastReducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
