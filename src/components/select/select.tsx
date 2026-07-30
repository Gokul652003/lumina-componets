import React, { useState, useCallback } from "react";
import { cva } from "class-variance-authority";
import styles from "./select.module.scss";

type SelectVariant = "outlined" | "filled" | "flushed";
type SelectSize = "sm" | "md" | "lg";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}

const selectVariants = cva(styles.selectContainer, {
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

interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: SelectSize;
  variant?: SelectVariant;
  leftIcon?: React.ReactNode;
  onLeftIconClick?: () => void;
  clearable?: boolean;
  placeholder?: string;
  options?: SelectOption[] | SelectOptionGroup[];
  containerClassName?: string;
  containerStyle?: React.CSSProperties;
}

function isOptionGroup(
  item: SelectOption | SelectOptionGroup
): item is SelectOptionGroup {
  return "options" in item;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      variant = "outlined",
      leftIcon,
      onLeftIconClick,
      clearable,
      placeholder,
      options,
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
    const [internalValue, setInternalValue] = useState(
      (defaultValue as string) ?? ""
    );
    const isControlled = valueProp !== undefined;
    const currentValue = isControlled ? (valueProp as string) : internalValue;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLSelectElement>) => {
        if (!isControlled) {
          setInternalValue(e.target.value);
        }
        onChangeProp?.(e);
      },
      [isControlled, onChangeProp]
    );

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternalValue("");
      }
      const synthetic = {
        target: { value: "" },
      } as React.ChangeEvent<HTMLSelectElement>;
      onChangeProp?.(synthetic);
    };

    const sizeStyle = styles[size] || styles.md;
    const wrapperClass = `${styles.wrapper} ${sizeStyle} ${disabled ? styles.disabled : ""}`;
    const selectClass = `${styles.select} ${error ? styles.error : ""} ${leftIcon ? styles.hasLeftIcon : ""} ${styles.hasRightIcon} ${className || ""}`;
    const showClear = clearable && currentValue && !disabled;

    const renderOptions = () => {
      if (!options) return null;
      return options.map((item, _idx) => {
        if (isOptionGroup(item)) {
          return (
            <optgroup key={item.label} label={item.label}>
              {item.options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
          );
        }
        return (
          <option key={item.value} value={item.value} disabled={item.disabled}>
            {item.label}
          </option>
        );
      });
    };

    return (
      <div className={`${wrapperClass} ${containerClassName || ""}`} style={containerStyle}>
        {label && (
          <label className={styles.label}>{label}</label>
        )}
        <div className={`${selectVariants({ variant })} ${showClear ? styles.noChevron : ""}`} style={style}>
          {leftIcon && (onLeftIconClick ? (
            <button type="button" className={`${styles.leftIcon} ${styles.clickable}`} onClick={onLeftIconClick} tabIndex={-1}>{leftIcon}</button>
          ) : (
            <span className={styles.leftIcon}>{leftIcon}</span>
          ))}
          <select
            ref={ref}
            className={selectClass}
            value={currentValue}
            onChange={handleChange}
            disabled={disabled}
            {...props}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            {renderOptions()}
          </select>
          {showClear && (
            <button
              type="button"
              className={`${styles.rightIcon} ${styles.clickable}`}
              onClick={handleClear}
              tabIndex={-1}
            >
              ✕
            </button>
          )}

        </div>
        {error && <span className={styles.errorText}>{error}</span>}
        {helperText && !error && <span className={styles.helper}>{helperText}</span>}
      </div>
    );
  }
);

Select.displayName = "Select";
