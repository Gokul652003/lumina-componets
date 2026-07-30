import React, { useState, useCallback, useRef, useEffect } from "react";
import { cva } from "class-variance-authority";
import styles from "./checkbox.module.scss";

const checkboxVariants = cva(styles.checkboxWrapper, {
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

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: string;
  size?: "sm" | "md" | "lg";
  error?: boolean;
  color?: string;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      size = "md",
      error,
      color,
      indeterminate,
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
    const inputRef = useRef<HTMLInputElement | null>(null);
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

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = !!indeterminate;
      }
    }, [indeterminate]);

    const setRef = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    const controlStyle: React.CSSProperties = color
      ? ({ "--checkbox-accent": color } as React.CSSProperties)
      : {};

    const wrapperClass = `${checkboxVariants({ size })} ${
      disabled ? styles.disabled : ""
    } ${className || ""}`;

    const controlClass = `${styles.checkboxControl} ${
      error ? styles.error : ""
    } ${effectiveChecked || indeterminate ? styles.checked : ""}`;

    return (
      <label className={wrapperClass} style={style}>
        <input
          ref={setRef}
          type="checkbox"
          className={styles.checkboxInput}
          checked={isControlled ? checkedProp : undefined}
          defaultChecked={!isControlled ? defaultChecked : undefined}
          onChange={handleChange}
          disabled={disabled}
          aria-checked={indeterminate ? "mixed" : effectiveChecked}
          {...props}
        />
        <span className={controlClass} style={controlStyle}>
          <span className={styles.checkIcon}>
            <svg viewBox="0 0 12 12" fill="none">
              <path d="M2 6.5L5 9.5L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className={styles.indeterminateIcon} />
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
