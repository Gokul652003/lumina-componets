import React, { useState, useRef, useEffect, useCallback } from "react";
import { cva } from "class-variance-authority";
import { Calendar } from "./calendar";
import styles from "./datepicker.module.scss";

const datepickerVariants = cva(styles.wrapper, {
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

const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(d: Date): string {
  return `${MONTHS_SHORT[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export interface DatePickerProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  min?: Date;
  max?: Date;
  className?: string;
  style?: React.CSSProperties;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value: valueProp,
  defaultValue,
  onChange,
  label,
  helperText,
  error,
  placeholder = "Pick a date",
  size = "md",
  disabled,
  min,
  max,
  className,
  style,
}) => {
  const [internalDate, setInternalDate] = useState<Date | undefined>(defaultValue);
  const isControlled = valueProp !== undefined;
  const currentDate = isControlled ? valueProp : internalDate;

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = useCallback(
    (d: Date) => {
      if (!isControlled) {
        setInternalDate(d);
      }
      onChange?.(d);
      setIsOpen(false);
    },
    [isControlled, onChange]
  );

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!isControlled) {
        setInternalDate(undefined);
      }
      onChange?.(undefined);
    },
    [isControlled, onChange]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const wrapperClass = `${datepickerVariants({ size })} ${error ? styles.error : ""} ${disabled ? styles.disabled : ""} ${className || ""}`;

  return (
    <div ref={containerRef} className={wrapperClass} style={style}>
      {label && <span className={styles.label}>{label}</span>}
      <div
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ""}`}
        onClick={() => { if (!disabled) setIsOpen((v) => !v); }}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => { if (e.key === "Enter") { if (!disabled) setIsOpen((v) => !v); }}}
      >
        <svg className={styles.calIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span className={`${styles.value} ${!currentDate ? styles.placeholder : ""}`}>
          {currentDate ? formatDate(currentDate) : placeholder}
        </span>
        {currentDate ? (
          <button type="button" className={styles.clearBtn} onClick={handleClear} tabIndex={-1}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        ) : (
          <svg className={styles.chevron} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        )}
      </div>
      {isOpen && (
        <div className={styles.dropdown}>
          <Calendar
            value={currentDate}
            onChange={handleSelect}
            min={min}
            max={max}
          />
        </div>
      )}
      {error && <span className={styles.errorText}>{error}</span>}
      {helperText && !error && <span className={styles.helper}>{helperText}</span>}
    </div>
  );
};

DatePicker.displayName = "DatePicker";
