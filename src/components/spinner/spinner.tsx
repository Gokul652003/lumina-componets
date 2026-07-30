import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./spinner.module.scss";

const spinnerVariants = cva(styles.spinner, {
  variants: {
    variant: {
      border: styles.border,
      grow: styles.grow,
      dots: styles.dots,
    },
    size: {
      xs: styles.xs,
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
      xl: styles.xl,
    },
    speed: {
      slow: styles.slow,
      normal: styles.normal,
      fast: styles.fast,
    },
  },
  defaultVariants: {
    variant: "border",
    size: "md",
    speed: "normal",
  },
});

interface SpinnerProps
  extends VariantProps<typeof spinnerVariants>,
    Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
  color?: string;
  label?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  variant = "border",
  size = "md",
  speed = "normal",
  color,
  label = "Loading...",
  className,
  style,
  ...rest
}) => {
  const spinnerStyle: React.CSSProperties = color ? { color, ...style } : { ...style };

  if (variant === "dots") {
    const dotCount = 3;
    return (
      <span
        role="status"
        className={`${spinnerVariants({ variant, size, speed })} ${className || ""}`}
        style={spinnerStyle}
        {...rest}
      >
        {Array.from({ length: dotCount }).map((_, i) => (
          <span key={i} className={styles.dot} />
        ))}
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <span
      role="status"
      className={`${spinnerVariants({ variant, size, speed })} ${className || ""}`}
      style={spinnerStyle}
      {...rest}
    >
      <span className="sr-only">{label}</span>
    </span>
  );
};

Spinner.displayName = "Spinner";
