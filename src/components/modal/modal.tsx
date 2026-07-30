import React from "react";
import { createPortal } from "react-dom";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./modal.module.scss";

const modalVariants = cva(styles.modal, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
      full: styles.full,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface ModalProps extends VariantProps<typeof modalVariants> {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  closeOnOverlay?: boolean;
  closeOnEsc?: boolean;
  showCloseButton?: boolean;
  preventScroll?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  size = "md",
  title,
  children,
  footer,
  closeOnOverlay = true,
  closeOnEsc = true,
  showCloseButton = true,
  preventScroll = true,
  className,
  style,
}) => {
  const [mounted, setMounted] = React.useState(false);
  const [animating, setAnimating] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) {
      setMounted(true);
    } else {
      setAnimating(false);
    }
  }, [open]);

  React.useEffect(() => {
    if (mounted && open) {
      requestAnimationFrame(() => {
        contentRef.current?.getBoundingClientRect();
        setAnimating(true);
      });
    }
  }, [mounted, open]);

  const handleTransitionEnd = React.useCallback(() => {
    if (!open) setMounted(false);
  }, [open]);

  React.useEffect(() => {
    if (!closeOnEsc || !open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [closeOnEsc, open, onClose]);

  React.useEffect(() => {
    if (!preventScroll || !open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [preventScroll, open]);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => { document.body.style.paddingRight = prev; };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <div className={styles.wrapper} role="presentation">
      <div
        className={`${styles.overlay} ${animating ? styles.overlayVisible : ""}`}
        onClick={closeOnOverlay ? onClose : undefined}
      />
      <div
        ref={contentRef}
        className={`${modalVariants({ size })} ${animating ? styles.open : ""} ${className || ""}`}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === "string" ? title : "Modal"}
        onTransitionEnd={handleTransitionEnd}
      >
        {(title || showCloseButton) && (
          <div className={styles.header}>
            {title && <div className={styles.title}>{title}</div>}
            {showCloseButton && (
              <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
                <svg viewBox="0 0 20 20" fill="currentColor" width={16} height={16}>
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        )}
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

Modal.displayName = "Modal";
