import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import styles from "./textbox.module.scss";

type TextBoxVariant = "outlined" | "filled" | "flushed";
type TextBoxSize = "sm" | "md" | "lg";

const textboxVariants = cva(styles.inputContainer, {
  variants: {
    variant: {
      outlined: styles.outlined,
      filled: styles.filled,
      flushed: styles.flushed,
    },
  },
  defaultVariants: {
    variant: "outlined",
  },
});

interface TextBoxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: TextBoxSize;
  variant?: TextBoxVariant;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftIconClick?: () => void;
  onRightIconClick?: () => void;
  clearable?: boolean;
  containerClassName?: string;
  containerStyle?: React.CSSProperties;
}

const useValue = (
  valueProp: string | undefined,
  defaultValueProp: string | undefined,
  onChangeProp: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> | undefined
): [string, (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void] => {
  const [internalValue, setInternalValue] = useState(defaultValueProp ?? "");
  const isControlled = valueProp !== undefined;
  const currentValue = isControlled ? valueProp : internalValue;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      onChangeProp?.(e);
    },
    [isControlled, onChangeProp]
  );

  return [currentValue, handleChange];
};

export const TextBox = React.forwardRef<HTMLInputElement, TextBoxProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      variant = "outlined",
      leftIcon,
      rightIcon,
      onLeftIconClick,
      onRightIconClick,
      clearable,
      className,
      style,
      containerClassName,
      containerStyle,
      disabled,
      value: valueProp,
      defaultValue,
      onChange: onChangeProp,
      ...props
    },
    ref
  ) => {
    const [value, handleChange] = useValue(
      valueProp as string | undefined,
      defaultValue as string | undefined,
      onChangeProp as React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> | undefined
    );

    const handleClear = () => {
      const synthetic = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>;
      handleChange(synthetic);
    };

    const sizeStyle = styles[size] || styles.md;

    const wrapperClass = `${styles.wrapper} ${sizeStyle} ${disabled ? styles.disabled : ""}`;

    const inputClass = `${styles.input} ${error ? styles.error : ""} ${leftIcon ? styles.hasLeftIcon : ""} ${rightIcon || clearable ? styles.hasRightIcon : ""} ${className || ""}`;

    const showClear = clearable && value && !disabled;

    return (
      <div className={`${wrapperClass} ${containerClassName || ""}`} style={containerStyle}>
        {label && (
          <label className={styles.label}>{label}</label>
        )}
        <div className={textboxVariants({ variant })} style={style}>
          {leftIcon && (onLeftIconClick ? (
            <button type="button" className={`${styles.leftIcon} ${styles.clickable}`} onClick={onLeftIconClick} tabIndex={-1}>{leftIcon}</button>
          ) : (
            <span className={styles.leftIcon}>{leftIcon}</span>
          ))}
          <input
            ref={ref}
            className={inputClass}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            {...props}
          />
          {showClear && (
            <button
              type="button"
              className={styles.actionBtn}
              onClick={handleClear}
              tabIndex={-1}
            >
              ✕
            </button>
          )}
          {rightIcon && !showClear && (onRightIconClick ? (
            <button type="button" className={`${styles.rightIcon} ${styles.clickable}`} onClick={onRightIconClick} tabIndex={-1}>{rightIcon}</button>
          ) : (
            <span className={styles.rightIcon}>{rightIcon}</span>
          ))}
        </div>
        {error && <span className={styles.errorText}>{error}</span>}
        {helperText && !error && <span className={styles.helper}>{helperText}</span>}
      </div>
    );
  }
);

TextBox.displayName = "TextBox";
