import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./icon-button.module.scss";

const iconButtonVariants = cva(styles.iconButton, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      outline: styles.outline,
      ghost: styles.ghost,
      danger: styles.danger,
    },
    size: {
      small: styles.small,
      medium: styles.medium,
      large: styles.large,
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "medium",
  },
});

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  color?: string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant, size, color, className, style, ...props }, ref) => {
    const dynamicStyles: React.CSSProperties = { ...style };

    if (color) {
      if (variant === "primary" || variant === "danger") {
        dynamicStyles.backgroundColor = color;
      } else if (variant === "outline" || variant === "ghost") {
        dynamicStyles.color = color;
        dynamicStyles.borderColor = color;
      } else if (variant === "secondary") {
        dynamicStyles.backgroundColor = color;
      }
    }

    return (
      <button
        ref={ref}
        className={`${iconButtonVariants({ variant, size })} ${className || ""}`}
        style={dynamicStyles}
        {...props}
      />
    );
  }
);

IconButton.displayName = "IconButton";
