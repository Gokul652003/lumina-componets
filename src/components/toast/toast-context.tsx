import React from "react";
import { Toast } from "./toast";
import styles from "./toast.module.scss";
import { ToastContext, type ToastPosition } from "./toast-context-types";

const positionClassMap: Record<ToastPosition, string> = {
  "top-right": styles.topRight,
  "top-left": styles.topLeft,
  "top-center": styles.topCenter,
  "bottom-right": styles.bottomRight,
  "bottom-left": styles.bottomLeft,
  "bottom-center": styles.bottomCenter,
};

interface ToastProviderProps {
  children: React.ReactNode;
  position?: ToastPosition;
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = "top-right",
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = React.useState<Array<{
    id: string;
    variant: "info" | "success" | "warning" | "danger";
    title?: string;
    description?: string;
    duration?: number;
    exiting?: boolean;
  }>>([]);
  const counterRef = React.useRef(0);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 250);
  }, []);

  const addToast = React.useCallback(
    (toast: { id?: string; variant: "info" | "success" | "warning" | "danger"; title?: string; description?: string; duration?: number }) => {
      const id = toast.id ?? `toast-${++counterRef.current}`;
      const newToast = { ...toast, id, exiting: false };
      setToasts((prev) => {
        const next = [...prev, newToast];
        return next.length > maxToasts ? next.slice(next.length - maxToasts) : next;
      });
      if (toast.duration && toast.duration > 0) {
        setTimeout(() => removeToast(id), toast.duration);
      }
      return id;
    },
    [maxToasts, removeToast]
  );

  const ctx = React.useMemo(() => ({ addToast, removeToast }), [addToast, removeToast]);

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      <div className={positionClassMap[position]}>
        {toasts.map((t) => (
          <div key={t.id} className={t.exiting ? styles.exiting : styles.entering}>
            <Toast
              variant={t.variant}
              title={t.title}
              description={t.description}
              dismissible
              onDismiss={() => removeToast(t.id)}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

ToastProvider.displayName = "ToastProvider";
