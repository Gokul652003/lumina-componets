import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import styles from "./toggle.module.scss";

const toggleVariants = cva(styles.wrapper, {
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

export interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: string;
  size?: "sm" | "md" | "lg";
  error?: boolean;
  color?: string;
  labelPosition?: "left" | "right";
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      label,
      size = "md",
      error,
      color,
      labelPosition = "right",
      disabled,
      checked: checkedProp,
      defaultChecked,
      onChange: onChangeProp,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(!!defaultChecked);
    const isControlled = checkedProp !== undefined;
    const effectiveChecked = isControlled ? checkedProp : internalChecked;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) {
          setInternalChecked(e.target.checked);
        }
        onChangeProp?.(e);
      },
      [isControlled, onChangeProp]
    );

    const trackStyle: React.CSSProperties = color
      ? ({
          "--toggle-accent": color,
          "--toggle-accent-hover": color,
        } as React.CSSProperties)
      : {};

    const wrapperClass = `${toggleVariants({ size })} ${
      disabled ? styles.disabled : ""
    } ${labelPosition === "left" ? styles.labelLeft : ""} ${className || ""}`;

    const trackClass = `${styles.track} ${error ? styles.error : ""}`;

    return (
      <label className={wrapperClass} style={style}>
        <input
          ref={ref}
          type="checkbox"
          className={styles.input}
          checked={effectiveChecked}
          defaultChecked={!isControlled ? defaultChecked : undefined}
          onChange={handleChange}
          disabled={disabled}
          role="switch"
          {...props}
        />
        <span className={trackClass} style={trackStyle}>
          <span className={styles.thumb} />
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
    );
  }
);

Toggle.displayName = "Toggle";
