import React, { useMemo, useState, useCallback, useEffect } from "react";
import styles from "./calendar.module.scss";

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  endDate?: Date;
  color?: string;
  description?: string;
  allDay?: boolean;
}

export type ViewMode = "month" | "week" | "day" | "agenda";

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];


const MONTHS_FULL = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const EVENT_COLORS = ["#3B82F6", "#22C55E", "#EAB308", "#EF4444", "#A855F7", "#EC4899"];

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function isToday(d: Date) {
  return isSameDay(d, new Date());
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function addDays(date: Date, n: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function getWeekNumber(date: Date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

function formatTime(hour: number) {
  const ampm = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 || 12;
  return `${h} ${ampm}`;
}

function dateOnly(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

interface CalendarProps {
  value?: Date | Date[];
  onChange?: (date: Date | Date[] | undefined) => void;
  events?: CalendarEvent[];
  defaultView?: ViewMode;
  min?: Date;
  max?: Date;
  weekNumbers?: boolean;
  gridLines?: boolean;
  className?: string;
  style?: React.CSSProperties;
  disabledDates?: Date[];
}

export const Calendar: React.FC<CalendarProps> = ({
  value,
  onChange,
  events = [],
  defaultView = "month",
  min,
  max,
  weekNumbers = false,
  gridLines = false,
  className,
  style,
  disabledDates,
}) => {
  const today = dateOnly(new Date());

  const [viewMode, setViewMode] = useState<ViewMode>(defaultView);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewDate, setViewDate] = useState(today);
  const [rangeStart, setRangeStart] = useState<Date | undefined>(
    Array.isArray(value) ? value[0] : undefined
  );
  const [rangeEnd, setRangeEnd] = useState<Date | undefined>(
    Array.isArray(value) ? value[1] : undefined
  );
  const [hoverDate, setHoverDate] = useState<Date | undefined>();

  const selectionType = useMemo(() => {
    if (Array.isArray(value)) return "range";
    return "single";
  }, [value]);

  const handleDateSelect = useCallback((date: Date) => {
    if (min && date < min) return;
    if (max && date > max) return;
    if (disabledDates?.some((d) => isSameDay(d, date))) return;

    if (selectionType === "range") {
      if (!rangeStart || (rangeStart && rangeEnd)) {
        setRangeStart(date);
        setRangeEnd(undefined);
      } else {
        const end = date < rangeStart ? rangeStart : date;
        const start = date < rangeStart ? date : rangeStart;
        setRangeStart(start);
        setRangeEnd(end);
        onChange?.([start, end]);
      }
    } else {
      if (value instanceof Date && isSameDay(value, date)) {
        onChange?.(undefined);
      } else {
        onChange?.(date);
      }
    }
  }, [min, max, disabledDates, selectionType, rangeStart, rangeEnd, value, onChange]);

  const isSelected = useCallback((date: Date) => {
    if (selectionType === "range" && rangeStart && rangeEnd) {
      return date >= rangeStart && date <= rangeEnd;
    }
    if (value instanceof Date) return isSameDay(value, date);
    return false;
  }, [selectionType, rangeStart, rangeEnd, value]);

  const isRangeStart = useCallback((date: Date) => {
    return selectionType === "range" && rangeStart && isSameDay(rangeStart, date);
  }, [selectionType, rangeStart]);

  const isRangeEnd = useCallback((date: Date) => {
    return selectionType === "range" && rangeEnd && isSameDay(rangeEnd, date);
  }, [selectionType, rangeEnd]);

  const isInHoverRange = useCallback((date: Date) => {
    if (selectionType !== "range" || !rangeStart || rangeEnd) return false;
    if (!hoverDate) return false;
    return (date >= rangeStart && date <= hoverDate) || (date >= hoverDate && date <= rangeStart);
  }, [selectionType, rangeStart, rangeEnd, hoverDate]);

  const isDisabled = useCallback((date: Date) => {
    if (min && date < min) return true;
    if (max && date > max) return true;
    if (disabledDates?.some((d) => isSameDay(d, date))) return true;
    return false;
  }, [min, max, disabledDates]);

  const eventsForDate = useCallback((date: Date) => {
    return events.filter((e) => {
      const eDate = dateOnly(e.date);
      if (e.endDate) {
        const eEnd = dateOnly(e.endDate);
        return date >= eDate && date <= eEnd;
      }
      return isSameDay(date, e.date);
    });
  }, [events]);

  // Navigation
  const goToday = () => {
    const d = dateOnly(new Date());
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
    setViewDate(d);
  };

  const goPrev = () => {
    if (viewMode === "month") {
      if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
      else { setViewMonth((m) => m - 1); }
    } else if (viewMode === "week") {
      setViewDate((d) => addDays(d, -7));
    } else if (viewMode === "day") {
      setViewDate((d) => addDays(d, -1));
    }
  };

  const goNext = () => {
    if (viewMode === "month") {
      if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
      else { setViewMonth((m) => m + 1); }
    } else if (viewMode === "week") {
      setViewDate((d) => addDays(d, 7));
    } else if (viewMode === "day") {
      setViewDate((d) => addDays(d, 1));
    }
  };

  // Month view data
  const monthGrid = useMemo(() => {
    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstDay = getFirstDay(viewYear, viewMonth);
    const prevMonthDays = getDaysInMonth(viewYear, viewMonth - 1);
    const cells: { day: number; date: Date; outside: boolean }[] = [];

    for (let i = firstDay - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      cells.push({ day: d, date: new Date(viewYear, viewMonth - 1, d), outside: true });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      cells.push({ day: i, date: new Date(viewYear, viewMonth, i), outside: false });
    }
    const remaining = 42 - cells.length;
    for (let i = 1; i <= remaining; i++) {
      cells.push({ day: i, date: new Date(viewYear, viewMonth + 1, i), outside: true });
    }
    return cells;
  }, [viewYear, viewMonth]);

  // Week view data
  const weekDays = useMemo(() => {
    const start = new Date(viewDate);
    const dayOfWeek = start.getDay();
    start.setDate(start.getDate() - dayOfWeek);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [viewDate]);

  // Agenda view data
  const agendaEvents = useMemo(() => {
    const sorted = [...events].sort((a, b) => a.date.getTime() - b.date.getTime());
    const monthEvents = sorted.filter((e) => {
      const d = e.date;
      return d.getFullYear() === viewYear && d.getMonth() === viewMonth;
    });
    return monthEvents;
  }, [events, viewYear, viewMonth]);

  const viewTitle = useMemo(() => {
    if (viewMode === "month") return `${MONTHS_FULL[viewMonth]} ${viewYear}`;
    if (viewMode === "week") {
      const start = weekDays[0];
      const end = weekDays[6];
      return `${MONTHS_SHORT[start.getMonth()]} ${start.getDate()} - ${MONTHS_SHORT[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`;
    }
    if (viewMode === "day") return `${MONTHS_FULL[viewDate.getMonth()]} ${viewDate.getDate()}, ${viewDate.getFullYear()}`;
    return `${MONTHS_FULL[viewMonth]} ${viewYear}`;
  }, [viewMode, viewYear, viewMonth, viewDate, weekDays]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== "month") return;
      if (e.key === "ArrowLeft") {
        if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
        else { setViewMonth((m) => m - 1); }
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
        else { setViewMonth((m) => m + 1); }
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, viewMonth]);

  const maxEventsDisplay = 3;

  return (
    <div className={`${styles.calendar} ${className || ""}`} style={style}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <button type="button" className={styles.todayBtn} onClick={goToday}>Today</button>
          <div className={styles.navGroup}>
            <button type="button" className={styles.navBtn} onClick={goPrev} aria-label="Previous">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <h2 className={styles.title}>{viewTitle}</h2>
            <button type="button" className={styles.navBtn} onClick={goNext} aria-label="Next">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
        <div className={styles.viewSwitcher}>
          {(["month", "week", "day", "agenda"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`${styles.viewBtn} ${viewMode === mode ? styles.viewBtnActive : ""}`}
              onClick={() => setViewMode(mode)}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Month View */}
      {viewMode === "month" && (
        <div className={styles.monthView}>
          <div className={styles.weekdayHeader}>
            {weekNumbers && <span className={styles.weekNumHeader}>Wk</span>}
            {DAYS_SHORT.map((d) => <span key={d} className={styles.weekdayLabel}>{d}</span>)}
          </div>
          <div className={`${styles.monthGrid} ${gridLines ? styles.withGridLines : ""}`}>
            {monthGrid.map((cell, idx) => {
              const date = cell.date;
              const dayEvents = eventsForDate(date);
              const isTodayDate = isToday(date);
              const isSelectedDate = isSelected(date);
              const isStart = isRangeStart(date);
              const isEnd = isRangeEnd(date);
              const inHover = isInHoverRange(date);
              const disabled = isDisabled(date);
              const isSunday = date.getDay() === 0;

              return (
                <div
                  key={idx}
                  className={`${styles.dayCell} ${cell.outside ? styles.outside : ""} ${isTodayDate ? styles.today : ""} ${isSelectedDate ? styles.selected : ""} ${isStart ? styles.rangeStart : ""} ${isEnd ? styles.rangeEnd : ""} ${inHover ? styles.inHover : ""} ${disabled ? styles.disabled : ""} ${isSunday ? styles.sunday : ""}`}
                  onClick={() => !disabled && handleDateSelect(date)}
                  onMouseEnter={() => setHoverDate(date)}
                  onMouseLeave={() => setHoverDate(undefined)}
                >
                  {weekNumbers && idx % 7 === 0 && (
                    <span className={styles.weekNum}>{getWeekNumber(date)}</span>
                  )}
                  <span className={styles.dayNum}>{cell.day}</span>
                  <div className={styles.events}>
                    {dayEvents.slice(0, maxEventsDisplay).map((ev) => (
                      <div
                        key={ev.id}
                        className={styles.eventChip}
                        style={{ backgroundColor: ev.color || EVENT_COLORS[0] }}
                        title={ev.title}
                      >
                        <span className={styles.eventDot} />
                        <span className={styles.eventTitle}>{ev.title}</span>
                      </div>
                    ))}
                    {dayEvents.length > maxEventsDisplay && (
                      <span className={styles.moreEvents}>+{dayEvents.length - maxEventsDisplay} more</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Week View */}
      {viewMode === "week" && (
        <div className={styles.weekView}>
          <div className={styles.weekHeader}>
            <div className={styles.weekHeaderSpacer} />
            {weekDays.map((date, i) => (
              <div key={i} className={`${styles.weekDayLabel} ${isToday(date) ? styles.today : ""}`}>
                <span className={styles.weekDayName}>{DAYS_SHORT[i]}</span>
                <span className={styles.weekDayNum}>{date.getDate()}</span>
              </div>
            ))}
          </div>
          <div className={styles.weekBody}>
            {HOURS.map((hour) => (
              <div key={hour} className={styles.hourRow}>
                <div className={styles.hourLabel}>{formatTime(hour)}</div>
                <div className={styles.hourSlots}>
                  {weekDays.map((date, di) => {
                    const hourEvents = events.filter((e) => {
                      if (!isSameDay(e.date, date)) return false;
                      const eHour = e.date.getHours();
                      return eHour === hour;
                    });
                    return (
                      <div key={di} className={styles.hourSlot}>
                        {hourEvents.map((ev) => (
                          <div
                            key={ev.id}
                            className={styles.weekEvent}
                            style={{ backgroundColor: ev.color || EVENT_COLORS[0] }}
                          >
                            <span className={styles.weekEventTime}>{formatTime(hour)}</span>
                            <span>{ev.title}</span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Day View */}
      {viewMode === "day" && (
        <div className={styles.dayView}>
          <div className={styles.dayViewHeader}>
            <span className={styles.dayViewDate}>
              {MONTHS_FULL[viewDate.getMonth()]} {viewDate.getDate()}, {viewDate.getFullYear()}
            </span>
            <span className={styles.dayViewDay}>{DAYS_SHORT[viewDate.getDay()]}</span>
          </div>
          <div className={styles.dayViewBody}>
            <div className={styles.dayViewEvents}>
              {eventsForDate(viewDate).length === 0 && (
                <div className={styles.noEvents}>No events scheduled for this day</div>
              )}
              {eventsForDate(viewDate).map((ev) => {
                const startHour = ev.date.getHours();
                const startMin = ev.date.getMinutes();
                const duration = ev.endDate
                  ? (ev.endDate.getTime() - ev.date.getTime()) / 3600000
                  : 1;
                return (
                  <div
                    key={ev.id}
                    className={styles.dayEventBlock}
                    style={{
                      top: `${(startHour * 60 + startMin) * 1.5}px`,
                      height: `${Math.max(duration * 60 * 1.5, 24)}px`,
                      backgroundColor: ev.color || EVENT_COLORS[0],
                    }}
                  >
                    <span className={styles.dayEventTime}>
                      {formatTime(startHour)}:{String(startMin).padStart(2, "0")}
                    </span>
                    <span className={styles.dayEventTitle}>{ev.title}</span>
                    {ev.description && <span className={styles.dayEventDesc}>{ev.description}</span>}
                  </div>
                );
              })}
            </div>
            <div className={styles.dayViewHours}>
              {HOURS.map((hour) => (
                <div key={hour} className={styles.dayHourRow}>
                  <span className={styles.dayHourLabel}>{formatTime(hour)}</span>
                  <div className={styles.dayHourLine} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Agenda View */}
      {viewMode === "agenda" && (
        <div className={styles.agendaView}>
          <div className={styles.agendaHeader}>
            {MONTHS_FULL[viewMonth]} {viewYear}
          </div>
          {agendaEvents.length === 0 && (
            <div className={styles.noEvents}>No events this month</div>
          )}
          <div className={styles.agendaList}>
            {(() => {
              const grouped: Record<string, CalendarEvent[]> = {};
              agendaEvents.forEach((ev) => {
                const key = ev.date.toDateString();
                if (!grouped[key]) grouped[key] = [];
                grouped[key].push(ev);
              });
              return Object.entries(grouped).map(([key, evs]) => {
                const date = new Date(key);
                return (
                  <div key={key} className={styles.agendaDay}>
                    <div className={styles.agendaDayHeader}>
                      <span className={styles.agendaDate}>
                        {date.getDate()} {MONTHS_SHORT[date.getMonth()]}
                      </span>
                      <span className={styles.agendaDay}>{DAYS_SHORT[date.getDay()]}</span>
                      {isToday(date) && <span className={styles.agendaToday}>Today</span>}
                    </div>
                    {evs.map((ev) => (
                      <div key={ev.id} className={styles.agendaItem}>
                        <div
                          className={styles.agendaColor}
                          style={{ backgroundColor: ev.color || EVENT_COLORS[0] }}
                        />
                        <div className={styles.agendaContent}>
                          <span className={styles.agendaItemTitle}>{ev.title}</span>
                          <span className={styles.agendaItemTime}>
                            {formatTime(ev.date.getHours())}:{String(ev.date.getMinutes()).padStart(2, "0")}
                            {ev.endDate && ` - ${formatTime(ev.endDate.getHours())}:${String(ev.endDate.getMinutes()).padStart(2, "0")}`}
                          </span>
                          {ev.description && <span className={styles.agendaItemDesc}>{ev.description}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

Calendar.displayName = "Calendar";
