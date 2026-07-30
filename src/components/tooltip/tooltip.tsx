import React from "react";
import { cva } from "class-variance-authority";
import styles from "./tooltip.module.scss";

const tooltipVariants = cva(styles.tooltip, {
  variants: {
    placement: {
      top: styles.top,
      bottom: styles.bottom,
      left: styles.left,
      right: styles.right,
    },
  },
  defaultVariants: {
    placement: "top",
  },
});

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  delay?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = "top",
  delay = 300,
  color,
  className,
  style,
}) => {
  const [visible, setVisible] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setVisible(false);
  };

  const tooltipStyle: React.CSSProperties = color
    ? ({ "--tooltip-bg": color } as React.CSSProperties)
    : {};

  return (
    <span
      className={`${styles.wrapper} ${className || ""}`}
      style={style}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      <span
        className={`${tooltipVariants({ placement })} ${visible ? styles.visible : ""}`}
        role="tooltip"
        style={{ ...tooltipStyle, opacity: visible ? 1 : undefined }}
      >
        {content}
        <span className={styles.arrow} />
      </span>
    </span>
  );
};

Tooltip.displayName = "Tooltip";
