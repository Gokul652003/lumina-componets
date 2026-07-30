import React from "react";

export type ToastVariant = "info" | "success" | "warning" | "danger";
export type ToastPosition =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

interface ToastData {
  id: string;
  variant: ToastVariant;
  title?: string;
  description?: string;
  duration?: number;
  exiting?: boolean;
}

export interface ToastContextValue {
  addToast: (toast: Omit<ToastData, "id"> & { id?: string }) => string;
  removeToast: (id: string) => void;
}

export const ToastContext = React.createContext<ToastContextValue | null>(null);
