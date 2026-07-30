import React from "react";
import styles from "./timeline.module.scss";

export type TimelineVariant = "default" | "alternating" | "simple";
export type TimelineLineStyle = "solid" | "dashed";
export type TimelineDotVariant = "filled" | "outlined";
export type TimelineItemStatus = "completed" | "active" | "pending";

interface TimelineContextValue {
  variant: TimelineVariant;
  lineStyle: TimelineLineStyle;
  dotVariant: TimelineDotVariant;
  status: TimelineItemStatus;
}

const TimelineContext = React.createContext<TimelineContextValue>({
  variant: "default",
  lineStyle: "solid",
  dotVariant: "filled",
  status: "completed",
});

export interface TimelineProps {
  children?: React.ReactNode;
  variant?: TimelineVariant;
  lineStyle?: TimelineLineStyle;
  dotVariant?: TimelineDotVariant;
  className?: string;
  style?: React.CSSProperties;
}

export const Timeline: React.FC<TimelineProps> & {
  Item: React.FC<TimelineItemProps>;
} = ({
  children,
  variant = "default",
  lineStyle = "solid",
  dotVariant = "filled",
  className,
  style,
}) => {
  return (
    <TimelineContext.Provider value={{ variant, lineStyle, dotVariant, status: "completed" }}>
      <div
        className={`${styles.timeline} ${styles[variant]} ${className || ""}`}
        style={style}
        role="list"
      >
        {children}
      </div>
    </TimelineContext.Provider>
  );
};

export interface TimelineItemProps {
  title?: React.ReactNode;
  time?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  dotColor?: string;
  dotVariant?: TimelineDotVariant;
  status?: TimelineItemStatus;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  title,
  time,
  description,
  children,
  dotColor,
  dotVariant: itemDotVariant,
  status = "completed",
  icon,
  className,
  style,
}) => {
  const ctx = React.useContext(TimelineContext);
  const dotVariant = itemDotVariant || ctx.dotVariant;

  const dotClass = `${styles.dot} ${styles[`dot${dotVariant.charAt(0).toUpperCase()}${dotVariant.slice(1)}`]} ${styles[`status${status.charAt(0).toUpperCase()}${status.slice(1)}`]}`;

  return (
    <div className={`${styles.item} ${styles[`item${status.charAt(0).toUpperCase()}${status.slice(1)}`]} ${className || ""}`} style={style} role="listitem">
      <div className={styles.dotCol}>
        <div className={dotClass} style={dotColor ? { borderColor: dotColor, backgroundColor: dotVariant === "filled" ? dotColor : undefined } : undefined}>
          {icon && <span className={styles.icon}>{icon}</span>}
        </div>
        <div className={`${styles.line} ${styles[ctx.lineStyle]}`} />
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          {title && <div className={styles.title}>{title}</div>}
          {time && <div className={styles.time}>{time}</div>}
        </div>
        {description && <div className={styles.description}>{description}</div>}
        {children && <div className={styles.body}>{children}</div>}
      </div>
    </div>
  );
};

Timeline.Item = TimelineItem;
Timeline.displayName = "Timeline";
TimelineItem.displayName = "TimelineItem";
