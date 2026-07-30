import React from "react";
import { cva } from "class-variance-authority";
import styles from "./pagination.module.scss";

interface PaginationItemProps {
  type: "page" | "first" | "last" | "previous" | "next" | "start-ellipsis" | "end-ellipsis";
  page: number | null;
  selected: boolean;
  disabled: boolean;
  "aria-label": string;
  onClick: () => void;
  shape?: "circular" | "rounded";
  variant?: "text" | "outlined";
  size?: "sm" | "md" | "lg";
  slots?: {
    previous?: React.ReactNode;
    next?: React.ReactNode;
    first?: React.ReactNode;
    last?: React.ReactNode;
  };
}

const itemVariants = cva(styles.item, {
  variants: {
    shape: {
      circular: styles.circular,
      rounded: styles.rounded,
    },
    variant: {
      text: styles.text,
      outlined: styles.outlined,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
  },
  defaultVariants: {
    shape: "circular",
    variant: "text",
    size: "md",
  },
});

const ellipsisVariants = cva(styles.ellipsis, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const PaginationItem: React.FC<PaginationItemProps> = ({
  type,
  page,
  selected,
  disabled,
  "aria-label": ariaLabel,
  onClick,
  shape = "circular",
  variant = "text",
  size = "md",
  slots,
}) => {
  if (type === "start-ellipsis" || type === "end-ellipsis") {
    return (
      <span className={ellipsisVariants({ size })} aria-hidden="true">
        &hellip;
      </span>
    );
  }

  const isNavButton = type === "first" || type === "last" || type === "previous" || type === "next";

  const renderIcon = () => {
    if (type === "previous") return slots?.previous ?? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>;
    if (type === "next") return slots?.next ?? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>;
    if (type === "first") return slots?.first ?? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>;
    if (type === "last") return slots?.last ?? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>;
    return null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <button
      type="button"
      className={`${itemVariants({ shape, variant, size })} ${selected ? styles.selected : ""} ${disabled ? styles.disabled : ""} ${isNavButton ? styles.navButton : ""}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={selected ? "page" : undefined}
      tabIndex={disabled ? -1 : 0}
    >
      {page !== null ? page : renderIcon()}
    </button>
  );
};

PaginationItem.displayName = "PaginationItem";