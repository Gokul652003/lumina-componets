import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import styles from "./textbox.module.scss";

type TextBoxVariant = "outlined" | "filled" | "flushed";
type TextBoxSize = "sm" | "md" | "lg";

const textareaVariants = cva(styles.inputContainer, {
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

interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: TextBoxSize;
  variant?: TextBoxVariant;
  containerClassName?: string;
  containerStyle?: React.CSSProperties;
  showCharCount?: boolean;
}

const useValue = (
  valueProp: string | undefined,
  defaultValueProp: string | undefined,
  onChangeProp: React.ChangeEventHandler<HTMLTextAreaElement> | undefined
): [string, (e: React.ChangeEvent<HTMLTextAreaElement>) => void] => {
  const [internalValue, setInternalValue] = useState(defaultValueProp ?? "");
  const isControlled = valueProp !== undefined;
  const currentValue = isControlled ? valueProp : internalValue;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      onChangeProp?.(e);
    },
    [isControlled, onChangeProp]
  );

  return [currentValue, handleChange];
};

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      variant = "outlined",
      className,
      style,
      containerClassName,
      containerStyle,
      disabled,
      value: valueProp,
      defaultValue,
      onChange: onChangeProp,
      showCharCount,
      maxLength,
      ...props
    },
    ref
  ) => {
    const [value, handleChange] = useValue(
      valueProp as string | undefined,
      defaultValue as string | undefined,
      onChangeProp as React.ChangeEventHandler<HTMLTextAreaElement> | undefined
    );

    const sizeStyle = styles[size] || styles.md;
    const wrapperClass = `${styles.wrapper} ${sizeStyle} ${disabled ? styles.disabled : ""}`;
    const textareaClass = `${styles.input} ${styles.textarea} ${error ? styles.error : ""} ${className || ""}`;
    const currentLen = value?.length || 0;

    return (
      <div className={`${wrapperClass} ${containerClassName || ""}`} style={containerStyle}>
        {label && (
          <label className={styles.label}>{label}</label>
        )}
        <div className={textareaVariants({ variant })} style={style}>
          <textarea
            ref={ref}
            className={textareaClass}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            maxLength={maxLength}
            {...props}
          />
        </div>
        {showCharCount && maxLength && (
          <span className={`${styles.charCount} ${currentLen >= maxLength ? styles.charCountError : ""}`}>
            {currentLen}/{maxLength}
          </span>
        )}
        {error && <span className={styles.errorText}>{error}</span>}
        {helperText && !error && <span className={styles.helper}>{helperText}</span>}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
