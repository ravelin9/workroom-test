import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ToastState {
  message: string;
  variant: "success" | "error";
  id: string;
  isVisible: boolean;
}

interface ToastsState {
  toasts: ToastState[];
}

const initialState: ToastsState = {
  toasts: [],
};

export const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (
      state,
      action: PayloadAction<{ message: string; variant: "success" | "error" }>
    ) => {
      const id = Date.now().toString();
      state.toasts.push({
        ...action.payload,
        id,
        isVisible: true,
      });
    },
    hideToast: (state, action: PayloadAction<string>) => {
      const toast = state.toasts.find((t) => t.id === action.payload);
      if (toast) {
        toast.isVisible = false;
      }
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const { showToast, hideToast, removeToast } = toastSlice.actions;
export default toastSlice.reducer;
