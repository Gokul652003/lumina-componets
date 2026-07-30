import React from "react";
import { cva } from "class-variance-authority";
import styles from "./progressbar.module.scss";

const progressVariants = cva(styles.wrapper, {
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

export interface ProgressBarProps {
  value?: number;
  size?: "sm" | "md" | "lg";
  color?: string;
  label?: string;
  showValue?: boolean;
  striped?: boolean;
  animated?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function clamp(v: number) {
  return Math.min(100, Math.max(0, v));
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  size = "md",
  color,
  label,
  showValue,
  striped,
  animated,
  className,
  style,
}) => {
  const isIndeterminate = value === undefined || value === null;
  const clamped = value !== undefined ? clamp(value) : 0;

  const fillStyle: React.CSSProperties = color
    ? ({ "--progress-fill": color } as React.CSSProperties)
    : {};

  const fillClasses = [
    styles.fill,
    isIndeterminate ? styles.indeterminate : "",
    striped ? styles.striped : "",
    animated ? styles.animated : "",
  ].filter(Boolean).join(" ");

  return (
    <div className={`${progressVariants({ size })} ${className || ""}`} style={style}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && !isIndeterminate && (
            <span className={styles.valueText}>{clamped}%</span>
          )}
        </div>
      )}
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={isIndeterminate ? undefined : clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className={fillClasses}
          style={{
            ...fillStyle,
            ...(!isIndeterminate ? { width: `${clamped}%` } : {}),
          }}
        />
      </div>
    </div>
  );
};

ProgressBar.displayName = "ProgressBar";
