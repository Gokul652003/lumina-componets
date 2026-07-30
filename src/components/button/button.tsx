import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./button.module.scss";

const buttonVariants = cva(styles.button, {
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

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  color?: string;
  rounded?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "medium", color, rounded, className, style, ...props }, ref) => {
    const dynamicStyles: React.CSSProperties = { ...style };

    // Handle color based on variant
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
        className={`${buttonVariants({ variant, size })} ${
          rounded ? styles.rounded : ""
        } ${className || ""}`}
        style={dynamicStyles}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
