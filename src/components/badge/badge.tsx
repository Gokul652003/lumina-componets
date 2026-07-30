import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./badge.module.scss";

const badgeVariants = cva(styles.badge, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      success: styles.success,
      warning: styles.warning,
      danger: styles.danger,
      info: styles.info,
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    shape: {
      rounded: styles.rounded,
      square: styles.square,
    },
    outline: {
      true: styles.outline,
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    shape: "rounded",
  },
});

interface BadgeProps
  extends VariantProps<typeof badgeVariants>,
    Omit<React.ComponentPropsWithoutRef<"span">, "color"> {
  children?: React.ReactNode;
  dot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  max?: number;
  color?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  size = "md",
  shape = "rounded",
  outline = false,
  dot,
  removable,
  onRemove,
  max,
  color,
  className,
  style,
  ...rest
}) => {
  const badgeStyle: React.CSSProperties = color ? { ...style, color } : { ...style };

  const content = (() => {
    if (max && typeof children === "number" && children > max) {
      return `${max}+`;
    }
    return children;
  })();

  if (dot) {
    return (
      <span
        className={`${badgeVariants({ variant, size, shape, outline })} ${styles.dot} ${className || ""}`}
        style={badgeStyle}
        {...rest}
      />
    );
  }

  return (
    <span
      className={`${badgeVariants({ variant, size, shape, outline })} ${className || ""}`}
      style={badgeStyle}
      {...rest}
    >
      {content}
      {removable && (
        <button
          type="button"
          className={styles.removeBtn}
          onClick={onRemove}
          tabIndex={-1}
          aria-label="Remove"
        >
          ✕
        </button>
      )}
    </span>
  );
};

Badge.displayName = "Badge";
