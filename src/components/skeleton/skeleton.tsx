import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./skeleton.module.scss";

const skeletonVariants = cva(styles.skeleton, {
  variants: {
    variant: {
      text: styles.text,
      circular: styles.circular,
      rectangular: styles.rectangular,
    },
  },
  defaultVariants: {
    variant: "text",
  },
});

export interface SkeletonProps extends VariantProps<typeof skeletonVariants> {
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: React.CSSProperties;
  count?: number;
  gap?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = "text",
  width,
  height,
  className,
  style,
  count,
  gap,
}) => {
  const skeletonStyle: React.CSSProperties = {
    ...(width !== undefined ? { "--skeleton-width": typeof width === "number" ? `${width}px` : width } as React.CSSProperties : {}),
    ...(height !== undefined ? { "--skeleton-height": typeof height === "number" ? `${height}px` : height } as React.CSSProperties : {}),
    ...style,
  };

  if (count && count > 1) {
    const gapValue = gap !== undefined ? (typeof gap === "number" ? `${gap}px` : gap) : "8px";
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: gapValue }} aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
          <span
            key={i}
            className={`${skeletonVariants({ variant })} ${className || ""}`}
            style={skeletonStyle}
          />
        ))}
      </div>
    );
  }

  return (
    <span
      className={`${skeletonVariants({ variant })} ${className || ""}`}
      style={skeletonStyle}
      aria-hidden="true"
    />
  );
};

Skeleton.displayName = "Skeleton";
