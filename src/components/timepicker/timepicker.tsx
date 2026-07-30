import React, { useState, useRef, useEffect, useCallback } from "react";
import { cva } from "class-variance-authority";
import styles from "./timepicker.module.scss";

const timepickerVariants = cva(styles.wrapper, {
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

function parseTimeString(time: string | undefined): Date | undefined {
  if (!time) return undefined;
  const parts = time.split(":");
  const d = new Date();
  d.setHours(parseInt(parts[0], 10) || 0);
  d.setMinutes(parseInt(parts[1], 10) || 0);
  d.setSeconds(parseInt(parts[2], 10) || 0);
  d.setMilliseconds(0);
  return d;
}

function toTimeString(date: Date | undefined, showSeconds: boolean): string | undefined {
  if (!date) return undefined;
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  if (showSeconds) return `${h}:${m}:${s}`;
  return `${h}:${m}`;
}

function formatDisplay(date: Date | undefined, fmt: "12h" | "24h", showSeconds: boolean): string {
  if (!date) return "";
  const h = date.getHours();
  const m = date.getMinutes();
  const s = date.getSeconds();
  if (fmt === "24h") {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}${showSeconds ? `:${String(s).padStart(2, "0")}` : ""}`;
  }
  const dh = ((h + 11) % 12) + 1;
  return `${String(dh).padStart(2, "0")}:${String(m).padStart(2, "0")}${showSeconds ? `:${String(s).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

export interface TimePickerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (time: string | undefined) => void;
  format?: "12h" | "24h";
  showSeconds?: boolean;
  minuteStep?: number;
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  showNow?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const TimePicker: React.FC<TimePickerProps> = ({
  value: valueProp,
  defaultValue,
  onChange,
  format = "12h",
  showSeconds = false,
  minuteStep = 1,
  label,
  helperText,
  error,
  placeholder = "Select time",
  size = "md",
  disabled,
  showNow = false,
  className,
  style,
}) => {
  const [internalValue, setInternalValue] = useState<Date | undefined>(
    parseTimeString(defaultValue)
  );
  const isControlled = valueProp !== undefined;
  const currentValue = isControlled ? parseTimeString(valueProp) : internalValue;

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const colRefs = useRef<{ h: HTMLDivElement | null; m: HTMLDivElement | null; s: HTMLDivElement | null }>({
    h: null, m: null, s: null,
  });

  const commitValue = useCallback(
    (d: Date | undefined) => {
      if (!isControlled) setInternalValue(d);
      onChange?.(toTimeString(d, showSeconds));
    },
    [isControlled, onChange, showSeconds]
  );

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      commitValue(undefined);
    },
    [commitValue]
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

  const hours = currentValue?.getHours() ?? 0;
  const minutes = currentValue?.getMinutes() ?? 0;
  const seconds = currentValue?.getSeconds() ?? 0;
  const isAM = hours < 12;

  const setTime = useCallback(
    (h: number, m: number, s: number) => {
      const d = new Date();
      d.setHours(clamp(h, 0, 23), clamp(Math.round(m / minuteStep) * minuteStep, 0, 59), clamp(s, 0, 59), 0);
      commitValue(d);
    },
    [commitValue, minuteStep]
  );

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => {
      Object.values(colRefs.current).forEach((el) => {
        if (!el) return;
        const active = el.querySelector(`.${styles.itemActive}`);
        active?.scrollIntoView({ block: "center", behavior: "auto" });
      });
    }, 50);
    return () => clearTimeout(t);
  }, [isOpen, currentValue]);

  const hourOptions = format === "12h"
    ? Array.from({ length: 12 }, (_, i) => i + 1)
    : Array.from({ length: 24 }, (_, i) => i);

  const minuteOptions = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep);
  const secondOptions = Array.from({ length: 60 }, (_, i) => i);

  const wrapperClass = `${timepickerVariants({ size })} ${error ? styles.error : ""} ${disabled ? styles.disabled : ""} ${className || ""}`;

  return (
    <div ref={containerRef} className={wrapperClass} style={style}>
      {label && <span className={styles.label}>{label}</span>}
      <div
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ""}`}
        onClick={() => { if (!disabled) setIsOpen((v) => !v); }}
        tabIndex={disabled ? -1 : 0}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onKeyDown={(e) => { if (e.key === "Enter" && !disabled) setIsOpen((v) => !v); }}
      >
        <svg className={styles.clockIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        <span className={`${styles.value} ${!currentValue ? styles.placeholder : ""}`}>
          {currentValue ? formatDisplay(currentValue, format, showSeconds) : placeholder}
        </span>
        {currentValue ? (
          <button type="button" className={styles.clearBtn} onClick={handleClear} tabIndex={-1} aria-label="Clear time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        ) : (
          <svg className={styles.chevron} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        )}
      </div>
      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.body}>
            <div className={styles.col}>
              <span className={styles.colLabel}>Hour</span>
              <div className={styles.wheel} ref={(el) => { colRefs.current.h = el; }}>
                {hourOptions.map((h) => {
                  const active = format === "12h"
                    ? ((hours + 11) % 12 + 1) === h
                    : hours === h;
                  return (
                    <button
                      key={h}
                      type="button"
                      className={`${styles.item} ${active ? styles.itemActive : ""}`}
                      onClick={() => {
                        if (format === "24h") setTime(h, minutes, seconds);
                        else setTime(isAM ? (h % 12) : (h % 12) + 12, minutes, seconds);
                      }}
                    >
                      <span className={styles.itemText}>{String(h).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className={styles.col}>
              <span className={styles.colLabel}>Min</span>
              <div className={styles.wheel} ref={(el) => { colRefs.current.m = el; }}>
                {minuteOptions.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`${styles.item} ${minutes === m ? styles.itemActive : ""}`}
                    onClick={() => setTime(hours, m, seconds)}
                  >
                    <span className={styles.itemText}>{String(m).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            </div>
            {showSeconds && (
              <div className={styles.col}>
                <span className={styles.colLabel}>Sec</span>
                <div className={styles.wheel} ref={(el) => { colRefs.current.s = el; }}>
                  {secondOptions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`${styles.item} ${seconds === s ? styles.itemActive : ""}`}
                      onClick={() => setTime(hours, minutes, s)}
                    >
                      <span className={styles.itemText}>{String(s).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {format === "12h" && (
              <div className={styles.col}>
                <span className={styles.colLabel}>&nbsp;</span>
                <div className={styles.wheel}>
                  {["AM", "PM"].map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`${styles.item} ${isAM === (v === "AM") ? styles.itemActive : ""}`}
                      onClick={() => {
                        const toAM = v === "AM";
                        if (toAM !== isAM) setTime(toAM ? hours - 12 : hours + 12, minutes, seconds);
                      }}
                    >
                      <span className={styles.itemText}>{v}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {showNow && (
            <div className={styles.footer}>
              <button
                type="button"
                className={styles.nowBtn}
                onClick={() => {
                  const n = new Date();
                  setTime(n.getHours(), n.getMinutes(), n.getSeconds());
                  setIsOpen(false);
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                Now
              </button>
            </div>
          )}
        </div>
      )}
      {error && <span className={styles.errorText}>{error}</span>}
      {helperText && !error && <span className={styles.helper}>{helperText}</span>}
    </div>
  );
};

TimePicker.displayName = "TimePicker";
