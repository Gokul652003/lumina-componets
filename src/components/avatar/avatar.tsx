import React, { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./avatar.module.scss";

const avatarVariants = cva(styles.avatar, {
  variants: {
    size: {
      xs: styles.xs,
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
      xl: styles.xl,
    },
    shape: {
      circle: styles.circle,
      rounded: styles.rounded,
      square: styles.square,
    },
  },
  defaultVariants: {
    size: "md",
    shape: "circle",
  },
});

interface AvatarProps
  extends VariantProps<typeof avatarVariants>,
    Omit<React.ComponentPropsWithoutRef<"span">, "color"> {
  src?: string;
  alt?: string;
  fallback?: string;
  icon?: React.ReactNode;
  status?: "online" | "offline" | "away" | "busy";
  color?: string;
  onError?: () => void;
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      src,
      alt = "",
      fallback,
      icon,
      status,
      size,
      shape,
      color,
      className,
      style,
      onError,
      ...rest
    },
    ref
  ) => {
    const [imgError, setImgError] = useState(false);
    const hasSrc = !!src && !imgError;
    const showImage = hasSrc;

    const handleError = () => {
      setImgError(true);
      onError?.();
    };

    const statusClass = status ? `${styles.status} ${styles[status]}` : "";
    const fallbackStyle: React.CSSProperties = color && !showImage ? { backgroundColor: color } : {};

    const renderContent = () => {
      if (showImage) {
        return (
          <img
            src={src}
            alt={alt}
            className={styles.image}
            onError={handleError}
          />
        );
      }

      if (fallback) {
        return (
          <span className={`${styles.fallback} ${styles.initials}`} style={fallbackStyle}>
            {fallback}
          </span>
        );
      }

      if (icon) {
        return (
          <span className={`${styles.fallback} ${styles.icon}`} style={fallbackStyle}>
            {icon}
          </span>
        );
      }

      return (
        <span className={`${styles.fallback} ${styles.initials}`} style={fallbackStyle}>
          ?
        </span>
      );
    };

    const accessibleLabel = alt || (showImage ? undefined : fallback || "avatar");

    return (
      <span
        ref={ref}
        role={showImage || !accessibleLabel ? undefined : "img"}
        aria-label={showImage || !accessibleLabel ? undefined : accessibleLabel}
        className={`${avatarVariants({ size, shape })} ${className || ""}`}
        style={style}
        {...rest}
      >
        {renderContent()}
        {status && <span className={statusClass} />}
      </span>
    );
  }
);

Avatar.displayName = "Avatar";
