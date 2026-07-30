import React, { useMemo } from "react";
import styles from "./calendar.module.scss";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

type ViewMode = "days" | "months" | "years";

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function decadeRange(year: number) {
  const start = Math.floor(year / 10) * 10;
  return { start, end: start + 11 };
}

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  min?: Date;
  max?: Date;
  className?: string;
  style?: React.CSSProperties;
}

export const Calendar: React.FC<CalendarProps> = ({
  value,
  onChange,
  min,
  max,
  className,
  style,
}) => {
  const today = useMemo(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }, []);

  const initialDate = value || today;
  const [viewYear, setViewYear] = React.useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(initialDate.getMonth());
  const [mode, setMode] = React.useState<ViewMode>("days");

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();

  // Days navigation
  const goMonthPrev = () => {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
    else { setViewMonth((m) => m - 1); }
  };
  const goMonthNext = () => {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
    else { setViewMonth((m) => m + 1); }
  };
  const goYearPrev = () => setViewYear((y) => y - 1);
  const goYearNext = () => setViewYear((y) => y + 1);

  const monthPrevDisabled = min ? new Date(viewYear, viewMonth - 1, 1) < new Date(min.getFullYear(), min.getMonth(), 1) : false;
  const monthNextDisabled = max ? new Date(viewYear, viewMonth + 1, 1) > new Date(max.getFullYear(), max.getMonth(), 1) : false;
  const yearPrevDisabled = min ? viewYear - 1 < min.getFullYear() : false;
  const yearNextDisabled = max ? viewYear + 1 > max.getFullYear() : false;

  const { start: decadeStart, end: decadeEnd } = decadeRange(viewYear);

  // Years navigation
  const decadePrevDisabled = min ? decadeStart - 10 < min.getFullYear() : false;
  const decadeNextDisabled = max ? decadeStart + 10 > max.getFullYear() : false;

  const goDecadePrev = () => setViewYear((y) => y - 10);
  const goDecadeNext = () => setViewYear((y) => y + 10);

  // Generate days
  const days = useMemo(() => {
    const result: { day: number; outside: boolean; disabled: boolean }[] = [];
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const date = new Date(viewYear, viewMonth - 1, d);
      result.push({ day: d, outside: true, disabled: !!(min && date < min) || !!(max && date > max) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(viewYear, viewMonth, i);
      result.push({ day: i, outside: false, disabled: !!(min && date < min) || !!(max && date > max) });
    }
    const remaining = 42 - result.length;
    for (let i = 1; i <= remaining; i++) {
      const date = new Date(viewYear, viewMonth + 1, i);
      result.push({ day: i, outside: true, disabled: !!(min && date < min) || !!(max && date > max) });
    }
    return result;
  }, [viewYear, viewMonth, daysInMonth, firstDay, min, max]);

  const handleDaySelect = (date: Date) => {
    if (!((min && date < min) || (max && date > max))) {
      onChange?.(date);
    }
  };

  const handleMonthSelect = (m: number) => {
    setViewMonth(m);
    setMode("days");
  };

  const handleYearSelect = (y: number) => {
    setViewYear(y);
    setMode("months");
  };

  return (
    <div className={`${styles.wrapper} ${className || ""}`} style={style}>
      {/* Header */}
      {mode === "days" && (
        <>
          <div className={styles.headerRow}>
            <button type="button" className={styles.navBtn} onClick={goYearPrev} disabled={yearPrevDisabled} aria-label="Previous year">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
            </button>
            <button type="button" className={styles.headerLabelBtn} onClick={() => setMode("years")}>
              {viewYear}
            </button>
            <button type="button" className={styles.navBtn} onClick={goYearNext} disabled={yearNextDisabled} aria-label="Next year">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className={styles.headerRow}>
            <button type="button" className={styles.navBtn} onClick={goMonthPrev} disabled={monthPrevDisabled} aria-label="Previous month">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" className={styles.headerLabelBtn} onClick={() => setMode("months")}>
              {MONTHS_FULL[viewMonth]}
            </button>
            <button type="button" className={styles.navBtn} onClick={goMonthNext} disabled={monthNextDisabled} aria-label="Next month">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </>
      )}

      {mode === "months" && (
        <div className={styles.headerRow}>
          <button type="button" className={styles.navBtn} onClick={goYearPrev} disabled={yearPrevDisabled} aria-label="Previous year">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" className={styles.headerLabelBtn} onClick={() => setMode("years")}>
            {viewYear}
          </button>
          <button type="button" className={styles.navBtn} onClick={goYearNext} disabled={yearNextDisabled} aria-label="Next year">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      )}

      {mode === "years" && (
        <div className={styles.headerRow}>
          <button type="button" className={styles.navBtn} onClick={goDecadePrev} disabled={decadePrevDisabled} aria-label="Previous decade">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <span className={styles.headerLabel}>{decadeStart} – {decadeEnd}</span>
          <button type="button" className={styles.navBtn} onClick={goDecadeNext} disabled={decadeNextDisabled} aria-label="Next decade">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      )}

      {/* Days grid */}
      {mode === "days" && (
        <>
          <div className={styles.weekdays}>
            {WEEKDAYS.map((d) => <span key={d} className={styles.weekday}>{d}</span>)}
          </div>
          <div className={styles.grid} role="grid">
            {days.map((cell, idx) => {
              const date = cell.outside
                ? new Date(viewYear, cell.day > 15 ? viewMonth - 1 : viewMonth + 1, cell.day)
                : new Date(viewYear, viewMonth, cell.day);
              const isSelected = value && isSameDay(date, value);
              const isToday = isSameDay(date, today);
              return (
                <button
                  key={idx}
                  type="button"
                  className={`${styles.cell} ${isToday ? styles.today : ""} ${isSelected ? styles.selected : ""} ${cell.outside ? styles.outside : ""} ${cell.disabled ? styles.disabled : ""}`}
                  disabled={!!cell.disabled}
                  onClick={() => handleDaySelect(date)}
                  role="gridcell"
                  aria-selected={isSelected || undefined}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Months grid */}
      {mode === "months" && (
        <div className={styles.gridMonths}>
          {MONTHS_SHORT.map((name, m) => {
            const disabled = !!(min && new Date(viewYear, m, 1) < new Date(min.getFullYear(), min.getMonth(), 1))
              || !!(max && new Date(viewYear, m, 1) > new Date(max.getFullYear(), max.getMonth(), 1));
            const isCurrent = value && value.getFullYear() === viewYear && value.getMonth() === m;
            return (
              <button
                key={m}
                type="button"
                className={`${styles.cell} ${isCurrent ? styles.selected : ""} ${disabled ? styles.disabled : ""}`}
                disabled={disabled}
                onClick={() => handleMonthSelect(m)}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}

      {/* Years grid */}
      {mode === "years" && (
        <div className={styles.gridYears}>
          {Array.from({ length: 12 }, (_, i) => decadeStart + i).map((y) => {
            const disabled = !!(min && y < min.getFullYear()) || !!(max && y > max.getFullYear());
            const isCurrent = value && value.getFullYear() === y;
            return (
              <button
                key={y}
                type="button"
                className={`${styles.cell} ${isCurrent ? styles.selected : ""} ${disabled ? styles.disabled : ""}`}
                disabled={disabled}
                onClick={() => handleYearSelect(y)}
              >
                {y}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

Calendar.displayName = "Calendar";
